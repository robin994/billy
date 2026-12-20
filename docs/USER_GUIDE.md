# Billy — User guide

Detailed setup and usage for provider bills, recurring expenses, reimbursements, IMAP parsing, community parsers and Lovelace widgets. For a quick introduction see the [README](../README.md).

## What Billy can do

- Track provider bills manually or import them automatically from email.
- Track subscriptions, mortgages, installment plans and other recurring expenses independently from provider invoices.
- Forecast future costs and normalize non-monthly bills into monthly-equivalent spending.
- Split bills between multiple payers and track reimbursements separately from provider payment status.
- Open the configured PayPal.Me, Revolut, Venmo or Cash App reimbursement link for each payer.
- Install declarative parsers from the community `billy-parser` catalog.
- Create and test local custom parsers directly from Billy.
- Share a custom parser with the community as Experimental without uploading the original invoice, email or PDF.
- Use Billy either as the full `/billy` sidebar application or through compact Lovelace dashboard widgets.

## PDF archive maintenance

Administrators can open **Settings → Bill types → Tidy up PDF archive** to
preview archive maintenance. Billy identifies PDFs whose folder no longer
matches the bill's year, month or type, unreferenced Billy-named PDFs, missing
PDFs and conflicts. No files are changed during preview. Applying requires
confirmation and a matching preview revision; only administrators can use the
underlying WebSocket command.

Misfiled PDFs are moved to their current category/year/month folder and bill
references are updated. Unreferenced PDFs are moved to a `trash` directory
within the relevant archive root, **not permanently deleted**. Missing PDFs
are reported but cannot be recreated. Files that do not match Billy's archive
layout and filename pattern are left untouched. Administrators should review
the preview and maintain their own media backups before applying changes.

Default bill type names follow Home Assistant's language, but a custom or
renamed bill type retains the exact name chosen by the user.

## Manage several homes with Houses

Go to **Settings / Impostazioni → Houses / Case** to add or rename houses,
select a default house, and remove unused houses. Billy creates one default
house for existing installations and assigns existing bills and recurring
expenses to it without changing their amounts or payment status.

In **Bills / Bollette**, choose a house in the toolbar to see just its bills
or **All houses / Tutte le case**. In the bill editor, select the house
associated with that invoice. **Recurring → Expenses** similarly supports
house assignment for subscriptions, mortgages and other recurring costs.

The Bills toolbar also filters by **billing month** (including **Current
month** and **All months**) and by paid/unpaid status. Your selected status,
month, year, house, category and reimbursement filters are remembered in this
browser for the current Home Assistant user. Choose **All months** to return
to the full history; search text is not saved.

**Overview / Dashboard** also has a House selector: **All houses** uses
the existing combined totals, while an individual house shows only its
bills, recurring charges, historical spending and forecasts. The common
bank accounts, income, parsers and Home Assistant user accounts are *not*
split into separate houses or duplicated. House views exclude global income
from their scoped KPIs rather than misrepresenting it as belonging to a house.
In **Settings → Bill types**, each type can create independent automatic
unpaid-bill reminders for each House. Enable the schedule for a house and
choose its own creation day, due day, amount mode (last/forecast/fixed),
optional provider and contract. Existing single-house rules keep their
original association. No extra bill types or Home Assistant users are needed.

This is **one shared Billy workspace**, not financial data segregation by
legal entity or per-user authorization. Houses do not enforce privacy,
access permissions or legal compliance. For independent regulated records,
use genuinely separated environments and appropriate access controls.

## Accounts, income and recurring plans

The main **Accounts / Conti** tab shows balances, internal transfers and
dated manual corrections. Select an account card to see the paid bills and
recorded recurring payments from that account, with buttons opening their
existing editors. Recurring payments already recorded as bills are not
duplicated. The card also filters outgoing movements; alternatively choose
an account and direction (incoming, outgoing or both) in the history controls.
The **Record a transfer** button moves money between two manually tracked
accounts. Transfers and manual balance corrections are displayed separately
from the account's paid bill and recurring-payment history.

Account creation, editing, deletion and default-account selection are in
**Settings / Impostazioni → Accounts / Conti**. Accounts require a payer owner,
which can be configured under **Settings → Payers**. Billy does not access
bank accounts or import bank transactions.

To reconcile an untracked bank operation, use **Edit current balance / Modifica
saldo attuale** on the account in Settings. Enter the actual balance and an
optional reason. Billy saves the difference as **manual income** or **manual
expense**, visible in the account movement history, without rewriting the
opening balance or older records. Corrections affect account cash balances
but not bill-based spending statistics or confirmed income reports.

