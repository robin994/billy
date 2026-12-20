"""Opt-in matching of provider bills with recurring occurrences.

When a recurring rule sets ``match_provider_bills`` a real bill from the same
provider and month fulfils the occurrence: reimbursements are computed once,
from the actual bill, and prepaid credit scoped to the rule applies to it.
"""
from __future__ import annotations

import pytest

from test_bill_placeholders import manager, run


def prepare(manager, *, match=True, amount=24.0):
    alice = run(manager.async_add_payer(name="Alice", share_percent=50))["id"]
    bob = run(manager.async_add_payer(name="Bob", share_percent=50))["id"]
    split = [{"payer_id": alice, "percentage": 50}, {"payer_id": bob, "percentage": 50}]
    manager.recurring_expenses = [{
        "id": "streaming", "name": "Streaming", "kind": "subscription",
        "provider": "StreamCo", "house_id": manager.default_house_id, "active": True,
        "payer_id": alice, "split": [dict(p) for p in split], "amount": amount,
        "interval_months": 1, "start_date": "2026-10-01",
        "reimbursement_tracking_start_date": "2099-01-01",  # occurrences are added by hand
        "match_provider_bills": match,
    }]

    def occurrence(month, charge=amount):
        return {
            "id": f"streaming@2026-{month}-01", "recurring_id": "streaming",
            "due_date": f"2026-{month}-01", "name": "Streaming", "amount": charge,
            "payer_id": alice, "split": [dict(p) for p in split],
            "reimbursement_manual_done": False,
        }

    def bill(month, charge=amount, provider="StreamCo", **extra):
        return run(manager.async_add(
            year=2026, month=int(month), category_id="electricity", category_name=None,
            amount=charge, payer_id=alice, split=[dict(p) for p in split],
            provider=provider, paid=True, payment_date=f"2026-{month}-01", **extra,
        ))

    return alice, bob, occurrence, bill


def test_without_opt_in_bill_and_occurrence_are_counted_twice(manager):
    alice, bob, occurrence, bill = prepare(manager, match=False)
    manager.recurring_occurrences.append(occurrence("10"))
    bill("10")
    assert manager.debts()[0]["amount"] == 24  # 12 from the bill + 12 from the occurrence


def test_matched_bill_counts_once_using_the_actual_amount(manager):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    bill("10", 30)  # price rose: the real bill wins over the rule's 24
    debts = manager.debts()
    assert len(debts) == 1 and debts[0]["amount"] == 15
    assert debts[0]["items"][0]["kind"] == "recurring"
    assert debts[0]["expense_ids"] == []


def test_prepaid_credit_covers_matched_bills_and_prices_changes(manager):
    alice, bob, occurrence, bill = prepare(manager)
    run(manager.async_add_prepayment(
        from_payer_id=bob, to_payer_id=alice, recurring_id="streaming", amount=40, note="advance",
    ))
    assert manager.debts() == []
    manager.recurring_occurrences.append(occurrence("10"))
    bill("10")  # 12 due, covered
    assert manager.debts() == []
    assert manager.prepaid_credits()[0]["remaining_amount"] == 28
    manager.recurring_occurrences.append(occurrence("11"))
    bill("11", 30)  # 15 due, covered by the remaining credit
    assert manager.debts() == []
    assert manager.prepaid_credits()[0]["remaining_amount"] == 13
    manager.recurring_occurrences.append(occurrence("12"))
    bill("12", 30)  # 15 due, only 13 of credit left
    assert [row["amount"] for row in manager.debts()] == [2]


def test_each_occurrence_is_fulfilled_by_at_most_one_bill(manager):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    bill("10")
    bill("10", 10)  # a second, unrelated charge in the same month
    debts = manager.debts()
    assert len(debts) == 1
    assert len(debts[0]["expense_ids"]) == 1       # one bill stays a plain bill
    assert len(debts[0]["recurring_occurrence_ids"]) == 1  # the other fulfils the occurrence
    assert debts[0]["amount"] in (17, 17.0)         # 12 + 5 whichever bill matched first


@pytest.mark.parametrize("provider,month", [("Other Co", "10"), ("StreamCo", "11")])
def test_other_provider_or_month_does_not_match(manager, provider, month):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    bill(month, provider=provider)
    assert manager.debts()[0]["amount"] == 24  # both remain separate obligations


def test_matched_bill_reports_occurrence_state_and_cannot_be_toggled_twice(manager):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    created = bill("10")
    state = manager._expense_reimbursement_state(
        next(x for x in manager.expenses if x["id"] == created["id"])
    )
    assert state["linked_recurring_occurrence_id"] == "streaming@2026-10-01"
    assert state["can_toggle"] is False
    snapshot = manager.snapshot()["recurring_occurrences"][0]
    assert snapshot["linked_bill_id"] == created["id"]


def test_flag_survives_reload_and_update_without_the_flag_keeps_it(manager):
    alice, bob, occurrence, bill = prepare(manager)
    run(manager._save())
    run(manager.async_load())
    assert manager.recurring_expenses[0]["match_provider_bills"] is True
    rule = manager.recurring_expenses[0]
    run(manager.async_update_recurring(
        "streaming", name=rule["name"], kind=rule["kind"], amount=rule["amount"],
        interval_months=1, start_date=rule["start_date"], provider="StreamCo",
        payer_id=alice, split=rule["split"],
    ))
    assert manager.recurring_expenses[0]["match_provider_bills"] is True
    run(manager.async_update_recurring(
        "streaming", name=rule["name"], kind=rule["kind"], amount=rule["amount"],
        interval_months=1, start_date=rule["start_date"], provider="StreamCo",
        payer_id=alice, split=rule["split"], match_provider_bills=False,
    ))
    assert manager.recurring_expenses[0]["match_provider_bills"] is False
