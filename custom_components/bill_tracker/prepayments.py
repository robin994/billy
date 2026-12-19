"""Deterministic, side-effect-free allocation of prepaid payer reimbursements."""
from __future__ import annotations

from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP


def share_cents(amount: object, percentage: object) -> int:
    """Round one payer's proportional share only once, to integer cents."""
    value = Decimal(str(amount)) * Decimal(str(percentage))
    # Match the debt engine's minimum positive share threshold.
    if value / 100 <= Decimal("0.009"):
        return 0
    return max(0, int(value.quantize(Decimal("1"), rounding=ROUND_HALF_UP)))


def paid_cents(amount: object) -> int:
    return max(0, int((Decimal(str(amount)) * 100).quantize(
        Decimal("1"), rounding=ROUND_HALF_UP,
    )))


def project_prepayments(prepayments, occurrences, recurring_rules, settlements):
    """Project credits onto due recurring shares after recorded reimbursements.

    The transfer itself is the durable fact. Allocations are derived, not posted
    during a read or midnight sync, so reloads and repeated snapshots never
    consume the same credit twice. Old non-itemized reimbursements reserve their
    linked occurrences rather than guessing how much of each was paid.
    """
    rules = {str(rule.get("id")): rule for rule in recurring_rules}
    paid = defaultdict(int)
    legacy_paid = set()
    for settlement in settlements:
        source = str(settlement.get("from_payer_id") or "")
        target = str(settlement.get("to_payer_id") or "")
        lines = settlement.get("line_items") or []
        if lines:
            for line in lines:
                if line.get("kind") == "recurring" and line.get("id"):
                    paid[(source, target, str(line["id"]))] += paid_cents(
                        line.get("amount", 0),
                    )
        else:
            for occurrence_id in settlement.get("recurring_occurrence_ids", []):
                legacy_paid.add((source, target, str(occurrence_id)))

    eligible = defaultdict(list)
    ordered = sorted(occurrences, key=lambda row: (
        str(row.get("due_date") or ""), str(row.get("id") or ""),
    ))
    for occurrence in ordered:
        if occurrence.get("reimbursement_manual_done"):
            continue
        rule_id = str(occurrence.get("recurring_id") or "")
        rule = rules.get(rule_id)
        if rule is None:
            continue
        occurrence_id = str(occurrence.get("id") or "")
        creditor = str(occurrence.get("payer_id") or "")
        if not occurrence_id or not creditor:
            continue
        for part in occurrence.get("split", []):
            debtor = str(part.get("payer_id") or "")
            if not debtor or debtor == creditor:
                continue
            key = (debtor, creditor, occurrence_id)
            if key in legacy_paid:
                continue
            gross = share_cents(occurrence.get("amount", 0), part.get("percentage", 0))
            due = max(0, gross - paid[key])
            if due:
                scope = (debtor, creditor, rule_id, str(rule.get("house_id") or ""))
                eligible[scope].append([occurrence_id, due, str(occurrence.get("due_date") or "")])

    allocations = defaultdict(int)
    credits = []
    # Python's stable sort retains insertion order for same-second transfers.
    for entry in sorted(prepayments, key=lambda row: str(row.get("created_at") or "")):
        amount = int(entry.get("amount_cents", 0))
        remaining = amount
        scope = (
            str(entry.get("from_payer_id") or ""),
            str(entry.get("to_payer_id") or ""),
            str(entry.get("recurring_id") or ""),
            str(entry.get("house_id") or ""),
        )
        applied_items = []
        for obligation in eligible.get(scope, []):
            if remaining <= 0:
                break
            applied = min(remaining, obligation[1])
            if not applied:
                continue
            remaining -= applied
            obligation[1] -= applied
            allocations[(scope[0], scope[1], obligation[0])] += applied
            applied_items.append({
                "kind": "recurring", "id": obligation[0],
                "date": obligation[2], "house_id": scope[3],
                "amount": applied / 100,
            })
        rule = rules.get(scope[2]) or {}
        credits.append({
            **entry,
            "recurring_name": str(rule.get("name") or ""),
            "amount": amount / 100,
            "used_amount": (amount - remaining) / 100,
            "remaining_amount": remaining / 100,
            "items": applied_items,
        })
    return credits, dict(allocations)
