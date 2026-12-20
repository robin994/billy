"""Issue #37: a deleted bill must not block importing the same invoice again."""
from __future__ import annotations

import ast
import hashlib
import importlib.util
from datetime import datetime
from pathlib import Path
import re
import sys
from types import SimpleNamespace
from typing import Any
from uuid import uuid4

import pytest

from test_bill_placeholders import manager, run

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "bill_tracker"


def _load(name: str, relative: str):
    spec = importlib.util.spec_from_file_location(name, COMPONENT / relative)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


models = _load("billy_reimport_models", "parser/models.py")
coordinator = _load("billy_reimport_coordinator", "importers/coordinator.py")


class _Imap:
    @staticmethod
    def envelope(data):
        return models.MailEnvelope(
            entry_id=data["entry_id"], uid=data["uid"],
            sender="bills@example.test", subject="Your invoice",
        )

    async def async_fetch(self, _envelope):
        return {"text": "invoice"}


class _Engine:
    def prefilter(self, *_args):
        return True

    def detect(self, *_args):
        return True, 120, 100  # confident enough for automatic import

    def parse(self, *_args):
        return {"data": {"amount": 42.0, "invoice_number": "INV-1", "due_date": "2026-10-20"}}

    def verification(self, *_args):
        return []


class _Storage:
    def __init__(self, auto_import):
        self.data = {
            "source_entry_ids": ["mailbox"],
            "installed": {"gas": {"enabled": True, "category_id": "electricity", "auto_import": auto_import}},
            "imports": [],
        }

    async def async_save(self):
        pass


def _parser_class():
    """The real ParserManager, with only Home Assistant and mail I/O replaced."""
    tree = ast.parse((COMPONENT / "parser" / "manager.py").read_text(encoding="utf-8"))
    body = [
        node for node in tree.body
        if (isinstance(node, ast.ImportFrom) and node.module == "__future__")
        or (isinstance(node, ast.ClassDef) and node.name == "ParserManager")
    ]
    error = type("_Error", (Exception,), {})
    namespace = {
        "Any": Any, "hashlib": hashlib, "re": re, "datetime": datetime, "uuid4": uuid4,
        "callback": lambda function: function,
        "ImapSourceError": error, "ParserError": error, "ParserValidationError": error,
        "PdfExtractionError": error, "MAX_IMPORT_HISTORY": 500,
        "EVENT_IMPORT_UPDATED": "bill_tracker_import_updated",
        "EVENT_EMAIL_PROCESSED": "bill_tracker_email_processed",
        "MailEnvelope": models.MailEnvelope, "MailPart": models.MailPart,
        "DocumentBundle": models.DocumentBundle, "BillCandidate": models.BillCandidate,
        "_LOGGER": SimpleNamespace(**{level: lambda *_args: None for level in ("debug", "warning", "exception")}),
    }
    exec(compile(ast.Module(body=body, type_ignores=[]), "parser_manager", "exec"), namespace)
    return namespace["ParserManager"]


def build(bill_manager, *, auto_import=False):
    parser = _parser_class().__new__(_parser_class())
    parser.hass = SimpleNamespace(bus=SimpleNamespace(async_fire=lambda *_args: None))
    parser.bill_manager = bill_manager
    parser.importer = coordinator.BillImportCoordinator(bill_manager)
    parser.imap = _Imap()
    parser.engine = _Engine()
    parser.storage = _Storage(auto_import)
    parser.parsers = {"gas": {"version": 1}}
    parser._runtime_failed_fingerprints = set()
    parser._last_ingestion = None
    return parser


def receive(parser, uid):
    return run(parser.async_process_imap_event({"entry_id": "mailbox", "uid": uid}))


def outcome(parser):
    return parser.ingestion_diagnostic()["outcome"]


def import_then_delete(parser, bill_manager):
    row = receive(parser, "1")
    auto_import = parser.storage.data["installed"]["gas"]["auto_import"]
    assert row["status"] == ("imported" if auto_import else "pending")
    if row["status"] == "pending":
        row = run(parser.async_approve(row["id"]))
    assert run(bill_manager.async_delete(row["expense_id"])) is True
    return row


