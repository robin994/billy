"""Issue #34: durable advance payments for recurring payer reimbursements."""
from __future__ import annotations

import json

import pytest

from test_bill_placeholders import manager, run, add


def prepare(manager, *, amount=24.0, house_id=None):
    alice = run(manager.async_add_payer(name="Alice", share_percent=50))["id"]
    bob = run(manager.async_add_payer(name="Bob", share_percent=50))["id"]
    house = house_id or manager.default_house_id
    rule = {
        "id": "streaming", "name": "Streaming", "kind": "subscription",
        "house_id": house, "active": True, "payer_id": alice,
        "split": [{"payer_id": alice, "percentage": 50},
                  {"payer_id": bob, "percentage": 50}],
        "amount": amount, "interval_months": 1,
        "start_date": "2026-10-01", "reimbursement_tracking_start_date": "2027-01-01",
    }
    manager.recurring_expenses = [rule]

    def installment(day, charge=amount):
        return {
            "id": f"streaming@2026-{day}", "recurring_id": "streaming",
            "due_date": f"2026-{day}", "name": "Streaming",
            "amount": charge, "payer_id": alice, "split": [dict(p) for p in rule["split"]],
            "reimbursement_manual_done": False,
        }

    return alice, bob, rule, installment


def add_credit(manager, alice, bob, amount):
    return run(manager.async_add_prepayment(
        from_payer_id=bob, to_payer_id=alice, recurring_id="streaming", amount=amount,
        note="Yearly advance",
    ))


def test_prepaid_credit_before_any_debt_and_idempotent_monthly_consumption(manager):
    alice, bob, _, installment = prepare(manager)
    credit = add_credit(manager, alice, bob, 144)
    assert credit["remaining_amount"] == 144
    assert credit["used_amount"] == 0
    assert manager.debts() == []

    manager.recurring_occurrences.append(installment("10-01"))
    assert manager.debts() == []
    for _ in range(3):
        assert manager.prepaid_credits()[0]["remaining_amount"] == 132
        assert manager.snapshot()["prepayments"][0]["used_amount"] == 12
    assert manager.recurring_occurrences[0]["reimbursement_manual_done"] is False
    assert manager.snapshot()["recurring_occurrences"][0]["reimbursement_status"] == "done"
    assert manager._store.saves == 3  # payer, payer, advance: no reads write

    manager.recurring_occurrences.append(installment("11-01", 28))
    assert manager.prepaid_credits()[0]["remaining_amount"] == 118
    assert manager.debts() == []


def test_partial_prepaid_credit_leaves_only_remainder_due_and_undo_restores(manager):
    alice, bob, _, installment = prepare(manager)
    manager.recurring_occurrences.append(installment("10-01"))
    credit = add_credit(manager, alice, bob, 8)
    assert manager.prepaid_credits()[0]["remaining_amount"] == 0
    debts = manager.debts()
    assert len(debts) == 1
    assert debts[0]["amount"] == 4
    assert debts[0]["items"][0]["amount"] == 4
    assert manager.snapshot()["recurring_occurrences"][0]["reimbursement_status"] == "partial"
    with pytest.raises(ValueError, match="prepaid"):
        run(manager.async_set_recurring_reimbursement_done("streaming@2026-10-01", True))
    run(manager.async_add_settlement(from_payer_id=bob, to_payer_id=alice, amount=4))
    assert manager.debts() == []
    assert run(manager.async_delete_prepayment(credit["id"])) is True
    assert manager.debts()[0]["amount"] == 8
    assert run(manager.async_delete_prepayment(credit["id"])) is False


def test_multiple_credits_allocate_in_date_order_without_double_consumption(manager):
    alice, bob, _, installment = prepare(manager)
    first = add_credit(manager, alice, bob, 8)
    second = add_credit(manager, alice, bob, 20)
    manager.recurring_occurrences.extend([installment("11-01"), installment("10-01")])
    assert manager.debts() == []
    credits = {c["id"]: c for c in manager.prepaid_credits()}
    assert credits[first["id"]]["used_amount"] == 8
    assert credits[second["id"]]["used_amount"] == 16
    assert credits[second["id"]]["remaining_amount"] == 4
    assert [row["id"] for row in credits[first["id"]]["items"]] == ["streaming@2026-10-01"]
    manager.recurring_occurrences.append(installment("12-01"))
    assert manager.debts()[0]["amount"] == 8
    assert manager.prepaid_credits()[0]["remaining_amount"] == 0


