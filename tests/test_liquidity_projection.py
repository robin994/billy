"""Issue #31: month-end liquidity, without duplicating posted cash flows."""
import ast
from copy import deepcopy
from datetime import date
from pathlib import Path
from types import SimpleNamespace

import pytest
from test_bill_placeholders import manager, run, add


def accounts(manager, monkeypatch):
    run(manager.async_load())
    monkeypatch.setattr(manager, "_transfer_today", lambda: date(2026, 10, 11))
    manager.payers = [{"id": "owner", "name": "Owner", "enabled": True, "share_percent": 100}]
    result = []
    for name in ("Checking", "Savings"):
        account = run(manager.async_add_account(name=name, account_type="checking",
                     opening_balance=1000, opening_date="2026-01-01", payer_id="owner"))
        result.append(account["id"])
    return result


def test_no_accounts_and_horizon(manager):
    data = manager.liquidity_projection()
    assert not data["configured"]
    assert data["total"]["balance"] is None
    assert data["total"]["projection"] == []


def test_projection_reconciles_accounts_and_excludes_posted_movements(manager, monkeypatch):
    a, b = accounts(manager, monkeypatch)
    add(manager, month=9, amount=100, paid=True, payment_date="2026-09-20", account_id=a)
    add(manager, amount=100, due_date="2026-10-20", account_id=b)
    provisional = deepcopy(manager.expenses[0])
    provisional.update(id="placeholder", paid=False, paid_month=11, amount=999,
                       is_placeholder=True, due_date="2026-11-20")
    manager.expenses.append(provisional)
    manager.incomes = [
        {"id": "received", "received": True, "received_date": "2026-10-01",
         "actual_amount": 300, "expected_date": "2026-10-01", "account_id": a},
        {"id": "pending", "received": False, "expected_date": "2026-10-25",
         "estimated_amount": 200, "account_id": b, "rule_id": "salary"},
    ]
    manager.income_rules = [{"id": "salary", "active": True, "start_date": "2026-10-25",
                             "interval_months": 1, "estimated_amount": 200, "amount_mode": "fixed",
                             "account_id": b}]
    for name, amount, day in (("Paid recurring", 50, 3), ("Unpaid recurring", 40, 20)):
        manager.recurring_expenses.append({"id": name, "name": name, "amount": amount,
            "start_date": f"2026-10-{day:02d}", "interval_months": 1, "active": True})
    manager.recurring_payments = [{"recurring_id": "Paid recurring", "due_date": "2026-10-03",
                                   "payment_date": "2026-10-03", "amount": 50, "account_id": a}]
    rule = dict(from_account=a, to_account=b, amount=100, start_date="2026-10-02", interval_months=1)
    posted = run(manager.async_add_transfer_rule(**rule))
    run(manager.async_process_transfer_due(posted["id"], "2026-10-02"))
    run(manager.async_add_transfer_rule(from_account=b, to_account=a, amount=25,
                                       start_date="2026-10-20", interval_months=1))
    before = deepcopy((manager.expenses, manager.incomes, manager.recurring_transfers, manager.internal_transfers))
    result = manager.liquidity_projection(2)
    by_id = {row["id"]: row for row in result["accounts"]}
    assert by_id[a]["balance"] == 1050
    assert by_id[b]["balance"] == 1100
    assert result["total"]["balance"] == 2150
    assert result["total"]["projection"] == [
        {"month": "2026-10", "balance": 2210, "income": 200, "expenses": 140, "transfers_net": 0},
        {"month": "2026-11", "balance": 2220, "income": 200, "expenses": 190, "transfers_net": 0},
    ]
    assert [row["balance"] for row in by_id[a]["projection"]] == [1035, 770]
    assert [row["balance"] for row in by_id[b]["projection"]] == [1175, 1450]
    assert by_id[a]["min_projected_balance"] == 770
    assert by_id[a]["min_projected_month"] == "2026-11"
    assert before == (manager.expenses, manager.incomes, manager.recurring_transfers, manager.internal_transfers)
    assert len(manager.liquidity_projection(100)["total"]["projection"]) == 24


def test_overdue_transfers_and_skips(manager, monkeypatch):
    a, b = accounts(manager, monkeypatch)
    rule = run(manager.async_add_transfer_rule(from_account=a, to_account=b, amount=100,
                    start_date="2026-08-31", end_date="2026-11-30", interval_months=1))
    run(manager.async_process_transfer_due(rule["id"], "2026-08-31", skip=True))
    result = manager.liquidity_projection(3)
    by_id = {row["id"]: row for row in result["accounts"]}
    assert [point["transfers_net"] for point in by_id[a]["projection"]] == [-200, -100, 0]
    assert [point["balance"] for point in result["total"]["projection"]] == [2000, 2000, 2000]


