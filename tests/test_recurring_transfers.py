"""Recurring transfers use the real manager and isolated HA storage."""
import ast
import json
import sys
from datetime import date
from pathlib import Path
from types import SimpleNamespace

import pytest
import voluptuous as vol
from test_bill_placeholders import manager, run


def setup_accounts(manager):
    run(manager.async_load())
    manager.payers = [{"id": "owner", "name": "Owner"}]
    for name in ("Checking", "Savings"):
        run(manager.async_add_account(name=name, account_type="checking", opening_balance=1000,
                                      opening_date="2025-01-01", payer_id="owner"))
    return dict(from_account=manager.accounts[0]["id"], to_account=manager.accounts[1]["id"],
                amount=100, start_date="2025-01-31", interval_months=1)


@pytest.mark.parametrize("interval", [1, 2, 3, 4, 6, 12])
def test_cadence(manager, interval):
    params = setup_accounts(manager)
    params["interval_months"] = interval
    rule = run(manager.async_add_transfer_rule(**params))
    assert rule["next_due_date"] == "2025-01-31"
    run(manager.async_process_transfer_due(rule["id"], "2025-01-31"))
    from calendar import monthrange
    year, m = divmod(2025 * 12 + interval, 12)
    assert manager._public_transfer_rule(manager.recurring_transfers[0])["next_due_date"] == date(year, m + 1, monthrange(year, m + 1)[1]).isoformat()
    assert manager.account_balances()["total"] == 2000
    assert len(manager.internal_transfers) == 1
    assert manager.expenses == [] and manager.incomes == []


def test_auto_restart_backup_and_deleted_movement_not_recreated(manager):
    params = setup_accounts(manager)
    params["end_date"] = "2025-03-31"
    rule = run(manager.async_add_transfer_rule(**params, auto_register=True))
    assert rule["next_due_date"] is None
    assert sorted(x["transfer_date"] for x in manager.internal_transfers) == ["2025-01-31", "2025-02-28", "2025-03-31"]
    assert not run(manager.async_sync_recurring_transfers())
    run(manager.async_delete_internal_transfer(manager.internal_transfers[0]["id"]))
    run(manager.async_load())
    assert len(manager.internal_transfers) == 2
    backup = manager.export_backup().decode()
    run(manager.async_import_backup(backup))
    assert len(manager.internal_transfers) == 2
    assert json.loads(backup)["data"]["recurring_transfers"] == manager.recurring_transfers
    assert manager.account_balances()["total"] == 2000


def test_manual_skip_pause_and_validation(manager):
    params = setup_accounts(manager)
    rule = run(manager.async_add_transfer_rule(**params))
    assert manager.internal_transfers == []
    assert not run(manager.async_sync_recurring_transfers())
    run(manager.async_process_transfer_due(rule["id"], "2025-01-31", skip=True))
    with pytest.raises(ValueError):
        run(manager.async_process_transfer_due(rule["id"], "2025-01-31"))
    run(manager.async_update_transfer_rule(rule["id"], **params, active=False))
    with pytest.raises(ValueError):
        run(manager.async_process_transfer_due(rule["id"], "2025-02-28"))
    with pytest.raises(ValueError):
        run(manager.async_delete_account(params["from_account"]))
    run(manager.async_delete_transfer_rule(rule["id"]))
    assert manager.internal_transfers == []
    with pytest.raises(ValueError):
        run(manager.async_add_transfer_rule(**dict(params, to_account=params["from_account"])))


def test_future_schedule_never_posts_early(manager):
    params = setup_accounts(manager)
    params["start_date"] = "2099-01-31"
    rule = run(manager.async_add_transfer_rule(**params, auto_register=True))
    assert manager.internal_transfers == []
    assert not manager._sync_recurring_transfers(date(2099, 1, 30))
    assert manager._sync_recurring_transfers(date(2099, 3, 31))
    assert sorted(x["transfer_date"] for x in manager.internal_transfers) == ["2099-01-31", "2099-02-28", "2099-03-31"]
    assert not manager._sync_recurring_transfers(date(2099, 3, 31))


def test_restart_catches_up_due_dates_and_persists_cursor(manager, monkeypatch):
    params = setup_accounts(manager)
    monkeypatch.setattr(manager, "_transfer_today", lambda: date(2025, 1, 30))
    run(manager.async_add_transfer_rule(**params, auto_register=True))
    assert manager.internal_transfers == []
    monkeypatch.setattr(manager, "_transfer_today", lambda: date(2025, 3, 31))
    run(manager.async_load())
    assert len(manager.internal_transfers) == 3
    assert manager.recurring_transfers[0]["last_processed_date"] == "2025-03-31"
    assert manager.snapshot()["recurring_transfers"][0]["next_due_date"] == "2025-04-30"
    run(manager.async_load())
    assert len(manager.internal_transfers) == 3


def test_service_creates_valid_transfer_and_reports_invalid_accounts(manager, monkeypatch):
    params = setup_accounts(manager)
    path = Path(__file__).resolve().parents[1] / "custom_components/bill_tracker/__init__.py"
    setup = next(node for node in ast.parse(path.read_text()).body
                 if isinstance(node, ast.AsyncFunctionDef) and node.name == "async_setup")
    handler = next(node for node in setup.body
                   if isinstance(node, ast.AsyncFunctionDef) and node.name == "create_transfer")
    registration = next(node for node in setup.body
                        if isinstance(node, ast.Expr) and isinstance(node.value, ast.Call)
                        and isinstance(node.value.func, ast.Attribute)
                        and node.value.func.attr == "async_register")
    services = {}
    def register(domain, name, callback, schema):
        services[(domain, name)] = (callback, schema)
    hass = SimpleNamespace(services=SimpleNamespace(async_register=register))
    class HomeAssistantError(Exception):
        pass
    monkeypatch.setitem(sys.modules, "homeassistant.exceptions",
                        SimpleNamespace(HomeAssistantError=HomeAssistantError))
    scope = {"hass": hass, "_manager": lambda _: manager, "vol": vol, "DOMAIN": "bill_tracker"}
    exec(compile(ast.Module(body=[handler, registration], type_ignores=[]), str(path), "exec"), scope)
    callback, schema = services[("bill_tracker", "create_transfer")]
    data = {key: params[key] for key in ("from_account", "to_account", "amount")}
    run(callback(SimpleNamespace(data=schema(data))))
    assert manager.internal_transfers[0]["transfer_date"] == manager._transfer_today().isoformat()
    assert manager.account_balances()["total"] == 2000
    with pytest.raises(HomeAssistantError):
        run(callback(SimpleNamespace(data=schema(dict(data, to_account="missing")))))
    assert len(manager.internal_transfers) == 1