def test_prepaid_credit_does_not_cover_unrelated_bills_or_other_houses(manager):
    alice, bob, _, installment = prepare(manager)
    credit = add_credit(manager, alice, bob, 24)
    add(manager, amount=40, payer_id=alice, paid=True, payment_date="2026-10-10",
        split=[{"payer_id": alice, "percentage": 50},
               {"payer_id": bob, "percentage": 50}])
    assert manager.debts()[0]["amount"] == 20
    assert manager.prepaid_credits()[0]["remaining_amount"] == 24
    second = run(manager.async_add_house("Second house"))["id"]
    assert manager.snapshot(house_id=second)["prepayments"] == []
    assert manager.snapshot(house_id=manager.default_house_id)["prepayments"][0]["id"] == credit["id"]
    manager.recurring_occurrences.append(installment("10-01"))
    assert manager.debts()[0]["amount"] == 20


def test_regular_settlement_reserves_paid_share_and_credit_moves_to_next_occurrence(manager):
    alice, bob, _, installment = prepare(manager)
    manager.recurring_occurrences.append(installment("10-01"))
    regular = run(manager.async_add_settlement(
        from_payer_id=bob, to_payer_id=alice, amount=12,
    ))
    credit = add_credit(manager, alice, bob, 12)
    assert manager.prepaid_credits()[0]["remaining_amount"] == 12
    manager.recurring_occurrences.append(installment("11-01"))
    assert manager.prepaid_credits()[0]["remaining_amount"] == 0
    assert manager.debts() == []
    assert run(manager.async_delete_settlement(regular["id"])) is True
    # The remaining available credit is deterministically reassigned to October.
    assert manager.debts()[0]["amount"] == 12
    assert manager.debts()[0]["items"][0]["id"] == "streaming@2026-11-01"
    assert run(manager.async_delete_prepayment(credit["id"])) is True
    assert manager.debts()[0]["amount"] == 24


def test_credit_roundtrip_and_payer_rule_delete_guards(manager):
    alice, bob, _, installment = prepare(manager)
    manager.recurring_occurrences.append(installment("10-01"))
    credit = add_credit(manager, alice, bob, 18)
    run(manager._save())
    assert json.loads(manager.export_backup())["data"]["prepayments"][0]["amount_cents"] == 1800
    run(manager.async_load())
    assert manager.prepaid_credits()[0]["remaining_amount"] == 6
    backup = manager.export_backup().decode("utf-8")
    manager.prepayments.clear()
    run(manager.async_import_backup(backup))
    assert manager.prepaid_credits()[0]["remaining_amount"] == 6
    with pytest.raises(ValueError, match="prepaid"):
        run(manager.async_delete_recurring("streaming"))
    with pytest.raises(ValueError, match="prepaid"):
        run(manager.async_update_recurring(
            "streaming", name="Streaming", kind="subscription", amount=24,
            interval_months=1, start_date="2026-10-01", payer_id=bob,
        ))
    with pytest.raises(ValueError):
        run(manager.async_delete_payer(bob))
    assert run(manager.async_delete_prepayment(credit["id"])) is True


def test_joint_autopay_does_not_override_prepaid_credit_during_new_occurrence(manager):
    alice, bob, rule, _ = prepare(manager)
    rule.update({
        "autopay": True, "autopay_joint": True,
        "reimbursement_tracking_start_date": "2026-10-01",
    })
    manager.recurring_payments = [{
        "id": "streaming@2026-10-01", "recurring_id": "streaming",
        "due_date": "2026-10-01", "payment_date": "2026-10-01",
        "amount": 24, "already_recorded": True,
    }]
    add_credit(manager, alice, bob, 12)
    assert manager._sync_recurring_occurrences()
    occurrence = next(row for row in manager.recurring_occurrences
                      if row["id"] == "streaming@2026-10-01")
    assert occurrence["reimbursement_manual_done"] is False
    assert manager.prepaid_credits()[0]["used_amount"] == 12
    assert manager.debts() == []


@pytest.mark.parametrize("bad", [0, -1, 0.001, float("nan"), float("inf")])
def test_invalid_amount_cannot_create_credit(manager, bad):
    alice, bob, _, _ = prepare(manager)
    with pytest.raises(ValueError):
        add_credit(manager, alice, bob, bad)
    assert manager.prepayments == []
