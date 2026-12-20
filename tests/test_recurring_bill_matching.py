"""Opt-in matching of provider bills with recurring occurrences.

When a recurring rule sets ``match_provider_bills`` a real bill from the same
provider and month fulfils the occurrence: reimbursements are computed once,
from the actual bill, and prepaid credit scoped to the rule applies to it.
"""
from __future__ import annotations

from datetime import timedelta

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


def settle_bill(manager, bob, alice, bill_id, amount):
    return run(manager.async_add_settlement(
        from_payer_id=bob, to_payer_id=alice, amount=amount,
        line_items=[{"kind": "expense", "id": bill_id, "amount": amount}],
    ))


def test_bill_settled_before_its_occurrence_exists_is_not_paid_twice(manager):
    """Review #1: advance, bill arrives first, Bob settles it, then the occurrence appears."""
    alice, bob, occurrence, bill = prepare(manager)
    run(manager.async_add_prepayment(
        from_payer_id=bob, to_payer_id=alice, recurring_id="streaming", amount=12, note="advance",
    ))
    created = bill("10")  # no occurrence yet: still a plain bill
    assert manager.debts()[0]["amount"] == 12
    settle_bill(manager, bob, alice, created["id"], 12)
    assert manager.debts() == []

    manager.recurring_occurrences.append(occurrence("10"))  # now it materializes and matches

    # The settlement follows the bill to its occurrence, so the advance is not consumed.
    assert manager.debts() == []
    credit = manager.prepaid_credits()[0]
    assert credit["remaining_amount"] == 12 and credit["used_amount"] == 0
    occurrence_state = manager.snapshot()["recurring_occurrences"][0]
    assert occurrence_state["reimbursement_status"] == "done"
    # And the bill stays settled instead of going back to pending.
    bill_state = next(x for x in manager.snapshot()["expenses"] if x["id"] == created["id"])
    assert bill_state["reimbursement_status"] == "done"
    # The unspent advance covers the next month.
    manager.recurring_occurrences.append(occurrence("11"))
    bill("11")
    assert manager.debts() == []
    assert manager.prepaid_credits()[0]["remaining_amount"] == 0


def test_bill_settled_before_matching_stays_settled_without_credit(manager):
    alice, bob, occurrence, bill = prepare(manager)
    created = bill("10")
    settle_bill(manager, bob, alice, created["id"], 12)
    manager.recurring_occurrences.append(occurrence("10"))
    assert manager.debts() == []
    state = next(x for x in manager.snapshot()["expenses"] if x["id"] == created["id"])
    assert state["reimbursement_status"] == "done"


def test_marking_done_before_matching_can_still_be_undone_from_the_occurrence(manager):
    """Review #2: done on the bill, then matched, then unticked on the occurrence."""
    alice, bob, occurrence, bill = prepare(manager)
    created = bill("10")
    run(manager.async_set_reimbursement_done(created["id"], True))
    manager.recurring_occurrences.append(occurrence("10"))
    assert manager.debts() == []
    assert manager.snapshot()["recurring_occurrences"][0]["reimbursement_status"] == "done"

    run(manager.async_set_recurring_reimbursement_done("streaming@2026-10-01", False))

    assert manager.snapshot()["recurring_occurrences"][0]["reimbursement_status"] == "pending"
    assert manager.debts()[0]["amount"] == 12
    bill_state = next(x for x in manager.snapshot()["expenses"] if x["id"] == created["id"])
    assert bill_state["reimbursement_status"] == "pending"
    # Ticking again works the other way round too.
    run(manager.async_set_recurring_reimbursement_done("streaming@2026-10-01", True))
    assert manager.debts() == []


def test_linked_bill_cannot_be_toggled_directly(manager):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    created = bill("10")
    with pytest.raises(ValueError):
        run(manager.async_set_reimbursement_done(created["id"], True))
    assert manager.debts()[0]["amount"] == 12
    assert not any(x.get("reimbursement_manual_done") for x in manager.expenses)