**Income / Entrate** is for actual and expected individual receipts. Use
**Recurring / Ricorrenti → Expenses / Spese** for recurring costs and
**Recurring / Ricorrenti → Income / Entrate** for recurring income plans.
Recurring income estimates remain distinct from expenses and only confirmed
receipts count as actual income.

See [Income, accounts and document archive](INCOME_AND_DOCUMENT_ARCHIVE.md)
for details and accounting rules.

## Recurring expenses

The **Ricorrenti / Recurring → Expenses / Spese** section tracks predictable costs that normally do not arrive as a monthly invoice email: subscriptions, mortgages, installment plans and other fixed recurring charges. Each rule can define an amount, cadence (monthly, every 2/3/4/6 months or yearly), activation date, optional expiration/renewal date, automatic renewal, provider/contract metadata and notes.

For **Installment plan** or a **fixed-term mortgage**, enter the *regular
installment amount* under **Amount**, the total number of installments, and
optionally the **Total to repay**. Billy calculates the last due date and,
when the total is provided, a different final installment to make the sum
exact in cents. For example, a total of EUR 10,520.09 with 21 monthly
installments of EUR 500.00 starting on February 1, 2026 yields 20
installments of EUR 500.00 followed by EUR 520.09 on October 1, 2027.
Renewal controls are not applicable to fixed-term plans.

For a fixed-term plan with a total, **Still to pay** is the total less
**confirmed** installment payments, even if those payments were late or
retroactive. A mortgage's outstanding *principal*, as distinct from
scheduled principal plus interest and other charges, is **not** calculated.
Existing recurring plans with no total retain their legacy calendar-based
estimated number and value of installments remaining. Recurring rules can
be paused, resumed, edited or deleted without creating fake provider invoices
in bill history.

Recurring charges are included in the regular **forecast** on their exact due months. The normalized forecast also includes their monthly-equivalent cost, so an annual subscription contributes `amount / 12` to the normalized monthly planning view. Overview now shows recurring monthly equivalent, charges due next month, active recurring count and remaining installment commitment.

Provider bills and recurring rules remain separate concepts: a recurring rule predicts a cost; it does not mark a provider invoice as paid and it is not an email-parser result.

### Advance reimbursements for recurring expenses (0.24.0)

When someone has already transferred money for future shares of a recurring
expense, open **Overview → User reimbursements → Record advance payment**.
Choose the recurring expense, the person who sent the advance, the amount
received, and an optional note. The recipient is the payer configured on that
recurring expense. Billy accepts the advance even if the next reimbursement
does not exist yet.

The available credit is linked to that specific recurring expense, payer pair
and house, **not** to unrelated bills. Each eligible due occurrence consumes
credit automatically, oldest first; if the next share exceeds the remaining
credit, only the uncovered difference appears as a debt. Changes in future
monthly amounts are handled from the actual amount of each generated occurrence.
Reopening the dashboard or restarting Home Assistant does not apply the credit
twice.

Overview and the **Balances** Lovelace card show outstanding credit separately
from amounts still due. **Reimbursement history** contains the original advance,
the shares it covered, and an **Undo** action. Undoing restores any uncovered
reimbursement obligations while keeping provider-bill payment statuses intact.
Credit transfers do not automatically post bank-account movements. To remove a
recurring rule carrying an advance, undo its advance first.

### Matching provider bills with a recurring expense

By default, provider bills and recurring rules are separate: if the same
payment exists both as an imported bill and as a recurring occurrence, each one
creates its own reimbursement obligation. For a shared subscription that is
also imported from email or CSV, enable **Match bills from the same provider**
on the recurring expense.

When enabled, a real bill is matched with one occurrence of that rule when:

- the bill provider equals the recurring **Provider** (or, if that is empty,
  the recurring **Name**), ignoring case;
- the bill month (due date, otherwise the month the bill is filed under) equals
  the occurrence due month; and
- the houses are compatible.

The matched occurrence then uses the **actual** bill amount, payer and split,
and the bill no longer creates a second obligation. Prepaid credit for the
recurring expense therefore applies to the matched bill, and a price change is
handled automatically. Each occurrence is matched with at most one bill (the
oldest created); additional bills in the same month stay normal bills. Bills
only match occurrences that already exist (an occurrence is created on its due
date), so set the recurring start date and reimbursement tracking accordingly.
Settle or mark reimbursements from the recurring occurrence; the bill shows the
same status and cannot be toggled on its own. If a bill was already settled or
marked done before it was matched, that carries over to its occurrence, so
nothing is paid twice and prepaid credit is not consumed again; unticking the
occurrence clears the mark on both. Until a bill is matched it is a normal bill:
prepaid credit does not apply to it yet.