def test_existing_bill_still_blocks_a_forwarded_copy(manager):
    parser = build(manager, auto_import=True)
    receive(parser, "1")

    assert receive(parser, "2") is None
    assert outcome(parser) == "duplicate"
    assert len(manager.expenses) == 1


@pytest.mark.parametrize("auto_import", [False, True])
def test_forwarded_copy_of_a_deleted_bill_waits_for_review(manager, auto_import):
    parser = build(manager, auto_import=auto_import)
    import_then_delete(parser, manager)

    row = receive(parser, "2")

    assert row["status"] == "pending"
    assert manager.expenses == []  # never imported again without a review
    run(parser.async_approve(row["id"]))
    assert len(manager.expenses) == 1
    # The old history row is no longer offered once something replaced it.
    assert not any(item.get("bill_deleted") for item in parser.imports_snapshot())


def test_replayed_email_does_not_bring_a_deleted_bill_back(manager):
    parser = build(manager, auto_import=True)
    import_then_delete(parser, manager)

    assert receive(parser, "1") is None
    assert outcome(parser) == "duplicate"
    assert "bill was deleted" in parser.ingestion_diagnostic()["detail"]
    assert manager.expenses == []


def test_replay_stays_blocked_after_the_invoice_is_reimported_and_deleted_again(manager):
    parser = build(manager, auto_import=True)
    import_then_delete(parser, manager)
    row = run(parser.async_approve(receive(parser, "2")["id"]))
    run(manager.async_delete(row["expense_id"]))

    assert receive(parser, "1") is None
    assert receive(parser, "2") is None
    assert manager.expenses == []
    offered = [item for item in parser.imports_snapshot() if item.get("bill_deleted")]
    assert [item["id"] for item in offered] == [row["id"]]  # newest only


def test_deleted_bill_can_be_reimported_from_the_history(manager):
    parser = build(manager, auto_import=True)
    old = import_then_delete(parser, manager)
    assert [item["bill_deleted"] for item in parser.imports_snapshot()] == [True]

    row = run(parser.async_retry(old["id"]))

    assert row["status"] == "pending"
    assert [item["id"] for item in parser.imports_snapshot()] == [row["id"]]


def test_retry_is_still_refused_while_the_bill_exists(manager):
    parser = build(manager, auto_import=True)
    row = receive(parser, "1")

    with pytest.raises(ValueError):
        run(parser.async_retry(row["id"]))


def test_retry_that_cannot_run_keeps_the_history_row(manager):
    parser = build(manager, auto_import=True)
    old = import_then_delete(parser, manager)
    parser.storage.data["source_entry_ids"] = []

    with pytest.raises(ValueError, match="not enabled"):
        run(parser.async_retry(old["id"]))
    assert parser.get_import(old["id"])["status"] == "imported"
    assert parser.get_import(old["id"])["error"] == ""


def test_failed_reimport_cannot_bring_the_bill_back_after_a_restart(manager):
    parser = build(manager, auto_import=True)
    old = import_then_delete(parser, manager)
    working = parser.engine.detect
    parser.engine.detect = lambda *_args: (False, 0, 100)  # e.g. the email moved away

    with pytest.raises(ValueError, match="detection scored"):
        run(parser.async_retry(old["id"]))
    assert parser.get_import(old["id"])["status"] == "imported"
    assert parser.get_import(old["id"])["expense_id"] == old["expense_id"]

    parser.engine.detect = working
    parser._runtime_failed_fingerprints.clear()  # Home Assistant restarted
    assert receive(parser, "1") is None
    assert outcome(parser) == "duplicate"
    assert manager.expenses == []


@pytest.mark.parametrize("auto_import", [False, True])
def test_reimport_of_a_deleted_bill_fires_one_pending_event(manager, auto_import):
    parser = build(manager, auto_import=auto_import)
    import_then_delete(parser, manager)
    events = []
    parser.hass.bus.async_fire = lambda name, data=None: events.append((name, data))

    receive(parser, "2")

    outcomes = [data["outcome"] for name, data in events if name == "bill_tracker_email_processed"]
    assert outcomes == ["pending"]