def test_recurring_dialog_shows_the_same_matched_data_as_the_snapshot(manager):
    """Review #3: the rule's dialog list uses the effective (matched) occurrences."""
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    created = bill("10", 30)
    snapshot = manager.snapshot()
    rule = snapshot["recurring_expenses"][0]
    dialog = rule["reimbursement_occurrences"][0]
    listed = snapshot["recurring_occurrences"][0]
    assert dialog["amount"] == listed["amount"] == 30
    assert dialog["linked_bill_id"] == created["id"]
    run(manager.async_set_recurring_reimbursement_done("streaming@2026-10-01", True))
    snapshot = manager.snapshot()
    assert snapshot["recurring_occurrences"][0]["reimbursement_status"] == "done"
    assert snapshot["recurring_expenses"][0]["reimbursement_occurrences"][0]["reimbursement_status"] == "done"


def test_matching_is_computed_once_per_snapshot(manager, monkeypatch):
    """Review #4: no per-bill recomputation of the whole matching."""
    alice, bob, occurrence, bill = prepare(manager)
    for month in ("10", "11", "12"):
        manager.recurring_occurrences.append(occurrence(month))
        bill(month)
    calls = []
    original = type(manager)._recurring_bill_matches

    def counting(self):
        calls.append(1)
        return original(self)

    monkeypatch.setattr(type(manager), "_recurring_bill_matches", counting)
    manager.snapshot()
    assert len(calls) == 1


@pytest.mark.parametrize("due_date", ["2026-10-28", None])
def test_paying_the_provider_later_keeps_a_settled_bill_settled(manager, due_date):
    alice, bob, occurrence, _bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    split = [{"payer_id": alice, "percentage": 50}, {"payer_id": bob, "percentage": 50}]
    created = run(manager.async_add(
        year=2026, month=10, category_id="electricity", category_name=None,
        amount=24, payer_id=alice, split=split, provider="StreamCo",
        paid=False, due_date=due_date,
    ))
    run(manager.async_add_settlement(
        from_payer_id=bob, to_payer_id=alice, amount=12,
        line_items=[{"kind": "recurring", "id": "streaming@2026-10-01", "amount": 12}],
    ))
    assert manager.debts() == []

    manager.clock.value += timedelta(days=25)  # the provider is paid in November
    run(manager.async_set_paid(created["id"], True))

    assert manager.expenses[0]["payment_date"].startswith("2026-11")
    assert manager.debts() == []
    assert manager.snapshot()["recurring_occurrences"][-1]["linked_bill_id"] == created["id"]


def test_turning_matching_off_counts_bill_and_occurrence_separately_again(manager):
    alice, bob, occurrence, bill = prepare(manager)
    manager.recurring_occurrences.append(occurrence("10"))
    created = bill("10")
    run(manager.async_add_settlement(
        from_payer_id=bob, to_payer_id=alice, amount=12,
        line_items=[{"kind": "recurring", "id": "streaming@2026-10-01", "amount": 12}],
    ))

    manager.recurring_expenses[0]["match_provider_bills"] = False

    debts = manager.debts()
    assert debts[0]["expense_ids"] == [created["id"]]  # the settlement stays on the occurrence
    assert debts[0]["amount"] == 12


@pytest.mark.parametrize("read", ["summary", "export_data", "export_recurring_data"])
def test_matching_is_computed_once_per_summary_and_export(manager, monkeypatch, read):
    alice, bob, occurrence, bill = prepare(manager)
    for month in ("10", "11", "12"):
        manager.recurring_occurrences.append(occurrence(month))
        bill(month)
    calls = []
    original = type(manager)._recurring_bill_matches

    def counting(self):
        calls.append(1)
        return original(self)

    monkeypatch.setattr(type(manager), "_recurring_bill_matches", counting)
    if read == "summary":
        manager.summary()
    else:
        getattr(manager, read)(file_format="csv")
    assert len(calls) == 1