Paying the provider never moves a match. Editing the provider, due date, month
or house, or turning the setting off, evaluates it again, while recorded
reimbursements stay where they were recorded.

The setting only affects reimbursements. Forecasts and cash-flow totals are
not changed by it.

### Default cost allocation by bill type

Open **Settings → Bill types**, then create or edit a bill type. The default
cost allocation is equal across active payers (50/50 for two, 100% for one).
Enable **Customize percentages** to set a different allocation totaling 100%,
such as 100/0 or 70/30. The default payer is still the person who actually
pays the invoice, independently of who bears the cost.

New bills, automatic placeholders and imports without a parser-specific
allocation use the selected bill type's percentages. In **Recurring →
Expenses**, the optional bill type also prefills the payer and allocation,
without replacing the recurring kind (subscription, mortgage, installment or
other recurring cost). Individual bills and recurring rules can override the
suggested percentages. Changing a bill type does not rewrite existing bills,
recurring rules, payment history or reimbursements. To change an existing
rule, edit its own percentages. Disable customization to return to equal
shares. Global payer weights remain available to existing parser settings.

### Record historical or current recurring payments

Under **Recurring / Ricorrenti → Expenses / Spese**, choose **Payments** on
any mortgage, installment plan, subscription or recurring expense. Billy shows
the individual scheduled installments, including past due dates, with an
independent **Paid / Not confirmed** status. A scheduled installment is *not*
proof that money left an account.

Choose **Record payment** on an installment and enter its **actual payment
date**, **actual amount**, **debited account** (if configured) and optional
note. You can also **Edit payment** or **Undo payment** without changing the
recurring rule or reimbursements between household members. The next three
months of upcoming installments are also shown, and can be **paid in advance**
with an actual payment date of today or earlier. The due date remains unchanged.
Future *payment* dates are never accepted.

Confirmed payments affect the account balance and historical spending **on
the actual payment date**, even if the installment was due in an earlier
month. Scheduled but unconfirmed installments remain forecasts. If the same
payment is already registered as a **paid Bill in Billy**, use **Already
recorded as a paid Bill** to mark the installment paid without adding the
expense twice; check this against your financial records before selecting it.
Accounts have dated opening balances: a historical payment cannot be posted
to an account opened after that payment's date.

For historical mortgage payments, verify the rule's **activation date** first:
the first scheduled installment must be correct. Editing the recurrence in a
way that would orphan existing confirmed payments is blocked. The loan's
outstanding principal is **not** automatically amortized; Billy tracks
installment payments and account cash outflows, not principal-versus-interest
allocations. Do not use transfers between your own accounts as a substitute
for mortgage payments: transfers do not create expenses.

If changing the **First charge date** or payment frequency would invalidate an
already recorded installment, Billy explains that the affected payments must
be undone or corrected first. This avoids silently changing confirmed cash
history. Schedule changes that preserve all confirmed installments remain
possible.

In **Overview → Unpaid this month**, scheduled recurring charges are included
from the first day of their due month alongside unpaid bills. Future charges
are labeled upcoming, while confirmed recurring payments (including early
payments) are excluded from the list.

**Reconciliation:** if you previously recorded mortgage installments as
ordinary paid Bills, use the already-recorded checkbox to avoid counting the
same cash outflow again. If you previously used a negative-opening-balance
account and internal transfers as a workaround, make a backup, verify actual
balances against statements, then manually reconcile/remove the fictitious
transfers and correct opening snapshots as appropriate. Billy will **not**
delete or reinterpret those earlier records automatically.

For provider invoices that need a paid/unpaid monthly checklist, enable **Create an unpaid bill each period** in **Settings → Bill types**. See [Monthly bill checklist](docs/BILL_PLACEHOLDERS.md).

## Spending totals per bill type

In **Bills**, the **Spending by bill type** report lets you select a bill
category (such as Groceries) and optionally set **Paid from** and **Paid
through** dates. Billy shows the sum and count of confirmed paid bills in that
period. Dates are inclusive and use the actual *payment date*, not the bill's
billing month or due date; unpaid bills are excluded. The report respects the
selected House but is independent from the main Bills list filters. Recurring
payments are excluded because they are tracked separately from bill types.

