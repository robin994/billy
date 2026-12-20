"""Issue #36: one `bill_tracker_email_processed` event per processed IMAP email."""
import ast
import asyncio
import hashlib
import importlib.util
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from uuid import uuid4

import pytest

ROOT = Path(__file__).resolve().parents[1]
PARSER = ROOT / "custom_components" / "bill_tracker" / "parser"
MANAGER = PARSER / "manager.py"


def _load_models():
    spec = importlib.util.spec_from_file_location("billy_parser_models", PARSER / "models.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


MODELS = _load_models()


class _ParserError(Exception):
    pass


def _load_manager_namespace():
    """Execute the real ParserManager class without Home Assistant imports."""
    tree = ast.parse(MANAGER.read_text(encoding="utf-8"))
    body = [
        node
        for node in tree.body
        if isinstance(node, (ast.Assign, ast.ClassDef))
        or (isinstance(node, ast.ImportFrom) and node.module == "__future__")
    ]
    module = ast.Module(body=body, type_ignores=[])
    ns = {
        "__name__": "billy_parser_manager_under_test",
        "Any": Any,
        "hashlib": hashlib,
        "re": re,
        "datetime": datetime,
        "uuid4": uuid4,
        "callback": lambda func: func,
        "logging": SimpleNamespace(
            getLogger=lambda _name: SimpleNamespace(
                debug=lambda *_a, **_k: None,
                warning=lambda *_a, **_k: None,
                exception=lambda *_a, **_k: None,
            )
        ),
        "BillCandidate": MODELS.BillCandidate,
        "DocumentBundle": MODELS.DocumentBundle,
        "MailEnvelope": MODELS.MailEnvelope,
        "MailPart": MODELS.MailPart,
        "ParserError": _ParserError,
        "ParserValidationError": _ParserError,
        "PdfExtractionError": _ParserError,
        "ImapSourceError": _ParserError,
    }
    exec(compile(module, str(MANAGER), "exec"), ns)
    return ns


NAMESPACE = _load_manager_namespace()
ParserManager = NAMESPACE["ParserManager"]
EVENT = NAMESPACE["EVENT_EMAIL_PROCESSED"]


class _Imap:
    @staticmethod
    def envelope(data):
        return MODELS.MailEnvelope(
            entry_id=str(data.get("entry_id") or ""),
            uid=str(data.get("uid") or ""),
            sender=str(data.get("sender") or ""),
            subject=str(data.get("subject") or ""),
        )

    async def async_fetch(self, _envelope):
        return {"text": "Amount due 42"}


class _Engine:
    def __init__(self):
        self.parse_error = None

    def prefilter(self, _parser, _envelope):
        return True

    def detect(self, _parser, _envelope, _documents):
        # Well above the threshold, so confidence reaches the auto-import minimum.
        return True, 150, 100

    def parse(self, _parser, _envelope, _documents):
        if self.parse_error:
            raise _ParserError(self.parse_error)
        return {"data": {"amount": 42.0, "invoice_number": "INV-1"}}

    def verification(self, _parser, _documents):
        return []


class _Harness:
    def __init__(self, *, auto_import=False, import_error=None):
        # Bus events and PDF archiving share one log so their order is testable.
        self.log = []
        self.import_error = import_error
        manager = ParserManager.__new__(ParserManager)
        manager.hass = SimpleNamespace(
            bus=SimpleNamespace(
                async_fire=lambda name, data=None: self.log.append((name, data))
            )
        )

        async def async_save():
            pass

        manager.storage = SimpleNamespace(
            data={
                "source_entry_ids": ["mail"],
                "installed": {},
                "custom": {
                    "demo": {
                        "enabled": True,
                        "category_id": "electricity",
                        "auto_import": auto_import,
                    }
                },
                "imports": [],
            },
            async_save=async_save,
        )
        # Imported rows count as duplicates only while their bill exists.
        manager.bill_manager = SimpleNamespace(expenses=[])
        manager.imap = _Imap()
        manager.engine = _Engine()
        manager.importer = SimpleNamespace(async_import=self._async_import)
        manager.parsers = {"demo": {"version": 1}}
        manager._runtime_failed_fingerprints = set()
        manager._last_ingestion = None
        manager._archive_import_attachment = self._async_archive
        self.manager = manager

    async def _async_import(self, _candidate):
        if self.import_error:
            raise ValueError(self.import_error)
        self.manager.bill_manager.expenses.append({"id": "expense-1"})
        return {"id": "expense-1"}

    async def _async_archive(self, _row, _expense):
        self.log.append(("archive", None))

    def process(self, uid="7", entry_id="mail", **kwargs):
        return asyncio.run(
            self.manager.async_process_imap_event(
                {
                    "entry_id": entry_id,
                    "uid": uid,
                    "sender": "billing@example.com",
                    "subject": "Your bill",
                },
                **kwargs,
            )
        )

    def run(self, method, *args):
        return asyncio.run(getattr(self.manager, method)(*args))

    @property
    def events(self):
        return [data for name, data in self.log if name == EVENT]

    @property
    def rows(self):
        return self.manager.storage.data["imports"]


def test_event_name_is_stable_for_automations():
    assert EVENT == "bill_tracker_email_processed"


def test_automatic_import_fires_one_final_event_after_archiving():
    harness = _Harness(auto_import=True)
    result = harness.process()

    assert [data["outcome"] for data in harness.events] == ["imported"]
    event = harness.events[0]
    assert event["entry_id"] == "mail"
    assert event["uid"] == "7"
    assert event["sender"] == "billing@example.com"
    assert event["subject"] == "Your bill"
    assert event["parser_id"] == "demo"
    assert event["import_id"] == result["id"]
    assert event["expense_id"] == "expense-1"
    assert event["detail"]
    assert datetime.fromisoformat(event["at"])
    json.dumps(event)
    names = [name for name, _data in harness.log]
    assert names.index("archive") < names.index(EVENT)


def test_candidate_awaiting_review_fires_pending_without_expense_id():
    harness = _Harness()
    result = harness.process()

    assert [data["outcome"] for data in harness.events] == ["pending"]
    assert harness.events[0]["import_id"] == result["id"]
    assert "expense_id" not in harness.events[0]
    assert harness.manager.ingestion_diagnostic()["outcome"] == "pending"


def test_failed_automatic_import_fires_one_error_event():
    harness = _Harness(auto_import=True, import_error="boom")
    assert harness.process() is None

    assert [data["outcome"] for data in harness.events] == ["error"]
    assert harness.events[0]["detail"] == "boom"
    assert harness.events[0]["import_id"] == harness.rows[0]["id"]


def test_parse_error_event_names_the_queue_row():
    harness = _Harness()
    harness.manager.engine.parse_error = "amount not found"
    harness.process()

    assert [data["outcome"] for data in harness.events] == ["error"]
    assert harness.events[0]["import_id"] == harness.rows[0]["id"]


def test_ignored_message_has_no_import_or_expense_id():
    harness = _Harness()
    harness.process(entry_id="other")

    assert [data["outcome"] for data in harness.events] == ["ignored"]
    assert "import_id" not in harness.events[0]
    assert "expense_id" not in harness.events[0]


@pytest.mark.parametrize("uid", ["7", "8"], ids=["same-message", "same-invoice"])
def test_duplicate_event_refers_to_the_existing_import(uid):
    harness = _Harness(auto_import=True)
    first = harness.process()
    harness.log.clear()
    harness.process(uid=uid)

    assert [data["outcome"] for data in harness.events] == ["duplicate"]
    assert harness.events[0]["uid"] == uid
    assert harness.events[0]["import_id"] == first["id"]
    assert harness.events[0]["expense_id"] == "expense-1"


def test_retry_fires_the_outcome_of_the_new_attempt():
    harness = _Harness()
    harness.manager.engine.parse_error = "amount not found"
    harness.process()
    harness.manager.engine.parse_error = None
    harness.log.clear()
    result = harness.run("async_retry", harness.rows[0]["id"])

    assert [data["outcome"] for data in harness.events] == ["pending"]
    assert harness.events[0]["import_id"] == result["id"]


def test_approve_from_ui_fires_once_with_source_identifiers():
    harness = _Harness()
    candidate = harness.process()
    harness.log.clear()
    harness.run("async_approve", candidate["id"])
    harness.run("async_approve", candidate["id"])

    assert [data["outcome"] for data in harness.events] == ["imported"]
    event = harness.events[0]
    assert (event["entry_id"], event["uid"]) == ("mail", "7")
    assert event["sender"] == "billing@example.com"
    assert event["subject"] == "Your bill"
    assert event["parser_id"] == "demo"
    assert event["import_id"] == candidate["id"]
    assert event["expense_id"] == "expense-1"
    names = [name for name, _data in harness.log]
    assert names.index("archive") < names.index(EVENT)


def test_approve_from_ui_still_fires_when_pdf_archiving_fails():
    harness = _Harness()
    candidate = harness.process()
    harness.log.clear()

    async def broken_archive(_row, _expense):
        raise RuntimeError("IMAP unavailable")

    harness.manager._archive_import_attachment = broken_archive
    harness.run("async_approve", candidate["id"])

    assert [data["outcome"] for data in harness.events] == ["imported"]


def test_failed_approve_from_ui_fires_error():
    harness = _Harness()
    candidate = harness.process()
    harness.log.clear()
    harness.import_error = "boom"
    with pytest.raises(ValueError):
        harness.run("async_approve", candidate["id"])

    assert [data["outcome"] for data in harness.events] == ["error"]
    assert harness.events[0]["detail"] == "boom"
    assert harness.events[0]["import_id"] == candidate["id"]


def test_reject_from_ui_fires_once():
    harness = _Harness()
    candidate = harness.process()
    harness.log.clear()
    harness.run("async_reject", candidate["id"])
    harness.run("async_reject", candidate["id"])

    assert [data["outcome"] for data in harness.events] == ["rejected"]
    event = harness.events[0]
    assert (event["entry_id"], event["uid"]) == ("mail", "7")
    assert event["import_id"] == candidate["id"]
    assert "expense_id" not in event


def test_retry_of_rejected_import_creates_a_new_pending_candidate():
    harness = _Harness()
    rejected = harness.process()
    harness.run("async_reject", rejected["id"])
    harness.log.clear()
    result = harness.run("async_retry", rejected["id"])

    assert result["status"] == "pending"
    assert result["id"] != rejected["id"]
    assert [row["id"] for row in harness.rows] == [result["id"]]
    assert [data["outcome"] for data in harness.events] == ["pending"]
    assert harness.events[0]["import_id"] == result["id"]


def test_retry_of_rejected_import_still_detects_other_duplicates():
    harness = _Harness()
    rejected = harness.process()
    harness.run("async_reject", rejected["id"])
    other = {**harness.rows[0], "id": "other-import", "status": "pending"}
    harness.rows.append(other)
    harness.log.clear()
    result = harness.run("async_retry", rejected["id"])

    assert result["id"] == rejected["id"]
    assert result["status"] == "rejected"
    assert [row["id"] for row in harness.rows] == [rejected["id"], "other-import"]
    assert [data["outcome"] for data in harness.events] == ["duplicate"]
    assert harness.events[0]["import_id"] == "other-import"