def test_snapshot_keeps_household_liquidity_when_filtering_house(manager, monkeypatch):
    a, b = accounts(manager, monkeypatch)
    add(manager, amount=50, due_date="2026-10-25", account_id=b)
    all_houses = manager.snapshot(3)["liquidity"]
    assert manager.snapshot(3, manager.default_house_id)["liquidity"] == all_houses
    assert all_houses["total"]["projection"][0]["balance"] == 1950


def test_recurring_account_controls_projection_and_autopay_and_survives_reload(manager, monkeypatch):
    a, b = accounts(manager, monkeypatch)
    fields = dict(name="Subscription", kind="subscription", amount=75, interval_months=1,
                  start_date="2026-10-20", payer_id="owner", autopay=True)
    rule = run(manager.async_add_recurring(**fields, account_id=b))
    assert rule["account_id"] == b
    by_id = {row["id"]: row for row in manager.liquidity_projection(1)["accounts"]}
    assert by_id[a]["projection"][0]["balance"] == 1000
    assert by_id[b]["projection"][0]["balance"] == 925
    with pytest.raises(ValueError, match="linked recurring expenses"):
        run(manager.async_delete_account(b))
    with pytest.raises(ValueError, match="Account does not exist"):
        run(manager.async_add_recurring(**fields, account_id="missing"))
    run(manager.async_load())
    updated = run(manager.async_update_recurring(rule["id"], **fields))
    assert updated["account_id"] == b  # Older clients omit the optional field.
    manager.clock.value = manager.clock.value.replace(day=20)
    monkeypatch.setattr(manager, "_transfer_today", lambda: date(2026, 10, 20))
    run(manager.async_sync_recurring_occurrences())
    assert manager.recurring_payments[0]["account_id"] == b
    updated = run(manager.async_update_recurring(rule["id"], **fields, account_id=""))
    assert updated["account_id"] is None
    assert manager.recurring_payments[0]["account_id"] == b
    result = manager.liquidity_projection(2)
    by_id = {row["id"]: row for row in result["accounts"]}
    assert by_id[a]["projection"][1]["balance"] == 925
    assert by_id[b]["projection"][1]["balance"] == 925


def test_sensor_updates_existing_and_new_accounts_and_excludes_projection(manager, monkeypatch):
    a, b = accounts(manager, monkeypatch)
    path = Path(__file__).resolve().parents[1] / "custom_components/bill_tracker/sensor.py"
    tree = ast.parse(path.read_text())
    nodes = [node for node in tree.body if getattr(node, "name", None) in ("async_setup_entry", "BillyLiquiditySensor")]
    listeners, entities, unloads = {}, [], []

    class SensorEntity:
        def async_write_ha_state(self):
            self.writes = getattr(self, "writes", 0) + 1

    class ParserManager:
        def __init__(self, *_args, **_kwargs):
            pass

        async def async_load(self):
            pass

        async def async_start(self):
            pass

    def listen(event, callback):
        listeners[event] = callback
        return lambda: listeners.pop(event, None)

    hass = SimpleNamespace(data={"bill_tracker": {"entry": manager}},
                           bus=SimpleNamespace(async_listen=listen))
    entry = SimpleNamespace(entry_id="entry", async_on_unload=unloads.append)

    def add_entities(new):
        for entity in new:
            entity.hass = hass
            entity.entity_id = getattr(entity, "_attr_unique_id", "old")
            entities.append(entity)

    ns = {"SensorEntity": SensorEntity, "SensorDeviceClass": SimpleNamespace(MONETARY="monetary"),
          "callback": lambda f: f, "HomeAssistant": object, "ConfigEntry": object,
          "AddConfigEntryEntitiesCallback": object, "BillTrackerManager": type(manager),
          "ParserManager": ParserManager, "BillTrackerSensor": lambda *_: SimpleNamespace(),
          "register_parser_websockets": lambda *_: None, "register_parser_http": lambda *_: None,
          "DOMAIN": "bill_tracker", "EVENT_UPDATED": "bill_tracker_updated", "FRONTEND_VERSION": "test"}
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(path), "exec"), ns)
    run(ns["async_setup_entry"](hass, entry, add_entities))
    total = next(entity for entity in entities if entity.entity_id == "billy_liquidity_total")
    assert total._attr_native_value == 2000
    assert total._attr_available
    assert len(total._attr_extra_state_attributes["projection"]) == 12
    assert total._unrecorded_attributes == frozenset({"projection"})
    third = run(manager.async_add_account(name="Cash", account_type="cash", opening_balance=500,
                      opening_date="2026-01-01", payer_id="owner"))
    listeners["bill_tracker_updated"](None)
    assert total._attr_native_value == 2500
    assert total.writes == 1
    third_sensor = next(entity for entity in entities if entity.entity_id == f"billy_liquidity_account_{third['id']}")
    assert third_sensor._attr_native_value == 500
    run(manager.async_delete_account(third["id"]))
    listeners["bill_tracker_updated"](None)
    assert not third_sensor._attr_available
    assert total._attr_native_value == 2000
    unloads[0]()
    assert not listeners