## Split and reimbursements for recurring expenses

Recurring charges use the same payer/split model as normal bills. A recurring rule stores its usual payer and split percentages; when a charge becomes due, Billy materializes a lightweight occurrence containing the amount and payer/split snapshot. That occurrence participates in **Rimborsi tra utenti / User reimbursements** and in PayPal quick-pay exactly like a split bill, but it is not inserted into provider-bill history.

Each due recurring occurrence has its own reimbursement status and can be marked reimbursed/pending from **Billy → Ricorrenti → Gestisci rimborsi**. Reimbursements confirmed from Overview are stored in the shared reimbursement history and cannot be overridden by the quick checkbox until the recorded reimbursement is undone.

To avoid accidental historical debt, adding or migrating a long-running subscription/mortgage starts reimbursement tracking from its latest due charge, not from the original activation date. Future due occurrences are materialized daily at Home Assistant local midnight. Pausing a recurring rule stops new occurrences; resuming starts again from the next real charge without backfilling the paused gap.

## Parser authoring in Billy

The **Parser** tab can create a new local custom parser, edit it, validate/test it against optional email metadata, export it and share it with the community. No invoice PDF, email body or attachment is uploaded by the community publish action.

## Automatic bill parsing

Billy can listen to one or more Home Assistant IMAP sources and automatically detect supported provider emails. The parser runtime is deliberately declarative: community parsers are YAML definitions, not executable Python, JavaScript or shell code.

The high-level flow is:

```text
Provider email arrives
        ↓
Home Assistant IMAP emits metadata
        ↓
Billy prefilters parsers by sender / subject
        ↓
Only potentially matching messages are fetched
        ↓
Email body and required attachments are extracted
        ↓
Parser detection rules calculate a score
        ↓
Fields are extracted from email and/or PDF text
        ↓
Cross-source verification and deduplication
        ↓
Review or automatic import, depending on configuration
```

### Privacy-first fetching

Billy first evaluates inexpensive metadata such as sender, subject and attachment information. The complete message is fetched only when at least one installed parser passes its prefilter. Parsers can then use the email body and selected attachments.

PDF attachments are processed as text documents. Billy does not currently perform OCR, so scanned image-only PDFs may require a future OCR-capable extractor or a parser that can rely on the email body instead.

## Connecting your email

Billy does **not** store your mailbox password and does not create its own mail account connection. It uses Home Assistant's existing **IMAP integration**.

1. In Home Assistant, add and configure the **IMAP** integration for the mailbox that receives your bills.
2. Verify that Home Assistant receives messages from that account correctly.
3. Open **Billy → Settings → Automatic parsing / IMAP sources**.
4. Select one or more IMAP entries that Billy is allowed to use.
5. Open **Billy → Parser**, refresh the catalog and install the parsers for your providers.
6. Configure each installed parser with the Billy bill type it should import into and choose whether automatic import is enabled.

Billy can use multiple IMAP integrations at the same time, which is useful when household bills arrive on different mailboxes.

The parser source configuration stores only the selected Home Assistant IMAP entry IDs. Mail credentials continue to be managed by Home Assistant.

### Importing a deleted bill again

If you delete a bill that was imported from email, you can bring it back in two
ways: forward the invoice email again to a monitored mailbox, or open **Bills →
Imported bills you later deleted** and select **Import again** (the original
email must still be in the folder watched by the IMAP integration). Either way the bill waits for your review,
even if the parser imports automatically. The original email being delivered
again, for example after a restart, stays ignored.

## Automations on processed emails

Billy fires the `bill_tracker_email_processed` event on the Home Assistant event bus when it has finished handling an IMAP message, so an automation can mark or file the email only after Billy is done with it.

| Field | Content |
| --- | --- |
| `entry_id` | IMAP integration entry that received the message |
| `uid` | IMAP UID of the message |
| `sender`, `subject` | Message metadata |
| `outcome` | `pending`, `imported`, `rejected`, `duplicate`, `ignored` or `error` |
| `detail` | Human-readable explanation, in English |
| `parser_id` | Parser involved; empty when none is known |
| `at` | Time of the event |
| `import_id` | Billy import queue entry, only when there is one |
| `expense_id` | Imported bill, only when there is one |

An automatic import fires a single `imported` event, after the PDF archive step when archiving is enabled. A candidate awaiting review fires `pending`, followed by a second event when you approve it (`imported`, or `error` if the import fails) or reject it (`rejected`).

The event also fires for messages Billy does nothing with (`ignored`), so always filter on `outcome`. This example marks an email as read once its bill has been imported:

```yaml
alias: Billy - mark imported bill emails as read
mode: queued
triggers:
  - trigger: event
    event_type: bill_tracker_email_processed
    event_data:
      outcome: imported
actions:
  - action: imap.seen
    data:
      entry: "{{ trigger.event.data.entry_id }}"
      uid: "{{ trigger.event.data.uid }}"
```

> **Warning — moving emails:** Billy fetches the message again by its UID when you approve a candidate (to archive the PDF) or retry a failed or rejected import. If `imap.move` has moved a message whose candidate is still `pending`, Billy can no longer retrieve the PDF from the email: the bill is still imported, but without its attachment. Use `imap.move` only on `imported` events, not on `pending`, `error`, `rejected` or `duplicate` ones (a duplicate can refer to a candidate still awaiting review).

## The community parser catalog

Official/community parsers live in the separate [`billy-parser`](https://github.com/robin994/billy-parser) repository. Billy uses the scalable Catalog v2 layout:

```text
catalog/
  index.json
  it.json
  fr.json
  ...

parsers/
  <country>/<provider>/<type>.yaml
```

Billy downloads `catalog/index.json` and the country catalog shards listed there, so providers from all catalog countries can be discovered. Individual parser YAML files are downloaded only when installed or updated.

The catalog refreshes automatically every day at **00:00 Home Assistant local time**. Installed parsers are never silently replaced just because the remote catalog changed.

### Parser lifecycle

The parser lifecycle is community-driven:

```text
Local custom parser
        ↓
Share with community
        ↓
Automatic repository validation
        ↓
Experimental
        ↓
Users install and test it
        ↓
Community feedback
        ↓
Verified
```

Lifecycle values are:

- **Experimental** — newly published parser that still needs community validation.
- **Verified** — parser that reached the automatic community verification threshold.
- **Outdated** — parser that is no longer recommended, usually because the provider format changed or a replacement exists.

No maintainer review is required for the normal Experimental → Verified path. The `billy-parser` automation validates submissions, records feedback and regenerates the catalog.

### Sharing a parser

From a locally saved custom parser, click **Share with community / Condividi con la community**. Billy opens a machine-readable GitHub submission containing parser metadata and the YAML definition.

Billy does **not** attach:

- the original bill PDF;
- the email body;
- customer names or addresses;
- bill amounts from the source message;
- mailbox credentials.

The repository automation validates the submission and, when valid, publishes it as `experimental`.

### Community feedback

Installed Experimental parsers can be rated from Billy as:

- **Working**;
- **Partial**;
- **Failed**.

Feedback is tied to a specific parser version. Billy generates a persistent random local community identifier and sends only a SHA-256 fingerprint scoped to `parser_id + version`, allowing duplicate votes to be avoided without sending the original local identifier or bill contents.

When a new parser version is published, its feedback starts from zero. Votes for an older version are not inherited by the new one.

## Lovelace dashboard widgets

Billy ships eight supported dashboard widgets alongside the `/billy` sidebar application. They share the Billy WebSocket backend rather than duplicating business logic.

The widget pack is registered automatically via `/bill_tracker/billy-lovelace.js?v=0.23.0-r1`. No manual resource URLs are required for a storage-mode installation. Existing legacy cards remain compatible via the separately registered `/bill_tracker/bill-tracker-card.js?v=0.23.0-r1` host until Billy 1.0.0.

Available cards:

| Card          | Lovelace type                     | Purpose                                                                                        |
| ------------- | --------------------------------- | ---------------------------------------------------------------------------------------------- |
| Summary       | `custom:billy-summary-card`       | Current month, outstanding bills, next month, yearly total, recurring costs and reimbursements |
| Spending      | `custom:billy-spending-card`      | Historical spending plus recurring costs and forecast                                          |
| Breakdown     | `custom:billy-breakdown-card`     | Ranked bill-type / recurring-cost breakdown                                                    |
| Upcoming      | `custom:billy-upcoming-card`      | Upcoming unpaid bills, forecasts and recurring charges                                         |
| Recurring     | `custom:billy-recurring-card`     | Active subscriptions, mortgages, installments and next due dates                               |
| Balances      | `custom:billy-balances-card`      | User-to-user reimbursements and PayPal quick-pay links                                         |
| Cash balance  | `custom:billy-cashflow-card`      | Projected month-end balances per account and household total                                   |
| Parser status | `custom:billy-parser-status-card` | Installed parsers, Experimental parsers, updates and errors                                    |

All cards are registered in `window.customCards`, so they are available from the Home Assistant Lovelace card picker as well as through YAML configuration.

### Summary widget

```yaml
type: custom:billy-summary-card
title: Billy
```

### Spending chart

```yaml
type: custom:billy-spending-card
title: Spending
months: 12
forecast_months: 3
show_recurring: true
```

### Expense breakdown

```yaml
type: custom:billy-breakdown-card
title: This month
limit: 8
show_recurring: true
```

### Upcoming expenses

```yaml
type: custom:billy-upcoming-card
title: Upcoming expenses
days: 90
limit: 8
forecast_months: 3
columns: full
```

To show only the current month's unpaid bill checklist, including overdue entries and entries without a due date:

```yaml
type: custom:billy-upcoming-card
title: Bills to pay this month
filter: unpaid_this_month
limit: 20
```

On a Home Assistant Sections dashboard, `columns: full` makes the Upcoming card
occupy the full section width so longer invoice names can use two lines. Other
widgets default to six columns; their height follows their contents. To align
Recurring and Reimbursements cards side by side at an identical height, set
`rows: 3` on both cards (adjust as needed for the number of displayed items).
These optional `columns` and `rows` settings are widget defaults for Sections;
Home Assistant's own dashboard editor can also override the grid dimensions.

## Recurring expenses

```yaml
type: custom:billy-recurring-card
title: Recurring
limit: 8
active_only: true
```

### Reimbursements / balances

```yaml
type: custom:billy-balances-card
title: Reimbursements
limit: 6
show_paypal: true
```

### Cash balance projection

```yaml
type: custom:billy-cashflow-card
title: Cash balance projection
months: 12
accounts: all
show_total: true
threshold: 500
rows: 5
```

`months` is 1–24, including the current month as the first point. `accounts` accepts `all` or a list of account IDs (available in the account sensor attributes). `show_total` displays the household total independently of the selected accounts. `threshold` is an optional horizontal balance reference, and `rows` uses the normal Sections dashboard sizing.

The Overview displays the same household-wide projection even when filtering bills by house. It starts from the actual current ledger and includes unpaid real bills (overdue bills in the current month), estimated future bills, outstanding recurring payments, expected income and pending recurring transfers. Provisional bills do not contribute to estimates. Unassigned movements and estimated bills use the default account. In the recurring expense editor you can select a specific debit account for its forecasts and future automatic payments; existing paid installments retain their original accounts. Past unreceived income and past recurring expenses are not assumed to be collected or paid; pending transfer occurrences are carried into the current month. The forecast is an estimate, not a bank balance or an intra-month minimum.

Home Assistant exposes `sensor.billy_liquidity_total` and one monetary sensor per account. The state is the current balance, and the attributes include `projection` (12 monthly points with `month`, `balance`, `income`, `expenses`, `transfers_net`), `min_projected_balance`, and `min_projected_month`. Account sensors also expose `account_id`. The large projection attribute is excluded from Recorder; minimum attributes remain available for automations. With no accounts configured, the total sensor is unavailable.

### Parser status

```yaml
type: custom:billy-parser-status-card
title: Billy Parser
```

### Example Billy dashboard

```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:billy-summary-card

  - type: custom:billy-parser-status-card

  - type: custom:billy-spending-card
    months: 12
    forecast_months: 3
    show_recurring: true

  - type: custom:billy-breakdown-card
    limit: 8
    show_recurring: true

  - type: custom:billy-upcoming-card
    days: 90
    limit: 8

  - type: custom:billy-recurring-card
    limit: 8

  - type: custom:billy-balances-card
    show_paypal: true
```

## Main sidebar areas

- **Panoramica / Overview** — full-width dashboard, forecasts, reimbursements and recurring commitments.
- **Bollette / Bills** — complete provider-bill history with manual CRUD, payment status and user-reimbursement status.
- **Ricorrenti / Recurring** — subscriptions, mortgages, installments and predictable scheduled costs.
- **Parser** — country-sharded community catalog, local parser authoring, testing, sharing and Experimental feedback.
- **Impostazioni / Settings** — bill types, payers, IMAP sources, system status and developer/support links.

In Billy 0.15.1 and later, the widget resource is `/bill_tracker/billy-lovelace.js` with a version query parameter. The historical `/bill_tracker/bill-tracker-card.js` endpoint continues to serve only the deprecated legacy card.
