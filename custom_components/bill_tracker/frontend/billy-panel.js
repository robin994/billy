import './billy-parser-manager.js?v=0.25.0-r1'
import './billy-accounts.js?v=0.25.0-r1'
import { liquidityText, renderLiquidity } from './billy-cashflow.js?v=0.25.0-r1'
import { billyCategoryLabel } from './bill-tracker-i18n.js?v=0.25.0-r1'
import {
  BILLY_ERROR_TEXT,
  BILLY_PANEL_EXTRA_TEXT,
  BILLY_PLACEHOLDER_TEXT,
} from './billy-extra-i18n.js?v=0.25.0-r1'

const BILLY_PANEL_VERSION = '0.25.0'

const TEXT = {
  en: {
    dashboard: 'Overview',
    bills: 'Bills',
    recurring: 'Recurring',
    income: 'Income',
    accounts: 'Accounts',
    houses: 'Houses',
    house: 'House',
    allHouses: 'All houses',
    addHouse: 'Add house',
    editHouse: 'Edit house',
    houseName: 'House name',
    defaultHouse: 'Default house',
    setDefaultHouse: 'Make default',
    houseHelp: 'Group bills and recurring costs by property. Accounts, income and Home Assistant users are shared.',
    houseDeleteConfirm: 'Delete this empty house?',
    recurringExpenses: 'Recurring expenses',
    recurringIncome: 'Recurring income',
    recurringPayments: 'Payments',
    recurringPaymentsTitle: 'Installment payment history',
    recurringPaymentsHelp: 'Only confirmed payments affect actual spending and account balances. Historical due dates are not automatically treated as paid.',
    recurringRecordPayment: 'Record payment',
    recurringEditPayment: 'Edit payment',
    recurringUndoPayment: 'Undo payment',
    recurringPaymentUndoConfirm: 'Remove this confirmed payment and reverse its account entry?',
    recurringPaidInstallment: 'Paid',
    recurringUnpaidInstallment: 'Not confirmed',
    recurringFutureInstallment: 'Upcoming',
    recurringPaymentDate: 'Actual payment date',
    recurringPaymentAmount: 'Amount paid',
    recurringAccount: 'Debited account',
    recurringDefaultAccount: 'Default account',
    recurringNoAccount: 'No account configured',
    recurringPaymentNote: 'Payment note',
    recurringAlreadyRecorded: 'Already recorded as a paid Bill in Billy (avoid double counting)',
    recurringAlreadyRecordedHelp: 'Use this only if the same payment already exists as a paid Bill. Existing internal transfers are not payments and must be reconciled separately.',
    recurringPaymentOn: 'Paid on {date}',
    recurringNoPaymentsDue: 'No installments due yet.',
    recurringPageInfo: '{from}–{to} of {total} installments',
    recurringPrevious: 'Previous',
    recurringNext: 'Next',
    documentUrl: 'PDF document URL (optional)',
    cashAccount: 'Account for this payment',
    archiveAuto: 'Automatically archive invoice PDFs',
    archiveTidy: 'Tidy up PDF archive',
    archiveMoves: 'PDFs to move',
    archiveOrphans: 'Orphans to move to trash',
    archiveMissing: 'Missing PDFs (report only)',
    archiveConflicts: 'Conflicts',
    archiveTrashItem: 'Trash',
    archiveMissingItem: 'Missing',
    archiveConflictItem: 'Conflict',
    archiveApply: 'Apply these changes? Orphans are moved to trash, not deleted.',
    archiveTidied: 'Archive tidied: {moved} moved, {trashed} moved to trash.',
    incomeLoadFailed: 'Unable to load Billy Income: {error}',
    historyLoadFailed: 'Unable to load reimbursement history. Check the Billy update and reload the page.',
    invalidPdfResponse: 'Invalid PDF response',
    invalidPdfDocument: 'Invalid PDF document',
    pdfUploadIncomplete: 'PDF upload was not completed',
    emptyExport: 'Empty export',
    emptyBackup: 'Empty backup',
    archiveHelp: 'Downloads only from the approved source host. Local media or a Home Assistant-mounted network share.',
    archiveFolder: 'Folder inside Home Assistant media',
    archiveSourceHost: 'Approved download host (hostname:port)',
    reimbursementArchive: 'Reimbursement history',
    parsers: 'Parsers',
    settings: 'Settings',
    subtitle: 'Bills, forecasts and automatic parsing in one place.',
    currentMonth: 'This month',
    outstanding: 'Provider bills to pay',
    yearTotal: 'Paid this year',
    nextMonth: 'Next month estimate',
    pendingImports: 'To review',
    activeParsers: 'Installed parsers',
    parserUpdates: 'Parser updates',
    spendingTrend: 'Spending trend',
    last12Months: 'Last 12 months + forecast',
    chartFilter: 'Chart items',
    chartAllExpenses: 'All expenses',
    chartEnableAll: 'Enable all',
    chartDisableAll: 'Disable all',
    chartNoneSelected: 'No items selected',
    chartSelectedCount: '{count} selected',
    chartSpan: 'Month span',
    chartYear: 'Year',
    chartAllYears: 'Rolling period',
    chartView: 'View',
    chartStacked: 'Grouped',
    chartSeparate: 'Separate expenses',
    chartBillTypes: 'Bill types',
    chartRecurringExpenses: 'Recurring expenses',
    incomeLine: 'Show income line',
    incomeMonth: 'Income received this month',
    incomeExpected: 'Income still expected this month',
    chartRollingHelp: 'Last {months} months + forecast',
    chartYearHelp: 'January–December {year}',
    expectedRecurring: 'Expected recurring',
    categoryBreakdown: 'This month by bill type',
    dueThisMonth: 'Bills due this month',
    noBillsDueThisMonth: 'No unpaid bills are due this month.',
    upcomingBills: 'Upcoming bills',
    recentBills: 'Recent bills',
    viewBills: 'Manage bills',
    viewParsers: 'Open parsers',
    noData: 'No data available yet.',
    noUpcoming: 'No upcoming bills.',
    actual: 'Actual',
    forecast: 'Forecast',
    chartRecurring: 'Recurring expenses',
    paid: 'Provider paid',
    autopay: 'Automatically record payment on the due date',
    autopayJoint: 'Also mark joint-account reimbursement complete',
    matchProviderBills: 'Match bills from the same provider to this expense (reimbursements counted once)',
    unpaid: 'Provider unpaid',
    due: 'Due',
    reimbursements: 'User reimbursements',
    reimbursementsHelp:
      'Provider payment and user reimbursements are separate: a paid bill means the payer paid the provider; a reimbursement means another user paid back their share.',
    reimbursementDue: 'Reimbursement due',
    reimbursementHistory: 'Recent reimbursements',
    prepaidTitle: 'Prepaid reimbursement credit',
    prepaidHelp: 'Record money received before a recurring charge. Billy automatically applies it to future shares.',
    prepaidAdd: 'Record advance payment',
    prepaidRule: 'Recurring expense',
    prepaidFrom: 'Paid by',
    prepaidTo: 'Received by',
    prepaidAmount: 'Amount received',
    prepaidNote: 'Note (optional)',
    prepaidRemaining: 'Available credit',
    prepaidUsed: 'Applied',
    prepaidUndo: 'Undo advance',
    prepaidUndoConfirm: 'Undo this advance? Reimbursements it covered will become due again.',
    prepaidNoRules: 'Set up a shared recurring expense with a payer first.',
    confirmReimbursement: 'Confirm reimbursement',
    reimbursementDetails: 'View details',
    reimbursementDetailsTitle: 'Reimbursement details',
    reimbursementDetailsHelp:
      'Choose which items to reimburse now. Unselected items will remain pending for a later payment.',
    reimbursementSelected: 'Selected',
    reimbursementPaySelected: 'Pay selected with {method}',
    reimbursementConfirmSelected: 'Confirm selected',
    reimbursementNothingSelected: 'Select at least one item.',
    reimbursementBill: 'Bill',
    reimbursementRecurring: 'Recurring expense',
    reimbursementArchiveTitle: 'Reimbursement history',
    reimbursementArchiveHelp:
      'Review completed and pending reimbursements, when they were recorded and the items included in each transfer.',
    reimbursementArchiveAll: 'All reimbursements',
    reimbursementArchiveCompleted: 'Completed',
    reimbursementArchivePending: 'Pending',
    reimbursementArchiveAllPayers: 'All payers',
    reimbursementArchiveAllYears: 'All years',
    reimbursementArchiveCompletedCount: 'Completed reimbursements',
    reimbursementArchiveCompletedTotal: 'Reimbursed total',
    reimbursementArchivePendingTotal: 'Still pending',
    reimbursementArchiveNotDone: 'Not completed yet',
    reimbursementArchiveWhen: 'When',
    reimbursementArchiveStatus: 'Status',
    reimbursementArchiveItems: 'Items',
    reimbursementArchiveLegacyAmount:
      'This older reimbursement predates itemized amounts; the items are known but their individual reimbursed amount was not stored.',
    reimbursementArchiveDetailsUnavailable:
      'The original item details are no longer available.',
    reimbursementArchiveEmpty: 'No reimbursements match the selected filters.',
    reimbursementArchiveOpen: 'Open details',
    undoReimbursement: 'Undo',
    reimbursementsEven: 'No reimbursements are currently due.',
    payWithMethod: 'Pay with {method}',
    paymentNotConfigured: 'No payment method configured',
    billsTitle: 'All bills',
    billsSubtitle:
      'Complete history with provider-payment status, editing and manual entry.',
    pendingReviewTitle: 'Bills waiting for approval',
    pendingReviewHelp:
      'Review bills detected by parsers before adding them to Billy.',
    acceptImport: 'Accept',
    rejectImport: 'Reject',
    retryImport: 'Retry',
    deletedImportsTitle: 'Imported bills you later deleted',
    reimportBill: 'Import again',
    addImportManually: 'Add manually',
    failedImport: 'Import failed',
    unknownError: 'Unknown error',
    confidence: 'Confidence',
    invoiceNumber: 'Invoice',
    unknownProvider: 'Unknown provider',
    addBill: 'Add bill',
    exportData: 'Export',
    exportBillsTitle: 'Export bills',
    exportRecurringTitle: 'Export recurring expenses',
    exportFormat: 'Format',
    exportCurrentFilters:
      'Choose the date range and type. The current status filter is also applied.',
    exportFrom: 'From',
    exportTo: 'To',
    exportType: 'Type',
    exportDownload: 'Download export',
    exportFailed: 'Export failed: {error}',
    searchBills: 'Search bills…',
    sortBills: 'Sort bills',
    sortBillingMonth: 'Billing month (newest first)',
    sortDueDate: 'Due date (newest first)',
    sortPaymentDate: 'Payment date (newest first)',
    allTypes: 'All bill types',
    allStatuses: 'All statuses',
    allReimbursementStatuses: 'All reimbursements',
    allYears: 'All years',
    allBillingMonths: 'All months',
    currentBillingMonth: 'Current month',
    filterBillingMonth: 'Filter by billing month',
    providerPaid: 'Provider paid',
    providerUnpaid: 'Provider unpaid',
    providerScheduled: 'Scheduled payment',
    reimbursementPending: 'To reimburse',
    reimbursementDone: 'Reimbursed',
    reimbursementPartial: 'Partially reimbursed',
    reimbursementNone: 'No reimbursement',
    reimbursementStatus: 'User reimbursement',
    reimbursementToggleHelp:
      'Quickly mark all reimbursements for this bill as completed. Recorded reimbursements must be undone from reimbursement history.',
    billType: 'Bill type',
    billingMonth: 'Billing month',
    amount: 'Amount',
    provider: 'Provider',
    contract: 'Contract',
    payer: 'Payer',
    paymentStatus: 'Provider payment',
    paymentDate: 'Payment date',
    dueDate: 'Due date',
    excludeFromEstimates: 'Exclude from estimates',
    excludeFromEstimatesHelp:
      'Keep this item in history and tracking, but do not use it to calculate future bill forecasts.',
    excludedFromEstimates: 'Excluded from estimates',
    periodStart: 'Period start',
    periodEnd: 'Period end',
    exactPeriodStart: 'Exact period start',
    exactPeriodEnd: 'Exact period end',
    shortPeriod: 'Short period · {days} days',
    longPeriod: 'Long period · {days} days',
    consumption: 'Consumption',
    consumptionHelp:
      'Optional usage data for analysis and cost/usage trends. It does not affect how a bill is split between users.',
    note: 'Notes',
    split: 'Split between users',
    splitHelp:
      'Percentages define reimbursements between users and must total 100%.',
    noBills: 'No bills match these filters.',
    page: 'Page',
    previous: 'Previous',
    next: 'Next',
    editBill: 'Edit bill',
    deleteBillConfirm: 'Delete this bill?',
    saveBill: 'Save bill',
    recurringTitle: 'Recurring expenses',
    recurringSubtitle:
      'Subscriptions, mortgages, installments and other predictable charges that make forecasts more accurate.',
    addRecurring: 'Add recurring expense',
    searchRecurring: 'Search recurring expenses…',
    allRecurringKinds: 'All types',
    allRecurringStatuses: 'All statuses',
    recurringActive: 'Active',
    recurringInactive: 'Paused',
    recurringEnded: 'Ended',
    subscription: 'Subscription',
    mortgage: 'Mortgage',
    installment: 'Installment plan',
    recurringGeneric: 'Other recurring',
    activationDate: 'Activation / first charge',
    expirationDate: 'Expiration / renewal date',
    automaticRenewal: 'Automatic renewal',
    renewalEvery: 'Renewal every',
    installmentCount: 'Total installments',
    recurringTotalAmount: 'Total to repay (optional)',
    recurringRegularAmount: 'Regular installment amount',
    recurringPlanPreview: 'Installment preview',
    recurringPlanPreviewHint: 'Enter the total and number of installments to calculate the final payment.',
    recurringLastPayment: 'Final installment',
    recurringPlanInvalid: 'The total must exceed the sum of the preceding installments.',
    recurringPaidBalance: 'Still to pay (confirmed payments)',
    recurringScheduledBalance: 'Scheduled installments remaining',
    recurringFixedTermHelp: 'Installment plans stop after the specified number of payments. Renewal settings apply only to subscriptions and other renewable costs. Mortgages without a total-to-repay do not calculate the remaining principal.',
    houseBillSchedules: 'Automatic bills per house',
    houseBillScheduleHelp: 'Configure independent unpaid bill reminders for each house using the same bill type.',
    installmentCountHint:
      'For installment plans, the last due date is calculated from the number of installments.',
    nextCharge: 'Next charge',
    nextRenewal: 'Next renewal',
    monthlyEquivalent: 'Monthly equivalent',
    remainingInstallments: 'installments remaining',
    remainingCommitment: 'Remaining installments',
    pause: 'Pause',
    resume: 'Resume',
    deleteRecurringConfirm: 'Delete this recurring expense?',
    noRecurring: 'No recurring expenses match these filters.',
    recurringForecastHelp:
      'Recurring expenses are forecast rules. They do not mark a provider bill as paid and are not imported from email.',
    recurringSplitHelp:
      'Recurring charges use the same payer and split rules as bills. Each due charge creates its own user reimbursement.',
    recurringReimbursements: 'Recurring reimbursements',
    allRecurringReimbursements: 'All reimbursements',
    recurringToReimburse: 'To reimburse',
    recurringReimbursed: 'Reimbursed',
    recurringNoReimbursement: 'No reimbursement',
    manageRecurringReimbursements: 'Manage reimbursements',
    recurringOccurrenceTitle: 'Recurring charge reimbursements',
    recurringOccurrenceHelp:
      'Each due charge has an independent reimbursement state. Recorded reimbursements must be undone from Overview.',
    reimbursementItems: 'expense items',
    recurringOverview: 'Recurring commitments',
    recurringOverviewHelp:
      'Subscriptions, mortgages and installments are included in Billy forecasts even when no monthly email exists.',
    recurringMonthly: 'Monthly equivalent',
    recurringNextMonth: 'Due next month',
    recurringActiveCount: 'Active recurring',
    installmentsRemainingValue: 'Installments remaining',
    manageRecurring: 'Manage recurring',
    settingsTitle: 'Billy settings',
    settingsSubtitle:
      'Manage bill types, payers and automatic parsing without leaving Billy.',
    billTypes: 'Bill types',
    payers: 'Payers',
    sources: 'Email sources',
    rejectedImports: 'Rejected bills',
    rejectedImportsHelp:
      'Review parser bills you previously rejected. Restoring one runs the current parser again and returns it to the review queue if successful.',
    noRejectedImports: 'No rejected bills.',
    restoreRejected: 'Restore',
    rejectedAt: 'Rejected',
    restoreRejectedSuccess: 'Rejected bill restored to the review queue.',
    transfer: 'Import / Export',
    system: 'System',
    developer: 'Developer & support',
    addBillType: 'Add bill type',
    addPayer: 'Add payer',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    enabled: 'Enabled',
    disabled: 'Disabled',
    name: 'Name',
    interval: 'Billing interval',
    months: 'months',
    color: 'Color',
    consumptionUnit: 'Consumption unit',
    defaultProvider: 'Default provider',
    defaultContract: 'Default contract',
    defaultPayer: 'Default payer',
    none: 'None',
    share: 'Default share',
    paypal: 'PayPal.Me username',
    paymentMethods: 'Payment methods',
    preferredPaymentMethod: 'Preferred payment method',
    revolut: 'Revolut Revtag',
    venmo: 'Venmo username',
    cashapp: 'Cash App $Cashtag',
    paymentMethodHelp:
      'Add one or more payment identifiers and choose which method Billy should show first for reimbursements.',
    noPayers: 'No payers configured.',
    noCategories: 'No bill types configured.',
    imapHelp:
      'Select the Home Assistant IMAP integrations Billy may use for automatic parsing.',
    saveSources: 'Save sources',
    noSources: 'No Home Assistant IMAP source is available.',
    sourcesSaved: 'Email sources saved.',
    transferTitle: 'Import / Export data',
    transferSubtitle:
      'Create a complete Billy backup or restore one. Backups include bills, recurring expenses, recurring occurrences, payers, bill types and reimbursements.',
    fullBackup: 'Complete backup',
    fullBackupHelp:
      'Download a JSON backup designed for full round-trip restore, including recurring rules and their reimbursement history.',
    downloadBackup: 'Download backup',
    restoreBackup: 'Restore backup',
    restoreBackupHelp:
      'Restoring replaces the current Billy database with the selected backup. Export a backup first if you want a recovery point.',
    backupFile: 'Billy backup file',
    noBackupFile: 'No backup selected',
    backupSelected: 'Selected: {name}',
    backupTooLarge: 'The backup exceeds the 10 MB limit.',
    backupCreated: 'Backup created: {filename}',
    backupRestored:
      'Backup restored: {bills} bills · {recurring} recurring expenses.',
    backupFailed: 'Backup operation failed: {error}',
    confirmRestoreBackup:
      'Restore this backup? Current Billy data will be replaced.',
    backupWorking: 'Working…',
    historyExportTitle: 'Bill history exports',
    historyExportHelp:
      'CSV, Excel and PDF remain reporting formats for bill history. Use the complete JSON backup when you need recurring expenses too.',
    catalogRefresh: 'Parser catalog refresh',
    catalogRefreshBody:
      'Billy automatically refreshes the parser catalog every day at 00:00 using the Home Assistant local timezone. Installed parsers are never updated silently.',
    currency: 'Currency',
    version: 'Billy version',
    categoriesCount: 'Bill types',
    payersCount: 'Payers',
    parsersCount: 'Installed parsers',
    billyUpdate: 'Billy updates',
    billyUpdateAvailable: 'Version {version} is available.',
    billyUpToDate: 'Billy is up to date.',
    viewChangelog: 'View changelog',
    checkForUpdates: 'Check for updates',
    checkingForUpdates: 'Checking…',
    updateNow: 'Update now',
    updating: 'Updating…',
    confirmUpdate:
      'Download and install the latest Billy version? Home Assistant must be restarted afterwards.',
    updateRestartRequired:
      'Update installed. Restart Home Assistant to apply it.',
    updateInstalledRestart:
      'Version {version} installed. Restart Home Assistant to apply it — version numbers stay on the old value until you do.',
    restartHomeAssistant: 'Restart Home Assistant',
    confirmRestart: 'Restart Home Assistant now?',
    confirmDeleteCategory: 'Delete this bill type?',
    confirmDeletePayer: 'Delete this payer?',
    settingsSaved: 'Changes saved.',
    error: 'Error',
    loading: 'Loading Billy…',
    retry: 'Retry',
    parserStatus: 'Parser status',
    updatesAvailable: 'updates available',
    upToDate: 'All installed parsers are up to date',
    categoryInUse: 'This bill type cannot be deleted while it is in use.',
    payerInUse: 'This payer cannot be deleted while it is in use.',
    developerName: 'Roberto Tortora',
    developerRole: 'Creator and maintainer of Billy',
    developerCredits:
      'Billy is developed and maintained as an open-source project for the Home Assistant community.',
    githubProfile: 'GitHub profile',
    linkedinProfile: 'LinkedIn',
    billyRepository: 'Billy repository',
    parserRepository: 'Parser repository',
    starProject: '⭐ Open and star',
    supportDevelopment: 'Support development',
    supportDevelopmentBody:
      'If Billy is useful to you, you can support its development with a donation. Donations are optional and do not unlock features.',
    donate: '☕ Make a donation',
    openRepository: 'Open repository',
  },
  it: {
    dashboard: 'Panoramica',
    bills: 'Bollette',
    recurring: 'Ricorrenti',
    income: 'Entrate',
    accounts: 'Conti',
    houses: 'Case',
    house: 'Casa',
    allHouses: 'Tutte le case',
    addHouse: 'Aggiungi casa',
    editHouse: 'Modifica casa',
    houseName: 'Nome della casa',
    defaultHouse: 'Casa predefinita',
    setDefaultHouse: 'Imposta predefinita',
    houseHelp: 'Raggruppa bollette e spese ricorrenti per abitazione. Conti, entrate e utenti Home Assistant restano condivisi.',
    houseDeleteConfirm: 'Eliminare questa casa vuota?',
    recurringExpenses: 'Spese ricorrenti',
    recurringIncome: 'Entrate ricorrenti',
    recurringPayments: 'Pagamenti',
    recurringPaymentsTitle: 'Storico pagamenti rate',
    recurringPaymentsHelp: 'Solo i pagamenti confermati influiscono sulle spese effettive e sui saldi. Le scadenze passate non vengono considerate automaticamente pagate.',
    recurringRecordPayment: 'Registra pagamento',
    recurringEditPayment: 'Modifica pagamento',
    recurringUndoPayment: 'Annulla pagamento',
    recurringPaymentUndoConfirm: 'Annullare il pagamento confermato e ripristinare il saldo del conto?',
    recurringPaidInstallment: 'Pagata',
    recurringUnpaidInstallment: 'Da confermare',
    recurringFutureInstallment: 'In arrivo',
    recurringPaymentDate: 'Data effettiva di pagamento',
    recurringPaymentAmount: 'Importo pagato',
    recurringAccount: 'Conto di addebito',
    recurringDefaultAccount: 'Conto predefinito',
    recurringNoAccount: 'Nessun conto configurato',
    recurringPaymentNote: 'Nota sul pagamento',
    recurringAlreadyRecorded: 'Gia registrata come bolletta pagata in Billy (evita il doppio conteggio)',
    recurringAlreadyRecordedHelp: 'Usa questa opzione solo se il pagamento esiste gia come bolletta pagata. I giroconti non sono pagamenti e vanno riconciliati separatamente.',
    recurringPaymentOn: 'Pagata il {date}',
    recurringNoPaymentsDue: 'Nessuna rata ancora in scadenza.',
    recurringPageInfo: 'Rate {from}–{to} di {total}',
    recurringPrevious: 'Precedente',
    recurringNext: 'Successiva',
    documentUrl: 'URL del documento PDF (facoltativo)',
    cashAccount: 'Conto per questo pagamento',
    archiveAuto: 'Archivia automaticamente i PDF delle bollette',
    archiveTidy: 'Riordina archivio PDF',
    archiveMoves: 'PDF da spostare',
    archiveOrphans: 'Orfani da mettere nel cestino',
    archiveMissing: 'PDF mancanti (solo segnalazione)',
    archiveConflicts: 'Conflitti',
    archiveTrashItem: 'Cestino',
    archiveMissingItem: 'Mancante',
    archiveConflictItem: 'Conflitto',
    archiveApply: 'Applicare queste modifiche? I PDF orfani saranno spostati nel cestino, non eliminati.',
    archiveTidied: 'Archivio riordinato: {moved} PDF spostati, {trashed} nel cestino.',
    incomeLoadFailed: 'Impossibile caricare le entrate di Billy: {error}',
    historyLoadFailed: 'Impossibile caricare lo storico rimborsi. Ricarica la pagina dopo aver verificato l’aggiornamento di Billy.',
    invalidPdfResponse: 'Risposta PDF non valida',
    invalidPdfDocument: 'Documento PDF non valido',
    pdfUploadIncomplete: 'Caricamento PDF non completato',
    emptyExport: 'Esportazione vuota',
    emptyBackup: 'Backup vuoto',
    archiveHelp: 'Scarica solo dal server autorizzato. Salva in media locale o in una condivisione montata in Home Assistant.',
    archiveFolder: 'Cartella nella directory media di Home Assistant',
    archiveSourceHost: 'Host autorizzato (nomehost:porta)',
    reimbursementArchive: 'Storico rimborsi',
    parsers: 'Parser',
    settings: 'Impostazioni',
    subtitle: 'Bollette, previsioni e parsing automatico in un unico posto.',
    currentMonth: 'Questo mese',
    outstanding: 'Bollette da pagare',
    yearTotal: 'Pagato quest’anno',
    nextMonth: 'Stima prossimo mese',
    pendingImports: 'Da verificare',
    activeParsers: 'Parser installati',
    parserUpdates: 'Aggiornamenti parser',
    spendingTrend: 'Andamento spese',
    last12Months: 'Ultimi 12 mesi + previsione',
    chartFilter: 'Voci del grafico',
    chartAllExpenses: 'Tutte le spese',
    chartEnableAll: 'Abilita tutte',
    chartDisableAll: 'Disabilita tutte',
    chartNoneSelected: 'Nessuna voce selezionata',
    chartSelectedCount: '{count} selezionate',
    chartSpan: 'Intervallo mesi',
    chartYear: 'Anno',
    chartAllYears: 'Periodo mobile',
    chartView: 'Vista',
    chartStacked: 'Raggruppata',
    chartSeparate: 'Spese separate',
    chartBillTypes: 'Tipologie bolletta',
    chartRecurringExpenses: 'Spese ricorrenti',
    incomeLine: 'Mostra linea entrate',
    incomeMonth: 'Entrate incassate questo mese',
    incomeExpected: 'Entrate ancora previste questo mese',
    chartRollingHelp: 'Ultimi {months} mesi + previsione',
    chartYearHelp: 'Gennaio–dicembre {year}',
    expectedRecurring: 'Ricorrente prevista',
    categoryBreakdown: 'Questo mese per tipologia',
    dueThisMonth: 'Bollette in scadenza questo mese',
    noBillsDueThisMonth: 'Nessuna bolletta non pagata scade questo mese.',
    upcomingBills: 'Prossime bollette',
    recentBills: 'Bollette recenti',
    viewBills: 'Gestisci bollette',
    viewParsers: 'Apri parser',
    noData: 'Non ci sono ancora dati disponibili.',
    noUpcoming: 'Nessuna bolletta prevista.',
    actual: 'Reale',
    forecast: 'Previsione',
    chartRecurring: 'Spese ricorrenti',
    paid: 'Bolletta pagata',
    autopay: 'Registra automaticamente il pagamento alla scadenza',
    autopayJoint: 'Segna come completato anche il rimborso dal conto cointestato',
    matchProviderBills: 'Abbina le bollette dello stesso fornitore a questa spesa (rimborsi calcolati una sola volta)',
    unpaid: 'Bolletta da pagare',
    due: 'Scadenza',
    reimbursements: 'Rimborsi tra utenti',
    reimbursementsHelp:
      'Pagamento bolletta e rimborsi sono indipendenti: “bolletta pagata” significa che il pagante ha saldato il fornitore; un “rimborso” indica invece il trasferimento della propria quota tra utenti.',
    reimbursementDue: 'Rimborso da effettuare',
    reimbursementHistory: 'Rimborsi recenti',
    prepaidTitle: 'Credito per rimborsi anticipati',
    prepaidHelp: 'Registra un anticipo ricevuto prima delle scadenze. Billy lo scala automaticamente dalle quote ricorrenti.',
    prepaidAdd: 'Registra anticipo',
    prepaidRule: 'Spesa ricorrente',
    prepaidFrom: 'Versato da',
    prepaidTo: 'Ricevuto da',
    prepaidAmount: 'Importo ricevuto',
    prepaidNote: 'Nota (facoltativa)',
    prepaidRemaining: 'Credito residuo',
    prepaidUsed: 'Utilizzato',
    prepaidUndo: 'Annulla anticipo',
    prepaidUndoConfirm: 'Annullare questo anticipo? Le quote coperte torneranno da rimborsare.',
    prepaidNoRules: 'Configura prima una spesa ricorrente condivisa con un pagante.',
    confirmReimbursement: 'Conferma rimborso',
    reimbursementDetails: 'Visualizza dettagli',
    reimbursementDetailsTitle: 'Dettaglio rimborso',
    reimbursementDetailsHelp:
      'Scegli quali voci rimborsare adesso. Quelle non selezionate resteranno pendenti per un pagamento successivo.',
    reimbursementSelected: 'Selezionato',
    reimbursementPaySelected: 'Paga selezionati con {method}',
    reimbursementConfirmSelected: 'Conferma selezionati',
    reimbursementNothingSelected: 'Seleziona almeno una voce.',
    reimbursementBill: 'Bolletta',
    reimbursementRecurring: 'Spesa ricorrente',
    reimbursementArchiveTitle: 'Storico rimborsi',
    reimbursementArchiveHelp:
      'Consulta rimborsi completati e ancora pendenti, quando sono stati registrati e quali voci comprende ogni trasferimento.',
    reimbursementArchiveAll: 'Tutti i rimborsi',
    reimbursementArchiveCompleted: 'Completati',
    reimbursementArchivePending: 'Da rimborsare',
    reimbursementArchiveAllPayers: 'Tutti i paganti',
    reimbursementArchiveAllYears: 'Tutti gli anni',
    reimbursementArchiveCompletedCount: 'Rimborsi completati',
    reimbursementArchiveCompletedTotal: 'Totale rimborsato',
    reimbursementArchivePendingTotal: 'Ancora da rimborsare',
    reimbursementArchiveNotDone: 'Non ancora effettuato',
    reimbursementArchiveWhen: 'Quando',
    reimbursementArchiveStatus: 'Stato',
    reimbursementArchiveItems: 'Voci',
    reimbursementArchiveLegacyAmount:
      'Questo rimborso è precedente al dettaglio degli importi per voce: le voci sono note, ma il singolo importo rimborsato non era stato salvato.',
    reimbursementArchiveDetailsUnavailable:
      'I dettagli delle voci originali non sono più disponibili.',
    reimbursementArchiveEmpty: 'Nessun rimborso corrisponde ai filtri selezionati.',
    reimbursementArchiveOpen: 'Apri dettagli',
    undoReimbursement: 'Annulla',
    reimbursementsEven: 'Non ci sono rimborsi da regolare.',
    payWithMethod: 'Paga con {method}',
    paymentNotConfigured: 'Nessun metodo di pagamento configurato',
    billsTitle: 'Tutte le bollette',
    billsSubtitle:
      'Storico completo con stato del pagamento al fornitore, modifica e inserimento manuale.',
    pendingReviewTitle: 'Bollette da approvare',
    pendingReviewHelp:
      'Controlla le bollette rilevate dai parser prima di aggiungerle a Billy.',
    acceptImport: 'Accetta',
    rejectImport: 'Rifiuta',
    retryImport: 'Riprova',
    deletedImportsTitle: 'Bollette importate e poi eliminate',
    reimportBill: 'Reimporta',
    addImportManually: 'Aggiungi manualmente',
    failedImport: 'Import fallito',
    unknownError: 'Errore sconosciuto',
    confidence: 'Affidabilità',
    invoiceNumber: 'Fattura',
    unknownProvider: 'Fornitore sconosciuto',
    addBill: 'Aggiungi bolletta',
    exportData: 'Esporta',
    exportBillsTitle: 'Esporta bollette',
    exportRecurringTitle: 'Esporta spese ricorrenti',
    exportFormat: 'Formato',
    exportCurrentFilters:
      'Scegli intervallo di date e tipologia. Viene applicato anche il filtro di stato corrente.',
    exportFrom: 'Da',
    exportTo: 'A',
    exportType: 'Tipologia',
    exportDownload: 'Scarica export',
    exportFailed: 'Export fallito: {error}',
    searchBills: 'Cerca bollette…',
    sortBills: 'Ordina bollette',
    sortBillingMonth: 'Mese di riferimento (recenti prima)',
    sortDueDate: 'Scadenza (recenti prima)',
    sortPaymentDate: 'Pagamento (recenti prima)',
    allTypes: 'Tutte le tipologie',
    allStatuses: 'Tutti gli stati',
    allReimbursementStatuses: 'Tutti i rimborsi',
    allYears: 'Tutti gli anni',
    allBillingMonths: 'Tutti i mesi',
    currentBillingMonth: 'Mese corrente',
    filterBillingMonth: 'Filtra per mese bolletta',
    providerPaid: 'Bolletta pagata',
    providerUnpaid: 'Bolletta da pagare',
    providerScheduled: 'Pagamento programmato',
    reimbursementPending: 'Da rimborsare',
    reimbursementDone: 'Rimborsato',
    reimbursementPartial: 'Parzialmente rimborsato',
    reimbursementNone: 'Nessun rimborso',
    reimbursementStatus: 'Rimborso tra utenti',
    reimbursementToggleHelp:
      'Segna rapidamente come completati tutti i rimborsi di questa bolletta. I rimborsi registrati nello storico vanno annullati dalla Panoramica.',
    billType: 'Tipologia',
    billingMonth: 'Mese bolletta',
    amount: 'Importo',
    provider: 'Fornitore',
    contract: 'Contratto',
    payer: 'Pagante',
    paymentStatus: 'Pagamento bolletta',
    paymentDate: 'Data pagamento',
    dueDate: 'Scadenza',
    excludeFromEstimates: 'Escludi dalle stime',
    excludeFromEstimatesHelp:
      'Mantieni questa voce nello storico e nel tracking, ma non usarla per calcolare le previsioni future.',
    excludedFromEstimates: 'Esclusa dalle stime',
    periodStart: 'Inizio competenza',
    periodEnd: 'Fine competenza',
    exactPeriodStart: 'Inizio periodo esatto',
    exactPeriodEnd: 'Fine periodo esatto',
    shortPeriod: 'Periodo breve · {days} giorni',
    longPeriod: 'Periodo lungo · {days} giorni',
    consumption: 'Consumo',
    consumptionHelp:
      'Dato opzionale per analisi e trend costo/consumo. Non modifica la divisione della bolletta tra utenti.',
    note: 'Note',
    split: 'Divisione tra utenti',
    splitHelp:
      'Le percentuali definiscono i rimborsi tra utenti e devono totalizzare il 100%.',
    noBills: 'Nessuna bolletta corrisponde ai filtri.',
    page: 'Pagina',
    previous: 'Precedente',
    next: 'Successiva',
    editBill: 'Modifica bolletta',
    deleteBillConfirm: 'Eliminare questa bolletta?',
    saveBill: 'Salva bolletta',
    recurringTitle: 'Spese ricorrenti',
    recurringSubtitle:
      'Abbonamenti, mutui, rate e altre spese prevedibili che rendono il previsionale più preciso.',
    addRecurring: 'Aggiungi spesa ricorrente',
    searchRecurring: 'Cerca spese ricorrenti…',
    allRecurringKinds: 'Tutte le tipologie',
    allRecurringStatuses: 'Tutti gli stati',
    recurringActive: 'Attiva',
    recurringInactive: 'In pausa',
    recurringEnded: 'Terminata',
    subscription: 'Abbonamento',
    mortgage: 'Mutuo',
    installment: 'Rateizzazione',
    recurringGeneric: 'Altra ricorrente',
    activationDate: 'Attivazione / prima scadenza',
    expirationDate: 'Scadenza / data rinnovo',
    automaticRenewal: 'Rinnovo automatico',
    renewalEvery: 'Rinnovo ogni',
    installmentCount: 'Numero totale rate',
    recurringTotalAmount: 'Totale da rimborsare (facoltativo)',
    recurringRegularAmount: 'Importo della rata ordinaria',
    recurringPlanPreview: 'Anteprima piano rateale',
    recurringPlanPreviewHint: 'Inserisci totale e numero rate per calcolare la rata finale.',
    recurringLastPayment: 'Ultima rata',
    recurringPlanInvalid: 'Il totale deve superare la somma delle rate precedenti.',
    recurringPaidBalance: 'Ancora da pagare (pagamenti confermati)',
    recurringScheduledBalance: 'Rate programmate residue',
    recurringFixedTermHelp: 'Le rateizzazioni terminano dopo il numero di rate previsto. Il rinnovo riguarda solo abbonamenti e spese rinnovabili. Senza totale da rimborsare, Billy non calcola il capitale residuo del mutuo.',
    houseBillSchedules: 'Bollette automatiche per Casa',
    houseBillScheduleHelp: 'Configura promemoria indipendenti per ogni Casa senza duplicare le tipologie.',
    installmentCountHint:
      'Per le rateizzazioni Billy calcola l’ultima scadenza dal numero totale di rate.',
    nextCharge: 'Prossimo addebito',
    nextRenewal: 'Prossimo rinnovo',
    monthlyEquivalent: 'Equivalente mensile',
    remainingInstallments: 'rate rimanenti',
    remainingCommitment: 'Rate residue',
    pause: 'Metti in pausa',
    resume: 'Riattiva',
    deleteRecurringConfirm: 'Eliminare questa spesa ricorrente?',
    noRecurring: 'Nessuna spesa ricorrente corrisponde ai filtri.',
    recurringForecastHelp:
      'Le spese ricorrenti sono regole previsionali: non indicano che una bolletta al fornitore sia stata pagata e non dipendono dalle email.',
    recurringSplitHelp:
      'Le spese ricorrenti seguono la stessa logica di pagante e divisione delle bollette. Ogni scadenza genera il proprio rimborso tra utenti.',
    recurringReimbursements: 'Rimborsi ricorrenti',
    allRecurringReimbursements: 'Tutti i rimborsi',
    recurringToReimburse: 'Da rimborsare',
    recurringReimbursed: 'Rimborsate',
    recurringNoReimbursement: 'Nessun rimborso',
    manageRecurringReimbursements: 'Gestisci rimborsi',
    recurringOccurrenceTitle: 'Rimborsi delle scadenze ricorrenti',
    recurringOccurrenceHelp:
      'Ogni scadenza ha uno stato di rimborso indipendente. I rimborsi registrati dalla Panoramica vanno annullati dallo storico.',
    reimbursementItems: 'voci di spesa',
    recurringOverview: 'Impegni ricorrenti',
    recurringOverviewHelp:
      'Abbonamenti, mutui e rate entrano nelle previsioni Billy anche quando non esiste una mail mensile.',
    recurringMonthly: 'Equivalente mensile',
    recurringNextMonth: 'In scadenza il prossimo mese',
    recurringActiveCount: 'Ricorrenti attive',
    installmentsRemainingValue: 'Rate residue',
    manageRecurring: 'Gestisci ricorrenti',
    settingsTitle: 'Impostazioni Billy',
    settingsSubtitle:
      'Gestisci tipologie, pagatori e parsing automatico senza uscire da Billy.',
    billTypes: 'Tipologie bolletta',
    payers: 'Pagatori',
    sources: 'Sorgenti email',
    rejectedImports: 'Bollette rifiutate',
    rejectedImportsHelp:
      'Controlla le bollette dei parser rifiutate in precedenza. Ripristinandone una Billy esegue di nuovo il parser attuale e, se valida, la riporta nella coda di approvazione.',
    noRejectedImports: 'Nessuna bolletta rifiutata.',
    restoreRejected: 'Ripristina',
    rejectedAt: 'Rifiutata',
    restoreRejectedSuccess: 'Bolletta ripristinata nella coda di approvazione.',
    transfer: 'Import / Export',
    system: 'Sistema',
    developer: 'Sviluppatore e supporto',
    addBillType: 'Aggiungi tipologia',
    addPayer: 'Aggiungi pagatore',
    edit: 'Modifica',
    delete: 'Elimina',
    save: 'Salva',
    cancel: 'Annulla',
    close: 'Chiudi',
    enabled: 'Attiva',
    disabled: 'Disattivata',
    name: 'Nome',
    interval: 'Intervallo fatturazione',
    months: 'mesi',
    color: 'Colore',
    consumptionUnit: 'Unità di consumo',
    defaultProvider: 'Fornitore predefinito',
    defaultContract: 'Contratto predefinito',
    defaultPayer: 'Pagante predefinito',
    none: 'Nessuno',
    share: 'Quota predefinita',
    paypal: 'Username PayPal.Me',
    paymentMethods: 'Metodi di pagamento',
    preferredPaymentMethod: 'Metodo di pagamento preferito',
    revolut: 'Revtag Revolut',
    venmo: 'Username Venmo',
    cashapp: '$Cashtag Cash App',
    paymentMethodHelp:
      'Aggiungi uno o più identificativi di pagamento e scegli quale metodo Billy deve mostrare per primo nei rimborsi.',
    noPayers: 'Nessun pagatore configurato.',
    noCategories: 'Nessuna tipologia configurata.',
    imapHelp:
      'Seleziona le integrazioni IMAP di Home Assistant che Billy può usare per il parsing automatico.',
    saveSources: 'Salva sorgenti',
    noSources: 'Non è disponibile nessuna sorgente IMAP di Home Assistant.',
    sourcesSaved: 'Sorgenti email salvate.',
    transferTitle: 'Import / Export dati',
    transferSubtitle:
      'Crea un backup completo di Billy oppure ripristinalo. Il backup include bollette, spese ricorrenti, relative scadenze, pagatori, tipologie e rimborsi.',
    fullBackup: 'Backup completo',
    fullBackupHelp:
      'Scarica un backup JSON pensato per il ripristino completo, incluse le regole ricorrenti e lo storico dei relativi rimborsi.',
    downloadBackup: 'Scarica backup',
    restoreBackup: 'Ripristina backup',
    restoreBackupHelp:
      'Il ripristino sostituisce i dati Billy attuali con quelli del backup selezionato. Esporta prima un backup se vuoi un punto di recupero.',
    backupFile: 'File backup Billy',
    noBackupFile: 'Nessun backup selezionato',
    backupSelected: 'Selezionato: {name}',
    backupTooLarge: 'Il backup supera il limite di 10 MB.',
    backupCreated: 'Backup creato: {filename}',
    backupRestored:
      'Backup ripristinato: {bills} bollette · {recurring} spese ricorrenti.',
    backupFailed: 'Operazione backup fallita: {error}',
    confirmRestoreBackup:
      'Ripristinare questo backup? I dati Billy attuali verranno sostituiti.',
    backupWorking: 'Operazione in corso…',
    historyExportTitle: 'Export storico bollette',
    historyExportHelp:
      'CSV, Excel e PDF restano formati di reportistica dello storico bollette. Per includere anche le ricorrenti usa il backup JSON completo.',
    catalogRefresh: 'Aggiornamento catalogo parser',
    catalogRefreshBody:
      'Billy aggiorna automaticamente il catalogo parser ogni giorno alle 00:00 usando il fuso orario di Home Assistant. I parser installati non vengono mai aggiornati automaticamente.',
    currency: 'Valuta',
    version: 'Versione Billy',
    categoriesCount: 'Tipologie',
    payersCount: 'Pagatori',
    parsersCount: 'Parser installati',
    billyUpdate: 'Aggiornamenti Billy',
    billyUpdateAvailable: 'È disponibile la versione {version}.',
    billyUpToDate: 'Billy è aggiornato.',
    viewChangelog: 'Mostra changelog',
    checkForUpdates: 'Controlla aggiornamenti',
    checkingForUpdates: 'Controllo…',
    updateNow: 'Aggiorna ora',
    updating: 'Aggiornamento…',
    confirmUpdate:
      'Scaricare e installare l’ultima versione di Billy? Successivamente sarà necessario riavviare Home Assistant.',
    updateRestartRequired:
      'Aggiornamento installato. Riavvia Home Assistant per applicarlo.',
    updateInstalledRestart:
      'Versione {version} installata. Riavvia Home Assistant per applicarla — i numeri di versione restano sul valore vecchio finché non lo fai.',
    restartHomeAssistant: 'Riavvia Home Assistant',
    confirmRestart: 'Riavviare Home Assistant adesso?',
    confirmDeleteCategory: 'Eliminare questa tipologia di bolletta?',
    confirmDeletePayer: 'Eliminare questo pagatore?',
    settingsSaved: 'Modifiche salvate.',
    error: 'Errore',
    loading: 'Caricamento Billy…',
    retry: 'Riprova',
    parserStatus: 'Stato parser',
    updatesAvailable: 'aggiornamenti disponibili',
    upToDate: 'Tutti i parser installati sono aggiornati',
    categoryInUse: 'Questa tipologia non può essere eliminata mentre è in uso.',
    payerInUse: 'Questo pagatore non può essere eliminato mentre è in uso.',
    developerName: 'Roberto Tortora',
    developerRole: 'Creatore e maintainer di Billy',
    developerCredits:
      'Billy è sviluppato e mantenuto come progetto open source per la community di Home Assistant.',
    githubProfile: 'Profilo GitHub',
    linkedinProfile: 'LinkedIn',
    billyRepository: 'Repository Billy',
    parserRepository: 'Repository parser',
    starProject: '⭐ Apri e lascia una stella',
    supportDevelopment: 'Supporta lo sviluppo',
    supportDevelopmentBody:
      'Se Billy ti è utile, puoi supportarne lo sviluppo con una donazione. Le donazioni sono facoltative e non sbloccano funzionalità.',
    donate: '☕ Fai una donazione',
    openRepository: 'Apri repository',
  },
  tr: {
    dashboard: 'Genel bakış',
    bills: 'Faturalar',
    recurring: 'Düzenli işlemler',
    income: 'Gelir',
    accounts: 'Hesaplar',
    houses: 'Evler',
    house: 'Ev',
    allHouses: 'Tüm evler',
    addHouse: 'Ev ekle',
    editHouse: 'Evi düzenle',
    houseName: 'Ev adı',
    defaultHouse: 'Varsayılan ev',
    setDefaultHouse: 'Varsayılan yap',
    houseHelp: 'Faturaları ve düzenli giderleri eve göre gruplandırın. Hesaplar, gelirler ve Home Assistant kullanıcıları tüm evler için ortaktır.',
    houseDeleteConfirm: 'Bu boş ev silinsin mi?',
    recurringExpenses: 'Düzenli giderler',
    recurringIncome: 'Düzenli gelirler',
    recurringPayments: 'Ödemeler',
    recurringPaymentsTitle: 'Taksit ödeme geçmişi',
    recurringPaymentsHelp: 'Yalnızca onaylanmış ödemeler gerçekleşen harcamaları ve hesap bakiyelerini etkiler. Vadesi geçen taksitler otomatik olarak ödenmiş sayılmaz.',
    recurringRecordPayment: 'Ödeme kaydet',
    recurringEditPayment: 'Ödemeyi düzenle',
    recurringUndoPayment: 'Ödemeyi geri al',
    recurringPaymentUndoConfirm: 'Bu onaylanmış ödeme silinsin ve ilgili hesap hareketi geri alınsın mı?',
    recurringPaidInstallment: 'Ödendi',
    recurringUnpaidInstallment: 'Onaylanmadı',
    recurringFutureInstallment: 'Yaklaşan',
    recurringPaymentDate: 'Gerçek ödeme tarihi',
    recurringPaymentAmount: 'Ödenen tutar',
    recurringAccount: 'Ödemenin yapıldığı hesap',
    recurringDefaultAccount: 'Varsayılan hesap',
    recurringNoAccount: 'Hesap tanımlanmadı',
    recurringPaymentNote: 'Ödeme notu',
    recurringAlreadyRecorded: 'Bu ödeme Billy’de zaten ödenmiş fatura olarak kayıtlı (iki kez sayma)',
    recurringAlreadyRecordedHelp: 'Bu seçeneği yalnızca aynı ödeme zaten ödenmiş bir fatura olarak kayıtlıysa kullanın. Hesaplar arası aktarımlar ödeme sayılmaz ve ayrıca eşleştirilmelidir.',
    recurringPaymentOn: 'Ödeme tarihi: {date}',
    recurringNoPaymentsDue: 'Henüz vadesi gelen taksit yok.',
    recurringPageInfo: 'Toplam {total} taksit · {from}–{to}',
    recurringPrevious: 'Önceki',
    recurringNext: 'Sonraki',
    documentUrl: 'PDF belgesinin adresi (isteğe bağlı)',
    cashAccount: 'Bu ödeme için kullanılacak hesap',
    archiveAuto: 'Fatura PDF’lerini otomatik olarak arşivle',
    archiveTidy: 'PDF arşivini düzenle',
    archiveMoves: 'Taşınacak PDF’ler',
    archiveOrphans: 'Çöp kutusuna taşınacak bağlantısız PDF’ler',
    archiveMissing: 'Eksik PDF’ler (yalnızca bilgi amaçlı)',
    archiveConflicts: 'Çakışmalar',
    archiveTrashItem: 'Çöp kutusu',
    archiveMissingItem: 'Eksik',
    archiveConflictItem: 'Çakışma',
    archiveApply: 'Bu değişiklikler uygulansın mı? Faturaya bağlı olmayan PDF’ler silinmez, çöp kutusuna taşınır.',
    archiveTidied: 'Arşiv düzenlendi: {moved} PDF taşındı, {trashed} PDF çöp kutusuna gönderildi.',
    incomeLoadFailed: 'Billy gelir bölümü yüklenemedi: {error}',
    historyLoadFailed: 'Geri ödeme geçmişi yüklenemedi. Billy güncellemesini kontrol edip sayfayı yenileyin.',
    invalidPdfResponse: 'Geçersiz PDF yanıtı',
    invalidPdfDocument: 'Geçersiz PDF belgesi',
    pdfUploadIncomplete: 'PDF yükleme işlemi tamamlanamadı',
    emptyExport: 'Dışa aktarılan dosya boş',
    emptyBackup: 'Yedek dosyası boş',
    archiveHelp: 'PDF’ler yalnızca onaylı kaynak sunucudan indirilir. Yerel medya alanını veya Home Assistant’a bağlanmış bir ağ paylaşımını kullanın.',
    archiveFolder: 'Home Assistant medya alanındaki klasör',
    archiveSourceHost: 'Onaylı indirme sunucusu (sunucu adı:bağlantı noktası)',
    reimbursementArchive: 'Geri ödeme geçmişi',
    parsers: 'Ayrıştırıcılar',
    settings: 'Ayarlar',
    subtitle: 'Faturalar, tahminler ve otomatik ayrıştırma tek yerde.',
    currentMonth: 'Bu ay',
    outstanding: 'Sağlayıcılara ödenecek faturalar',
    yearTotal: 'Bu yıl ödenen',
    nextMonth: 'Gelecek ayın tahmini',
    pendingImports: 'İncelenecekler',
    activeParsers: 'Yüklü ayrıştırıcılar',
    parserUpdates: 'Ayrıştırıcı güncellemeleri',
    spendingTrend: 'Harcama eğilimi',
    last12Months: 'Son 12 ay + tahmin',
    chartFilter: 'Grafik öğeleri',
    chartAllExpenses: 'Tüm giderler',
    chartEnableAll: 'Tümünü etkinleştir',
    chartDisableAll: 'Tümünü devre dışı bırak',
    chartNoneSelected: 'Öğe seçilmedi',
    chartSelectedCount: '{count} öğe seçildi',
    chartSpan: 'Ay sayısı',
    chartYear: 'Yıl',
    chartAllYears: 'Kayan dönem',
    chartView: 'Görünüm',
    chartStacked: 'Gruplandırılmış',
    chartSeparate: 'Giderler ayrı ayrı',
    chartBillTypes: 'Fatura türleri',
    chartRecurringExpenses: 'Düzenli giderler',
    incomeLine: 'Gelir çizgisini göster',
    incomeMonth: 'Bu ay alınan gelir',
    incomeExpected: 'Bu ay beklenen ek gelir',
    chartRollingHelp: 'Son {months} ay + tahmin',
    chartYearHelp: 'Ocak–Aralık {year}',
    expectedRecurring: 'Beklenen düzenli giderler',
    categoryBreakdown: 'Bu ay fatura türüne göre harcamalar',
    dueThisMonth: 'Son ödeme tarihi bu ay olan faturalar',
    noBillsDueThisMonth: 'Son ödeme tarihi bu ay olan ödenmemiş fatura yok.',
    upcomingBills: 'Yaklaşan faturalar',
    recentBills: 'Son faturalar',
    viewBills: 'Faturaları yönet',
    viewParsers: 'Ayrıştırıcıları aç',
    noData: 'Henüz veri yok.',
    noUpcoming: 'Yaklaşan fatura yok.',
    actual: 'Gerçekleşen',
    forecast: 'Tahmin',
    chartRecurring: 'Düzenli giderler',
    paid: 'Ödendi',
    autopay: 'Ödemeyi son ödeme tarihinde otomatik olarak kaydet',
    autopayJoint: 'Ortak hesaba geri ödemeyi de tamamlandı olarak işaretle',
    matchProviderBills: 'Aynı sağlayıcının faturalarını bu gidere eşleştir (geri ödemeler bir kez hesaplanır)',
    unpaid: 'Ödenmedi',
    due: 'Son ödeme',
    reimbursements: 'Kullanıcılar arası geri ödemeler',
    reimbursementsHelp:
      'Sağlayıcıya yapılan ödeme ile kullanıcılar arasındaki geri ödemeler farklıdır. Ödenmiş fatura, ödeyenin sağlayıcıya ödeme yaptığını; geri ödeme ise başka bir kullanıcının kendi payını ödeyene geri verdiğini gösterir.',
    reimbursementDue: 'Yapılacak geri ödeme',
    reimbursementHistory: 'Son geri ödemeler',
    prepaidTitle: 'Peşin geri ödeme bakiyesi',
    prepaidHelp: 'Gelecekteki düzenli giderler için alınan avansı kaydedin. Billy bunu paylardan otomatik düşer.',
    prepaidAdd: 'Peşin ödeme kaydet',
    prepaidRule: 'Düzenli gider',
    prepaidFrom: 'Ödeyen',
    prepaidTo: 'Alan',
    prepaidAmount: 'Alınan tutar',
    prepaidNote: 'Not (isteğe bağlı)',
    prepaidRemaining: 'Kalan bakiye',
    prepaidUsed: 'Kullanılan',
    prepaidUndo: 'Avansı geri al',
    prepaidUndoConfirm: 'Bu avans geri alınsın mı? Karşılanan paylar tekrar borç olacaktır.',
    prepaidNoRules: 'Önce paylaşılan bir düzenli gider oluşturun.',
    confirmReimbursement: 'Geri ödemeyi onayla',
    reimbursementDetails: 'Ayrıntıları göster',
    reimbursementDetailsTitle: 'Geri ödeme ayrıntıları',
    reimbursementDetailsHelp:
      'Şimdi geri ödeyeceğiniz kalemleri seçin. Seçilmeyen kalemler sonraki ödeme için beklemede kalır.',
    reimbursementSelected: 'Seçilen',
    reimbursementPaySelected: 'Seçilenleri {method} ile öde',
    reimbursementConfirmSelected: 'Seçilenleri onayla',
    reimbursementNothingSelected: 'En az bir kalem seçin.',
    reimbursementBill: 'Fatura',
    reimbursementRecurring: 'Düzenli gider',
    reimbursementArchiveTitle: 'Geri ödeme geçmişi',
    reimbursementArchiveHelp:
      'Tamamlanan ve bekleyen geri ödemeleri, kayıt tarihlerini ve her aktarıma dahil edilen kalemleri inceleyin.',
    reimbursementArchiveAll: 'Tüm geri ödemeler',
    reimbursementArchiveCompleted: 'Tamamlandı',
    reimbursementArchivePending: 'Beklemede',
    reimbursementArchiveAllPayers: 'Tüm ödeyenler',
    reimbursementArchiveAllYears: 'Tüm yıllar',
    reimbursementArchiveCompletedCount: 'Tamamlanan geri ödemeler',
    reimbursementArchiveCompletedTotal: 'Geri ödenen toplam tutar',
    reimbursementArchivePendingTotal: 'Bekleyen tutar',
    reimbursementArchiveNotDone: 'Henüz tamamlanmadı',
    reimbursementArchiveWhen: 'Tarih',
    reimbursementArchiveStatus: 'Durum',
    reimbursementArchiveItems: 'Kalemler',
    reimbursementArchiveLegacyAmount:
      'Bu eski geri ödeme, tutarlar kalem bazında kaydedilmeye başlamadan önce yapıldı. Kalemler biliniyor ancak her biri için geri ödenen tutar kaydedilmedi.',
    reimbursementArchiveDetailsUnavailable:
      'İlk kayıttaki kalem ayrıntılarına artık ulaşılamıyor.',
    reimbursementArchiveEmpty: 'Seçilen filtrelere uyan geri ödeme yok.',
    reimbursementArchiveOpen: 'Ayrıntıları aç',
    undoReimbursement: 'Geri al',
    reimbursementsEven: 'Şu anda yapılması gereken geri ödeme yok.',
    payWithMethod: '{method} ile öde',
    paymentNotConfigured: 'Ödeme yöntemi tanımlanmadı',
    billsTitle: 'Tüm faturalar',
    billsSubtitle:
      'Tüm fatura geçmişini ve sağlayıcılara yapılan ödemeleri görüntüleyin, faturaları düzenleyin veya elle ekleyin.',
    pendingReviewTitle: 'Onay bekleyen faturalar',
    pendingReviewHelp:
      'Ayrıştırıcıların tespit ettiği faturaları Billy’ye eklemeden önce inceleyin.',
    acceptImport: 'Kabul et',
    rejectImport: 'Reddet',
    retryImport: 'Tekrar dene',
    deletedImportsTitle: 'İçe aktarılıp sonradan silinen faturalar',
    reimportBill: 'Yeniden içe aktar',
    addImportManually: 'Elle ekle',
    failedImport: 'İçe aktarılamadı',
    unknownError: 'Bilinmeyen hata',
    confidence: 'Güven düzeyi',
    invoiceNumber: 'Fatura no.',
    unknownProvider: 'Bilinmeyen sağlayıcı',
    addBill: 'Fatura ekle',
    exportData: 'Dışa aktar',
    exportBillsTitle: 'Faturaları dışa aktar',
    exportRecurringTitle: 'Düzenli giderleri dışa aktar',
    exportFormat: 'Biçim',
    exportCurrentFilters:
      'Tarih aralığını ve türü seçin. Geçerli durum filtresi de uygulanır.',
    exportFrom: 'Başlangıç',
    exportTo: 'Bitiş',
    exportType: 'Tür',
    exportDownload: 'Dosyayı indir',
    exportFailed: 'Dışa aktarılamadı: {error}',
    searchBills: 'Faturalarda ara…',
    sortBills: 'Faturaları sırala',
    sortBillingMonth: 'Fatura ayı (önce en yeni)',
    sortDueDate: 'Son ödeme tarihi (önce en yeni)',
    sortPaymentDate: 'Ödeme tarihi (önce en yeni)',
    allTypes: 'Tüm türler',
    allStatuses: 'Tüm durumlar',
    allReimbursementStatuses: 'Geri ödeme',
    allYears: 'Tüm yıllar',
    allBillingMonths: 'Tüm aylar',
    currentBillingMonth: 'Bu ay',
    filterBillingMonth: 'Fatura ayına göre filtrele',
    providerPaid: 'Sağlayıcıya ödendi',
    providerUnpaid: 'Sağlayıcıya ödenmedi',
    providerScheduled: 'Planlanmış ödeme',
    reimbursementPending: 'Geri ödenecek',
    reimbursementDone: 'Geri ödendi',
    reimbursementPartial: 'Kısmen geri ödendi',
    reimbursementNone: 'Geri ödeme yok',
    reimbursementStatus: 'Kullanıcıya geri ödeme',
    reimbursementToggleHelp:
      'Bu faturanın tüm geri ödemelerini tek seferde tamamlandı olarak işaretleyin. Kayıtlı geri ödemeleri geri almak için geri ödeme geçmişini kullanın.',
    billType: 'Fatura türü',
    billingMonth: 'Fatura ayı',
    amount: 'Tutar',
    provider: 'Sağlayıcı',
    contract: 'Sözleşme',
    payer: 'Ödeyen',
    paymentStatus: 'Sağlayıcıya ödeme',
    paymentDate: 'Ödeme tarihi',
    dueDate: 'Son ödeme tarihi',
    excludeFromEstimates: 'Tahminlere dahil etme',
    excludeFromEstimatesHelp:
      'Bu kalemi geçmişte ve takip listesinde tutun ancak gelecek faturaların tahmininde kullanmayın.',
    excludedFromEstimates: 'Tahminlere dahil değil',
    periodStart: 'Dönem başlangıcı',
    periodEnd: 'Dönem sonu',
    exactPeriodStart: 'Dönemin kesin başlangıç tarihi',
    exactPeriodEnd: 'Dönemin kesin bitiş tarihi',
    shortPeriod: 'Kısa dönem · {days} gün',
    longPeriod: 'Uzun dönem · {days} gün',
    consumption: 'Tüketim',
    consumptionHelp:
      'Maliyet ve tüketim eğilimlerini incelemek için isteğe bağlı tüketim verileri girin. Bu veriler faturanın kullanıcılar arasında nasıl paylaştırıldığını etkilemez.',
    note: 'Notlar',
    split: 'Kullanıcılar arasında paylaştır',
    splitHelp:
      'Yüzdeler kullanıcılar arasındaki geri ödemeleri belirler. Toplamları %100 olmalıdır.',
    noBills: 'Bu filtrelere uyan fatura yok.',
    page: 'Sayfa',
    previous: 'Önceki',
    next: 'Sonraki',
    editBill: 'Faturayı düzenle',
    deleteBillConfirm: 'Bu fatura silinsin mi?',
    saveBill: 'Faturayı kaydet',
    recurringTitle: 'Düzenli giderler',
    recurringSubtitle:
      'Abonelikler, konut kredileri, taksitler ve diğer öngörülebilir giderler sayesinde daha isabetli tahminler alın.',
    addRecurring: 'Düzenli gider ekle',
    searchRecurring: 'Düzenli giderlerde ara…',
    allRecurringKinds: 'Tüm türler',
    allRecurringStatuses: 'Tüm durumlar',
    recurringActive: 'Etkin',
    recurringInactive: 'Duraklatıldı',
    recurringEnded: 'Sona erdi',
    subscription: 'Abonelik',
    mortgage: 'Konut kredisi',
    installment: 'Taksit planı',
    recurringGeneric: 'Diğer düzenli giderler',
    activationDate: 'Başlangıç / ilk ödeme',
    expirationDate: 'Bitiş / yenileme tarihi',
    automaticRenewal: 'Otomatik yenileme',
    renewalEvery: 'Yenileme aralığı',
    installmentCount: 'Toplam taksit sayısı',
    recurringTotalAmount: 'Ödenecek toplam tutar (isteğe bağlı)',
    recurringRegularAmount: 'Normal taksit tutarı',
    recurringPlanPreview: 'Taksit planı önizlemesi',
    recurringPlanPreviewHint: 'Son taksiti hesaplamak için toplam tutarı ve taksit sayısını girin.',
    recurringLastPayment: 'Son taksit',
    recurringPlanInvalid: 'Toplam tutar, önceki taksitlerin toplamından fazla olmalıdır.',
    recurringPaidBalance: 'Kalan borç (onaylı ödemelere göre)',
    recurringScheduledBalance: 'Plana göre kalan taksitler',
    recurringFixedTermHelp: 'Taksit planları belirtilen sayıda ödeme yapıldıktan sonra sona erer. Yenileme ayarları yalnızca abonelikler ve diğer yenilenebilir giderler için geçerlidir. Ödenecek toplam tutar girilmemişse konut kredisinin kalan anaparası hesaplanmaz.',
    houseBillSchedules: 'Eve göre otomatik faturalar',
    houseBillScheduleHelp: 'Aynı fatura türü için her evde ayrı ödenmemiş fatura hatırlatmaları ayarlayın.',
    installmentCountHint:
      'Taksit planlarında son taksitin ödeme tarihi taksit sayısına göre hesaplanır.',
    nextCharge: 'Sonraki ödeme',
    nextRenewal: 'Sonraki yenileme',
    monthlyEquivalent: 'Aylık karşılığı',
    remainingInstallments: 'taksit kaldı',
    remainingCommitment: 'Kalan taksitler',
    pause: 'Duraklat',
    resume: 'Devam ettir',
    deleteRecurringConfirm: 'Bu düzenli gider silinsin mi?',
    noRecurring: 'Bu filtrelere uyan düzenli gider yok.',
    recurringForecastHelp:
      'Düzenli giderler tahmin oluşturmak için kullanılır. Sağlayıcı faturalarını ödenmiş olarak işaretlemezler ve e-postadan içe aktarılmazlar.',
    recurringSplitHelp:
      'Düzenli giderlerde faturalarla aynı ödeyen ve paylaşım kuralları geçerlidir. Vadesi gelen her gider için ayrı bir kullanıcı geri ödemesi oluşturulur.',
    recurringReimbursements: 'Düzenli giderlerin geri ödemeleri',
    allRecurringReimbursements: 'Tüm geri ödemeler',
    recurringToReimburse: 'Geri ödenecek',
    recurringReimbursed: 'Geri ödendi',
    recurringNoReimbursement: 'Geri ödeme yok',
    manageRecurringReimbursements: 'Geri ödemeleri yönet',
    recurringOccurrenceTitle: 'Düzenli giderlerin geri ödemeleri',
    recurringOccurrenceHelp:
      'Vadesi gelen her giderin geri ödeme durumu ayrı takip edilir. Kayıtlı geri ödemeleri Genel bakış bölümünden geri alabilirsiniz.',
    reimbursementItems: 'gider kalemi',
    recurringOverview: 'Düzenli ödeme yükümlülükleri',
    recurringOverviewHelp:
      'Billy, her ay e-posta gelmese bile abonelikleri, konut kredilerini ve taksitleri tahminlere dahil eder.',
    recurringMonthly: 'Aylık karşılığı',
    recurringNextMonth: 'Gelecek ay ödenecek',
    recurringActiveCount: 'Etkin düzenli giderler',
    installmentsRemainingValue: 'Kalan taksit sayısı',
    manageRecurring: 'Düzenli giderleri yönet',
    settingsTitle: 'Billy ayarları',
    settingsSubtitle:
      'Fatura türlerini, ödeyenleri ve otomatik ayrıştırmayı Billy’den ayrılmadan yönetin.',
    billTypes: 'Fatura türleri',
    payers: 'Ödeyenler',
    sources: 'E-posta kaynakları',
    rejectedImports: 'Reddedilen faturalar',
    rejectedImportsHelp:
      'Ayrıştırıcıların bulduğu ve daha önce reddettiğiniz faturaları inceleyin. Bir faturayı geri yüklediğinizde güncel ayrıştırıcı yeniden çalışır. İşlem başarılı olursa fatura tekrar inceleme sırasına alınır.',
    noRejectedImports: 'Reddedilen fatura yok.',
    restoreRejected: 'Geri yükle',
    rejectedAt: 'Reddedilme tarihi',
    restoreRejectedSuccess: 'Reddedilen fatura yeniden inceleme sırasına alındı.',
    transfer: 'İçe / dışa aktar',
    system: 'Sistem',
    developer: 'Geliştirici ve destek',
    addBillType: 'Fatura türü ekle',
    addPayer: 'Ödeyen ekle',
    edit: 'Düzenle',
    delete: 'Sil',
    save: 'Kaydet',
    cancel: 'İptal',
    close: 'Kapat',
    enabled: 'Etkin',
    disabled: 'Devre dışı',
    name: 'Ad',
    interval: 'Faturalandırma aralığı',
    months: 'ay',
    color: 'Renk',
    consumptionUnit: 'Tüketim birimi',
    defaultProvider: 'Varsayılan sağlayıcı',
    defaultContract: 'Varsayılan sözleşme',
    defaultPayer: 'Varsayılan ödeyen',
    none: 'Yok',
    share: 'Varsayılan pay',
    paypal: 'PayPal.Me kullanıcı adı',
    paymentMethods: 'Ödeme yöntemleri',
    preferredPaymentMethod: 'Tercih edilen ödeme yöntemi',
    revolut: 'Revolut Revtag',
    venmo: 'Venmo kullanıcı adı',
    cashapp: 'Cash App $Cashtag',
    paymentMethodHelp:
      'Bir veya daha fazla ödeme kimliği ekleyin ve Billy’nin geri ödemelerde ilk olarak hangi yöntemi göstereceğini seçin.',
    noPayers: 'Ödeyen tanımlanmadı.',
    noCategories: 'Fatura türü tanımlanmadı.',
    imapHelp:
      'Billy’nin otomatik ayrıştırma için kullanabileceği Home Assistant IMAP entegrasyonlarını seçin.',
    saveSources: 'Kaynakları kaydet',
    noSources: 'Kullanılabilir Home Assistant IMAP kaynağı yok.',
    sourcesSaved: 'E-posta kaynakları kaydedildi.',
    transferTitle: 'Verileri içe / dışa aktar',
    transferSubtitle:
      'Tam bir Billy yedeği oluşturun veya bir yedeği geri yükleyin. Yedekler faturaları, düzenli giderleri, bu giderlerin dönem kayıtlarını, ödeyenleri, fatura türlerini ve geri ödemeleri içerir.',
    fullBackup: 'Tam yedek',
    fullBackupHelp:
      'Düzenli gider kuralları ve bunların geri ödeme geçmişi dahil tüm verileri geri yükleyebileceğiniz bir JSON yedeği indirin.',
    downloadBackup: 'Yedeği indir',
    restoreBackup: 'Yedeği geri yükle',
    restoreBackupHelp:
      'Geri yükleme, mevcut Billy veritabanının üzerine seçilen yedeği yazar. Mevcut verilere dönebilmek için önce bir yedek indirin.',
    backupFile: 'Billy yedek dosyası',
    noBackupFile: 'Yedek seçilmedi',
    backupSelected: 'Seçilen: {name}',
    backupTooLarge: 'Yedek 10 MB sınırını aşıyor.',
    backupCreated: 'Yedek oluşturuldu: {filename}',
    backupRestored:
      'Yedek geri yüklendi: {bills} fatura · {recurring} düzenli gider.',
    backupFailed: 'Yedekleme işlemi başarısız oldu: {error}',
    confirmRestoreBackup:
      'Bu yedek geri yüklensin mi? Mevcut Billy verilerinin üzerine yazılacak.',
    backupWorking: 'İşleniyor…',
    historyExportTitle: 'Fatura geçmişini dışa aktarma',
    historyExportHelp:
      'Fatura geçmişi raporları için CSV, Excel ve PDF biçimlerini kullanabilirsiniz. Düzenli giderleri de dahil etmek için tam JSON yedeğini kullanın.',
    catalogRefresh: 'Ayrıştırıcı kataloğunu yenileme',
    catalogRefreshBody:
      'Billy, ayrıştırıcı kataloğunu her gün Home Assistant yerel saatiyle 00.00’da otomatik olarak yeniler. Yüklü ayrıştırıcılar bilginiz dışında güncellenmez.',
    currency: 'Para birimi',
    version: 'Billy sürümü',
    categoriesCount: 'Fatura türleri',
    payersCount: 'Ödeyenler',
    parsersCount: 'Yüklü ayrıştırıcılar',
    billyUpdate: 'Billy güncellemeleri',
    billyUpdateAvailable: '{version} sürümü kullanıma hazır.',
    billyUpToDate: 'Billy güncel.',
    viewChangelog: 'Değişiklik günlüğünü görüntüle',
    checkForUpdates: 'Güncellemeleri denetle',
    checkingForUpdates: 'Denetleniyor…',
    updateNow: 'Şimdi güncelle',
    updating: 'Güncelleniyor…',
    confirmUpdate:
      'Billy’nin son sürümü indirilip yüklensin mi? Ardından Home Assistant’ı yeniden başlatmanız gerekir.',
    updateRestartRequired:
      'Güncelleme yüklendi. Uygulamak için Home Assistant’ı yeniden başlatın.',
    updateInstalledRestart:
      '{version} sürümü yüklendi. Güncellemeyi uygulamak için Home Assistant’ı yeniden başlatın. O zamana kadar eski sürüm numaraları görünmeye devam eder.',
    restartHomeAssistant: 'Home Assistant’ı yeniden başlat',
    confirmRestart: 'Home Assistant şimdi yeniden başlatılsın mı?',
    confirmDeleteCategory: 'Bu fatura türü silinsin mi?',
    confirmDeletePayer: 'Bu ödeyen silinsin mi?',
    settingsSaved: 'Değişiklikler kaydedildi.',
    error: 'Hata',
    loading: 'Billy yükleniyor…',
    retry: 'Tekrar dene',
    parserStatus: 'Ayrıştırıcı durumu',
    updatesAvailable: 'güncelleme mevcut',
    upToDate: 'Yüklü tüm ayrıştırıcılar güncel',
    categoryInUse: 'Bu fatura türü kullanımdayken silinemez.',
    payerInUse: 'Bu ödeyen kullanımdayken silinemez.',
    developerName: 'Roberto Tortora',
    developerRole: 'Billy’nin geliştiricisi ve bakım sorumlusu',
    developerCredits:
      'Billy, Home Assistant topluluğu için açık kaynaklı bir proje olarak geliştiriliyor ve bakımı sürdürülüyor.',
    githubProfile: 'GitHub profili',
    linkedinProfile: 'LinkedIn',
    billyRepository: 'Billy kod deposu',
    parserRepository: 'Ayrıştırıcı kod deposu',
    starProject: '⭐ Aç ve yıldız ver',
    supportDevelopment: 'Geliştirmeyi destekleyin',
    supportDevelopmentBody:
      'Billy’yi faydalı buluyorsanız bağış yaparak geliştirilmesine destek olabilirsiniz. Bağışlar isteğe bağlıdır ve ek özelliklerin kilidini açmaz.',
    donate: '☕ Bağış yap',
    openRepository: 'Kod deposunu aç',
  },
}
for (const [language, labels] of Object.entries(BILLY_PANEL_EXTRA_TEXT)) {
  // Shared translations can be partial; keep the panel’s own labels when present.
  TEXT[language] = { ...labels, ...TEXT[language] }
}
for (const [language, labels] of Object.entries({
  en: { defaultSplit: 'Default cost allocation', customSplit: 'Customize percentages', equalSplit: 'Equal shares among active payers', optionalCategory: 'Bill type (optional)' },
  it: { defaultSplit: 'Ripartizione predefinita', customSplit: 'Personalizza percentuali', equalSplit: 'Quote uguali tra i paganti attivi', optionalCategory: 'Tipo di bolletta (facoltativo)' },
  es: { defaultSplit: 'Reparto predeterminado', customSplit: 'Personalizar porcentajes', equalSplit: 'Partes iguales entre pagadores activos', optionalCategory: 'Tipo de factura (opcional)' },
  fr: { defaultSplit: 'Répartition par défaut', customSplit: 'Personnaliser les pourcentages', equalSplit: 'Parts égales entre les payeurs actifs', optionalCategory: 'Type de facture (facultatif)' },
  de: { defaultSplit: 'Standardaufteilung', customSplit: 'Prozentsätze anpassen', equalSplit: 'Gleiche Anteile der aktiven Zahler', optionalCategory: 'Rechnungstyp (optional)' },
  pt: { defaultSplit: 'Repartição predefinida', customSplit: 'Personalizar percentagens', equalSplit: 'Partes iguais entre pagadores ativos', optionalCategory: 'Tipo de conta (opcional)' },
  tr: { defaultSplit: 'Varsayılan gider paylaşımı', customSplit: 'Yüzdeleri özelleştir', equalSplit: 'Etkin ödeyenler arasında eşit paylaşım', optionalCategory: 'Fatura türü (isteğe bağlı)' },
})) Object.assign(TEXT[language], labels)
for (const [language, labels] of Object.entries({
  es: { allBillingMonths: 'Todos los meses', currentBillingMonth: 'Mes actual',
    filterBillingMonth: 'Filtrar por mes de facturación' },
  fr: { allBillingMonths: 'Tous les mois', currentBillingMonth: 'Mois en cours',
    filterBillingMonth: 'Filtrer par mois de facturation' },
  de: { allBillingMonths: 'Alle Monate', currentBillingMonth: 'Aktueller Monat',
    filterBillingMonth: 'Nach Rechnungsmonat filtern' },
  pt: { allBillingMonths: 'Todos os meses', currentBillingMonth: 'Mês atual',
    filterBillingMonth: 'Filtrar por mês de faturação' },
})) Object.assign(TEXT[language], labels)
for (const [language, labels] of Object.entries({
  en: {
    categorySpendingTitle: 'Spending by bill type',
    categorySpendingHelp: 'Confirmed, paid bills only. Date range uses the actual payment date.',
    categorySpendingFrom: 'Paid from',
    categorySpendingTo: 'Paid through',
    categorySpendingTotal: 'Total paid',
    categorySpendingCount: 'Paid bills: {count}',
    categorySpendingInvalid: 'The start date must not be after the end date.',
  },
  it: {
    categorySpendingTitle: 'Spese per tipologia',
    categorySpendingHelp: 'Solo bollette pagate. Il periodo usa la data effettiva di pagamento.',
    categorySpendingFrom: 'Pagate dal',
    categorySpendingTo: 'Pagate fino al',
    categorySpendingTotal: 'Totale pagato',
    categorySpendingCount: 'Bollette pagate: {count}',
    categorySpendingInvalid: 'La data iniziale non può superare quella finale.',
  },
  es: {
    categorySpendingTitle: 'Gastos por tipo de factura',
    categorySpendingHelp: 'Solo facturas pagadas; el periodo usa la fecha real de pago.',
    categorySpendingFrom: 'Pagadas desde',
    categorySpendingTo: 'Pagadas hasta',
    categorySpendingTotal: 'Total pagado',
    categorySpendingCount: 'Facturas pagadas: {count}',
    categorySpendingInvalid: 'La fecha inicial no puede ser posterior a la final.',
  },
  fr: {
    categorySpendingTitle: 'Dépenses par type de facture',
    categorySpendingHelp: 'Factures payées uniquement, selon leur date de paiement réelle.',
    categorySpendingFrom: 'Payées du',
    categorySpendingTo: 'Payées au',
    categorySpendingTotal: 'Total payé',
    categorySpendingCount: 'Factures payées : {count}',
    categorySpendingInvalid: 'La date de début doit précéder la date de fin.',
  },
  de: {
    categorySpendingTitle: 'Ausgaben nach Rechnungsart',
    categorySpendingHelp: 'Nur bezahlte Rechnungen, nach dem tatsächlichen Zahlungsdatum.',
    categorySpendingFrom: 'Bezahlt ab',
    categorySpendingTo: 'Bezahlt bis',
    categorySpendingTotal: 'Insgesamt bezahlt',
    categorySpendingCount: 'Bezahlte Rechnungen: {count}',
    categorySpendingInvalid: 'Das Startdatum darf nicht nach dem Enddatum liegen.',
  },
  pt: {
    categorySpendingTitle: 'Despesas por tipo de fatura',
    categorySpendingHelp: 'Apenas faturas pagas, pela data efetiva de pagamento.',
    categorySpendingFrom: 'Pagas desde',
    categorySpendingTo: 'Pagas até',
    categorySpendingTotal: 'Total pago',
    categorySpendingCount: 'Faturas pagas: {count}',
    categorySpendingInvalid: 'A data inicial não pode ser posterior à data final.',
  },
  tr: {
    categorySpendingTitle: 'Fatura türüne göre harcamalar',
    categorySpendingHelp: 'Yalnızca ödemesi onaylanmış faturalar dahildir. Tarih aralığı gerçek ödeme tarihine göre belirlenir.',
    categorySpendingFrom: 'Ödeme başlangıç tarihi',
    categorySpendingTo: 'Ödeme bitiş tarihi',
    categorySpendingTotal: 'Toplam ödenen',
    categorySpendingCount: 'Ödenen fatura sayısı: {count}',
    categorySpendingInvalid: 'Başlangıç tarihi bitiş tarihinden sonra olamaz.',
  },
})) Object.assign(TEXT[language], labels)
for (const [language, labels] of Object.entries(BILLY_PLACEHOLDER_TEXT)) {
  Object.assign(TEXT[language], labels)
}
// Languages using the shared extended panel labels receive the advance-payment
// controls here, alongside the full English/Italian/Turkish dashboard strings.
for (const [language, labels] of Object.entries({
  es: {
    prepaidTitle: 'Crédito de reembolso anticipado', prepaidHelp: 'Registra dinero recibido por cuotas futuras; Billy lo descontará automáticamente.',
    prepaidAdd: 'Registrar anticipo', prepaidRule: 'Gasto recurrente', prepaidFrom: 'Pagado por', prepaidTo: 'Recibido por',
    prepaidAmount: 'Importe recibido', prepaidNote: 'Nota (opcional)', prepaidRemaining: 'Crédito restante', prepaidUsed: 'Utilizado',
    prepaidUndo: 'Anular anticipo', prepaidUndoConfirm: '¿Anular este anticipo? Las cuotas cubiertas volverán a estar pendientes.',
    prepaidNoRules: 'Configura primero un gasto recurrente compartido.',
  },
  fr: {
    prepaidTitle: 'Crédit de remboursement anticipé', prepaidHelp: 'Enregistrez une avance pour les prochaines échéances. Billy la déduira automatiquement.',
    prepaidAdd: 'Enregistrer une avance', prepaidRule: 'Dépense récurrente', prepaidFrom: 'Versé par', prepaidTo: 'Reçu par',
    prepaidAmount: 'Montant reçu', prepaidNote: 'Note (facultative)', prepaidRemaining: 'Crédit restant', prepaidUsed: 'Utilisé',
    prepaidUndo: "Annuler l’avance", prepaidUndoConfirm: 'Annuler cette avance ? Les parts couvertes seront à nouveau dues.',
    prepaidNoRules: "Configurez d’abord une dépense récurrente partagée.",
  },
  de: {
    prepaidTitle: 'Vorauszahlungsguthaben', prepaidHelp: 'Erhaltene Vorauszahlungen für künftige Raten erfassen; Billy verrechnet sie automatisch.',
    prepaidAdd: 'Vorauszahlung erfassen', prepaidRule: 'Wiederkehrende Ausgabe', prepaidFrom: 'Gezahlt von', prepaidTo: 'Erhalten von',
    prepaidAmount: 'Erhaltener Betrag', prepaidNote: 'Notiz (optional)', prepaidRemaining: 'Restguthaben', prepaidUsed: 'Verwendet',
    prepaidUndo: 'Vorauszahlung rückgängig', prepaidUndoConfirm: 'Vorauszahlung stornieren? Die gedeckten Anteile werden wieder fällig.',
    prepaidNoRules: 'Zuerst eine geteilte wiederkehrende Ausgabe einrichten.',
  },
  pt: {
    prepaidTitle: 'Crédito de reembolso antecipado', prepaidHelp: 'Registe um adiantamento para prestações futuras; Billy desconta-o automaticamente.',
    prepaidAdd: 'Registar adiantamento', prepaidRule: 'Despesa recorrente', prepaidFrom: 'Pago por', prepaidTo: 'Recebido por',
    prepaidAmount: 'Montante recebido', prepaidNote: 'Nota (opcional)', prepaidRemaining: 'Crédito restante', prepaidUsed: 'Utilizado',
    prepaidUndo: 'Anular adiantamento', prepaidUndoConfirm: 'Anular este adiantamento? As quotas cobertas voltarão a estar pendentes.',
    prepaidNoRules: 'Configure primeiro uma despesa recorrente partilhada.',
  },
})) Object.assign(TEXT[language], labels)
function languageOf(hass) {
  const raw =
    hass?.language || hass?.locale?.language || navigator.language || 'en'
  const language = String(raw).toLowerCase().split(/[-_]/)[0]
  return ['en', 'it', 'es', 'fr', 'de', 'pt', 'tr'].includes(language)
    ? language
    : 'en'
}

function localeOf(hass) {
  const raw =
    hass?.locale?.language || hass?.language || navigator.language || 'en-US'
  return String(raw).replace('_', '-')
}

// Resolve a backend/runtime error to a localized message. Websocket errors carry
// a stable `code`; unknown codes and plain JS errors fall back to the message.
function errorText(hass, error, fallback = '') {
  const code = error?.code
  if (code) {
    const lang = languageOf(hass)
    const table = BILLY_ERROR_TEXT[lang] || BILLY_ERROR_TEXT.en || {}
    if (table[code]) return table[code]
  }
  return String(error?.message || fallback || error)
}

// Recurring-frequency labels by language: known interval -> label, plus an
// `other` builder for uncommon intervals. Falls back to English.
const RECURRING_FREQUENCY_LABELS = {
  en: {
    labels: { 1: 'Monthly', 2: 'Every 2 months', 3: 'Quarterly', 4: 'Every 4 months', 6: 'Every 6 months', 12: 'Yearly' },
    other: (n) => `Every ${n} months`,
  },
  it: {
    labels: { 1: 'Mensile', 2: 'Bimestrale', 3: 'Trimestrale', 4: 'Quadrimestrale', 6: 'Semestrale', 12: 'Annuale' },
    other: (n) => `Ogni ${n} mesi`,
  },
  es: {
    labels: { 1: 'Mensual', 2: 'Cada 2 meses', 3: 'Trimestral', 4: 'Cada 4 meses', 6: 'Cada 6 meses', 12: 'Anual' },
    other: (n) => `Cada ${n} meses`,
  },
  fr: {
    labels: { 1: 'Mensuel', 2: 'Tous les 2 mois', 3: 'Trimestriel', 4: 'Tous les 4 mois', 6: 'Tous les 6 mois', 12: 'Annuel' },
    other: (n) => `Tous les ${n} mois`,
  },
  de: {
    labels: { 1: 'Monatlich', 2: 'Alle 2 Monate', 3: 'Vierteljährlich', 4: 'Alle 4 Monate', 6: 'Alle 6 Monate', 12: 'Jährlich' },
    other: (n) => `Alle ${n} Monate`,
  },
  pt: {
    labels: { 1: 'Mensal', 2: 'A cada 2 meses', 3: 'Trimestral', 4: 'A cada 4 meses', 6: 'A cada 6 meses', 12: 'Anual' },
    other: (n) => `A cada ${n} meses`,
  },
  tr: {
    labels: { 1: 'Aylık', 2: '2 ayda bir', 3: '3 ayda bir', 4: '4 ayda bir', 6: '6 ayda bir', 12: 'Yıllık' },
    other: (n) => `${n} ayda bir`,
  },
}

function tFor(hass, key, vars = {}) {
  const lang = languageOf(hass)
  let text = TEXT[lang]?.[key] ?? TEXT.en[key] ?? key
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value))
  }
  return text
}

function categorySplit(data, category) {
  if (Array.isArray(category?.effective_default_split)) return category.effective_default_split
  if (category?.default_split?.length) return category.default_split
  return data?.equal_split ?? data?.default_split ?? []
}

function allocationPayers(data, row) {
  const ids = new Set([row?.payer_id, ...(row?.split || []).map(part => part.payer_id)])
  for (const category of data?.categories || []) {
    ids.add(category.default_payer_id)
    for (const part of categorySplit(data, category)) ids.add(part.payer_id)
  }
  return (data?.payers || []).filter(payer => payer.enabled || ids.has(payer.id))
}

function applyAllocation(card, selector, split) {
  const shares = new Map((split || []).map(part => [String(part.payer_id), Number(part.percentage)]))
  for (const input of card.querySelectorAll(selector))
    input.value = shares.get(input.dataset.payer) ?? 0
}

function paymentMethodName(hass, method) {
  const key = String(method || '').toLowerCase()
  if (key === 'paypal') return 'PayPal'
  if (key === 'revolut') return 'Revolut'
  if (key === 'venmo') return 'Venmo'
  if (key === 'cashapp') return 'Cash App'
  return tFor(hass, 'paymentNotConfigured')
}

function paymentUrlFor(method, handle, amount, currency = 'EUR') {
  const key = String(method || '').toLowerCase()
  const safe = encodeURIComponent(String(handle || '').trim())
  if (!safe) return ''
  if (key === 'paypal')
    return `https://paypal.me/${safe}/${Number(amount || 0).toFixed(2)}${encodeURIComponent(String(currency || 'EUR').toUpperCase())}`
  if (key === 'revolut') return `https://revolut.me/${safe}`
  if (key === 'venmo') return `https://venmo.com/u/${safe}`
  if (key === 'cashapp') return `https://cash.app/$${safe}`
  return ''
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function safeColor(value) {
  const text = String(value || '').trim()
  return /^#[0-9a-fA-F]{6}$/.test(text) ? text : '#7b8794'
}

function safeDocumentUrl(value) {
  try {
    const url = new URL(String(value || ''))
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : ''
  } catch (_error) {
    return ''
  }
}

const PDF_TEXT = {
  en: {
    attachment: 'PDF attachment', view: 'View PDF', upload: 'Upload PDF', replace: 'Replace PDF',
    remove: 'Delete PDF', noDocument: 'No PDF attached', close: 'Close PDF',
    pendingFile: 'Select a PDF file (up to 8 MiB).',
    fileInvalid: 'Choose a valid PDF file, at most 8 MiB.',
    uploadConfirm: 'Upload this PDF to the bill?',
    replaceConfirm: 'Replace the existing PDF? The previous archived file will be deleted.',
    deleteConfirm: 'Permanently delete this PDF from Billy?',
    archiveConfirm: 'Download and archive the PDF from the configured source?',
    billSaveConfirm: 'Confirm saving these bill changes?',
    uploaded: 'PDF saved.', removed: 'PDF removed.',
    cleanupFailed: 'The bill was updated, but the previous PDF could not be removed from storage.',
  },
  it: {
    attachment: 'Allegato PDF', view: 'Visualizza PDF', upload: 'Carica PDF', replace: 'Sostituisci PDF',
    remove: 'Elimina PDF', noDocument: 'Nessun PDF allegato', close: 'Chiudi PDF',
    pendingFile: 'Seleziona un PDF (massimo 8 MiB).',
    fileInvalid: 'Seleziona un PDF valido, massimo 8 MiB.',
    uploadConfirm: 'Confermi il caricamento di questo PDF nella bolletta?',
    replaceConfirm: 'Confermi la sostituzione del PDF? Il precedente file archiviato sarà eliminato.',
    deleteConfirm: 'Confermi l’eliminazione definitiva del PDF da Billy?',
    archiveConfirm: 'Confermi il download e l’archiviazione del PDF dalla fonte configurata?',
    billSaveConfirm: 'Confermi il salvataggio delle modifiche alla bolletta?',
    uploaded: 'PDF salvato.', removed: 'PDF eliminato.',
    cleanupFailed: 'Bolletta aggiornata, ma non è stato possibile rimuovere il vecchio PDF dall’archivio.',
  },
  es: {
    attachment: 'PDF adjunto', view: 'Ver PDF', upload: 'Subir PDF', replace: 'Sustituir PDF',
    remove: 'Eliminar PDF', noDocument: 'No hay PDF adjunto', close: 'Cerrar PDF',
    pendingFile: 'Selecciona un PDF (máximo 8 MiB).',
    fileInvalid: 'Selecciona un PDF válido de hasta 8 MiB.',
    uploadConfirm: '¿Confirmas subir este PDF a la factura?',
    replaceConfirm: '¿Sustituir el PDF? Se borrará el archivo anterior.',
    deleteConfirm: '¿Eliminar definitivamente este PDF de Billy?',
    archiveConfirm: '¿Descargar y archivar el PDF desde la fuente configurada?',
    billSaveConfirm: '¿Guardar los cambios de la factura?',
    uploaded: 'PDF guardado.', removed: 'PDF eliminado.',
    cleanupFailed: 'La factura se actualizó, pero el PDF anterior no se pudo borrar del archivo.',
  },
  fr: {
    attachment: 'Pièce jointe PDF', view: 'Voir le PDF', upload: 'Importer un PDF', replace: 'Remplacer le PDF',
    remove: 'Supprimer le PDF', noDocument: 'Aucun PDF joint', close: 'Fermer le PDF',
    pendingFile: 'Sélectionnez un PDF (8 Mio maximum).',
    fileInvalid: 'Sélectionnez un PDF valide de 8 Mio maximum.',
    uploadConfirm: 'Confirmer l’importation de ce PDF pour la facture ?',
    replaceConfirm: 'Remplacer le PDF ? Le fichier précédent sera supprimé.',
    deleteConfirm: 'Supprimer définitivement ce PDF de Billy ?',
    archiveConfirm: 'Télécharger et archiver le PDF depuis la source configurée ?',
    billSaveConfirm: 'Enregistrer les modifications de la facture ?',
    uploaded: 'PDF enregistré.', removed: 'PDF supprimé.',
    cleanupFailed: 'La facture a été mise à jour, mais le PDF précédent n’a pas pu être supprimé.',
  },
  de: {
    attachment: 'PDF-Anhang', view: 'PDF ansehen', upload: 'PDF hochladen', replace: 'PDF ersetzen',
    remove: 'PDF löschen', noDocument: 'Kein PDF angehängt', close: 'PDF schließen',
    pendingFile: 'PDF auswählen (maximal 8 MiB).',
    fileInvalid: 'Gültiges PDF mit höchstens 8 MiB auswählen.',
    uploadConfirm: 'Dieses PDF zur Rechnung hochladen?',
    replaceConfirm: 'PDF ersetzen? Die bisherige Datei wird gelöscht.',
    deleteConfirm: 'Dieses PDF endgültig aus Billy löschen?',
    archiveConfirm: 'PDF aus der konfigurierten Quelle herunterladen und archivieren?',
    billSaveConfirm: 'Änderungen an der Rechnung speichern?',
    uploaded: 'PDF gespeichert.', removed: 'PDF gelöscht.',
    cleanupFailed: 'Die Rechnung wurde aktualisiert, aber das vorherige PDF konnte nicht gelöscht werden.',
  },
  pt: {
    attachment: 'Anexo PDF', view: 'Ver PDF', upload: 'Carregar PDF', replace: 'Substituir PDF',
    remove: 'Eliminar PDF', noDocument: 'Sem PDF anexado', close: 'Fechar PDF',
    pendingFile: 'Selecione um PDF (máximo 8 MiB).',
    fileInvalid: 'Selecione um PDF válido até 8 MiB.',
    uploadConfirm: 'Confirmar o carregamento deste PDF para a fatura?',
    replaceConfirm: 'Substituir o PDF? O ficheiro anterior será eliminado.',
    deleteConfirm: 'Eliminar definitivamente este PDF do Billy?',
    archiveConfirm: 'Transferir e arquivar o PDF da origem configurada?',
    billSaveConfirm: 'Guardar as alterações à fatura?',
    uploaded: 'PDF guardado.', removed: 'PDF eliminado.',
    cleanupFailed: 'A fatura foi atualizada, mas não foi possível eliminar o PDF anterior.',
  },
  tr: {
    attachment: 'PDF eki', view: 'PDF’yi görüntüle', upload: 'PDF yükle', replace: 'PDF’yi değiştir',
    remove: 'PDF’yi sil', noDocument: 'Ekli PDF yok', close: 'PDF’yi kapat',
    pendingFile: 'Bir PDF dosyası seçin (en fazla 8 MiB).',
    fileInvalid: 'En fazla 8 MiB boyutunda geçerli bir PDF dosyası seçin.',
    uploadConfirm: 'Bu PDF faturaya eklensin mi?',
    replaceConfirm: 'Mevcut PDF değiştirilsin mi? Arşivdeki önceki dosya silinecek.',
    deleteConfirm: 'Bu PDF Billy’den kalıcı olarak silinsin mi?',
    archiveConfirm: 'PDF yapılandırılan kaynaktan indirilip arşivlensin mi?',
    billSaveConfirm: 'Faturada yapılan değişiklikler kaydedilsin mi?',
    uploaded: 'PDF kaydedildi.', removed: 'PDF kaldırıldı.',
    cleanupFailed: 'Fatura güncellendi ancak önceki PDF depolama alanından kaldırılamadı.',
  },
}

function pdfContentBlob(payload, hass) {
  if (!payload?.content_base64 || payload.mime_type !== 'application/pdf') {
    throw new Error(tFor(hass, 'invalidPdfResponse'))
  }
  const binary = atob(payload.content_base64)
  const content = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  if (String.fromCharCode(...content.slice(0, 5)) !== '%PDF-') {
    throw new Error(tFor(hass, 'invalidPdfDocument'))
  }
  return new Blob([content], { type: 'application/pdf' })
}

// The Home Assistant Android app cannot render PDFs inside its WebView: an
// iframe's blob: URL is handed to Android, which has no app to open it.
// Downloads are supported, though: the app fetches the blob itself and saves
// it to the phone's Downloads folder.
function isAndroidCompanionApp() {
  // V1 bridge (addJavascriptInterface) or V2 bridge (WebMessageListener, used
  // by current apps with recent servers). As a fallback, the app's user agent
  // ends with e.g. "Home Assistant/2026.10.1-24906 (Android 17; Pixel Fold)";
  // older versions wrote "HomeAssistant/". The iOS app is excluded on purpose:
  // its WebView renders PDFs inline.
  return Boolean(window.externalApp || window.externalAppV2)
    || /\bHome ?Assistant\/[^(]*\(Android\b/.test(navigator.userAgent || '')
}

function downloadPdfBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename || 'billy.pdf'
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  // The companion app reads the blob asynchronously, so keep it alive briefly.
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

function encodePdfChunk(bytes) {
  const pieces = []
  for (let start = 0; start < bytes.length; start += 8192) {
    pieces.push(String.fromCharCode(...bytes.subarray(start, start + 8192)))
  }
  return btoa(pieces.join(''))
}

function downloadExportPayload(result, hass) {
  if (!result?.content_base64) throw new Error(tFor(hass, 'emptyExport'))
  const binary = atob(result.content_base64)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  const blob = new Blob([bytes], {
    type: result.mime_type || 'application/octet-stream',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = result.filename || 'billy-export'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

class BillyDashboard extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._hass = null
    this._data = null
    this._parserData = null
    this._loading = false
    this._error = null
    this._unsubscribeBills = null
    this._unsubscribeImports = null
    this._chartMonths = 12
    this._chartYear = 'all'
    this._chartDisabled = new Set()
    this._chartFilterOpen = false
    this._chartView = 'stacked'
    this._showIncomeLine = false
    this._chartPreferencesLoadedFor = null
    this._house = 'all'
    this._houseReloadPending = false
  }

  set hass(value) {
    const previousConnection = this._hass?.connection
    const connectionChanged =
      previousConnection && previousConnection !== value?.connection
    const firstAssignment = !this._hass
    this._hass = value
    this._loadChartPreferences()
    if (!this.isConnected) return
    if (connectionChanged) {
      this._unsubscribeBills?.()
      this._unsubscribeImports?.()
      this._unsubscribeBills = null
      this._unsubscribeImports = null
    }
    if (firstAssignment || connectionChanged) this._subscribe()
    if (firstAssignment || connectionChanged || !this._data) this._load()
  }

  get hass() {
    return this._hass
  }

  connectedCallback() {
    this._subscribe()
    this._load()
  }

  disconnectedCallback() {
    this._unsubscribeBills?.()
    this._unsubscribeImports?.()
    this._unsubscribeBills = null
    this._unsubscribeImports = null
  }

  async _subscribe() {
    if (!this._hass) return
    if (!this._unsubscribeBills) {
      try {
        this._unsubscribeBills = await this._hass.connection.subscribeEvents(
          () => this._load(),
          'bill_tracker_updated',
        )
      } catch (_error) {}
    }
    if (!this._unsubscribeImports) {
      try {
        this._unsubscribeImports = await this._hass.connection.subscribeEvents(
          () => this._load(),
          'bill_tracker_import_updated',
        )
      } catch (_error) {}
    }
  }

  async _load() {
    if (!this._hass) return
    if (this._loading) {
      this._houseReloadPending = true
      return
    }
    const requestedHouse = this._house
    this._loading = true
    this._render()
    try {
      const [data, parserData] = await Promise.all([
        this._hass.callWS({
          type: 'bill_tracker/list', forecast_months: 12,
          ...(requestedHouse !== 'all' ? { house_id: requestedHouse } : {}),
        }),
        this._hass
          .callWS({ type: 'bill_tracker/parser/list' })
          .catch(() => null),
      ])
      if (requestedHouse === this._house) {
        this._data = data
        this._parserData = parserData
        this._sanitizeChartPreferences()
        this._error = null
      } else this._houseReloadPending = true
    } catch (error) {
      if (requestedHouse !== 'all' &&
          (error?.code === 'invalid_house' || String(error?.message || '').includes('House not found'))) {
        this._house = 'all'
        this._houseReloadPending = true
        this._error = null
      } else {
        this._error = errorText(this._hass, error)
      }
    } finally {
      this._loading = false
      this._render()
      if (this._houseReloadPending) {
        this._houseReloadPending = false
        this._load()
      }
    }
  }

  _t(key, vars = {}) {
    return tFor(this._hass, key, vars)
  }

  _money(value) {
    const currency =
      this._data?.currency || this._hass?.config?.currency || 'EUR'
    try {
      return new Intl.NumberFormat(localeOf(this._hass), {
        style: 'currency',
        currency,
      }).format(Number(value || 0))
    } catch (_error) {
      return `${Number(value || 0).toFixed(2)} ${currency}`
    }
  }

  _compactMoney(value) {
    const currency =
      this._data?.currency || this._hass?.config?.currency || 'EUR'
    try {
      return new Intl.NumberFormat(localeOf(this._hass), {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(Number(value || 0))
    } catch (_error) {
      return `${Math.round(Number(value || 0))} ${currency}`
    }
  }

  _monthLabel(row, short = true) {
    if (!row) return ''
    return new Intl.DateTimeFormat(localeOf(this._hass), {
      month: short ? 'short' : 'long',
      year: '2-digit',
    }).format(new Date(Number(row.year), Number(row.month) - 1, 1))
  }

  _date(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''))
    if (!match) return ''
    return new Intl.DateTimeFormat(localeOf(this._hass), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(
      new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
    )
  }

  _categoryByName(name) {
    return (
      (this._data?.categories || []).find((item) => item.name === name) || null
    )
  }

  _categoryLabel(category) {
    return billyCategoryLabel(this._hass, category)
  }

  _billCategoryLabel(row) {
    return this._categoryLabel((this._data?.categories || []).find(
      (category) => category.id === row?.category_id,
    ) || {
      id: row?.category_id || '', name: row?.category || '',
    }) || row?.category || ''
  }

  _currentRow() {
    const now = new Date()
    const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    return (this._data?.monthly || []).find((row) => row.key === key) || null
  }

  _parserStats() {
    const catalogRows = this._parserData?.catalog?.parsers || []
    const installedRows = this._parserData?.installed || []
    const officialInstalled = installedRows.filter(
      (row) => row.source !== 'custom',
    )
    const byId = new Map(catalogRows.map((row) => [String(row.id), row]))
    let updates = 0
    for (const installed of officialInstalled) {
      const remote = byId.get(String(installed.id))
      if (
        remote &&
        Number(remote.version || 0) > Number(installed.version || 0)
      )
        updates += 1
    }
    return {
      installed: installedRows.length,
      updates,
      pending: (this._parserData?.imports || []).filter(
        (row) => row.status === 'pending',
      ).length,
    }
  }

  _chartYears() {
    const years = new Set([new Date().getFullYear()])
    for (const source of [
      this._data?.monthly || [],
      this._data?.forecast || [],
      this._data?.income_monthly || [],
      this._data?.income_forecast || [],
    ]) {
      for (const row of source) {
        const year = Number(row.year)
        if (Number.isInteger(year) && year > 0) years.add(year)
      }
    }
    for (const row of this._data?.recurring_history || []) {
      if (!row.paid || row.already_recorded) continue
      const match = /^(\d{4})-\d{2}-\d{2}$/.exec(String(row.payment_date || ''))
      if (match) years.add(Number(match[1]))
    }
    return [...years].sort((a, b) => b - a)
  }

  _chartDescription() {
    if (this._chartYear !== 'all') {
      return this._t('chartYearHelp', { year: this._chartYear })
    }
    return this._t('chartRollingHelp', { months: this._chartMonths })
  }

  _chartPreferencesKey() {
    const userId = String(this._hass?.user?.id || 'local')
    return `billy.chart.preferences.v1:${userId}`
  }

  _loadChartPreferences() {
    if (!this._hass) return
    const key = this._chartPreferencesKey()
    if (this._chartPreferencesLoadedFor === key) return
    this._chartPreferencesLoadedFor = key
    try {
      const raw = globalThis.localStorage?.getItem(key)
      if (!raw) return
      const saved = JSON.parse(raw)
      const months = Number(saved?.months)
      if ([3, 6, 12, 18, 24, 36].includes(months)) this._chartMonths = months
      const year = String(saved?.year ?? 'all')
      this._chartYear = year === 'all' || /^\d{4}$/.test(year) ? year : 'all'
      this._chartView = ['stacked', 'separate'].includes(saved?.view)
        ? saved.view
        : 'stacked'
      this._showIncomeLine = Boolean(saved?.income)
      this._chartDisabled = new Set(
        Array.isArray(saved?.disabled)
          ? saved.disabled.map((item) => String(item)).filter(Boolean)
          : [],
      )
    } catch (_error) {
      // Storage can be unavailable in private/restricted browser contexts.
    }
  }

  _saveChartPreferences() {
    try {
      globalThis.localStorage?.setItem(
        this._chartPreferencesKey(),
        JSON.stringify({
          months: this._chartMonths,
          year: this._chartYear,
          view: this._chartView,
          income: this._showIncomeLine,
          disabled: [...this._chartDisabled],
        }),
      )
    } catch (_error) {
      // Chart controls still work normally when persistence is unavailable.
    }
  }

  _sanitizeChartPreferences() {
    if (this._chartYear === 'all') return
    const years = new Set(this._chartYears().map((year) => String(year)))
    if (!years.has(String(this._chartYear))) this._chartYear = 'all'
  }

  _chartItemEnabled(key) {
    return !this._chartDisabled.has(String(key))
  }

  _chartActualPoints() {
    const now = new Date()
    const points = []
    if (this._chartYear === 'all') {
      const monthCount = Math.max(
        3,
        Math.min(36, Number(this._chartMonths || 12)),
      )
      for (let offset = monthCount - 1; offset >= 0; offset -= 1) {
        points.push(new Date(now.getFullYear(), now.getMonth() - offset, 1))
      }
      return points
    }

    const year = Number(this._chartYear)
    const currentYear = now.getFullYear()
    const lastMonth =
      year < currentYear ? 11 : year === currentYear ? now.getMonth() : -1
    for (let month = 0; month <= lastMonth; month += 1) {
      points.push(new Date(year, month, 1))
    }
    return points
  }

  _rawChartForecastRows() {
    return (this._data?.forecast || [])
      .filter(
        (row) =>
          this._chartYear === 'all' ||
          Number(row.year) === Number(this._chartYear),
      )
      .slice(0, this._chartYear === 'all' ? 6 : 12)
  }

  _availableChartFilterKeys() {
    const available = new Set()
    const actualKeys = new Set(
      this._chartActualPoints().map(
        (point) =>
          `${point.getFullYear()}-${String(point.getMonth() + 1).padStart(2, '0')}`,
      ),
    )

    for (const row of this._data?.monthly || []) {
      if (!actualKeys.has(String(row.key || ''))) continue
      for (const [name, rawAmount] of Object.entries(row.categories || {})) {
        if (Number(rawAmount || 0) <= 0) continue
        const category = this._categoryByName(name)
        if (category?.id) available.add(`bill:${category.id}`)
      }
    }

    for (const row of this._data?.recurring_history || []) {
      if (!row.paid || row.already_recorded) continue
      const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(String(row.payment_date || ''))
      if (!match || Number(row.actual_amount || 0) <= 0) continue
      if (!actualKeys.has(`${match[1]}-${match[2]}`)) continue
      const id = String(row.id || row.recurring_id || '')
      if (id) available.add(`recurring:${id}`)
    }

    for (const row of this._rawChartForecastRows()) {
      for (const [name, rawAmount] of Object.entries(row.categories || {})) {
        if (Number(rawAmount || 0) <= 0) continue
        const category = this._categoryByName(name)
        if (category?.id) available.add(`bill:${category.id}`)
      }
      for (const recurring of row.recurring_items || []) {
        if (Number(recurring.amount || 0) <= 0) continue
        const id = String(recurring.id || '')
        if (id) available.add(`recurring:${id}`)
      }
    }
    return available
  }

  _chartFilterOptions() {
    const available = this._availableChartFilterKeys()
    const categories = (this._data?.categories || [])
      .filter((category) => available.has(`bill:${category.id}`))
      .slice()
      .sort((a, b) =>
        String(a.name || '').localeCompare(
          String(b.name || ''),
          localeOf(this._hass),
        ),
      )
    const recurring = (this._data?.recurring_expenses || [])
      .filter((row) => available.has(`recurring:${row.id}`))
      .slice()
      .sort((a, b) =>
        String(a.name || '').localeCompare(
          String(b.name || ''),
          localeOf(this._hass),
        ),
      )
    if (!categories.length && !recurring.length) return ''
    const allItems = [
      ...categories.map((item) => ({
        key: `bill:${item.id}`,
        name: this._categoryLabel(item),
      })),
      ...recurring.map((item) => ({
        key: `recurring:${item.id}`,
        name: item.name,
      })),
    ]
    const selectedItems = allItems.filter((item) =>
      this._chartItemEnabled(item.key),
    )
    const selectedSummary =
      selectedItems.length === allItems.length
        ? this._t('chartAllExpenses')
        : selectedItems.length === 0
          ? this._t('chartNoneSelected')
          : selectedItems.length === 1
            ? selectedItems[0].name
            : this._t('chartSelectedCount', { count: selectedItems.length })
    return `<details class="chart-filter-combobox" ${this._chartFilterOpen ? 'open' : ''}>
      <summary aria-label="${escapeHtml(this._t('chartFilter'))}">
        <span class="chart-filter-summary-main"><ha-icon icon="mdi:filter-variant"></ha-icon><span><small>${escapeHtml(this._t('chartFilter'))}</small><strong>${escapeHtml(selectedSummary)}</strong></span></span>
        <span class="chart-filter-count">${selectedItems.length}/${allItems.length}</span>
        <ha-icon class="chart-filter-chevron" icon="mdi:chevron-down"></ha-icon>
      </summary>
      <div class="chart-filter-dropdown">
        <div class="chart-filter-head"><strong>${escapeHtml(this._t('chartFilter'))}</strong><div><button type="button" class="text-button" data-chart-enable-all>${escapeHtml(this._t('chartEnableAll'))}</button><button type="button" class="text-button" data-chart-disable-all>${escapeHtml(this._t('chartDisableAll'))}</button></div></div>
        <div class="chart-filter-groups">
        ${
          categories.length
            ? `<fieldset><legend>${escapeHtml(this._t('chartBillTypes'))}</legend><div class="chart-option-list">${categories
                .map((category) => {
                  const key = `bill:${category.id}`
                  const enabled = this._chartItemEnabled(key)
                  return `<label class="chart-option ${enabled ? 'active' : ''}" style="--option-color:${safeColor(category.color)}"><input type="checkbox" data-chart-toggle="${escapeHtml(key)}" ${enabled ? 'checked' : ''}><span class="chart-option-box" aria-hidden="true">✓</span><i></i><span>${escapeHtml(this._categoryLabel(category))}</span></label>`
                })
                .join('')}</div></fieldset>`
            : ''
        }
        ${
          recurring.length
            ? `<fieldset><legend>${escapeHtml(this._t('chartRecurringExpenses'))}</legend><div class="chart-option-list">${recurring
                .map((row) => {
                  const key = `recurring:${row.id}`
                  const enabled = this._chartItemEnabled(key)
                  return `<label class="chart-option ${enabled ? 'active' : ''}" style="--option-color:${safeColor(row.color)}"><input type="checkbox" data-chart-toggle="${escapeHtml(key)}" ${enabled ? 'checked' : ''}><span class="chart-option-box" aria-hidden="true">✓</span><i></i><span>${escapeHtml(row.name)}</span></label>`
                })
                .join('')}</div></fieldset>`
            : ''
        }
        </div>
      </div>
    </details>`
  }

  _actualChartRows() {
    const monthlyByKey = new Map(
      (this._data?.monthly || []).map((row) => [String(row.key), row]),
    )
    const recurringByKey = new Map()
    for (const occurrence of this._data?.recurring_history || []) {
      if (!occurrence.paid || occurrence.already_recorded) continue
      const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(
        String(occurrence.payment_date || ''),
      )
      if (!match) continue
      const key = `${match[1]}-${match[2]}`
      const bucket = recurringByKey.get(key) || {
        total: 0,
        kinds: {},
        items: [],
      }
      const amount = Math.max(0, Number(occurrence.actual_amount || 0))
      const kind = String(occurrence.kind || 'recurring')
      bucket.total += amount
      bucket.kinds[kind] = Number(bucket.kinds[kind] || 0) + amount
      bucket.items.push({
        id: String(occurrence.id || occurrence.recurring_id || ''),
        name: String(occurrence.name || this._recurringKindLabel(kind)),
        kind,
        amount,
        color: safeColor(occurrence.color),
        due_date: occurrence.due_date,
      })
      recurringByKey.set(key, bucket)
    }

    const points = this._chartActualPoints()

    const rows = []
    for (const point of points) {
      const year = point.getFullYear()
      const month = point.getMonth() + 1
      const key = `${year}-${String(month).padStart(2, '0')}`
      const bill = monthlyByKey.get(key) || {}
      const recurring = recurringByKey.get(key) || {
        total: 0,
        kinds: {},
        items: [],
      }
      const categories = { ...(bill.categories || {}) }
      for (const category of this._data?.categories || []) {
        if (!this._chartItemEnabled(`bill:${category.id}`)) {
          delete categories[category.name]
        }
      }
      const recurringItems = (recurring.items || []).filter((item) =>
        this._chartItemEnabled(`recurring:${item.id}`),
      )
      const billTotal = Object.values(categories).reduce(
        (sum, value) => sum + Math.max(0, Number(value || 0)),
        0,
      )
      const filteredRecurringTotal = recurringItems.reduce(
        (sum, item) => sum + Math.max(0, Number(item.amount || 0)),
        0,
      )
      rows.push({
        ...bill,
        year,
        month,
        key,
        total: billTotal + filteredRecurringTotal,
        bill_total: billTotal,
        recurring_total: filteredRecurringTotal,
        recurring: recurring.kinds,
        recurring_items: recurringItems,
        categories,
        kind: 'actual',
      })
    }
    return rows
  }

  _recurringKindLabel(kind) {
    if (kind === 'subscription') return this._t('subscription')
    if (kind === 'mortgage') return this._t('mortgage')
    if (kind === 'installment') return this._t('installment')
    return this._t('recurringGeneric')
  }

  _chartForecastRows() {
    return this._rawChartForecastRows().map((row) => {
      const categories = { ...(row.categories || {}) }
      for (const category of this._data?.categories || []) {
        if (!this._chartItemEnabled(`bill:${category.id}`)) {
          delete categories[category.name]
        }
      }
      const recurringItems = (row.recurring_items || []).filter((item) =>
        this._chartItemEnabled(`recurring:${item.id}`),
      )
      const billTotal = Object.values(categories).reduce(
        (sum, value) => sum + Math.max(0, Number(value || 0)),
        0,
      )
      const recurringTotal = recurringItems.reduce(
        (sum, item) => sum + Math.max(0, Number(item.amount || 0)),
        0,
      )
      return {
        ...row,
        categories,
        recurring_items: recurringItems,
        bill_total: billTotal,
        recurring_total: recurringTotal,
        total: billTotal + recurringTotal,
        kind: 'forecast',
      }
    })
  }

  _chartItems(row) {
    const items = []
    if (row.kind === 'actual') {
      for (const expense of this._data?.expenses || []) {
        if (!expense.paid) continue
        if (
          Number(expense.paid_year ?? expense.year) !== Number(row.year) ||
          Number(expense.paid_month ?? expense.month) !== Number(row.month)
        )
          continue
        const category = (this._data?.categories || []).find(
          (item) => item.id === expense.category_id,
        )
        if (!this._chartItemEnabled(`bill:${expense.category_id}`)) continue
        items.push({
          label: [this._billCategoryLabel(expense), expense.provider]
            .filter(Boolean)
            .join(' · '),
          amount: Math.max(0, Number(expense.amount || 0)),
          color: safeColor(category?.color || expense.category_color),
          forecast: false,
        })
      }
    } else {
      for (const [name, rawAmount] of Object.entries(row.categories || {})) {
        items.push({
          label: this._categoryLabel(this._categoryByName(name)) || name,
          amount: Math.max(0, Number(rawAmount || 0)),
          color: safeColor(this._categoryByName(name)?.color),
          forecast: true,
        })
      }
    }
    for (const recurring of row.recurring_items || []) {
      items.push({
        label: recurring.name || this._recurringKindLabel(recurring.kind),
        amount: Math.max(0, Number(recurring.amount || 0)),
        color: safeColor(recurring.color),
        forecast: row.kind === 'forecast',
      })
    }
    return items.filter((item) => item.amount > 0)
  }

  _chart() {
    const actual = this._actualChartRows()
    const forecast = this._chartForecastRows()
    const actualIncome = new Map(
      (this._data?.income_monthly || []).map((row) => [String(row.key), Number(row.total || 0)]),
    )
    const forecastIncome = new Map(
      (this._data?.income_forecast || []).map((row) => [String(row.key), Number(row.total || 0)]),
    )
    const incomeFor = (row) =>
      Math.max(0, (row.kind === 'forecast' ? forecastIncome : actualIncome).get(String(row.key)) || 0)
    if (
      !actual.some((row) => Number(row.total || 0) > 0) &&
      !forecast.some((row) => Number(row.total || 0) > 0) &&
      !(this._showIncomeLine && (actual.some((row) => incomeFor(row) > 0) ||
        forecast.some((row) => incomeFor({ ...row, kind: 'forecast' }) > 0)))
    ) {
      return `<div class="empty">${escapeHtml(this._t('noData'))}</div>`
    }

    const rows = [
      ...actual,
      ...forecast.map((row) => ({ ...row, kind: 'forecast' })),
    ]
    const separate = this._chartView === 'separate'
    const expenseMax =
      (separate
        ? Math.max(
            1,
            ...rows.flatMap((row) =>
              this._chartItems(row).map((item) => item.amount),
            ),
          )
        : Math.max(1, ...rows.map((row) => Number(row.total || 0))))
    const maxValue = Math.max(
      expenseMax,
      ...(this._showIncomeLine ? rows.map(incomeFor) : [0]),
    ) * 1.12
    const width = Math.max(900, rows.length * 72)
    const height = 330
    const left = 58
    const right = 24
    const top = 22
    const bottom = 54
    const plotWidth = width - left - right
    const plotHeight = height - top - bottom
    const step = plotWidth / Math.max(1, rows.length)
    const barWidth = Math.max(14, Math.min(42, step * 0.62))
    const x = (index) => left + step * index + step / 2
    const y = (value) =>
      top + plotHeight - (Number(value || 0) / maxValue) * plotHeight

    const grid = [0, 0.25, 0.5, 0.75, 1]
      .map((ratio) => {
        const gy = top + plotHeight * (1 - ratio)
        return `<line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}" class="grid" />
          <text x="${left - 8}" y="${gy + 4}" text-anchor="end" class="axis">${escapeHtml(this._compactMoney(maxValue * ratio))}</text>`
      })
      .join('')

    const bars = rows
      .map((row, index) => {
        const total = Math.max(0, Number(row.total || 0))
        const bx = x(index) - barWidth / 2
        if (separate) {
          const items = this._chartItems(row)
          if (!items.length) return ''
          const gap = 2
          const itemWidth = Math.max(
            3,
            Math.min(
              14,
              (step * 0.82 - gap * Math.max(0, items.length - 1)) /
                items.length,
            ),
          )
          const groupWidth =
            items.length * itemWidth + Math.max(0, items.length - 1) * gap
          const startX = x(index) - groupWidth / 2
          return items
            .map((item, itemIndex) => {
              const heightValue = (item.amount / maxValue) * plotHeight
              const itemX = startX + itemIndex * (itemWidth + gap)
              const className = item.forecast
                ? 'separate-bar forecast-separated'
                : 'separate-bar'
              return `<rect x="${itemX}" y="${top + plotHeight - heightValue}" width="${itemWidth}" height="${heightValue}" rx="2" fill="${item.color}" class="${className}"><title>${escapeHtml(`${item.label} · ${this._money(item.amount)}${item.forecast ? ` · ${this._t('forecast')}` : ''}`)}</title></rect>`
            })
            .join('')
        }

        let cursor = top + plotHeight
        const parts = []
        const entries = Object.entries(row.categories || {}).filter(
          ([, value]) => Number(value) > 0,
        )
        for (const [name, raw] of entries) {
          const value = Number(raw || 0)
          const segmentHeight = (value / maxValue) * plotHeight
          cursor -= segmentHeight
          const color = safeColor(this._categoryByName(name)?.color)
          const className = row.kind === 'forecast' ? 'forecast-segment' : ''
          parts.push(`<rect x="${bx}" y="${cursor}" width="${barWidth}" height="${segmentHeight}" fill="${color}" class="${className}">
            <title>${escapeHtml(`${this._categoryLabel(this._categoryByName(name)) || name} · ${this._money(value)}${row.kind === 'forecast' ? ` · ${this._t('forecast')}` : ''}`)}</title>
          </rect>`)
        }
        for (const recurring of row.recurring_items || []) {
          const value = Math.max(0, Number(recurring.amount || 0))
          if (!value) continue
          const segmentHeight = (value / maxValue) * plotHeight
          cursor -= segmentHeight
          const className =
            row.kind === 'forecast'
              ? 'forecast-segment recurring-segment'
              : 'recurring-segment'
          parts.push(
            `<rect x="${bx}" y="${cursor}" width="${barWidth}" height="${segmentHeight}" fill="${safeColor(recurring.color)}" class="${className}"><title>${escapeHtml(`${recurring.name || this._recurringKindLabel(recurring.kind)} · ${this._money(value)}${row.kind === 'forecast' ? ` · ${this._t('forecast')}` : ''}`)}</title></rect>`,
          )
        }
        return `<g>${parts.join('')}<title>${escapeHtml(`${this._monthLabel(row, false)} · ${this._money(total)}`)}</title></g>`
      })
      .join('')

    const labels = rows
      .map(
        (row, index) =>
          `<text x="${x(index)}" y="${height - 21}" text-anchor="middle" class="month ${row.kind === 'forecast' ? 'forecast-label' : ''}">${escapeHtml(this._monthLabel(row))}</text>`,
      )
      .join('')

    const incomeLine = this._showIncomeLine
      ? ['actual', 'forecast'].map((kind) => {
          const series = rows
            .map((row, index) => ({ row, index }))
            .filter(({ row }) => row.kind === kind)
          if (!series.length) return ''
          const points = series.map(({ row, index }) => `${x(index)},${y(incomeFor(row))}`).join(' ')
          const line = series.length > 1
            ? `<polyline points="${points}" fill="none" stroke="var(--success-color,#198C83)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${kind === 'forecast' ? 'stroke-dasharray="8 5"' : ''} />`
            : ''
          return `${line}${series.map(({ row, index }) => `<circle cx="${x(index)}" cy="${y(incomeFor(row))}" r="4" fill="var(--success-color,#198C83)" stroke="var(--card-background-color)" stroke-width="2"><title>${escapeHtml(`${this._t('incomeLine')} · ${this._monthLabel(row)} · ${this._money(incomeFor(row))}`)}</title></circle>`).join('')}`
        }).join('')
      : ''

    return `<div class="chart-scroll"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(this._t('spendingTrend'))}">${grid}${bars}${incomeLine}${labels}</svg></div>`
  }

  _chartLegend() {
    const items = []
    for (const category of this._data?.categories || []) {
      if (!this._chartItemEnabled(`bill:${category.id}`)) continue
      items.push(
        `<span><i style="background:${safeColor(category.color)}"></i>${escapeHtml(this._categoryLabel(category))}</span>`,
      )
    }
    for (const recurring of this._data?.recurring_expenses || []) {
      if (!this._chartItemEnabled(`recurring:${recurring.id}`)) continue
      items.push(
        `<span><i style="background:${safeColor(recurring.color)}"></i>${escapeHtml(recurring.name)}</span>`,
      )
    }
    items.push(
      `<span><i class="forecast-dot"></i>${escapeHtml(this._t('forecast'))}</span>`,
    )
    if (this._showIncomeLine)
      items.push(`<span><i style="background:var(--success-color,#198C83)"></i>${escapeHtml(this._t('incomeLine'))}</span>`)
    return items.join('')
  }

  _dueThisMonth() {
    const now = new Date()
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-`
    const today = `${prefix}${String(now.getDate()).padStart(2, '0')}`
    const bills = (this._data?.current_month_unpaid_bills ||
      (this._data?.expenses || []).filter(
        (row) => !row.paid && row.payment_status !== 'scheduled' && String(row.due_date || '').startsWith(prefix),
      ))
      .map(row => ({ ...row, source: 'bill' }))
    const recorded = new Set((this._data?.recurring_payments || [])
      .map(payment => `${payment.recurring_id}@${payment.due_date}`))
    // The full month's recurring charges belong in the checklist from day
    // one, but a payment confirmed early must never appear as still due.
    const recurring = (this._data?.current_month_recurring || [])
      .filter(row => !recorded.has(`${row.id}@${row.due_date}`))
      .map(row => ({ ...row, source: 'recurring' }))
    const rows = [...bills, ...recurring]
      .sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)))
    if (!rows.length)
      return `<div class="empty">${escapeHtml(this._t('noBillsDueThisMonth'))}</div>`
    return `<div class="compact-list">${rows
      .map(
        (row) => `<div class="compact-row">
          <div><strong>${escapeHtml(row.source === 'recurring' ? row.name || '' : this._billCategoryLabel(row))}</strong><small>${escapeHtml([row.source === 'recurring' ? this._t('recurringExpenses') : row.is_placeholder ? this._t('placeholderBill') : row.provider, row.due_date ? `${this._t('due')}: ${this._date(row.due_date)}` : this._t('unpaidThisMonth'), row.source === 'recurring' ? this._t(row.due_date > today ? 'recurringFutureInstallment' : 'recurringUnpaidInstallment') : ''].filter(Boolean).join(' · '))}</small></div>
          <strong>${escapeHtml(this._money(row.amount))}</strong>
        </div>`,
      )
      .join('')}</div>`
  }

  _upcoming() {
    const rows = (this._data?.upcoming || []).slice(0, 7)
    if (!rows.length)
      return `<div class="empty">${escapeHtml(this._t('noUpcoming'))}</div>`
    return `<div class="compact-list">${rows
      .map(
        (row) => `<div class="compact-row">
        <div><strong>${escapeHtml(row.category_id ? this._billCategoryLabel(row) : row.category || '')}</strong><small>${escapeHtml(row.source === 'recurring' && row.due_date ? `${row.recurring_kind === 'subscription' ? this._t('subscription') : row.recurring_kind === 'mortgage' ? this._t('mortgage') : row.recurring_kind === 'installment' ? this._t('installment') : this._t('recurringGeneric')} · ${this._date(row.due_date)}` : this._monthLabel(row, false))}</small></div>
        <b>${escapeHtml(this._money(row.amount))}</b>
      </div>`,
      )
      .join('')}</div>`
  }

  _recent() {
    const rows = (this._data?.expenses || [])
      .slice()
      .sort((a, b) => {
        const keyA = `${String(a.year).padStart(4, '0')}${String(a.month).padStart(2, '0')}${a.created_at || ''}`
        const keyB = `${String(b.year).padStart(4, '0')}${String(b.month).padStart(2, '0')}${b.created_at || ''}`
        return keyB.localeCompare(keyA)
      })
      .slice(0, 7)
    if (!rows.length)
      return `<div class="empty">${escapeHtml(this._t('noData'))}</div>`
    return `<div class="recent-list">${rows
      .map((row) => {
        const category = (this._data?.categories || []).find(
          (item) => item.id === row.category_id,
        )
        const subtitle = [row.provider, this._monthLabel(row, false)]
          .filter(Boolean)
          .join(' · ')
        return `<div class="recent-row">
          <i style="background:${safeColor(category?.color || row.category_color)}"></i>
          <div class="recent-main"><strong>${escapeHtml(this._billCategoryLabel(row))}</strong><small>${escapeHtml(subtitle)}</small></div>
          <div class="recent-value"><b>${escapeHtml(this._money(row.amount))}</b><span class="pill ${row.paid ? 'ok' : row.payment_status === 'scheduled' ? '' : 'warn'}">${escapeHtml(row.paid ? this._t('paid') : row.payment_status === 'scheduled' ? this._t('providerScheduled') : this._t('unpaid'))}</span></div>
        </div>`
      })
      .join('')}</div>`
  }

  _recurringOverview() {
    const summary = this._data?.summary || {}
    const rows = (this._data?.recurring_expenses || []).slice().sort((a, b) => {
      const statusOrder = { active: 0, inactive: 1, ended: 2 }
      const statusDiff =
        (statusOrder[a.status] ?? 3) - (statusOrder[b.status] ?? 3)
      if (statusDiff) return statusDiff
      return String(a.next_due_date || '9999').localeCompare(
        String(b.next_due_date || '9999'),
      )
    })
    const list = rows.length
      ? `<div class="recurring-overview-list">${rows
          .map((row) => {
            const kind =
              row.kind === 'subscription'
                ? this._t('subscription')
                : row.kind === 'mortgage'
                  ? this._t('mortgage')
                  : row.kind === 'installment'
                    ? this._t('installment')
                    : this._t('recurringGeneric')
            const status =
              row.status === 'active'
                ? this._t('recurringActive')
                : row.status === 'ended'
                  ? this._t('recurringEnded')
                  : this._t('recurringInactive')
            const due = row.next_due_date
              ? ` · ${this._t('nextCharge')}: ${this._date(row.next_due_date)}`
              : ''
            return `<div class="recurring-overview-row"><div><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(`${kind} · ${status}${due}`)}</small></div><b>${escapeHtml(this._money(row.amount))}</b></div>`
          })
          .join('')}</div>`
      : `<div class="empty">${escapeHtml(this._t('noRecurring'))}</div>`
    return `<article class="panel recurring-overview-panel">
      <div class="panel-head"><div><h2>${escapeHtml(this._t('recurringOverview'))}</h2><p>${escapeHtml(this._t('recurringOverviewHelp'))}</p></div><button class="secondary small" data-nav="recurring">${escapeHtml(this._t('manageRecurring'))}</button></div>
      <div class="recurring-stats">
        <div><span>${escapeHtml(this._t('recurringMonthly'))}</span><strong>${escapeHtml(this._money(summary.recurring_monthly_equivalent))}</strong></div>
        <div><span>${escapeHtml(this._t('recurringNextMonth'))}</span><strong>${escapeHtml(this._money(summary.recurring_next_month))}</strong></div>
        <div><span>${escapeHtml(this._t('recurringActiveCount'))}</span><strong>${Number(summary.active_recurring || 0)}</strong></div>
        <div><span>${escapeHtml(this._t('installmentsRemainingValue'))}</span><strong>${escapeHtml(this._money(summary.installment_remaining_total))}</strong></div>
      </div>
      ${list}
    </article>`
  }

  _reimbursements() {
    const debts = this._data?.debts || []
    const settlements = (this._data?.settlements || []).slice(0, 5)
    const credits = this._data?.prepayments || []
    const availableCredit = credits.reduce((sum, credit) => sum + Number(credit.remaining_amount || 0), 0)
    const prepaidHtml = `<div class="prepayment-section">
      <div class="panel-head"><div><h3>${escapeHtml(this._t('prepaidTitle'))}</h3><p>${escapeHtml(this._t('prepaidHelp'))}</p></div><button class="secondary small" id="prepayment-open">${escapeHtml(this._t('prepaidAdd'))}</button></div>
      ${credits.length ? `<div class="prepayment-summary"><span>${escapeHtml(this._t('prepaidRemaining'))}</span><strong>${escapeHtml(this._money(availableCredit))}</strong></div>
        ${credits.map(credit => `<div class="prepayment-row">
          <div><strong>${escapeHtml(credit.recurring_name || this._t('prepaidRule'))}</strong><small>${escapeHtml(`${credit.from_name} → ${credit.to_name}`)}</small></div>
          <div class="prepayment-metrics"><strong>${escapeHtml(this._money(credit.remaining_amount))}</strong><small>${escapeHtml(`${this._t('prepaidUsed')}: ${this._money(credit.used_amount)} / ${this._money(credit.amount)}`)}</small></div>
          <button class="secondary small" data-prepayment-undo="${escapeHtml(credit.id)}">${escapeHtml(this._t('prepaidUndo'))}</button>
        </div>`).join('')}` : ''}
    </div>`
    const debtHtml = debts.length
      ? `<div class="reimbursement-list">${debts
          .map(
            (debt) => `<div class="reimbursement-row">
          <div class="reimbursement-main"><strong>${escapeHtml(debt.from_name)} → ${escapeHtml(debt.to_name)}</strong><small>${escapeHtml(`${Number(debt.item_count ?? debt.expense_count ?? 0)} ${this._t('reimbursementItems')}`)}</small></div>
          <b>${escapeHtml(this._money(debt.amount))}</b>
          <div class="reimbursement-actions">
            <button class="secondary small" data-reimbursement-details="1" data-from="${escapeHtml(debt.from_payer_id)}" data-to="${escapeHtml(debt.to_payer_id)}">${escapeHtml(this._t('reimbursementDetails'))}</button>
            ${debt.payment_url ? `<a class="paypal" href="${escapeHtml(debt.payment_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('payWithMethod', { method: paymentMethodName(this._hass, debt.payment_method) }))}</a>` : `<button class="secondary small" disabled>${escapeHtml(this._t('paymentNotConfigured'))}</button>`}
            <button class="primary small" data-reimburse="1" data-from="${escapeHtml(debt.from_payer_id)}" data-to="${escapeHtml(debt.to_payer_id)}" data-amount="${Number(debt.amount || 0)}">${escapeHtml(this._t('confirmReimbursement'))}</button>
          </div>
        </div>`,
          )
          .join('')}</div>`
      : `<div class="reimbursement-empty">✓ ${escapeHtml(this._t('reimbursementsEven'))}</div>`

    const historyHtml = settlements.length
      ? `<div class="reimbursement-history"><h3>${escapeHtml(this._t('reimbursementHistory'))}</h3>${settlements
          .map(
            (row) => `<div class="history-row">
          <div><strong>${escapeHtml(`${row.from_name} → ${row.to_name}`)}</strong><small>${escapeHtml(new Date(row.created_at).toLocaleString(localeOf(this._hass)))}</small></div>
          <b>${escapeHtml(this._money(row.amount))}</b>
          <button class="secondary small" data-undo-reimbursement="${escapeHtml(row.id)}">${escapeHtml(this._t('undoReimbursement'))}</button>
        </div>`,
          )
          .join('')}</div>`
      : ''

    return `<article class="panel reimbursements-panel">
      <div class="panel-head"><div><h2>${escapeHtml(this._t('reimbursements'))}</h2><p>${escapeHtml(this._t('reimbursementsHelp'))}</p></div></div>
      ${prepaidHtml}${debtHtml}${historyHtml}
    </article>`
  }

  _openPrepaymentForm() {
    const rules = (this._data?.recurring_expenses || []).filter(rule =>
      rule.payer_id && rule.active !== false && (rule.split || []).some(part =>
        part.payer_id !== rule.payer_id && Number(part.percentage) > 0,
      ),
    )
    const modal = this.shadowRoot.getElementById('reimbursement-modal')
    const card = this.shadowRoot.getElementById('reimbursement-modal-card')
    if (!modal || !card) return
    card.innerHTML = `<div class="modal-head"><h3>${escapeHtml(this._t('prepaidAdd'))}</h3><button class="icon-close" id="prepay-close" type="button">×</button></div>
      ${rules.length ? `<form id="prepay-form" class="prepay-form">
        <label>${escapeHtml(this._t('prepaidRule'))}<select id="prepay-rule" required>${rules.map(rule => `<option value="${escapeHtml(rule.id)}">${escapeHtml(rule.name)}</option>`).join('')}</select></label>
        <label>${escapeHtml(this._t('prepaidFrom'))}<select id="prepay-from" required></select></label>
        <label>${escapeHtml(this._t('prepaidTo'))}<output id="prepay-to"></output></label>
        <label>${escapeHtml(this._t('prepaidAmount'))}<input id="prepay-amount" type="number" min="0.01" max="1000000000" step="0.01" required></label>
        <label>${escapeHtml(this._t('prepaidNote'))}<textarea id="prepay-note" maxlength="500" rows="2"></textarea></label>
        <p id="prepay-error" role="alert" class="prepay-error" hidden></p>
        <div class="modal-actions"><button class="secondary" id="prepay-cancel" type="button">${escapeHtml(this._t('cancel'))}</button><button class="primary" id="prepay-submit" type="submit">${escapeHtml(this._t('prepaidAdd'))}</button></div>
      </form>` : `<p>${escapeHtml(this._t('prepaidNoRules'))}</p>`}`
    modal.hidden = false
    const close = () => { modal.hidden = true }
    card.querySelector('#prepay-close')?.addEventListener('click', close)
    card.querySelector('#prepay-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    const ruleSelect = card.querySelector('#prepay-rule')
    const fromSelect = card.querySelector('#prepay-from')
    const refresh = () => {
      const rule = rules.find(row => row.id === ruleSelect?.value)
      if (!rule || !fromSelect) return
      fromSelect.innerHTML = (rule.split || []).filter(part =>
        part.payer_id !== rule.payer_id && Number(part.percentage) > 0,
      ).map(part => `<option value="${escapeHtml(part.payer_id)}">${escapeHtml((this._data.payers || []).find(p => p.id === part.payer_id)?.name || part.payer_id)}</option>`).join('')
      card.querySelector('#prepay-to').textContent = (this._data.payers || []).find(p => p.id === rule.payer_id)?.name || ''
    }
    ruleSelect?.addEventListener('change', refresh)
    refresh()
    card.querySelector('#prepay-form')?.addEventListener('submit', async event => {
      event.preventDefault()
      const rule = rules.find(row => row.id === ruleSelect.value)
      const amount = Number(card.querySelector('#prepay-amount').value)
      if (!rule || !Number.isFinite(amount) || amount <= 0) return
      const submit = card.querySelector('#prepay-submit')
      const errorNode = card.querySelector('#prepay-error')
      submit.disabled = true
      try {
        await this._hass.callWS({
          type: 'bill_tracker/prepayment/add',
          from_payer_id: fromSelect.value,
          to_payer_id: rule.payer_id,
          recurring_id: rule.id,
          amount,
          note: card.querySelector('#prepay-note').value,
        })
        close()
        await this._load()
      } catch (error) {
        errorNode.hidden = false
        errorNode.textContent = errorText(this._hass, error)
      } finally {
        submit.disabled = false
      }
    })
  }

  async _undoPrepayment(id) {
    if (!id || !confirm(this._t('prepaidUndoConfirm'))) return
    try {
      await this._hass.callWS({type: 'bill_tracker/prepayment/delete', prepayment_id: id})
      await this._load()
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _confirmReimbursement(button, lineItems = null, amountOverride = null) {
    if (!this._hass || !button) return
    const amount =
      amountOverride === null
        ? Number(button.dataset.amount || 0)
        : Number(amountOverride || 0)
    const from = button.dataset.from
    const to = button.dataset.to
    const fromName =
      (this._data?.payers || []).find((row) => row.id === from)?.name || ''
    const toName =
      (this._data?.payers || []).find((row) => row.id === to)?.name || ''
    if (
      !confirm(
        `${this._t('confirmReimbursement')}: ${this._money(amount)} · ${fromName} → ${toName}?`,
      )
    )
      return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/settlement/add',
        from_payer_id: from,
        to_payer_id: to,
        amount,
        ...(lineItems ? { line_items: lineItems } : {}),
        note: this._t('reimbursements'),
      })
      await this._load()
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _openReimbursementDetails(button) {
    const from = String(button?.dataset.from || '')
    const to = String(button?.dataset.to || '')
    const debt = (this._data?.debts || []).find(
      (row) => row.from_payer_id === from && row.to_payer_id === to,
    )
    const modal = this.shadowRoot.getElementById('reimbursement-modal')
    const card = this.shadowRoot.getElementById('reimbursement-modal-card')
    if (!debt || !modal || !card) return
    const items = Array.isArray(debt.items) ? debt.items : []
    card.innerHTML = `
      <div class="modal-head"><div><h3>${escapeHtml(this._t('reimbursementDetailsTitle'))}</h3><div class="hint">${escapeHtml(`${debt.from_name} → ${debt.to_name}`)}</div></div><button type="button" class="icon-close" id="reimbursement-close">×</button></div>
      <p class="reimbursement-detail-help">${escapeHtml(this._t('reimbursementDetailsHelp'))}</p>
      <div class="reimbursement-detail-list">
        ${items
          .map(
            (item, index) => `<label class="reimbursement-detail-row">
              <input type="checkbox" data-reimbursement-item="${index}" checked>
              <div><strong>${escapeHtml(item.label || (item.kind === 'recurring' ? this._t('reimbursementRecurring') : this._t('reimbursementBill')))}</strong><small>${escapeHtml(`${item.kind === 'recurring' ? this._t('reimbursementRecurring') : this._t('reimbursementBill')}${item.date ? ` · ${this._date(item.date)}` : ''}`)}</small></div>
              <b>${escapeHtml(this._money(item.amount))}</b>
            </label>`,
          )
          .join('')}
      </div>
      <div class="reimbursement-detail-total"><span>${escapeHtml(this._t('reimbursementSelected'))}</span><strong id="reimbursement-selected-total">${escapeHtml(this._money(debt.amount))}</strong></div>
      <div class="modal-actions">
        <button type="button" class="secondary" id="reimbursement-cancel">${escapeHtml(this._t('cancel'))}</button>
        ${
          debt.payment_method && debt.payment_handle
            ? `<a class="paypal" id="reimbursement-pay-selected" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('reimbursementPaySelected', { method: paymentMethodName(this._hass, debt.payment_method) }))}</a>`
            : ''
        }
        <button type="button" class="primary" id="reimbursement-confirm-selected">${escapeHtml(this._t('reimbursementConfirmSelected'))}</button>
      </div>`
    modal.hidden = false
    const selected = () =>
      [...card.querySelectorAll('[data-reimbursement-item]:checked')].map(
        (input) => items[Number(input.dataset.reimbursementItem)],
      )
    const refresh = () => {
      const rows = selected().filter(Boolean)
      const total = rows.reduce((sum, item) => sum + Number(item.amount || 0), 0)
      const totalNode = card.querySelector('#reimbursement-selected-total')
      if (totalNode) totalNode.textContent = this._money(total)
      const confirmButton = card.querySelector('#reimbursement-confirm-selected')
      if (confirmButton) confirmButton.disabled = rows.length === 0
      const pay = card.querySelector('#reimbursement-pay-selected')
      if (pay) {
        if (rows.length) {
          pay.href = paymentUrlFor(
            debt.payment_method,
            debt.payment_handle,
            total,
            this._data?.currency || 'EUR',
          )
          pay.removeAttribute('aria-disabled')
        } else {
          pay.removeAttribute('href')
          pay.setAttribute('aria-disabled', 'true')
        }
      }
      return { rows, total }
    }
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#reimbursement-close')?.addEventListener('click', close)
    card.querySelector('#reimbursement-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    for (const input of card.querySelectorAll('[data-reimbursement-item]')) {
      input.addEventListener('change', refresh)
    }
    card
      .querySelector('#reimbursement-confirm-selected')
      ?.addEventListener('click', async () => {
        const { rows, total } = refresh()
        if (!rows.length) return
        const proxy = {
          dataset: {
            from: debt.from_payer_id,
            to: debt.to_payer_id,
            amount: String(total),
          },
        }
        close()
        await this._confirmReimbursement(
          proxy,
          rows.map((item) => ({ kind: item.kind, id: item.id })),
          total,
        )
      })
    refresh()
  }

  async _undoReimbursement(id) {
    if (!this._hass || !id || !confirm(`${this._t('undoReimbursement')}?`))
      return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/settlement/delete',
        settlement_id: id,
      })
      await this._load()
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _render() {
    if (this._loading && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="loading">${escapeHtml(this._t('loading'))}</div>`
      return
    }
    if (this._error) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="error-card"><strong>${escapeHtml(this._t('error'))}</strong><p>${escapeHtml(this._error)}</p><button id="retry">${escapeHtml(this._t('retry'))}</button></div>`
      this.shadowRoot
        .getElementById('retry')
        ?.addEventListener('click', () => this._load())
      return
    }
    if (!this._data) return

    const summary = this._data.summary || {}
    const parserStats = this._parserStats()
    const cards = [
      [
        this._t('currentMonth'),
        this._money(summary.current_month),
        'mdi:calendar-month',
      ],
      [
        this._t('outstanding'),
        this._money(summary.outstanding_total),
        'mdi:clock-alert-outline',
      ],
      [this._t('yearTotal'), this._money(summary.year_total), 'mdi:chart-line'],
      [
        this._t('nextMonth'),
        this._money(summary.next_month_estimate),
        'mdi:crystal-ball',
      ],
      [
        this._t('pendingImports'),
        String(parserStats.pending),
        'mdi:file-search-outline',
      ],
      [this._t('parserUpdates'), String(parserStats.updates), 'mdi:update'],
    ]
    if (this._house !== 'all') cards.splice(4, 2)
    if ((this._data?.incomes || []).length) {
      cards.push(
        [this._t('incomeMonth'), this._money(this._data.income_summary?.month_received), 'mdi:cash-plus'],
        [this._t('incomeExpected'), this._money(this._data.income_summary?.month_pending), 'mdi:calendar-clock'],
      )
    }

    const chartFilters = this._chartFilterOptions()
    this.shadowRoot.innerHTML = `
      <style>${this._styles()}</style>
      <div class="dashboard">
        <div class="hero">
          <div>
            <h1>${escapeHtml(this._t('dashboard'))}</h1>
            <p>${escapeHtml(this._t('subtitle'))}</p>
          </div>
          <div class="hero-actions">
            <label class="house-switch"><span>${escapeHtml(this._t('house'))}</span><select id="dashboard-house">
              <option value="all" ${this._house === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allHouses'))}</option>
              ${(this._data.houses || []).map(row => `<option value="${escapeHtml(row.id)}" ${this._house === row.id ? 'selected' : ''}>${escapeHtml(row.name)}</option>`).join('')}
            </select></label>
            <button class="secondary" data-nav="parsers">${escapeHtml(this._t('viewParsers'))}</button>
            <button class="primary" data-nav="bills">${escapeHtml(this._t('viewBills'))}</button>
          </div>
        </div>
        <div class="kpis">${cards
          .map(
            ([label, value, icon]) =>
              `<article class="kpi"><ha-icon icon="${icon}"></ha-icon><div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div></article>`,
          )
          .join('')}</div>
        <div class="grid-main">
          <article class="panel chart-panel">
            <div class="panel-head"><div><h2>${escapeHtml(this._t('spendingTrend'))}</h2><p>${escapeHtml(this._chartDescription())}</p></div></div>
            ${chartFilters}
            <div class="chart-controls">
              <label><span>${escapeHtml(this._t('chartSpan'))}</span><select id="chart-months" ${this._chartYear !== 'all' ? 'disabled' : ''}>${[3, 6, 12, 18, 24, 36].map((value) => `<option value="${value}" ${Number(this._chartMonths) === value ? 'selected' : ''}>${value} ${escapeHtml(this._t('months'))}</option>`).join('')}</select></label>
              <label><span>${escapeHtml(this._t('chartYear'))}</span><select id="chart-year"><option value="all" ${this._chartYear === 'all' ? 'selected' : ''}>${escapeHtml(this._t('chartAllYears'))}</option>${this._chartYears()
                .map(
                  (year) =>
                    `<option value="${year}" ${Number(this._chartYear) === year ? 'selected' : ''}>${year}</option>`,
                )
                .join('')}</select></label>
              <label><span>${escapeHtml(this._t('chartView'))}</span><select id="chart-view"><option value="stacked" ${this._chartView === 'stacked' ? 'selected' : ''}>${escapeHtml(this._t('chartStacked'))}</option><option value="separate" ${this._chartView === 'separate' ? 'selected' : ''}>${escapeHtml(this._t('chartSeparate'))}</option></select></label>
              <label class="chart-income-toggle"><span>${escapeHtml(this._t('incomeLine'))}</span><input id="chart-income-line" type="checkbox" ${this._showIncomeLine ? 'checked' : ''}></label>
            </div>
            <div class="legend">${this._chartLegend()}</div>
            ${this._chart()}
          </article>
          <article class="panel breakdown-panel">
            <div class="panel-head"><div><h2>${escapeHtml(this._t('unpaidThisMonth'))}</h2></div></div>
            ${this._dueThisMonth()}
          </article>
        </div>
        <div class="grid-bottom">
          <article class="panel">
            <div class="panel-head"><div><h2>${escapeHtml(this._t('upcomingBills'))}</h2></div></div>
            ${this._upcoming()}
          </article>
          <article class="panel recent-panel">
            <div class="panel-head"><div><h2>${escapeHtml(this._t('recentBills'))}</h2></div></div>
            ${this._recent()}
          </article>
          <article class="panel parser-health">
            <div class="panel-head"><div><h2>${escapeHtml(this._t('parserStatus'))}</h2></div></div>
            <div class="parser-stat"><span>${escapeHtml(this._t('activeParsers'))}</span><strong>${parserStats.installed}</strong></div>
            <div class="parser-stat"><span>${escapeHtml(this._t('pendingImports'))}</span><strong>${parserStats.pending}</strong></div>
            <div class="parser-stat"><span>${escapeHtml(this._t('parserUpdates'))}</span><strong class="${parserStats.updates ? 'attention' : ''}">${parserStats.updates}</strong></div>
            <div class="parser-message ${parserStats.updates ? 'attention' : ''}">${escapeHtml(parserStats.updates ? `${parserStats.updates} ${this._t('updatesAvailable')}` : this._t('upToDate'))}</div>
            <button class="secondary full" data-nav="parsers">${escapeHtml(this._t('viewParsers'))}</button>
          </article>
        </div>
        ${this._data.liquidity?.configured ? `<article class="panel"><div class="panel-head"><div><h2>${escapeHtml(liquidityText(localeOf(this._hass))[0])}</h2><p>${escapeHtml(liquidityText(localeOf(this._hass))[1])}</p></div></div>${renderLiquidity(this._data.liquidity, { months: 12, accounts: 'all', show_total: true }, localeOf(this._hass), value => this._money(value))}</article>` : ''}
        ${this._recurringOverview()}
        ${this._reimbursements()}
      </div>
      <div class="modal" id="reimbursement-modal" hidden><div class="modal-backdrop"></div><div class="modal-card" id="reimbursement-modal-card"></div></div>
    `
    for (const button of this.shadowRoot.querySelectorAll('[data-nav]')) {
      button.addEventListener('click', () => {
        this.dispatchEvent(
          new CustomEvent('billy-navigate', {
            bubbles: true,
            composed: true,
            detail: { view: button.dataset.nav },
          }),
        )
      })
    }
    this.shadowRoot.getElementById('dashboard-house')?.addEventListener('change', event => {
      this._house = event.currentTarget.value
      this._chartDisabled.clear()
      this._chartPreferencesLoadedFor = null
      this._load()
    })
    for (const button of this.shadowRoot.querySelectorAll('[data-reimburse]')) {
      button.addEventListener('click', () => this._confirmReimbursement(button))
    }
    this.shadowRoot.getElementById('prepayment-open')?.addEventListener('click', () => this._openPrepaymentForm())
    for (const button of this.shadowRoot.querySelectorAll('[data-prepayment-undo]')) {
      button.addEventListener('click', () => this._undoPrepayment(button.dataset.prepaymentUndo))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-reimbursement-details]')) {
      button.addEventListener('click', () => this._openReimbursementDetails(button))
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-undo-reimbursement]',
    )) {
      button.addEventListener('click', () =>
        this._undoReimbursement(button.dataset.undoReimbursement),
      )
    }
    for (const checkbox of this.shadowRoot.querySelectorAll(
      '[data-chart-toggle]',
    )) {
      checkbox.addEventListener('change', (event) => {
        const key = String(event.currentTarget.dataset.chartToggle || '')
        if (!key) return
        if (event.currentTarget.checked) this._chartDisabled.delete(key)
        else this._chartDisabled.add(key)
        this._saveChartPreferences()
        this._chartFilterOpen = true
        this._render()
      })
    }
    this.shadowRoot
      .querySelector('.chart-filter-combobox')
      ?.addEventListener('toggle', (event) => {
        this._chartFilterOpen = Boolean(event.currentTarget.open)
      })
    this.shadowRoot
      .querySelector('[data-chart-enable-all]')
      ?.addEventListener('click', () => {
        this._chartDisabled.clear()
        this._saveChartPreferences()
        this._chartFilterOpen = true
        this._render()
      })
    this.shadowRoot
      .querySelector('[data-chart-disable-all]')
      ?.addEventListener('click', () => {
        for (const key of this._availableChartFilterKeys())
          this._chartDisabled.add(key)
        this._saveChartPreferences()
        this._chartFilterOpen = true
        this._render()
      })
    this.shadowRoot
      .getElementById('chart-months')
      ?.addEventListener('change', (event) => {
        this._chartMonths = Number(event.currentTarget.value || 12)
        this._saveChartPreferences()
        this._chartFilterOpen = false
        this._render()
      })
    this.shadowRoot
      .getElementById('chart-income-line')
      ?.addEventListener('change', (event) => {
        this._showIncomeLine = Boolean(event.currentTarget.checked)
        this._saveChartPreferences()
        this._render()
      })
    this.shadowRoot
      .getElementById('chart-year')
      ?.addEventListener('change', (event) => {
        this._chartYear = event.currentTarget.value
        this._saveChartPreferences()
        this._chartFilterOpen = false
        this._render()
      })
    this.shadowRoot
      .getElementById('chart-view')
      ?.addEventListener('change', (event) => {
        this._chartView = event.currentTarget.value
        this._saveChartPreferences()
        this._render()
      })
  }

  _styles() {
    return `
      :host{display:block;color:var(--primary-text-color)}*{box-sizing:border-box}.dashboard{display:flex;flex-direction:column;gap:20px}.hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:4px 2px 2px}.hero h1{font-size:30px;line-height:1.1;margin:0 0 6px}.hero p{margin:0;color:var(--secondary-text-color);font-size:14px}.hero-actions{display:flex;gap:10px}.primary,.secondary,.error-card button{appearance:none;border-radius:10px;padding:10px 15px;font:inherit;font-weight:650;cursor:pointer}.primary{border:1px solid var(--primary-color);background:var(--primary-color);color:var(--text-primary-color,#fff)}.secondary,.error-card button{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}.kpis{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}.kpi{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:16px;display:flex;gap:12px;align-items:center;min-width:0}.kpi ha-icon{color:var(--primary-color);--mdc-icon-size:24px}.kpi div{display:flex;flex-direction:column;gap:4px;min-width:0}.kpi span{font-size:12px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kpi strong{font-size:20px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.panel{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;padding:18px;min-width:0}.panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.panel-head h2{font-size:18px;margin:0}.panel-head p{font-size:12px;color:var(--secondary-text-color);margin:4px 0 0}.grid-main{display:grid;grid-template-columns:minmax(0,2.1fr) minmax(300px,.9fr);gap:16px}.grid-bottom{display:grid;grid-template-columns:minmax(260px,.8fr) minmax(380px,1.5fr) minmax(260px,.7fr);gap:16px}.chart-filter-combobox{position:relative;width:min(360px,100%);margin-bottom:11px}.chart-filter-combobox summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:10px;min-height:48px;padding:8px 11px;border:1px solid var(--divider-color);border-radius:11px;background:var(--secondary-background-color);cursor:pointer;user-select:none}.chart-filter-combobox summary::-webkit-details-marker{display:none}.chart-filter-combobox[open] summary{border-color:color-mix(in srgb,var(--primary-color) 45%,var(--divider-color));box-shadow:0 0 0 2px color-mix(in srgb,var(--primary-color) 10%,transparent)}.chart-filter-summary-main{display:flex;align-items:center;gap:9px;min-width:0}.chart-filter-summary-main>ha-icon{color:var(--primary-color);--mdc-icon-size:20px}.chart-filter-summary-main>span{display:flex;flex-direction:column;gap:1px;min-width:0}.chart-filter-summary-main small{font-size:10px;color:var(--secondary-text-color)}.chart-filter-summary-main strong{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chart-filter-count{font-size:11px;font-weight:700;padding:3px 7px;border-radius:999px;background:var(--card-background-color);color:var(--secondary-text-color)}.chart-filter-chevron{--mdc-icon-size:20px;color:var(--secondary-text-color);transition:transform .15s ease}.chart-filter-combobox[open] .chart-filter-chevron{transform:rotate(180deg)}.chart-filter-dropdown{position:absolute;z-index:20;top:calc(100% + 6px);left:0;width:min(440px,calc(100vw - 48px));max-height:360px;overflow:auto;padding:11px;border:1px solid var(--divider-color);border-radius:12px;background:var(--card-background-color);box-shadow:0 12px 30px rgba(0,0,0,.18)}.chart-filter-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:9px;margin-bottom:9px;border-bottom:1px solid var(--divider-color);font-size:11px}.chart-filter-head>strong{font-size:12px}.chart-filter-head>div{display:flex;gap:9px}.text-button{appearance:none;border:0;background:transparent;color:var(--primary-color);padding:2px 0;font:inherit;font-size:11px;font-weight:650;cursor:pointer}.chart-filter-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.chart-filter-groups fieldset{border:0;padding:0;margin:0;min-width:0}.chart-filter-groups legend{font-size:10px;font-weight:700;color:var(--secondary-text-color);margin-bottom:6px}.chart-option-list{display:flex;flex-direction:column;gap:3px}.chart-option{position:relative;display:grid!important;grid-template-columns:20px 10px minmax(0,1fr);align-items:center;gap:8px!important;min-height:34px;padding:5px 7px;border-radius:8px;color:var(--primary-text-color)!important;font-size:12px!important;cursor:pointer;user-select:none}.chart-option:hover{background:var(--secondary-background-color)}.chart-option input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}.chart-option:has(input:focus-visible){outline:2px solid var(--primary-color);outline-offset:1px}.chart-option-box{display:grid;place-items:center;width:18px;height:18px;border:1px solid var(--divider-color);border-radius:5px;background:var(--card-background-color);color:transparent;font-size:11px;font-weight:800}.chart-option.active .chart-option-box{border-color:var(--option-color);background:var(--option-color);color:#fff}.chart-option i{width:9px;height:9px;border-radius:50%;background:var(--option-color)}.chart-controls{display:grid;grid-template-columns:repeat(3,minmax(120px,1fr));gap:9px;margin-bottom:12px}.chart-controls label{display:flex;flex-direction:column;gap:5px;font-size:11px;color:var(--secondary-text-color)}.chart-controls select{height:38px;border:1px solid var(--divider-color);border-radius:9px;padding:0 9px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit}.chart-controls select:disabled{opacity:.5}.chart-scroll{overflow:auto hidden}.chart-scroll svg{display:block;width:100%;min-width:720px;height:auto}.grid{stroke:var(--divider-color);stroke-width:1}.axis,.month{fill:var(--secondary-text-color);font-size:11px}.forecast-label{font-style:italic}.forecast-segment,.forecast-separated{opacity:.4;stroke:currentColor;stroke-width:1;stroke-dasharray:4 3}.recurring-segment{stroke:var(--card-background-color);stroke-width:.6}.separate-bar{stroke:var(--card-background-color);stroke-width:.6}.legend{display:flex;gap:10px;color:var(--secondary-text-color);font-size:11px;flex-wrap:wrap;margin-bottom:8px}.legend span{display:flex;align-items:center;gap:5px}.legend i{width:10px;height:10px;border-radius:3px;display:inline-block}.forecast-dot{background:color-mix(in srgb,var(--primary-color) 25%,transparent);border:1px dashed var(--primary-color)}.breakdown-list{display:flex;flex-direction:column;gap:14px}.breakdown-row{display:flex;flex-direction:column;gap:7px}.breakdown-head{display:flex;justify-content:space-between;gap:12px;font-size:13px}.breakdown-head>span{display:flex;align-items:center;gap:8px;min-width:0}.breakdown-head>span>span{display:flex;flex-direction:column;gap:1px;min-width:0}.breakdown-head small{font-size:10px;color:var(--secondary-text-color);font-weight:400}.breakdown-head i{width:10px;height:10px;border-radius:50%;flex:none}.breakdown-head strong{font-size:13px}.meter{height:7px;border-radius:99px;background:var(--secondary-background-color);overflow:hidden}.meter span{display:block;height:100%;border-radius:99px}.compact-list,.recent-list{display:flex;flex-direction:column}.compact-row,.recent-row{border-top:1px solid var(--divider-color);padding:12px 0}.compact-row:first-child,.recent-row:first-child{border-top:0;padding-top:2px}.compact-row{display:flex;justify-content:space-between;align-items:center;gap:16px}.compact-row div{display:flex;flex-direction:column;gap:3px}.compact-row small,.recent-row small{color:var(--secondary-text-color)}.recent-row{display:grid;grid-template-columns:10px minmax(0,1fr) auto;align-items:center;gap:12px}.recent-row>i{width:10px;height:36px;border-radius:99px}.recent-main,.recent-value{display:flex;flex-direction:column;gap:3px}.recent-value{align-items:flex-end}.pill{font-size:10px;padding:2px 7px;border-radius:999px;background:var(--secondary-background-color);color:var(--secondary-text-color)}.pill.ok{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 12%,transparent)}.pill.warn{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.parser-health{display:flex;flex-direction:column}.parser-stat{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--divider-color);font-size:13px}.parser-stat strong{font-size:18px}.attention{color:var(--warning-color,#f9a825)!important}.parser-message{font-size:12px;color:var(--secondary-text-color);padding:14px 0}.full{width:100%;margin-top:auto}.recurring-overview-panel{display:flex;flex-direction:column;gap:10px}.recurring-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.recurring-stats>div{padding:12px;border-radius:12px;background:var(--secondary-background-color);display:flex;flex-direction:column;gap:4px}.recurring-stats span{font-size:11px;color:var(--secondary-text-color)}.recurring-stats strong{font-size:17px}.recurring-overview-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}.recurring-overview-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 12px;border:1px solid var(--divider-color);border-radius:11px}.recurring-overview-row>div{display:flex;flex-direction:column;gap:3px;min-width:0}.recurring-overview-row small{color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.reimbursements-panel{display:flex;flex-direction:column;gap:4px}.reimbursement-list{display:flex;flex-direction:column}.reimbursement-row{display:grid;grid-template-columns:minmax(220px,1fr) auto auto;gap:16px;align-items:center;padding:13px 0;border-top:1px solid var(--divider-color)}.reimbursement-row:first-child{border-top:0}.reimbursement-main{display:flex;flex-direction:column;gap:3px}.reimbursement-main small,.history-row small{color:var(--secondary-text-color)}.reimbursement-actions{display:flex;gap:8px;align-items:center}.small{padding:7px 10px;font-size:12px}.paypal{display:inline-flex;align-items:center;justify-content:center;border-radius:10px;padding:8px 11px;background:#0070ba;color:white;text-decoration:none;font-size:12px;font-weight:700;white-space:nowrap}.reimbursement-empty{padding:16px;border-radius:12px;background:color-mix(in srgb,var(--success-color,#2e7d32) 10%,transparent);color:var(--success-color,#2e7d32)}.reimbursement-history{margin-top:14px;padding-top:14px;border-top:1px solid var(--divider-color)}.reimbursement-history h3{font-size:13px;margin:0 0 8px;color:var(--secondary-text-color)}.history-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:8px 0}.history-row>div{display:flex;flex-direction:column;gap:2px}.empty{padding:28px 8px;text-align:center;color:var(--secondary-text-color);font-size:13px}.loading,.error-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:24px}.loading{text-align:center;color:var(--secondary-text-color)}.error-card p{color:var(--secondary-text-color)}
      .modal[hidden]{display:none}.modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:20px}.modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55)}.modal-card{position:relative;z-index:1;width:min(760px,100%);max-height:min(90vh,900px);overflow:auto;background:var(--card-background-color);border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.35);padding:20px}.modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:14px}.modal-head h3{font-size:20px;margin:0}.hint,.reimbursement-detail-help{font-size:12px;color:var(--secondary-text-color)}.reimbursement-detail-help{margin:0 0 14px;line-height:1.45}.icon-close{appearance:none;border:0;background:transparent;color:var(--secondary-text-color);font-size:28px;cursor:pointer}.reimbursement-detail-list{display:flex;flex-direction:column;border-top:1px solid var(--divider-color)}.reimbursement-detail-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--divider-color);cursor:pointer}.reimbursement-detail-row input{width:18px;height:18px;accent-color:var(--primary-color)}.reimbursement-detail-row>div{display:flex;flex-direction:column;gap:3px;min-width:0}.reimbursement-detail-row small{color:var(--secondary-text-color)}.reimbursement-detail-total{display:flex;justify-content:space-between;align-items:center;padding:15px 0;font-size:14px}.reimbursement-detail-total strong{font-size:19px}.modal-actions{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;padding-top:4px}.modal-actions [disabled],.paypal[aria-disabled="true"]{opacity:.5;pointer-events:none}
      .house-switch{display:flex;flex-direction:column;gap:4px;font-size:11px;color:var(--secondary-text-color);min-width:150px}
      .house-switch select{height:42px;border:1px solid var(--divider-color);border-radius:9px;background:var(--card-background-color);color:var(--primary-text-color);font:inherit;font-size:13px;padding:0 10px}
      .hero-actions{flex-wrap:wrap;align-items:flex-end}
      .prepayment-section{border-bottom:1px solid var(--divider-color);padding:4px 0 16px;margin-bottom:12px}.prepayment-section .panel-head h3{margin:0;font-size:15px}.prepayment-summary{display:flex;justify-content:space-between;align-items:center;background:var(--secondary-background-color);border-radius:11px;padding:12px;margin-bottom:8px}.prepayment-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:9px 0;border-bottom:1px solid var(--divider-color)}.prepayment-row>div:first-child{flex:1;min-width:160px}.prepayment-row>div{display:flex;flex-direction:column;gap:3px}.prepayment-row small{color:var(--secondary-text-color);font-size:11px}.prepayment-metrics{align-items:flex-end}.prepay-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.prepay-form label{display:flex;flex-direction:column;gap:6px;color:var(--secondary-text-color);font-size:12px}.prepay-form input,.prepay-form select,.prepay-form textarea{width:100%;padding:10px;border:1px solid var(--divider-color);border-radius:9px;background:var(--card-background-color);color:var(--primary-text-color);font:inherit}.prepay-form label:has(textarea),.prepay-form .modal-actions,.prepay-error{grid-column:1/-1}.prepay-error{color:var(--error-color,#d32f2f)}@media(max-width:600px){.prepay-form{grid-template-columns:1fr}}
      @media(max-width:720px){.house-switch{flex-basis:100%;min-width:0}.house-switch select{width:100%}}
      @media(max-width:1180px){.kpis{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-main{grid-template-columns:1fr}.grid-bottom{grid-template-columns:1fr 1fr}.parser-health{grid-column:1/-1}}
      @media(max-width:720px){.recurring-stats{grid-template-columns:1fr 1fr}.reimbursement-row,.history-row{grid-template-columns:1fr}.reimbursement-actions{flex-wrap:wrap}.hero{align-items:flex-start;flex-direction:column}.hero-actions{width:100%}.hero-actions button{flex:1}.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-bottom{grid-template-columns:1fr}.parser-health{grid-column:auto}.panel{padding:14px}.chart-filter-groups{grid-template-columns:1fr}.chart-filter-head{align-items:flex-start;flex-direction:column}.chart-controls{grid-template-columns:1fr 1fr}.legend{display:none}.hero h1{font-size:25px}}
    `
  }
}

class BillyBills extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._hass = null
    this._data = null
    this._loading = false
    this._error = null
    this._search = ''
    this._category = 'all'
    this._house = 'all'
    this._status = 'all'
    this._spendingCategory = 'all'
    this._spendingFrom = ''
    this._spendingTo = ''
    this._reimbursement = 'all'
    this._year = 'all'
    this._month = 'all'
    this._sort = 'billing'
    this._sortLoadedFor = null
    this._filtersLoadedFor = null
    this._requestedBillId = null
    this._page = 1
    this._pageSize = 25
    this._editing = null
    this._unsubscribe = null
    this._unsubscribeImports = null
    this._imports = []
    this._documentBlobUrl = null
    this._pendingReload = false
  }

  set hass(value) {
    const previousConnection = this._hass?.connection
    const connectionChanged =
      previousConnection && previousConnection !== value?.connection
    const firstAssignment = !this._hass
    this._hass = value
    this._loadSortPreference()
    this._loadFilterPreferences()
    if (!this.isConnected) return
    if (connectionChanged) {
      this._unsubscribe?.()
      this._unsubscribeImports?.()
      this._unsubscribe = null
      this._unsubscribeImports = null
      this._subscribe()
    }
    if (firstAssignment) this._subscribe()
    if (firstAssignment || connectionChanged || !this._data) this._load()
  }

  get hass() {
    return this._hass
  }

  connectedCallback() {
    this._subscribe()
    this._load()
  }

  disconnectedCallback() {
    this._unsubscribe?.()
    this._unsubscribeImports?.()
    this._unsubscribe = null
    this._unsubscribeImports = null
    this._closeDocumentViewer()
  }

  _t(key, vars = {}) {
    return tFor(this._hass, key, vars)
  }

  _categoryLabel(category) {
    return billyCategoryLabel(this._hass, category)
  }

  _billCategoryLabel(row) {
    return this._categoryLabel(this._categoryById(row?.category_id) || {
      id: row?.category_id || '', name: row?.category || '',
    }) || row?.category || ''
  }
  _pdfT(key) {
    return (PDF_TEXT[languageOf(this._hass)] || PDF_TEXT.en)[key] || PDF_TEXT.en[key] || key
  }

  _reloadWhenEditorClosed() {
    const editor = this.shadowRoot.getElementById('bill-modal')
    const viewer = this.shadowRoot.getElementById('bill-pdf-modal')
    if ((editor && !editor.hidden) || (viewer && !viewer.hidden)) {
      this._pendingReload = true
      return
    }
    this._pendingReload = false
    this._load(false)
  }

  _refreshPending() {
    if (this._pendingReload) this._reloadWhenEditorClosed()
  }

  async _subscribe() {
    if (!this._hass) return
    if (!this._unsubscribe) {
      try {
        this._unsubscribe = await this._hass.connection.subscribeEvents(
          () => this._reloadWhenEditorClosed(),
          'bill_tracker_updated',
        )
      } catch (_error) {}
    }
    if (!this._unsubscribeImports) {
      try {
        this._unsubscribeImports = await this._hass.connection.subscribeEvents(
          () => this._reloadWhenEditorClosed(),
          'bill_tracker_import_updated',
        )
      } catch (_error) {}
    }
  }

  async _load(showLoading = true) {
    if (!this._hass || this._loading) return
    if (showLoading) this._loading = true
    if (showLoading) this._render()
    try {
      const [data, imports] = await Promise.all([
        this._hass.callWS({
          type: 'bill_tracker/list',
          forecast_months: 1,
        }),
        this._hass
          .callWS({ type: 'bill_tracker/parser/imports', limit: 100 })
          .catch(() => []),
      ])
      this._data = data
      this._imports = Array.isArray(imports) ? imports : imports?.imports || []
      this._error = null
    } catch (error) {
      this._error = errorText(this._hass, error)
    } finally {
      this._loading = false
      this._render()
      this._openRequestedBill()
    }
  }
  openBillFromAccount(id) {
    this._requestedBillId = String(id || '')
    this._openRequestedBill()
    if (this._requestedBillId && !this._loading) this._load(false)
  }
  _openRequestedBill() {
    const id = this._requestedBillId
    if (!id || !this._data || !this.shadowRoot.getElementById('bill-modal')) return
    if (!(this._data.expenses || []).some(row => row.id === id)) return
    this._requestedBillId = null
    this._openBill(id)
  }

  _money(value) {
    const currency =
      this._data?.currency || this._hass?.config?.currency || 'EUR'
    try {
      return new Intl.NumberFormat(localeOf(this._hass), {
        style: 'currency',
        currency,
      }).format(Number(value || 0))
    } catch (_error) {
      return `${Number(value || 0).toFixed(2)} ${currency}`
    }
  }

  _pendingImportsHtml() {
    const rows = (this._imports || []).filter((row) =>
      ['pending', 'error'].includes(row.status),
    )
    if (!rows.length) return this._deletedImportsHtml()
    return `<section class="review-card"><div class="review-head"><div><h2>${escapeHtml(this._t('pendingReviewTitle'))}</h2><p>${escapeHtml(this._t('pendingReviewHelp'))}</p></div><span class="review-count">${rows.length}</span></div><div class="review-list">${rows
      .map((row) => {
        const data = row.data || {}
        const source = row.source || {}
        const failed = row.status === 'error'
        const provider =
          data.provider || row.parser_id || this._t('unknownProvider')
        const details = [
          data.invoice_number
            ? `${this._t('invoiceNumber')}: ${data.invoice_number}`
            : '',
          data.due_date ? `${this._t('due')}: ${data.due_date}` : '',
          source.subject || '',
        ]
          .filter(Boolean)
          .join(' · ')
        const status = failed
          ? `<small class="review-error">${escapeHtml(`${this._t('failedImport')}: ${row.error || this._t('unknownError')}`)}</small>`
          : `<small>${escapeHtml(`${this._t('confidence')}: ${Number(row.confidence || 0)}%`)}</small>`
        const actions = failed
          ? `<button class="secondary" data-import-reject="${escapeHtml(row.id)}">${escapeHtml(this._t('rejectImport'))}</button><button class="secondary" data-import-manual="${escapeHtml(row.id)}">${escapeHtml(this._t('addImportManually'))}</button><button class="primary" data-import-retry="${escapeHtml(row.id)}">${escapeHtml(this._t('retryImport'))}</button>`
          : `<button class="secondary" data-import-reject="${escapeHtml(row.id)}">${escapeHtml(this._t('rejectImport'))}</button><button class="primary" data-import-approve="${escapeHtml(row.id)}">${escapeHtml(this._t('acceptImport'))}</button>`
        return `<article class="review-row ${failed ? 'failed' : ''}"><div class="review-main"><strong>${escapeHtml(provider)}</strong><small>${escapeHtml(details)}</small>${status}</div><b>${data.amount == null ? '—' : escapeHtml(this._money(data.amount))}</b><div class="review-actions">${actions}</div></article>`
      })
      .join('')}</div></section>${this._deletedImportsHtml()}`
  }

  _deletedImportsHtml() {
    const rows = (this._imports || []).filter((row) => row.bill_deleted)
    if (!rows.length) return ''
    return `<details class="deleted-imports"><summary>${escapeHtml(this._t('deletedImportsTitle'))} (${rows.length})</summary>${rows
      .map((row) => {
        const data = row.data || {}
        const provider =
          data.provider || row.parser_id || this._t('unknownProvider')
        const details = [
          data.invoice_number
            ? `${this._t('invoiceNumber')}: ${data.invoice_number}`
            : '',
          data.due_date ? `${this._t('due')}: ${data.due_date}` : '',
          row.source?.subject || '',
        ]
          .filter(Boolean)
          .join(' · ')
        return `<article class="review-row"><div class="review-main"><strong>${escapeHtml(provider)}</strong><small>${escapeHtml(details)}</small></div><b>${data.amount == null ? '—' : escapeHtml(this._money(data.amount))}</b><div class="review-actions"><button class="secondary" data-import-retry="${escapeHtml(row.id)}">${escapeHtml(this._t('reimportBill'))}</button></div></article>`
      })
      .join('')}</details>`
  }

  async _reviewImport(id, approve) {
    if (!this._hass || !id) return
    try {
      await this._hass.callWS({
        type: approve
          ? 'bill_tracker/parser/import/approve'
          : 'bill_tracker/parser/import/reject',
        import_id: id,
      })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _retryImport(id) {
    if (!this._hass || !id) return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/parser/import/retry',
        import_id: id,
      })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _manualImportSeed(row) {
    const data = row?.data || {}
    const toMonth = (value) => {
      const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(String(value || ''))
      return match ? `${match[1]}-${match[2]}` : ''
    }
    const toDate = (value) => {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''))
      return match
        ? Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
        : null
    }
    // Mirrors BillImportCoordinator._anchor_date: a long period that starts
    // around the invoice date was paid in advance, so group by the invoice.
    const start = toDate(data.period_start)
    const end = toDate(data.period_end)
    const reference = toDate(data.issue_date) ?? toDate(data.payment_date)
    const day = 86400000
    const prepaid =
      start !== null &&
      end !== null &&
      reference !== null &&
      (end - start) / day >= 100 &&
      start >= reference - 30 * day
    const anchor =
      (prepaid && (toMonth(data.issue_date) || toMonth(data.payment_date))) ||
      toMonth(data.period_end) ||
      toMonth(data.issue_date) ||
      toMonth(data.payment_date) ||
      toMonth(data.due_date) ||
      this._defaultMonth()
    const paid = this._parseMonth(anchor)
    return {
      category_id: row?.category_id || '',
      year: paid?.year,
      month: paid?.month,
      paid_year: paid?.year,
      paid_month: paid?.month,
      amount: data.amount ?? '',
      provider: data.provider || '',
      contract: data.offer || data.contract || '',
      period_start_date: data.period_start || '',
      period_end_date: data.period_end || '',
      period_start_year: this._parseMonth(toMonth(data.period_start))?.year,
      period_start_month: this._parseMonth(toMonth(data.period_start))?.month,
      period_end_year: this._parseMonth(toMonth(data.period_end))?.year,
      period_end_month: this._parseMonth(toMonth(data.period_end))?.month,
      due_date: data.due_date || '',
      payment_date: data.payment_date || '',
      consumption: data.consumption ?? '',
      note: data.invoice_number
        ? `${this._t('invoiceNumber')}: ${data.invoice_number}`
        : '',
    }
  }

  _openImportManually(id) {
    const row = (this._imports || []).find((item) => item.id === id)
    if (!row) return
    this._manualImportId = id
    this._openBill(null, this._manualImportSeed(row))
  }

  _monthValue(year, month) {
    if (!year || !month) return ''
    return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}`
  }

  _parseMonth(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(String(value || ''))
    if (!match) return null
    return { year: Number(match[1]), month: Number(match[2]) }
  }

  _monthLabel(row) {
    const year = Number(row?.paid_year || row?.year || 0)
    const month = Number(row?.paid_month || row?.month || 0)
    if (!year || !month) return ''
    return new Intl.DateTimeFormat(localeOf(this._hass), {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month - 1, 1))
  }

  _date(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''))
    if (!match) return '—'
    return new Intl.DateTimeFormat(localeOf(this._hass), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(
      new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
    )
  }

  _categoryById(id) {
    return (this._data?.categories || []).find((row) => row.id === id) || null
  }

  _payerById(id) {
    return (this._data?.payers || []).find((row) => row.id === id) || null
  }

  _sortPreferenceKey() {
    return `billy.bills.sort.v1:${this._hass?.user?.id || 'local'}`
  }

  _loadSortPreference() {
    const key = this._sortPreferenceKey()
    if (this._sortLoadedFor === key) return
    this._sortLoadedFor = key
    try {
      const saved = globalThis.localStorage?.getItem(key)
      this._sort = ['billing', 'due', 'payment'].includes(saved) ? saved : 'billing'
    } catch (_error) {
      this._sort = 'billing'
    }
  }

  _saveSortPreference() {
    try {
      globalThis.localStorage?.setItem(this._sortPreferenceKey(), this._sort)
    } catch (_error) {
      // Sorting remains available even if browser storage is blocked.
    }
  }
  _filterPreferenceKey() {
    return `billy.bills.filters.v1:${this._hass?.user?.id || 'local'}`
  }
  _loadFilterPreferences() {
    const key = this._filterPreferenceKey()
    if (this._filtersLoadedFor === key) return
    this._filtersLoadedFor = key
    // User-scoped browser preferences; do not persist searches or record data.
    this._category = 'all'
    this._house = 'all'
    this._status = 'all'
    this._reimbursement = 'all'
    this._year = 'all'
    this._month = 'all'
    try {
      const saved = JSON.parse(globalThis.localStorage?.getItem(key) || '{}')
      if (saved && typeof saved === 'object') {
        for (const field of ['category', 'house']) {
          if (typeof saved[field] === 'string' && saved[field].length < 128)
            this[`_${field}`] = saved[field]
        }
        if (['all', 'paid', 'unpaid', 'scheduled'].includes(saved.status)) this._status = saved.status
        if (['all', 'pending', 'done', 'none'].includes(saved.reimbursement))
          this._reimbursement = saved.reimbursement
        if (saved.year === 'all' || /^\d{4}$/.test(String(saved.year || '')))
          this._year = String(saved.year)
        if (['all', 'current'].includes(saved.month) ||
          /^\d{4}-(0[1-9]|1[0-2])$/.test(String(saved.month || '')))
          this._month = saved.month
        if (this._year !== 'all' && this._month !== 'all')
          this._month = 'all'
      }
    } catch (_error) {
      // Invalid/blocked browser storage must not prevent using the filters.
    }
  }
  _saveFilterPreferences() {
    try {
      globalThis.localStorage?.setItem(this._filterPreferenceKey(), JSON.stringify({
        category: this._category,
        house: this._house,
        status: this._status,
        reimbursement: this._reimbursement,
        year: this._year,
        month: this._month,
      }))
    } catch (_error) {}
  }

  _categorySpendingSummary() {
    const from = this._spendingFrom
    const to = this._spendingTo
    if (from && to && from > to) return { total: 0, count: 0, invalid: true }
    let cents = 0
    let count = 0
    for (const row of this._data?.expenses || []) {
      if (!row.paid) continue
      if (this._spendingCategory !== 'all' && row.category_id !== this._spendingCategory) continue
      if (this._house !== 'all' && row.house_id !== this._house) continue
      const paidDate = String(row.payment_date || '')
      if ((from || to) && (!/^\d{4}-\d{2}-\d{2}$/.test(paidDate) ||
        (from && paidDate < from) || (to && paidDate > to))) continue
      const amount = Number(row.amount)
      if (!Number.isFinite(amount)) continue
      cents += Math.round(amount * 100)
      count++
    }
    return { total: cents / 100, count, invalid: false }
  }

  _refreshCategorySpending() {
    const summary = this._categorySpendingSummary()
    const total = this.shadowRoot.getElementById('category-spending-total')
    const count = this.shadowRoot.getElementById('category-spending-count')
    const error = this.shadowRoot.getElementById('category-spending-error')
    if (total) total.textContent = this._money(summary.total)
    if (count) count.textContent = tFor(this._hass, 'categorySpendingCount', { count: summary.count })
    if (error) error.textContent = summary.invalid ? this._t('categorySpendingInvalid') : ''
  }

  _filtered() {
    const query = this._search.trim().toLocaleLowerCase(localeOf(this._hass))
    const month = this._month === 'current' ? this._defaultMonth() : this._month
    return (this._data?.expenses || [])
      .filter((row) => {
        if (this._house !== 'all' && row.house_id !== this._house) return false
        if (this._category !== 'all' && row.category_id !== this._category)
          return false
        if (this._status === 'paid' && !row.paid) return false
        if (this._status === 'unpaid' && (row.paid || row.payment_status === 'scheduled')) return false
        if (this._status === 'scheduled' && row.payment_status !== 'scheduled') return false
        if (
          this._reimbursement === 'pending' &&
          !['pending', 'partial'].includes(row.reimbursement_status)
        )
          return false
        if (
          this._reimbursement === 'done' &&
          row.reimbursement_status !== 'done'
        )
          return false
        if (
          this._reimbursement === 'none' &&
          row.reimbursement_status !== 'none'
        )
          return false
        if (
          this._year !== 'all' &&
          Number(row.paid_year || row.year) !== Number(this._year)
        )
          return false
        if (month !== 'all' &&
          this._monthValue(row.paid_year || row.year, row.paid_month || row.month) !== month)
          return false
        if (!query) return true
        const haystack = [
          row.category,
          row.provider,
          row.contract,
          row.payer,
          row.note,
          row.amount,
          row.due_date,
        ]
          .join(' ')
          .toLocaleLowerCase(localeOf(this._hass))
        return haystack.includes(query)
      })
      .sort((a, b) => {
        if (this._sort === 'due' || this._sort === 'payment') {
          const field = this._sort === 'due' ? 'due_date' : 'payment_date'
          const sortDate = (row) => {
            const value = String(row[field] || '')
            return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : ''
          }
          const aDate = sortDate(a)
          const bDate = sortDate(b)
          // Missing dates stay at the bottom; never substitute the billing month.
          if (!aDate && bDate) return 1
          if (aDate && !bDate) return -1
          const order = bDate.localeCompare(aDate)
          if (order) return order
        }
        const aKey = `${String(a.paid_year || a.year).padStart(4, '0')}${String(a.paid_month || a.month).padStart(2, '0')}${a.created_at || ''}`
        const bKey = `${String(b.paid_year || b.year).padStart(4, '0')}${String(b.paid_month || b.month).padStart(2, '0')}${b.created_at || ''}`
        return bKey.localeCompare(aKey) || String(a.id || '').localeCompare(String(b.id || ''))
      })
  }

  _rowsHtml() {
    const filtered = this._filtered()
    const pages = Math.max(1, Math.ceil(filtered.length / this._pageSize))
    this._page = Math.min(Math.max(1, this._page), pages)
    const start = (this._page - 1) * this._pageSize
    const rows = filtered.slice(start, start + this._pageSize)
    if (!rows.length)
      return `<div class="empty">${escapeHtml(this._t('noBills'))}</div>`
    return rows
      .map((row) => {
        const category = this._categoryById(row.category_id)
        const splitText = (row.split || [])
          .map(
            (part) =>
              `${part.name} ${Number(part.percentage || 0).toLocaleString(localeOf(this._hass), { maximumFractionDigits: 2 })}%`,
          )
          .join(' · ')
        const houseName = (this._data?.houses || []).find(home => home.id === row.house_id)?.name
        const details = [row.provider, row.contract, houseName].filter(Boolean).join(' · ')
        return `<article class="bill-row">
        <label class="paid-toggle" title="${escapeHtml(this._t('paymentStatus'))}"><input type="checkbox" data-paid-id="${escapeHtml(row.id)}" ${row.paid ? 'checked' : ''}><span></span></label>
        <i class="category-color" style="background:${safeColor(category?.color || row.category_color)}"></i>
        <div class="bill-main"><strong>${escapeHtml(this._billCategoryLabel(row))}</strong><small>${escapeHtml(details || '—')}</small><small>${escapeHtml([row.payer, splitText].filter(Boolean).join(' · '))}</small>${row.is_placeholder ? `<small class="estimate-excluded">${escapeHtml(this._t('placeholderBill'))}</small>` : ''}${row.exclude_from_estimates ? `<small class="estimate-excluded">${escapeHtml(this._t('excludedFromEstimates'))}</small>` : ''}</div>
        <div class="bill-month"><span>${escapeHtml(this._monthLabel(row))}</span>${row.due_date ? `<small>${escapeHtml(`${this._t('dueDate')}: ${this._date(row.due_date)}`)}</small>` : ''}${row.paid ? `<small>${escapeHtml(`${this._t('paymentDate')}: ${this._date(row.payment_date)}`)}</small>` : ''}${row.period_type === 'short' || row.period_type === 'long' ? `<small class="period-badge ${escapeHtml(row.period_type)}">${escapeHtml(this._t(row.period_type === 'short' ? 'shortPeriod' : 'longPeriod', { days: row.period_days || 0 }))}</small>` : ''}</div>
        <div class="bill-state">
          <span class="state ${row.paid ? 'paid' : row.payment_status === 'scheduled' ? 'scheduled' : 'unpaid'}">${escapeHtml(row.paid ? this._t('providerPaid') : row.payment_status === 'scheduled' ? this._t('providerScheduled') : this._t('providerUnpaid'))}</span>
          <div class="reimbursement-line">
            ${row.reimbursement_status !== 'none' ? `<label class="reimbursement-toggle" title="${escapeHtml(this._t('reimbursementToggleHelp'))}"><input type="checkbox" data-reimbursed-id="${escapeHtml(row.id)}" ${row.reimbursement_done ? 'checked' : ''} ${row.reimbursement_can_toggle ? '' : 'disabled'}><span></span></label>` : ''}
            <span class="state reimbursement ${escapeHtml(row.reimbursement_status || 'none')}">${escapeHtml(row.reimbursement_status === 'done' ? this._t('reimbursementDone') : row.reimbursement_status === 'partial' ? this._t('reimbursementPartial') : row.reimbursement_status === 'pending' ? this._t('reimbursementPending') : this._t('reimbursementNone'))}</span>
          </div>
        </div>
        <strong class="bill-amount">${escapeHtml(this._money(row.amount))}</strong>
        <div class="bill-actions">
          ${row.document_path ? `<button class="document-action" type="button" data-open-document="${escapeHtml(row.id)}" title="${escapeHtml(this._pdfT('view'))}"><ha-icon icon="mdi:file-pdf-box"></ha-icon> ${escapeHtml(this._pdfT('view'))}</button>` : ''}
          ${!row.document_path && safeDocumentUrl(row.document_url) ? `<a class="document-action" href="${escapeHtml(safeDocumentUrl(row.document_url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._pdfT('view'))} ↗</a>` : ''}
          ${!row.document_path && !safeDocumentUrl(row.document_url) && row.document_url && category?.document_archive?.enabled ? `<button class="document-action" type="button" data-archive-document="${escapeHtml(row.id)}" title="${escapeHtml(row.document_error || 'Archive PDF')}"><ha-icon icon="mdi:download"></ha-icon></button>` : ''}
          ${!row.document_path && !safeDocumentUrl(row.document_url) && !(row.document_url && category?.document_archive?.enabled) ? '<span class="bill-document-placeholder" aria-hidden="true"></span>' : ''}
          <button type="button" data-edit-bill="${escapeHtml(row.id)}">${escapeHtml(this._t('edit'))}</button>
          <button type="button" class="danger" data-delete-bill="${escapeHtml(row.id)}">${escapeHtml(this._t('delete'))}</button>
        </div>
      </article>`
      })
      .join('')
  }

  _pagerHtml() {
    const count = this._filtered().length
    const pages = Math.max(1, Math.ceil(count / this._pageSize))
    return `<div class="pager"><span>${escapeHtml(`${count} · ${this._t('page')} ${this._page}/${pages}`)}</span><div><button type="button" id="prev-page" ${this._page <= 1 ? 'disabled' : ''}>${escapeHtml(this._t('previous'))}</button><button type="button" id="next-page" ${this._page >= pages ? 'disabled' : ''}>${escapeHtml(this._t('next'))}</button></div></div>`
  }

  _renderListOnly() {
    const rows = this.shadowRoot.getElementById('bill-rows')
    const pager = this.shadowRoot.getElementById('bill-pager')
    if (rows) rows.innerHTML = this._rowsHtml()
    if (pager) pager.innerHTML = this._pagerHtml()
    this._wireRows()
    this._wirePager()
  }

  _wireRows() {
    for (const input of this.shadowRoot.querySelectorAll('[data-paid-id]')) {
      input.addEventListener('change', () => this._setPaid(input))
    }
    for (const input of this.shadowRoot.querySelectorAll(
      '[data-reimbursed-id]',
    )) {
      input.addEventListener('change', () => this._setReimbursement(input))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-edit-bill]')) {
      button.addEventListener('click', () =>
        this._openBill(button.dataset.editBill),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-delete-bill]',
    )) {
      button.addEventListener('click', () =>
        this._deleteBill(button.dataset.deleteBill),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-open-document]')) {
      button.addEventListener('click', () => this._openArchivedDocument(button.dataset.openDocument))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-archive-document]')) {
      button.addEventListener('click', () => this._archiveDocument(button.dataset.archiveDocument))
    }
  }

  async _downloadArchivedDocument(id) {
    try {
      const payload = await this._hass.callWS({ type: 'bill_tracker/document/read', expense_id: id })
      downloadPdfBlob(pdfContentBlob(payload, this._hass), payload.filename)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _openArchivedDocument(id) {
    if (isAndroidCompanionApp()) {
      await this._downloadArchivedDocument(id)
      return
    }
    try {
      const payload = await this._hass.callWS({ type: 'bill_tracker/document/read', expense_id: id })
      const url = URL.createObjectURL(pdfContentBlob(payload, this._hass))
      this._closeDocumentViewer()
      const modal = this.shadowRoot.getElementById('bill-pdf-modal')
      if (!modal) { URL.revokeObjectURL(url); return }
      this._documentBlobUrl = url
      modal.querySelector('iframe').src = url
      modal.hidden = false
      for (const element of modal.querySelectorAll('[data-close-pdf]')) {
        element.addEventListener('click', () => {
          this._closeDocumentViewer()
          this._refreshPending()
        }, { once: true })
      }
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _closeDocumentViewer() {
    const modal = this.shadowRoot.getElementById('bill-pdf-modal')
    if (modal) {
      modal.hidden = true
      const frame = modal.querySelector('iframe')
      if (frame) frame.removeAttribute('src')
    }
    if (this._documentBlobUrl) URL.revokeObjectURL(this._documentBlobUrl)
    this._documentBlobUrl = null
  }

  _documentToolsHtml(row) {
    const archived = Boolean(row?.document_path)
    const remote = !archived ? safeDocumentUrl(row?.document_url) : ''
    return `<div class="pdf-tools">
      <strong>${escapeHtml(this._pdfT('attachment'))}</strong>
      <div class="pdf-buttons">
        ${archived ? `<button type="button" class="secondary" data-pdf-view>${escapeHtml(this._pdfT('view'))}</button>`
          : remote ? `<a href="${escapeHtml(remote)}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._pdfT('view'))} ↗</a>`
            : `<span class="hint">${escapeHtml(this._pdfT('noDocument'))}</span>`}
        <input id="bill-pdf-file" type="file" accept=".pdf,application/pdf" aria-label="${escapeHtml(this._pdfT('upload'))}">
        <button type="button" class="secondary" data-pdf-upload>${escapeHtml(this._pdfT(archived || remote ? 'replace' : 'upload'))}</button>
        ${archived || remote ? `<button type="button" class="secondary" data-pdf-remove>${escapeHtml(this._pdfT('remove'))}</button>` : ''}
      </div>
      <small class="hint" role="status" id="bill-pdf-status">${escapeHtml(this._pdfT('pendingFile'))}</small>
    </div>`
  }

  _updateDocumentEditor(id, updated, statusText) {
    const row = (this._data?.expenses || []).find((item) => item.id === id)
    if (row) {
      for (const key of ['document_path', 'document_sha256', 'document_error', 'document_url']) {
        row[key] = updated[key]
      }
    }
    const card = this.shadowRoot.getElementById('bill-modal-card')
    const tools = card?.querySelector('#bill-pdf-tools')
    if (row && tools) {
      tools.innerHTML = this._documentToolsHtml(row)
      const urlInput = card.querySelector('[name="document_url"]')
      if (urlInput) urlInput.value = row.document_url || ''
      this._wireDocumentEditor(card, id)
      tools.querySelector('#bill-pdf-status').textContent = statusText
    }
    this._renderListOnly()
  }

  _wireDocumentEditor(card, id) {
    card.querySelector('[data-pdf-view]')?.addEventListener('click', () => this._openArchivedDocument(id))
    card.querySelector('[data-pdf-upload]')?.addEventListener('click', () => this._uploadBillDocument(id, card))
    card.querySelector('[data-pdf-remove]')?.addEventListener('click', () => this._removeBillDocument(id, card))
  }

  _documentStatus(card, message) {
    const notice = card.querySelector('#bill-pdf-status')
    if (notice) notice.textContent = message
  }

  async _uploadBillDocument(id, card) {
    const file = card.querySelector('#bill-pdf-file')?.files?.[0]
    if (!file || file.size < 5 || file.size > 8 * 1024 * 1024 ||
        !/\.pdf$/i.test(file.name || '') || (file.type && file.type !== 'application/pdf')) {
      this._documentStatus(card, this._pdfT('fileInvalid'))
      return
    }
    try {
      const data = new Uint8Array(await file.arrayBuffer())
      if (String.fromCharCode(...data.subarray(0, 5)) !== '%PDF-') {
        this._documentStatus(card, this._pdfT('fileInvalid'))
        return
      }
      const row = (this._data?.expenses || []).find((item) => item.id === id)
      if (!window.confirm(this._pdfT(row?.document_path || row?.document_url ? 'replaceConfirm' : 'uploadConfirm'))) return
      const uploadId = (globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`)
      const chunkSize = 192 * 1024
      const totalChunks = Math.ceil(data.length / chunkSize)
      let result
      const button = card.querySelector('[data-pdf-upload]')
      if (button) button.disabled = true
      try {
        for (let index = 0; index < totalChunks; index++) {
          const chunk = data.subarray(index * chunkSize, (index + 1) * chunkSize)
          result = await this._hass.callWS({
            type: 'bill_tracker/document/upload', expense_id: id, upload_id: uploadId,
            chunk_index: index, total_chunks: totalChunks, total_size: data.length,
            content_base64: encodePdfChunk(chunk),
          })
          this._documentStatus(card, `${Math.round((index + 1) / totalChunks * 100)}%`)
        }
      } finally {
        if (button) button.disabled = false
      }
      if (!result?.complete || !result.bill) throw new Error(this._t('pdfUploadIncomplete'))
      this._updateDocumentEditor(id, result.bill, this._pdfT(result.bill.document_cleanup_error ? 'cleanupFailed' : 'uploaded'))
    } catch (error) {
      this._documentStatus(card, errorText(this._hass, error))
    }
  }

  async _removeBillDocument(id, card) {
    if (!window.confirm(this._pdfT('deleteConfirm'))) return
    const button = card.querySelector('[data-pdf-remove]')
    if (button) button.disabled = true
    try {
      const updated = await this._hass.callWS({ type: 'bill_tracker/document/delete', expense_id: id })
      this._updateDocumentEditor(id, updated, this._pdfT(updated.document_cleanup_error ? 'cleanupFailed' : 'removed'))
    } catch (error) {
      if (button) button.disabled = false
      this._documentStatus(card, errorText(this._hass, error))
    }
  }

  async _archiveDocument(id) {
    if (!window.confirm(this._pdfT('archiveConfirm'))) return
    try {
      await this._hass.callWS({ type: 'bill_tracker/document/archive', expense_id: id })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _wirePager() {
    this.shadowRoot
      .getElementById('prev-page')
      ?.addEventListener('click', () => {
        this._page -= 1
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('next-page')
      ?.addEventListener('click', () => {
        this._page += 1
        this._renderListOnly()
      })
  }

  _render() {
    this._closeDocumentViewer()
    if (this._loading && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="loading">${escapeHtml(this._t('loading'))}</div>`
      return
    }
    if (this._error && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="error-card"><strong>${escapeHtml(this._t('error'))}</strong><p>${escapeHtml(this._error)}</p><button id="retry">${escapeHtml(this._t('retry'))}</button></div>`
      this.shadowRoot
        .getElementById('retry')
        ?.addEventListener('click', () => this._load())
      return
    }
    if (!this._data) return

    // Removed houses/types must not leave an invisible, permanently empty list.
    let removedFilter = false
    for (const [field, items] of [
      ['category', this._data.categories || []],
      ['house', this._data.houses || []],
    ]) {
      if (this[`_${field}`] !== 'all' &&
          !items.some(item => item.id === this[`_${field}`])) {
        this[`_${field}`] = 'all'
        removedFilter = true
      }
    }
    if (removedFilter) this._saveFilterPreferences()

    const categories = (this._data.categories || [])
      .slice()
      .sort((a, b) =>
        String(a.name).localeCompare(String(b.name), localeOf(this._hass)),
      )
    if (this._spendingCategory !== 'all' &&
        !categories.some(category => category.id === this._spendingCategory))
      this._spendingCategory = 'all'
    const spending = this._categorySpendingSummary()
    const years = [
      ...new Set(
        (this._data.expenses || [])
          .map((row) => Number(row.paid_year || row.year))
          .filter(Boolean),
      ),
    ].sort((a, b) => b - a)
    const currentMonth = this._defaultMonth()
    const months = [...new Set([
      ...(this._data.expenses || [])
        .map(row => this._monthValue(row.paid_year || row.year, row.paid_month || row.month)),
      this._month,
    ].filter(value => /^\d{4}-(0[1-9]|1[0-2])$/.test(value) && value !== currentMonth))]
      .sort((a, b) => b.localeCompare(a))
    this.shadowRoot.innerHTML = `
      <style>${this._styles()}</style>
      <div class="bills-page">
        <div class="hero"><div><h1>${escapeHtml(this._t('billsTitle'))}</h1><p>${escapeHtml(this._t('billsSubtitle'))}</p></div><div class="hero-actions"><button class="secondary" id="export-bills"><ha-icon icon="mdi:tray-arrow-down"></ha-icon>${escapeHtml(this._t('exportData'))}</button><button class="primary" id="add-bill"><ha-icon icon="mdi:plus"></ha-icon>${escapeHtml(this._t('addBill'))}</button></div></div>
        ${this._error ? `<div class="notice error">${escapeHtml(this._error)}</div>` : ''}
        ${this._pendingImportsHtml()}
        <section class="category-spending" aria-label="${escapeHtml(this._t('categorySpendingTitle'))}">
          <div><h2>${escapeHtml(this._t('categorySpendingTitle'))}</h2><p>${escapeHtml(this._t('categorySpendingHelp'))}</p></div>
          <div class="category-spending-controls">
            <label><span>${escapeHtml(this._t('billType'))}</span><select id="category-spending-category">
              <option value="all" ${this._spendingCategory === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allTypes'))}</option>
              ${categories.map(category => `<option value="${escapeHtml(category.id)}" ${this._spendingCategory === category.id ? 'selected' : ''}>${escapeHtml(this._categoryLabel(category))}</option>`).join('')}
            </select></label>
            <label><span>${escapeHtml(this._t('categorySpendingFrom'))}</span><input id="category-spending-from" type="date" value="${escapeHtml(this._spendingFrom)}"></label>
            <label><span>${escapeHtml(this._t('categorySpendingTo'))}</span><input id="category-spending-to" type="date" value="${escapeHtml(this._spendingTo)}"></label>
            <div class="category-spending-result"><span>${escapeHtml(this._t('categorySpendingTotal'))}</span><strong id="category-spending-total">${escapeHtml(this._money(spending.total))}</strong><small id="category-spending-count">${escapeHtml(tFor(this._hass, 'categorySpendingCount', { count: spending.count }))}</small></div>
          </div>
          <small class="category-spending-error" id="category-spending-error" role="status">${escapeHtml(spending.invalid ? this._t('categorySpendingInvalid') : '')}</small>
        </section>
        <div class="toolbar">
          <label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input id="bill-search" type="search" value="${escapeHtml(this._search)}" placeholder="${escapeHtml(this._t('searchBills'))}"></label>
          <select id="bill-house" aria-label="${escapeHtml(this._t('house'))}"><option value="all" ${this._house === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allHouses'))}</option>${(this._data.houses || []).map(home => `<option value="${escapeHtml(home.id)}" ${this._house === home.id ? 'selected' : ''}>${escapeHtml(home.name)}</option>`).join('')}</select>
          <select id="bill-category"><option value="all">${escapeHtml(this._t('allTypes'))}</option>${categories.map((row) => `<option value="${escapeHtml(row.id)}" ${this._category === row.id ? 'selected' : ''}>${escapeHtml(this._categoryLabel(row))}</option>`).join('')}</select>
          <select id="bill-status"><option value="all" ${this._status === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allStatuses'))}</option><option value="unpaid" ${this._status === 'unpaid' ? 'selected' : ''}>${escapeHtml(this._t('providerUnpaid'))}</option><option value="scheduled" ${this._status === 'scheduled' ? 'selected' : ''}>${escapeHtml(this._t('providerScheduled'))}</option><option value="paid" ${this._status === 'paid' ? 'selected' : ''}>${escapeHtml(this._t('providerPaid'))}</option></select>
          <select id="bill-reimbursement"><option value="all" ${this._reimbursement === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allReimbursementStatuses'))}</option><option value="pending" ${this._reimbursement === 'pending' ? 'selected' : ''}>${escapeHtml(this._t('reimbursementPending'))}</option><option value="done" ${this._reimbursement === 'done' ? 'selected' : ''}>${escapeHtml(this._t('reimbursementDone'))}</option><option value="none" ${this._reimbursement === 'none' ? 'selected' : ''}>${escapeHtml(this._t('reimbursementNone'))}</option></select>
          <select id="bill-year"><option value="all">${escapeHtml(this._t('allYears'))}</option>${years.map((year) => `<option value="${year}" ${String(this._year) === String(year) ? 'selected' : ''}>${year}</option>`).join('')}</select>
          <select id="bill-month" aria-label="${escapeHtml(this._t('filterBillingMonth'))}">
            <option value="current" ${this._month === 'current' ? 'selected' : ''}>${escapeHtml(this._t('currentBillingMonth'))}</option>
            <option value="all" ${this._month === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allBillingMonths'))}</option>
            ${months.map(month => `<option value="${month}" ${this._month === month ? 'selected' : ''}>${escapeHtml(this._monthLabel({ paid_year: Number(month.slice(0, 4)), paid_month: Number(month.slice(5)) }))}</option>`).join('')}
            ${this._month === currentMonth ? `<option value="${currentMonth}" selected>${escapeHtml(this._monthLabel({ paid_year: Number(currentMonth.slice(0, 4)), paid_month: Number(currentMonth.slice(5)) }))}</option>` : ''}
          </select>
          <select id="bill-sort" aria-label="${escapeHtml(this._t('sortBills'))}">
            <option value="billing" ${this._sort === 'billing' ? 'selected' : ''}>${escapeHtml(this._t('sortBillingMonth'))}</option>
            <option value="due" ${this._sort === 'due' ? 'selected' : ''}>${escapeHtml(this._t('sortDueDate'))}</option>
            <option value="payment" ${this._sort === 'payment' ? 'selected' : ''}>${escapeHtml(this._t('sortPaymentDate'))}</option>
          </select>
        </div>
        <section class="list-card"><div id="bill-rows">${this._rowsHtml()}</div><div id="bill-pager">${this._pagerHtml()}</div></section>
      </div>
      <div class="modal" id="bill-modal" hidden><div class="modal-backdrop"></div><div class="modal-card" id="bill-modal-card"></div></div>
      <div class="modal" id="bill-pdf-modal" hidden>
        <div class="modal-backdrop" data-close-pdf></div>
        <div class="modal-card bill-pdf-preview" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._pdfT('view'))}">
          <div class="modal-head"><h3>${escapeHtml(this._pdfT('view'))}</h3>
            <button type="button" class="icon-close" data-close-pdf aria-label="${escapeHtml(this._pdfT('close'))}">×</button></div>
          <iframe title="${escapeHtml(this._pdfT('view'))}"></iframe>
        </div>
      </div>
    `
    this.shadowRoot
      .getElementById('add-bill')
      ?.addEventListener('click', () => this._openBill())
    this.shadowRoot
      .getElementById('export-bills')
      ?.addEventListener('click', () => this._openExport())
    for (const [id, field] of [
      ['category-spending-category', '_spendingCategory'],
      ['category-spending-from', '_spendingFrom'],
      ['category-spending-to', '_spendingTo'],
    ]) {
      this.shadowRoot.getElementById(id)?.addEventListener('change', event => {
        this[field] = event.target.value
        this._refreshCategorySpending()
      })
    }
    this.shadowRoot
      .querySelectorAll('[data-import-approve]')
      .forEach((button) =>
        button.addEventListener('click', () =>
          this._reviewImport(button.dataset.importApprove, true),
        ),
      )
    this.shadowRoot
      .querySelectorAll('[data-import-reject]')
      .forEach((button) =>
        button.addEventListener('click', () =>
          this._reviewImport(button.dataset.importReject, false),
        ),
      )
    this.shadowRoot
      .querySelectorAll('[data-import-retry]')
      .forEach((button) =>
        button.addEventListener('click', () =>
          this._retryImport(button.dataset.importRetry),
        ),
      )
    this.shadowRoot
      .querySelectorAll('[data-import-manual]')
      .forEach((button) =>
        button.addEventListener('click', () =>
          this._openImportManually(button.dataset.importManual),
        ),
      )
    this.shadowRoot
      .getElementById('bill-search')
      ?.addEventListener('input', (event) => {
        this._search = event.target.value
        this._page = 1
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('bill-sort')
      ?.addEventListener('change', (event) => {
        this._sort = ['billing', 'due', 'payment'].includes(event.target.value)
          ? event.target.value : 'billing'
        this._saveSortPreference()
        this._page = 1
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('bill-category')
      ?.addEventListener('change', (event) => {
        this._category = event.target.value
        this._saveFilterPreferences()
        this._page = 1
        this._renderListOnly()
      })
    this.shadowRoot.getElementById('bill-house')?.addEventListener('change', event => {
      this._house = event.currentTarget.value
      this._saveFilterPreferences()
      this._page = 1
      this._renderListOnly()
      this._refreshCategorySpending()
    })
    this.shadowRoot
      .getElementById('bill-status')
      ?.addEventListener('change', (event) => {
        this._status = event.target.value
        this._saveFilterPreferences()
        this._page = 1
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('bill-reimbursement')
      ?.addEventListener('change', (event) => {
        this._reimbursement = event.target.value
        this._saveFilterPreferences()
        this._page = 1
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('bill-year')
      ?.addEventListener('change', (event) => {
        this._year = event.target.value
        this._month = 'all'
        this._saveFilterPreferences()
        this._page = 1
        this._render()
      })
    this.shadowRoot.getElementById('bill-month')?.addEventListener('change', event => {
      this._month = event.currentTarget.value
      this._year = 'all'
      this._saveFilterPreferences()
      this._page = 1
      this._render()
    })
    this._wireRows()
    this._wirePager()
  }

  _defaultMonth() {
    const now = new Date()
    return this._monthValue(now.getFullYear(), now.getMonth() + 1)
  }

  _splitMap(row) {
    const result = new Map()
    for (const part of row || [])
      result.set(String(part.payer_id), Number(part.percentage || 0))
    return result
  }

  _openBill(id = null, seed = null) {
    const existing = id
      ? (this._data?.expenses || []).find((item) => item.id === id)
      : null
    const row = existing || seed
    this._editing = existing || null
    const categories = (this._data?.categories || []).filter(
      (category) => category.enabled || category.id === row?.category_id,
    )
    if (!categories.length) {
      this._error = this._t('noCategories')
      this._render()
      return
    }
    const selectedCategory =
      this._categoryById(row?.category_id) || categories[0]
    const payers = allocationPayers(this._data, row)
    const payerId =
      row?.payer_id || selectedCategory?.default_payer_id || payers.find(payer => payer.enabled)?.id || categorySplit(this._data, selectedCategory)[0]?.payer_id || ''
    const paidMonth = row
      ? this._monthValue(row.paid_year || row.year, row.paid_month || row.month)
      : this._defaultMonth()
    const interval = Math.max(1, Number(selectedCategory?.interval_months || 1))
    const paid = this._parseMonth(paidMonth)
    const startDate = new Date(paid.year, paid.month - interval, 1)
    const defaultStart = this._monthValue(
      startDate.getFullYear(),
      startDate.getMonth() + 1,
    )
    const periodStart = row
      ? this._monthValue(row.period_start_year, row.period_start_month)
      : defaultStart
    const periodEnd = row
      ? this._monthValue(row.period_end_year, row.period_end_month)
      : paidMonth
    const splitMap = this._splitMap(
      row?.split?.length ? row.split : categorySplit(this._data, selectedCategory),
    )
    const modal = this.shadowRoot.getElementById('bill-modal')
    const card = this.shadowRoot.getElementById('bill-modal-card')
    if (!modal || !card) return
    const unit =
      selectedCategory?.consumption_unit || row?.consumption_unit || ''
    card.innerHTML = `<form id="bill-form">
      <div class="modal-head"><h3>${escapeHtml(existing ? this._t('editBill') : this._t('addBill'))}</h3><button type="button" class="icon-close" id="bill-modal-close">×</button></div>
      <div class="form-grid">
        <label><span>${escapeHtml(this._t('billType'))}</span><select name="category_id" id="form-category" required>${categories.map((category) => `<option value="${escapeHtml(category.id)}" ${category.id === selectedCategory.id ? 'selected' : ''}>${escapeHtml(this._categoryLabel(category))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('house'))}</span><select name="house_id" required>${(this._data?.houses || []).map(home => `<option value="${escapeHtml(home.id)}" ${home.id === (row?.house_id || (this._house !== 'all' ? this._house : this._data?.default_house_id)) ? 'selected' : ''}>${escapeHtml(home.name)}</option>`).join('')}</select></label>
        ${row?.is_placeholder ? `<p class="span2">${escapeHtml(this._t('placeholderHelp'))}</p>` : ''}
        <label><span>${escapeHtml(this._t('billingMonth'))}</span><input name="paid_month" id="form-paid-month" type="month" required value="${escapeHtml(paidMonth)}"></label>
        <label><span>${escapeHtml(this._t('amount'))}</span><input name="amount" type="number" min="0" step="0.01" required value="${escapeHtml(row?.amount ?? '')}"></label>
        <label><span>${escapeHtml(this._t('payer'))}</span><select name="payer_id"><option value="">${escapeHtml(this._t('none'))}</option>${payers.map((payer) => `<option value="${escapeHtml(payer.id)}" ${payer.id === payerId ? 'selected' : ''}>${escapeHtml(payer.name)}</option>`).join('')}</select></label>
        ${(this._data?.accounts || []).length ? `<label><span>${escapeHtml(this._t('cashAccount'))}</span><select name="account_id" required>${(this._data.accounts || []).map((account) =>
          `<option value="${escapeHtml(account.id)}" ${account.id === (row?.account_id || this._data?.default_account_id) ? 'selected' : ''}>${escapeHtml(account.name)}</option>`).join('')}</select></label>` : ''}
        <label><span>${escapeHtml(this._t('provider'))}</span><input name="provider" value="${escapeHtml(row?.provider || selectedCategory?.default_provider || '')}"></label>
        <label><span>${escapeHtml(this._t('contract'))}</span><input name="contract" value="${escapeHtml(row?.contract || selectedCategory?.default_contract || '')}"></label>
        <label class="span2"><span>${escapeHtml(this._t('documentUrl'))}</span><input name="document_url" type="url" placeholder="https://paperless.example/documents/123" value="${escapeHtml(row?.document_url || '')}"></label>
        ${existing ? `<div class="span2" id="bill-pdf-tools">${this._documentToolsHtml(existing)}</div>` : ''}
        <label><span>${escapeHtml(this._t('periodStart'))}</span><input name="period_start" id="form-period-start" type="month" required value="${escapeHtml(periodStart)}"></label>
        <label><span>${escapeHtml(this._t('periodEnd'))}</span><input name="period_end" id="form-period-end" type="month" required value="${escapeHtml(periodEnd)}"></label>
        <label><span>${escapeHtml(this._t('exactPeriodStart'))}</span><input name="period_start_date" type="date" value="${escapeHtml(row?.period_start_date || '')}"></label>
        <label><span>${escapeHtml(this._t('exactPeriodEnd'))}</span><input name="period_end_date" type="date" value="${escapeHtml(row?.period_end_date || '')}"></label>
        <label><span>${escapeHtml(this._t('dueDate'))}</span><input name="due_date" type="date" value="${escapeHtml(row?.due_date || '')}"></label>
        <label><span>${escapeHtml(this._t('paymentDate'))}</span><input name="payment_date" type="date" value="${escapeHtml(row?.payment_date || '')}"></label>
        <label><span data-consumption-label>${escapeHtml(`${this._t('consumption')}${unit ? ` (${unit})` : ''}`)}</span><input name="consumption" type="number" min="0" step="any" value="${escapeHtml(row?.consumption ?? '')}" ${unit ? '' : 'disabled'}><small class="field-help">${escapeHtml(this._t('consumptionHelp'))}</small></label>
        <label class="check"><input name="paid" type="checkbox" ${row?.paid ? 'checked' : ''}><span>${escapeHtml(this._t('providerPaid'))}</span></label>
        <label class="check span2"><input name="exclude_from_estimates" type="checkbox" ${row?.exclude_from_estimates ? 'checked' : ''}><span><strong>${escapeHtml(this._t('excludeFromEstimates'))}</strong><small>${escapeHtml(this._t('excludeFromEstimatesHelp'))}</small></span></label>
        <label class="span2"><span>${escapeHtml(this._t('note'))}</span><textarea name="note" rows="3">${escapeHtml(row?.note || '')}</textarea></label>
        ${payers.length ? `<div class="span2 split-box"><div class="split-title"><strong>${escapeHtml(this._t('split'))}</strong><small>${escapeHtml(this._t('splitHelp'))}</small></div><div class="split-grid">${payers.map((payer) => `<label><span>${escapeHtml(payer.name)}</span><input class="split-input" data-payer="${escapeHtml(payer.id)}" type="number" min="0" max="100" step="0.01" value="${escapeHtml(splitMap.get(String(payer.id)) ?? 0)}"></label>`).join('')}</div><div id="split-total" class="split-total"></div></div>` : ''}
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="bill-cancel">${escapeHtml(this._t('cancel'))}</button><button type="submit" class="primary">${escapeHtml(this._t('saveBill'))}</button></div>
    </form>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
      this._editing = null
      this._manualImportId = null
      this._refreshPending()
    }
    card.querySelector('#bill-modal-close')?.addEventListener('click', close)
    card.querySelector('#bill-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    if (existing) this._wireDocumentEditor(card, existing.id)
    card
      .querySelector('#bill-form')
      ?.addEventListener('submit', (event) => this._submitBill(event, close))
    card
      .querySelector('#form-category')
      ?.addEventListener('change', () => this._applyCategoryDefaults(card))
    card
      .querySelector('#form-paid-month')
      ?.addEventListener('change', () => this._autoPeriod(card))
    for (const input of card.querySelectorAll('.split-input'))
      input.addEventListener('input', () => this._updateSplitTotal(card))
    this._updateSplitTotal(card)
  }

  _autoPeriod(card) {
    const category = this._categoryById(
      card.querySelector('#form-category')?.value,
    )
    const paid = this._parseMonth(card.querySelector('#form-paid-month')?.value)
    if (!category || !paid) return
    const interval = Math.max(1, Number(category.interval_months || 1))
    const startDate = new Date(paid.year, paid.month - interval, 1)
    const start = card.querySelector('#form-period-start')
    const end = card.querySelector('#form-period-end')
    if (start)
      start.value = this._monthValue(
        startDate.getFullYear(),
        startDate.getMonth() + 1,
      )
    if (end) end.value = this._monthValue(paid.year, paid.month)
  }

  _applyCategoryDefaults(card) {
    const category = this._categoryById(
      card.querySelector('#form-category')?.value,
    )
    if (!category) return
    this._autoPeriod(card)
    const provider = card.querySelector('[name="provider"]')
    const contract = card.querySelector('[name="contract"]')
    const payer = card.querySelector('[name="payer_id"]')
    const consumption = card.querySelector('[name="consumption"]')
    const consumptionLabel = card.querySelector('[data-consumption-label]')
    const unit = String(category.consumption_unit || '')
    if (provider) provider.value = category.default_provider || ''
    if (contract) contract.value = category.default_contract || ''
    if (payer && category.default_payer_id)
      payer.value = category.default_payer_id
    else if (payer)
      payer.value = (this._data?.payers || []).find(part => part.enabled)?.id || categorySplit(this._data, category)[0]?.payer_id || ''
    applyAllocation(card, '.split-input', categorySplit(this._data, category))
    this._updateSplitTotal(card)
    if (consumption) consumption.disabled = !unit
    if (consumptionLabel)
      consumptionLabel.textContent = `${this._t('consumption')}${unit ? ` (${unit})` : ''}`
  }

  _updateSplitTotal(card) {
    const total = [...card.querySelectorAll('.split-input')].reduce(
      (sum, input) => sum + Number(input.value || 0),
      0,
    )
    const label = card.querySelector('#split-total')
    if (!label) return
    label.textContent = `${total.toFixed(2)}%`
    label.classList.toggle('bad', Math.abs(total - 100) > 0.05)
  }

  async _submitBill(event, close) {
    event.preventDefault()
    if (!this._hass) return
    const form = new FormData(event.currentTarget)
    const paid = this._parseMonth(form.get('paid_month'))
    const start = this._parseMonth(form.get('period_start'))
    const end = this._parseMonth(form.get('period_end'))
    const amount = Number(form.get('amount'))
    if (!paid || !start || !end || !Number.isFinite(amount) || amount < 0)
      return
    const split = [...event.currentTarget.querySelectorAll('.split-input')]
      .map((input) => ({
        payer_id: input.dataset.payer,
        percentage: Number(input.value || 0),
      }))
      .filter((part) => part.payer_id && part.percentage > 0)
    if (
      split.length &&
      Math.abs(split.reduce((sum, part) => sum + part.percentage, 0) - 100) >
        0.05
    ) {
      this._error = this._t('splitHelp')
      close()
      this._render()
      return
    }
    const consumptionText = String(form.get('consumption') || '').trim()
    const payload = {
      year: paid.year,
      month: paid.month,
      category_id: String(form.get('category_id') || ''),
      house_id: String(form.get('house_id') || ''),
      amount,
      note: String(form.get('note') || '').trim(),
      period_start_year: start.year,
      period_start_month: start.month,
      period_end_year: end.year,
      period_end_month: end.month,
      period_start_date: String(form.get('period_start_date') || ''),
      period_end_date: String(form.get('period_end_date') || ''),
      paid: form.get('paid') === 'on',
      exclude_from_estimates: form.get('exclude_from_estimates') === 'on',
      payment_date: String(form.get('payment_date') || ''),
      due_date: String(form.get('due_date') || ''),
      provider: String(form.get('provider') || '').trim(),
      contract: String(form.get('contract') || '').trim(),
      document_url: String(form.get('document_url') || '').trim(),
    }
    if (form.get('account_id')) payload.account_id = String(form.get('account_id'))
    const payerId = String(form.get('payer_id') || '')
    if (payerId) payload.payer_id = payerId
    if (split.length) payload.split = split
    if (consumptionText) payload.consumption = Number(consumptionText)
    if (!window.confirm(this._pdfT('billSaveConfirm'))) return
    try {
      if (this._editing) {
        await this._hass.callWS({
          type: 'bill_tracker/update',
          expense_id: this._editing.id,
          ...payload,
        })
      } else {
        await this._hass.callWS({ type: 'bill_tracker/add', ...payload })
        if (this._manualImportId) {
          await this._hass.callWS({
            type: 'bill_tracker/parser/import/reject',
            import_id: this._manualImportId,
          })
        }
      }
      close()
      this._editing = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      close()
      this._render()
    }
  }

  async _setPaid(input) {
    if (!this._hass || !input) return
    const paid = Boolean(input.checked)
    const row = (this._data?.expenses || []).find((item) => item.id === input.dataset.paidId)
    if (paid && row?.is_placeholder) {
      input.checked = false
      this._openBill(row.id)
      const form = this.shadowRoot.querySelector('#bill-form')
      if (form) {
        form.querySelector('[name="paid"]').checked = true
        form.querySelector('[name="amount"]').focus()
      }
      return
    }
    input.disabled = true
    try {
      await this._hass.callWS({
        type: 'bill_tracker/set_paid',
        expense_id: input.dataset.paidId,
        paid,
      })
      await this._load(false)
    } catch (error) {
      input.checked = !paid
      input.disabled = false
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _setReimbursement(input) {
    if (!this._hass || !input) return
    const done = Boolean(input.checked)
    input.disabled = true
    try {
      await this._hass.callWS({
        type: 'bill_tracker/set_reimbursement',
        expense_id: input.dataset.reimbursedId,
        done,
      })
      await this._load(false)
    } catch (error) {
      input.checked = !done
      input.disabled = false
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _deleteBill(id) {
    if (!this._hass || !id || !confirm(this._t('deleteBillConfirm'))) return
    try {
      await this._hass.callWS({ type: 'bill_tracker/delete', expense_id: id })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _openExport() {
    const modal = this.shadowRoot.getElementById('bill-modal')
    const card = this.shadowRoot.getElementById('bill-modal-card')
    if (!modal || !card) return
    const categories = (this._data?.categories || [])
      .slice()
      .sort((a, b) =>
        String(a.name || '').localeCompare(
          String(b.name || ''),
          localeOf(this._hass),
        ),
      )
    const year = this._year === 'all' ? null : Number(this._year)
    const selectedMonth = this._month === 'current' ? this._defaultMonth() : this._month
    const fromMonth = selectedMonth !== 'all' ? selectedMonth : year ? `${year}-01` : ''
    const toMonth = selectedMonth !== 'all' ? selectedMonth : year ? `${year}-12` : ''
    card.innerHTML = `<div class="modal-head"><h3>${escapeHtml(this._t('exportBillsTitle'))}</h3><button type="button" class="icon-close" id="export-close">×</button></div>
      <p class="export-help">${escapeHtml(this._t('exportCurrentFilters'))}</p>
      <div class="form-grid">
        <label><span>${escapeHtml(this._t('exportFrom'))}</span><input id="export-bills-from" type="month" value="${escapeHtml(fromMonth)}"></label>
        <label><span>${escapeHtml(this._t('exportTo'))}</span><input id="export-bills-to" type="month" value="${escapeHtml(toMonth)}"></label>
        <label><span>${escapeHtml(this._t('exportType'))}</span><select id="export-bills-category"><option value="all">${escapeHtml(this._t('allTypes'))}</option>${categories.map((row) => `<option value="${escapeHtml(row.id)}" ${this._category === row.id ? 'selected' : ''}>${escapeHtml(this._categoryLabel(row))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('exportFormat'))}</span><select id="export-bills-format"><option value="csv">CSV</option><option value="xlsx">Excel (.xlsx)</option><option value="pdf">PDF</option></select></label>
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="export-cancel">${escapeHtml(this._t('cancel'))}</button><button type="button" class="primary" id="export-confirm">${escapeHtml(this._t('exportDownload'))}</button></div>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#export-close')?.addEventListener('click', close)
    card.querySelector('#export-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    card
      .querySelector('#export-confirm')
      ?.addEventListener('click', async () => {
        const format =
          card.querySelector('#export-bills-format')?.value || 'csv'
        const exportFrom = card.querySelector('#export-bills-from')?.value || ''
        const exportTo = card.querySelector('#export-bills-to')?.value || ''
        const categoryId =
          card.querySelector('#export-bills-category')?.value || 'all'
        await this._exportCurrent(format, exportFrom, exportTo, categoryId)
        close()
      })
  }

  async _exportCurrent(
    format,
    fromMonth = '',
    toMonth = '',
    categoryId = 'all',
  ) {
    try {
      const result = await this._hass.callWS({
        type: 'bill_tracker/export',
        format,
        from_month: fromMonth,
        to_month: toMonth,
        status: this._status,
        category_id: categoryId,
        trend: 'both',
        language: languageOf(this._hass),
      })
      downloadExportPayload(result, this._hass)
      this._error = null
    } catch (error) {
      this._error = this._t('exportFailed', {
        error: errorText(this._hass, error),
      })
      this._render()
    }
  }

  _styles() {
    return `
      :host{display:block;color:var(--primary-text-color)}*{box-sizing:border-box}.bills-page{display:flex;flex-direction:column;gap:18px}.hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px}.hero h1{font-size:30px;margin:0 0 6px}.hero p{margin:0;color:var(--secondary-text-color);font-size:14px}.primary,.secondary,.bill-actions button,.pager button,.error-card button{appearance:none;border-radius:10px;padding:9px 13px;font:inherit;font-weight:650;cursor:pointer}.primary{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--primary-color);background:var(--primary-color);color:var(--text-primary-color,#fff)}.secondary,.bill-actions button,.pager button,.error-card button{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}button:disabled{opacity:.45;cursor:default}.review-card{background:var(--card-background-color);border:1px solid color-mix(in srgb,var(--warning-color,#f9a825) 40%,var(--divider-color));border-radius:16px;overflow:hidden}.review-head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;padding:16px 18px;background:color-mix(in srgb,var(--warning-color,#f9a825) 7%,transparent)}.review-head h2{margin:0 0 4px;font-size:17px}.review-head p{margin:0;color:var(--secondary-text-color);font-size:12px}.review-count{min-width:28px;height:28px;border-radius:999px;display:grid;place-items:center;background:var(--warning-color,#f9a825);color:#fff;font-weight:700}.review-row{display:grid;grid-template-columns:minmax(220px,1fr) auto auto;gap:14px;align-items:center;padding:13px 18px;border-top:1px solid var(--divider-color)}.review-main{display:flex;flex-direction:column;gap:3px;min-width:0}.review-main small{color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.review-actions{display:flex;gap:7px}.deleted-imports{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;overflow:hidden}.deleted-imports summary{cursor:pointer;padding:13px 18px;font-size:13px;color:var(--secondary-text-color)}.toolbar{display:grid;grid-template-columns:minmax(240px,1fr) repeat(4,minmax(145px,auto));gap:10px}.toolbar select,.search{height:44px;border:1px solid var(--divider-color);border-radius:11px;background:var(--card-background-color);color:var(--primary-text-color)}.toolbar select{padding:0 10px;font:inherit}.search{display:flex;align-items:center;gap:8px;padding:0 12px}.search ha-icon{color:var(--secondary-text-color);--mdc-icon-size:19px}.search input{flex:1;border:0;outline:0;background:transparent;color:inherit;font:inherit;min-width:0}.list-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;overflow:hidden}.bill-row{display:grid;grid-template-columns:38px 8px minmax(220px,1.4fr) minmax(155px,.65fr) auto auto auto;gap:13px;align-items:center;padding:13px 16px;border-top:1px solid var(--divider-color)}.bill-row:first-child{border-top:0}.category-color{width:8px;height:42px;border-radius:99px}.bill-main,.bill-month{display:flex;flex-direction:column;gap:3px;min-width:0}.bill-main strong,.bill-main small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bill-main small,.bill-month small{font-size:11px;color:var(--secondary-text-color)}.bill-month span{font-size:13px;text-transform:capitalize}.bill-amount{font-size:15px;text-align:right;white-space:nowrap}.state{font-size:11px;padding:4px 8px;border-radius:999px;white-space:nowrap}.state.paid{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 11%,transparent)}.state.scheduled{color:var(--secondary-text-color);background:var(--secondary-background-color)}.state.unpaid{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.bill-state{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.reimbursement-line{display:flex;align-items:center;gap:6px}.state.reimbursement.done{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 11%,transparent)}.state.reimbursement.pending{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.state.reimbursement.partial{color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 11%,transparent)}.state.reimbursement.none{color:var(--secondary-text-color);background:var(--secondary-background-color)}.reimbursement-toggle{position:relative;width:22px;height:22px;display:grid;place-items:center;cursor:pointer}.reimbursement-toggle input{position:absolute;opacity:0}.reimbursement-toggle span{width:18px;height:18px;border:2px solid var(--divider-color);border-radius:5px;display:grid;place-items:center}.reimbursement-toggle input:checked+span{border-color:var(--success-color,#2e7d32);background:var(--success-color,#2e7d32)}.reimbursement-toggle input:checked+span:after{content:'✓';color:white;font-size:11px;font-weight:800}.reimbursement-toggle input:disabled+span{opacity:.55;cursor:not-allowed}.bill-actions{display:flex;gap:6px}.bill-actions button{padding:6px 9px;font-size:11px}.bill-actions .danger{color:var(--error-color,#d32f2f)}.paid-toggle{position:relative;width:32px;height:32px;display:grid;place-items:center;cursor:pointer}.paid-toggle input{position:absolute;opacity:0}.paid-toggle span{width:23px;height:23px;border:2px solid var(--divider-color);border-radius:50%;display:grid;place-items:center}.paid-toggle input:checked+span{border-color:var(--success-color,#2e7d32);background:var(--success-color,#2e7d32)}.paid-toggle input:checked+span:after{content:'✓';color:white;font-size:14px;font-weight:800}.pager{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--divider-color);color:var(--secondary-text-color);font-size:12px}.pager div{display:flex;gap:7px}.pager button{padding:6px 9px;font-size:11px}.empty{padding:50px 16px;text-align:center;color:var(--secondary-text-color)}.notice{padding:11px 14px;border-radius:10px}.notice.error{background:color-mix(in srgb,var(--error-color,#d32f2f) 10%,var(--card-background-color));color:var(--error-color,#d32f2f);border:1px solid color-mix(in srgb,var(--error-color,#d32f2f) 28%,transparent)}.loading,.error-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:24px}.modal[hidden]{display:none}.modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:20px}.modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55)}.modal-card{position:relative;z-index:1;width:min(850px,100%);max-height:min(90vh,900px);overflow:auto;background:var(--card-background-color);border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.35);padding:20px}.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.modal-head h3{font-size:20px;margin:0}.icon-close{appearance:none;border:0;background:transparent;color:var(--secondary-text-color);font-size:28px;cursor:pointer}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.form-grid label{display:flex;flex-direction:column;gap:6px}.form-grid label>span,.split-title small{font-size:12px;color:var(--secondary-text-color)}.form-grid input,.form-grid select,.form-grid textarea{width:100%;min-height:42px;border:1px solid var(--divider-color);border-radius:9px;background:var(--secondary-background-color);color:var(--primary-text-color);padding:8px 11px;font:inherit;outline:none}.form-grid textarea{resize:vertical}.form-grid .check{flex-direction:row;align-items:center;padding-top:20px}.form-grid .check input{width:18px;min-height:18px;accent-color:var(--primary-color)}.span2{grid-column:1/-1}.split-box{border:1px solid var(--divider-color);border-radius:12px;padding:14px}.split-title{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px}.split-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.split-total{text-align:right;margin-top:8px;font-size:12px;color:var(--success-color,#2e7d32)}.split-total.bad{color:var(--error-color,#d32f2f)}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:20px;padding-top:16px;border-top:1px solid var(--divider-color)}
      .estimate-excluded{color:var(--warning-color,#f9a825)!important}.field-help{font-size:11px;line-height:1.35;color:var(--secondary-text-color)}.form-grid .check>span{display:flex;flex-direction:column;gap:2px}.form-grid .check>span strong{color:var(--primary-text-color);font-size:12px}.form-grid .check>span small{font-size:11px;line-height:1.35;color:var(--secondary-text-color)}.hero-actions{display:flex;gap:9px;flex-wrap:wrap}.hero-actions button{display:inline-flex;align-items:center;justify-content:center;gap:7px}.export-help{margin:0 0 16px;color:var(--secondary-text-color);font-size:13px;line-height:1.45}
      .bill-pdf-preview{width:min(1140px,100%);height:min(93vh,1050px);display:flex;flex-direction:column;overflow:hidden}
      .bill-pdf-preview iframe{width:100%;height:100%;flex:1;min-height:0;border:1px solid var(--divider-color);border-radius:8px;background:white}
      .pdf-tools{display:flex;flex-direction:column;gap:10px;padding:13px;border:1px solid var(--divider-color);border-radius:10px}
      .pdf-tools>strong{font-size:13px}.pdf-buttons{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
      .pdf-buttons input[type=file]{flex:1;min-width:190px;max-width:100%;width:auto}
      .pdf-buttons a{color:var(--primary-color);text-decoration:underline}
      @media(max-width:1100px){.toolbar{grid-template-columns:1fr 1fr}.bill-row{grid-template-columns:34px 8px minmax(180px,1fr) auto auto}.bill-month{grid-column:3}.bill-state{grid-column:4;grid-row:1}.bill-amount{grid-column:4;grid-row:2}.bill-actions{grid-column:5;grid-row:1 / span 2}}
      @media(max-width:720px){.hero{align-items:flex-start;flex-direction:column}.hero-actions{width:100%}.hero-actions button{flex:1}.review-row{grid-template-columns:1fr}.review-actions{flex-wrap:wrap}.toolbar{grid-template-columns:1fr}.bill-row{grid-template-columns:32px 8px minmax(0,1fr) auto;padding:12px}.bill-month{grid-column:3}.bill-state{grid-column:3}.bill-amount{grid-column:3;text-align:left}.bill-actions{grid-column:4;grid-row:1 / span 4;flex-direction:column}.form-grid,.split-grid{grid-template-columns:1fr}.span2{grid-column:auto}.modal{padding:8px}.modal-card{padding:16px}}
      /* Columns have fixed slots: an optional PDF must not move the amount or action buttons. */
      .bills-page,.list-card{container-type:inline-size}
      .toolbar{grid-template-columns:minmax(190px,1.6fr) repeat(6,minmax(110px,1fr))}
      .toolbar select{min-width:0;width:100%;text-overflow:ellipsis}
      .bill-row{
        grid-template-columns:32px 8px minmax(210px,1fr) minmax(146px,180px) minmax(128px,155px) 108px 230px;
        grid-template-areas:"paid swatch main month state amount actions";
        gap:12px;
      }
      .bill-row>.paid-toggle{grid-area:paid}
      .bill-row>.category-color{grid-area:swatch}
      .bill-row>.bill-main{grid-area:main}
      .bill-row>.bill-month{grid-area:month}
      .bill-row>.bill-state{grid-area:state;min-width:0}
      .bill-row>.bill-amount{grid-area:amount;font-variant-numeric:tabular-nums}
      .bill-row>.bill-actions{grid-area:actions;display:grid;grid-template-columns:minmax(0,1fr) minmax(73px,auto) minmax(70px,auto);align-items:center;gap:5px;min-width:0;width:100%}
      .bill-actions button{white-space:nowrap;text-align:center;min-width:0}
      .bill-actions .document-action{display:inline-flex;align-items:center;justify-content:center;gap:3px;min-width:0;overflow:hidden;white-space:nowrap;padding:6px 5px;border:1px solid var(--divider-color);border-radius:10px;color:var(--primary-text-color);font:inherit;font-size:11px;text-decoration:none}
      .bill-actions .document-action ha-icon{--mdc-icon-size:15px;flex:none}
      .bill-actions .bill-document-placeholder{display:block}
      .bill-actions .danger{padding-inline:5px}
      @container (max-width:1120px){
        .toolbar{grid-template-columns:repeat(3,minmax(0,1fr))}
        .toolbar .search{grid-column:1/-1}
        .bill-row{
          grid-template-columns:32px 8px minmax(0,1fr) minmax(142px,160px) 230px;
          grid-template-areas:"paid swatch main month state" "paid swatch main amount actions";
        }
        .bill-amount{justify-self:end}
      }
      @container (max-width:760px){
        .toolbar{grid-template-columns:repeat(2,minmax(0,1fr))}
        .bill-row{
          grid-template-columns:32px 8px minmax(0,1fr) auto;
          grid-template-areas:"paid swatch main amount" "paid swatch month month" "paid swatch state state" "paid swatch actions actions";
        }
        .bill-month,.bill-state{justify-self:start}
        .bill-amount{justify-self:end;text-align:right}
        .bill-actions{justify-self:end;max-width:230px}
      }
      @container (max-width:440px){
        .toolbar{grid-template-columns:minmax(0,1fr)}
        .toolbar .search{grid-column:1}
        .bill-row{column-gap:8px}
        .bill-row>.bill-actions{max-width:100%}
      }
      .category-spending{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px}
      .category-spending h2{font-size:16px;margin:0 0 3px}
      .category-spending p{font-size:12px;color:var(--secondary-text-color);margin:0}
      .category-spending-controls{display:grid;grid-template-columns:minmax(160px,1.3fr) repeat(2,minmax(135px,1fr)) minmax(145px,1fr);gap:12px;align-items:end}
      .category-spending-controls label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--secondary-text-color)}
      .category-spending-controls select,.category-spending-controls input{width:100%;height:40px;min-width:0;border:1px solid var(--divider-color);background:var(--secondary-background-color);color:var(--primary-text-color);border-radius:9px;padding:0 9px;font:inherit}
      .category-spending-result{display:flex;flex-direction:column;gap:2px}
      .category-spending-result span,.category-spending-result small{font-size:11px;color:var(--secondary-text-color)}
      .category-spending-result strong{font-size:22px;font-variant-numeric:tabular-nums}
      .category-spending-error{color:var(--error-color,#d32f2f)}
      .category-spending-error:empty{display:none}
      @media(max-width:800px){.category-spending-controls{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:480px){.category-spending-controls{grid-template-columns:minmax(0,1fr)}}
    `
  }
}

class BillyRecurring extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._hass = null
    this._data = null
    this._loading = false
    this._error = null
    this._search = ''
    this._kind = 'all'
    this._status = 'all'
    this._house = 'all'
    this._reimbursement = 'all'
    this._editing = null
    this._unsubscribe = null
    this._paymentBusy = false
    this._requestedPayment = null
  }

  set hass(value) {
    const previousConnection = this._hass?.connection
    const connectionChanged =
      previousConnection && previousConnection !== value?.connection
    const firstAssignment = !this._hass
    this._hass = value
    if (!this.isConnected) return
    if (connectionChanged) {
      this._unsubscribe?.()
      this._unsubscribe = null
      this._subscribe()
    }
    if (firstAssignment || connectionChanged || !this._data) this._load()
  }

  get hass() {
    return this._hass
  }

  connectedCallback() {
    this._subscribe()
    this._load()
  }

  disconnectedCallback() {
    this._unsubscribe?.()
    this._unsubscribe = null
  }

  _t(key, vars = {}) {
    return tFor(this._hass, key, vars)
  }

  async _subscribe() {
    if (!this._hass || this._unsubscribe) return
    try {
      this._unsubscribe = await this._hass.connection.subscribeEvents(
        () => this._load(false),
        'bill_tracker_updated',
      )
    } catch (_error) {}
  }

  async _load(showLoading = true) {
    if (!this._hass || this._loading) return
    if (showLoading) this._loading = true
    if (showLoading) this._render()
    try {
      this._data = await this._hass.callWS({
        type: 'bill_tracker/list',
        forecast_months: 12,
      })
      this._error = null
    } catch (error) {
      this._error = errorText(this._hass, error)
    } finally {
      this._loading = false
      this._render()
      this._openRequestedPayment()
    }
  }
  openPaymentFromAccount(recurringId, dueDate) {
    if (!recurringId || !dueDate) return
    this._requestedPayment = { recurringId, dueDate }
    this._openRequestedPayment()
    if (this._requestedPayment && !this._loading) this._load(false)
  }
  _openRequestedPayment() {
    const payment = this._requestedPayment
    if (!payment || !this._data || !this.shadowRoot.getElementById('recurring-modal')) return
    if (!(this._data.recurring_history || [])
      .some(row => row.id === payment.recurringId && row.due_date === payment.dueDate)) return
    this._requestedPayment = null
    this._openRecurringPaymentEditor(payment.recurringId, payment.dueDate)
  }

  _money(value) {
    const currency =
      this._data?.currency || this._hass?.config?.currency || 'EUR'
    try {
      return new Intl.NumberFormat(localeOf(this._hass), {
        style: 'currency',
        currency,
      }).format(Number(value || 0))
    } catch (_error) {
      return `${Number(value || 0).toFixed(2)} ${currency}`
    }
  }

  _date(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''))
    if (!match) return '—'
    return new Intl.DateTimeFormat(localeOf(this._hass), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(
      new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
    )
  }

  _kindLabel(kind) {
    if (kind === 'subscription') return this._t('subscription')
    if (kind === 'mortgage') return this._t('mortgage')
    if (kind === 'installment') return this._t('installment')
    return this._t('recurringGeneric')
  }

  _kindIcon(kind) {
    if (kind === 'subscription') return 'mdi:repeat'
    if (kind === 'mortgage') return 'mdi:home-city-outline'
    if (kind === 'installment') return 'mdi:calendar-sync-outline'
    return 'mdi:calendar-refresh-outline'
  }

  _frequency(months) {
    const value = Number(months || 1)
    const entry =
      RECURRING_FREQUENCY_LABELS[languageOf(this._hass)] ||
      RECURRING_FREQUENCY_LABELS.en
    return entry.labels[value] || entry.other(value)
  }

  _statusLabel(status) {
    if (status === 'inactive') return this._t('recurringInactive')
    if (status === 'ended') return this._t('recurringEnded')
    return this._t('recurringActive')
  }

  _filtered() {
    const query = this._search.trim().toLocaleLowerCase(localeOf(this._hass))
    return (this._data?.recurring_expenses || [])
      .filter((row) => {
        if (this._house !== 'all' && row.house_id !== this._house) return false
        if (this._kind !== 'all' && row.kind !== this._kind) return false
        if (this._status !== 'all' && row.status !== this._status) return false
        if (
          this._reimbursement === 'pending' &&
          !['pending', 'partial'].includes(row.reimbursement_status)
        )
          return false
        if (
          this._reimbursement === 'done' &&
          row.reimbursement_status !== 'done'
        )
          return false
        if (
          this._reimbursement === 'none' &&
          row.reimbursement_status !== 'none'
        )
          return false
        if (!query) return true
        return [
          row.name,
          row.provider,
          row.contract,
          row.note,
          this._kindLabel(row.kind),
        ]
          .join(' ')
          .toLocaleLowerCase(localeOf(this._hass))
          .includes(query)
      })
      .sort((a, b) => {
        const statusA =
          a.status === 'active' ? 0 : a.status === 'inactive' ? 1 : 2
        const statusB =
          b.status === 'active' ? 0 : b.status === 'inactive' ? 1 : 2
        return (
          statusA - statusB ||
          String(a.next_due_date || '9999').localeCompare(
            String(b.next_due_date || '9999'),
          ) ||
          String(a.name || '').localeCompare(
            String(b.name || ''),
            localeOf(this._hass),
          )
        )
      })
  }

  _rowsHtml() {
    const rows = this._filtered()
    if (!rows.length)
      return `<div class="empty">${escapeHtml(this._t('noRecurring'))}</div>`
    return rows
      .map((row) => {
        const details = [row.provider, row.contract].filter(Boolean).join(' · ')
        const splitText = (row.split || [])
          .map(
            (part) =>
              `${part.name} ${Number(part.percentage || 0).toLocaleString(localeOf(this._hass), { maximumFractionDigits: 2 })}%`,
          )
          .join(' · ')
        const progress =
          row.kind === 'installment' && row.installment_count
            ? `${Number(row.installments_elapsed || 0)}/${Number(row.installment_count)} · ${Number(row.remaining_installments || 0)} ${this._t('remainingInstallments')}`
            : ''
        const renewal =
          row.auto_renew && row.next_renewal_date
            ? `${this._t('nextRenewal')}: ${this._date(row.next_renewal_date)}`
            : row.end_date
              ? `${this._t('expirationDate')}: ${this._date(row.end_date)}`
              : ''
        const reimbursementLabel =
          row.reimbursement_status === 'done'
            ? this._t('recurringReimbursed')
            : row.reimbursement_status === 'partial'
              ? this._t('reimbursementPartial')
              : row.reimbursement_status === 'pending'
                ? `${this._t('recurringToReimburse')} (${Number(row.reimbursement_pending_count || 0)})`
                : this._t('recurringNoReimbursement')
        return `<article class="recurring-row">
        <div class="kind-icon" style="color:${safeColor(row.color)};background:color-mix(in srgb,${safeColor(row.color)} 12%,transparent)"><ha-icon icon="${this._kindIcon(row.kind)}"></ha-icon></div>
        <div class="recurring-main"><strong>${escapeHtml(row.name)}</strong><span>${escapeHtml(this._kindLabel(row.kind))} · ${escapeHtml(this._frequency(row.interval_months))}</span><small>${escapeHtml(details || renewal || '—')}</small><small>${escapeHtml([row.payer, splitText].filter(Boolean).join(' · ') || this._t('recurringNoReimbursement'))}</small>${progress ? `<small>${escapeHtml(progress)}</small>` : ''}</div>
        <div class="recurring-due"><span>${escapeHtml(this._t('nextCharge'))}</span><strong>${escapeHtml(this._date(row.next_due_date))}</strong>${renewal && details ? `<small>${escapeHtml(renewal)}</small>` : ''}</div>
        <div class="recurring-value"><strong>${escapeHtml(this._money(row.amount))}</strong><small>${escapeHtml(`${this._t('monthlyEquivalent')}: ${this._money(row.monthly_equivalent)}`)}</small>${row.remaining_amount != null ? `<small>${escapeHtml(`${this._t(row.balance_from_payments ? 'recurringPaidBalance' : 'recurringScheduledBalance')}: ${this._money(row.remaining_amount)}`)}</small>` : ''}</div>
        <div class="status-stack"><span class="status ${escapeHtml(row.status)}">${escapeHtml(this._statusLabel(row.status))}</span><span class="status reimbursement ${escapeHtml(row.reimbursement_status || 'none')}">${escapeHtml(reimbursementLabel)}</span></div>
        <div class="actions"><button type="button" data-recurring-payments="${escapeHtml(row.id)}">${escapeHtml(this._t('recurringPayments'))}</button>${(row.reimbursement_occurrences || []).length ? `<button type="button" data-recurring-reimbursements="${escapeHtml(row.id)}">${escapeHtml(this._t('manageRecurringReimbursements'))}</button>` : ''}<button type="button" data-edit-recurring="${escapeHtml(row.id)}">${escapeHtml(this._t('edit'))}</button>${row.status !== 'ended' ? `<button type="button" data-toggle-recurring="${escapeHtml(row.id)}" data-active="${row.active ? '1' : '0'}">${escapeHtml(row.active ? this._t('pause') : this._t('resume'))}</button>` : ''}<button type="button" class="danger" data-delete-recurring="${escapeHtml(row.id)}">${escapeHtml(this._t('delete'))}</button></div>
      </article>`
      })
      .join('')
  }

  _renderListOnly() {
    const rows = this.shadowRoot.getElementById('recurring-rows')
    if (rows) rows.innerHTML = this._rowsHtml()
    this._wireRows()
  }

  _wireRows() {
    for (const button of this.shadowRoot.querySelectorAll('[data-recurring-payments]')) {
      button.addEventListener('click', () =>
        this._openRecurringPayments(button.dataset.recurringPayments),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-recurring-reimbursements]',
    )) {
      button.addEventListener('click', () =>
        this._openRecurringReimbursements(
          button.dataset.recurringReimbursements,
        ),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-edit-recurring]',
    )) {
      button.addEventListener('click', () =>
        this._openRecurring(button.dataset.editRecurring),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-toggle-recurring]',
    )) {
      button.addEventListener('click', () =>
        this._toggleRecurring(
          button.dataset.toggleRecurring,
          button.dataset.active !== '1',
        ),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-delete-recurring]',
    )) {
      button.addEventListener('click', () =>
        this._deleteRecurring(button.dataset.deleteRecurring),
      )
    }
  }

  _render() {
    if (this._loading && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="loading">${escapeHtml(this._t('loading'))}</div>`
      return
    }
    if (this._error && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="error-card"><strong>${escapeHtml(this._t('error'))}</strong><p>${escapeHtml(this._error)}</p><button id="retry">${escapeHtml(this._t('retry'))}</button></div>`
      this.shadowRoot
        .getElementById('retry')
        ?.addEventListener('click', () => this._load())
      return
    }
    if (!this._data) return
    this.shadowRoot.innerHTML = `
      <style>${this._styles()}</style>
      <div class="recurring-page">
        <div class="hero"><div><h1>${escapeHtml(this._t('recurringTitle'))}</h1><p>${escapeHtml(this._t('recurringSubtitle'))}</p></div><div class="hero-actions"><button class="secondary" id="export-recurring"><ha-icon icon="mdi:tray-arrow-down"></ha-icon>${escapeHtml(this._t('exportData'))}</button><button class="primary" id="add-recurring"><ha-icon icon="mdi:plus"></ha-icon>${escapeHtml(this._t('addRecurring'))}</button></div></div>
        <div class="info"><ha-icon icon="mdi:information-outline"></ha-icon><span>${escapeHtml(this._t('recurringForecastHelp'))}</span></div>
        ${this._error ? `<div class="notice error">${escapeHtml(this._error)}</div>` : ''}
        <div class="toolbar">
          <select id="recurring-house" aria-label="${escapeHtml(this._t('house'))}"><option value="all" ${this._house === 'all' ? 'selected' : ''}>${escapeHtml(this._t('allHouses'))}</option>${(this._data.houses || []).map(home => `<option value="${escapeHtml(home.id)}" ${this._house === home.id ? 'selected' : ''}>${escapeHtml(home.name)}</option>`).join('')}</select>
          <label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input id="recurring-search" type="search" value="${escapeHtml(this._search)}" placeholder="${escapeHtml(this._t('searchRecurring'))}"></label>
          <select id="recurring-kind"><option value="all">${escapeHtml(this._t('allRecurringKinds'))}</option><option value="subscription" ${this._kind === 'subscription' ? 'selected' : ''}>${escapeHtml(this._t('subscription'))}</option><option value="mortgage" ${this._kind === 'mortgage' ? 'selected' : ''}>${escapeHtml(this._t('mortgage'))}</option><option value="installment" ${this._kind === 'installment' ? 'selected' : ''}>${escapeHtml(this._t('installment'))}</option><option value="recurring" ${this._kind === 'recurring' ? 'selected' : ''}>${escapeHtml(this._t('recurringGeneric'))}</option></select>
          <select id="recurring-status"><option value="all">${escapeHtml(this._t('allRecurringStatuses'))}</option><option value="active" ${this._status === 'active' ? 'selected' : ''}>${escapeHtml(this._t('recurringActive'))}</option><option value="inactive" ${this._status === 'inactive' ? 'selected' : ''}>${escapeHtml(this._t('recurringInactive'))}</option><option value="ended" ${this._status === 'ended' ? 'selected' : ''}>${escapeHtml(this._t('recurringEnded'))}</option></select>
          <select id="recurring-reimbursement"><option value="all">${escapeHtml(this._t('allRecurringReimbursements'))}</option><option value="pending" ${this._reimbursement === 'pending' ? 'selected' : ''}>${escapeHtml(this._t('recurringToReimburse'))}</option><option value="done" ${this._reimbursement === 'done' ? 'selected' : ''}>${escapeHtml(this._t('recurringReimbursed'))}</option><option value="none" ${this._reimbursement === 'none' ? 'selected' : ''}>${escapeHtml(this._t('recurringNoReimbursement'))}</option></select>
        </div>
        <div class="list-card" id="recurring-rows">${this._rowsHtml()}</div>
      </div>
      <div class="modal" id="recurring-modal" hidden><div class="modal-backdrop"></div><div class="modal-card" id="recurring-modal-card"></div></div>
    `
    this.shadowRoot
      .getElementById('add-recurring')
      ?.addEventListener('click', () => this._openRecurring())
    this.shadowRoot
      .getElementById('export-recurring')
      ?.addEventListener('click', () => this._openExport())
    this.shadowRoot
      .getElementById('recurring-search')
      ?.addEventListener('input', (event) => {
        this._search = event.currentTarget.value
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('recurring-kind')
      ?.addEventListener('change', (event) => {
        this._kind = event.currentTarget.value
        this._renderListOnly()
      })
    this.shadowRoot.getElementById('recurring-house')?.addEventListener('change', event => {
      this._house = event.currentTarget.value
      this._renderListOnly()
    })
    this.shadowRoot
      .getElementById('recurring-status')
      ?.addEventListener('change', (event) => {
        this._status = event.currentTarget.value
        this._renderListOnly()
      })
    this.shadowRoot
      .getElementById('recurring-reimbursement')
      ?.addEventListener('change', (event) => {
        this._reimbursement = event.currentTarget.value
        this._renderListOnly()
      })
    this._wireRows()
  }

  _today() {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }

  _splitMap(row) {
    const result = new Map()
    for (const part of row || [])
      result.set(String(part.payer_id), Number(part.percentage || 0))
    return result
  }

  _openRecurring(id = null) {
    const row = id
      ? (this._data?.recurring_expenses || []).find((item) => item.id === id)
      : null
    this._editing = row || null
    const modal = this.shadowRoot.getElementById('recurring-modal')
    const card = this.shadowRoot.getElementById('recurring-modal-card')
    if (!modal || !card) return
    const intervals = [1, 2, 3, 4, 6, 12]
    const categories = (this._data?.categories || []).filter(category => category.enabled || category.id === row?.category_id)
    const selectedCategory = categories.find(category => category.id === row?.category_id)
    const payers = allocationPayers(this._data, row)
    const payerId = row?.payer_id || selectedCategory?.default_payer_id || payers.find(payer => payer.enabled)?.id || categorySplit(this._data, selectedCategory)[0]?.payer_id || ''
    const splitMap = this._splitMap(
      row?.split?.length ? row.split : categorySplit(this._data, selectedCategory),
    )
    card.innerHTML = `<form id="recurring-form">
      <div class="modal-head"><h3>${escapeHtml(row ? this._t('edit') : this._t('addRecurring'))}</h3><button type="button" class="icon-close" id="recurring-close">×</button></div>
      <div class="form-grid">
        <label><span>${escapeHtml(this._t('billType'))}</span><select name="kind"><option value="subscription" ${row?.kind === 'subscription' || !row ? 'selected' : ''}>${escapeHtml(this._t('subscription'))}</option><option value="mortgage" ${row?.kind === 'mortgage' ? 'selected' : ''}>${escapeHtml(this._t('mortgage'))}</option><option value="installment" ${row?.kind === 'installment' ? 'selected' : ''}>${escapeHtml(this._t('installment'))}</option><option value="recurring" ${row?.kind === 'recurring' ? 'selected' : ''}>${escapeHtml(this._t('recurringGeneric'))}</option></select></label>
        <label><span>${escapeHtml(this._t('house'))}</span><select name="house_id" required>${(this._data?.houses || []).map(home => `<option value="${escapeHtml(home.id)}" ${home.id === (row?.house_id || (this._house !== 'all' ? this._house : this._data?.default_house_id)) ? 'selected' : ''}>${escapeHtml(home.name)}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('optionalCategory'))}</span><select name="category_id"><option value="">${escapeHtml(this._t('none'))}</option>${categories.map(category => `<option value="${escapeHtml(category.id)}" ${category.id === selectedCategory?.id ? 'selected' : ''}>${escapeHtml(billyCategoryLabel(this._hass, category))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('name'))}</span><input name="name" required maxlength="120" value="${escapeHtml(row?.name || '')}"></label>
        <label><span id="recurring-amount-label">${escapeHtml(row?.kind === 'installment' || row?.kind === 'mortgage' ? this._t('recurringRegularAmount') : this._t('amount'))}</span><input name="amount" type="number" min="0.01" step="0.01" required value="${escapeHtml(row?.amount ?? '')}"></label>
        <label><span>${escapeHtml(this._t('interval'))}</span><select name="interval_months">${intervals.map((value) => `<option value="${value}" ${Number(row?.interval_months || 1) === value ? 'selected' : ''}>${escapeHtml(this._frequency(value))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('payer'))}</span><select name="payer_id"><option value="">${escapeHtml(this._t('none'))}</option>${payers.map((payer) => `<option value="${escapeHtml(payer.id)}" ${payer.id === payerId ? 'selected' : ''}>${escapeHtml(payer.name)}</option>`).join('')}</select></label>
        ${(this._data?.accounts || []).length ? `<label><span>${escapeHtml(this._t('recurringAccount'))}</span><select name="account_id"><option value="">${escapeHtml(this._t('recurringDefaultAccount'))}</option>${this._data.accounts.map(account => `<option value="${escapeHtml(account.id)}" ${account.id === row?.account_id ? 'selected' : ''}>${escapeHtml(account.name)}</option>`).join('')}</select></label>` : ''}
        <div class="hint">${escapeHtml(this._t('recurringSplitHelp'))}</div>
        <label><span>${escapeHtml(this._t('activationDate'))}</span><input name="start_date" type="date" required value="${escapeHtml(row?.start_date || this._today())}"></label>
        <label data-expiration><span>${escapeHtml(this._t('expirationDate'))}</span><input name="end_date" type="date" value="${escapeHtml(row?.end_date || '')}"></label>
        <label data-fixed-term><span>${escapeHtml(this._t('installmentCount'))}</span><input name="installment_count" type="number" min="1" max="1200" step="1" value="${escapeHtml(row?.installment_count ?? '')}"></label>
        <label data-fixed-term><span>${escapeHtml(this._t('recurringTotalAmount'))}</span><input name="total_amount" type="number" min="0.01" step="0.01" value="${escapeHtml(row?.total_amount ?? '')}"></label>
        <label data-renewable><span>${escapeHtml(this._t('renewalEvery'))}</span><select name="renewal_interval_months">${[1, 3, 6, 12, 24].map((value) => `<option value="${value}" ${Number(row?.renewal_interval_months || 12) === value ? 'selected' : ''}>${value} ${escapeHtml(this._t('months'))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('provider'))}</span><input name="provider" maxlength="120" value="${escapeHtml(row?.provider || '')}"></label>
        <label><span>${escapeHtml(this._t('contract'))}</span><input name="contract" maxlength="120" value="${escapeHtml(row?.contract || '')}"></label>
        <label><span>${escapeHtml(this._t('color'))}</span><input name="color" type="color" value="${safeColor(row?.color || '#7b8794')}"></label>
        <label class="check" data-renewable><input name="auto_renew" type="checkbox" ${row?.auto_renew ? 'checked' : ''}><span>${escapeHtml(this._t('automaticRenewal'))}</span></label>
        <label class="check"><input name="active" type="checkbox" ${row?.active !== false ? 'checked' : ''}><span>${escapeHtml(this._t('enabled'))}</span></label>
        <label class="check"><input name="autopay" type="checkbox" ${row?.autopay ? 'checked' : ''}><span>${escapeHtml(this._t('autopay'))}</span></label>
        <label class="check"><input name="autopay_joint" type="checkbox" ${row?.autopay_joint ? 'checked' : ''} ${row?.autopay ? '' : 'disabled'}><span>${escapeHtml(this._t('autopayJoint'))}</span></label>
        <label class="check"><input name="match_provider_bills" type="checkbox" ${row?.match_provider_bills ? 'checked' : ''}><span>${escapeHtml(this._t('matchProviderBills'))}</span></label>
        <div class="span2 hint" data-fixed-term>${escapeHtml(this._t('recurringFixedTermHelp'))}</div>
        <div class="span2 notice" id="recurring-plan-preview" hidden></div>
        ${payers.length ? `<div class="span2 split-box"><div class="split-title"><strong>${escapeHtml(this._t('split'))}</strong><small>${escapeHtml(this._t('recurringSplitHelp'))}</small></div><div class="split-grid">${payers.map((payer) => `<label><span>${escapeHtml(payer.name)}</span><input class="recurring-split-input" data-payer="${escapeHtml(payer.id)}" type="number" min="0" max="100" step="0.01" value="${escapeHtml(splitMap.get(String(payer.id)) ?? 0)}"></label>`).join('')}</div><div id="recurring-split-total" class="split-total"></div></div>` : ''}
        <label class="span2"><span>${escapeHtml(this._t('note'))}</span><textarea name="note" rows="3">${escapeHtml(row?.note || '')}</textarea></label>
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="recurring-cancel">${escapeHtml(this._t('cancel'))}</button><button type="submit" class="primary">${escapeHtml(this._t('save'))}</button></div>
    </form>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
      this._editing = null
    }
    card.querySelector('#recurring-close')?.addEventListener('click', close)
    card.querySelector('#recurring-cancel')?.addEventListener('click', close)
    card.querySelector('[name="autopay"]')?.addEventListener('change', (event) => {
      const joint = card.querySelector('[name="autopay_joint"]')
      if (joint) joint.disabled = !event.target.checked
    })
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    card
      .querySelector('#recurring-form')
      ?.addEventListener('submit', (event) =>
        this._saveRecurring(event, row?.id || null, close),
      )
    for (const input of card.querySelectorAll('.recurring-split-input'))
      input.addEventListener('input', () =>
        this._updateRecurringSplitTotal(card),
      )
    card.querySelector('[name="category_id"]')?.addEventListener('change', (event) => {
      const category = categories.find(item => item.id === event.target.value)
      const split = categorySplit(this._data, category)
      const payer = card.querySelector('[name="payer_id"]')
      if (payer) payer.value = category?.default_payer_id || payers.find(item => item.enabled)?.id || split[0]?.payer_id || ''
      applyAllocation(card, '.recurring-split-input', split)
      this._updateRecurringSplitTotal(card)
    })
    const updateType = () => {
      const kind = card.querySelector('[name="kind"]').value
      const fixed = kind === 'installment' || kind === 'mortgage'
      for (const element of card.querySelectorAll('[data-fixed-term]'))
        element.hidden = !fixed
      for (const element of card.querySelectorAll('[data-renewable]'))
        element.hidden = fixed
      card.querySelector('#recurring-amount-label').textContent =
        fixed ? this._t('recurringRegularAmount') : this._t('amount')
      const preview = card.querySelector('#recurring-plan-preview')
      const count = Number(card.querySelector('[name="installment_count"]').value)
      const expiration = card.querySelector('[data-expiration]')
      expiration.hidden = fixed && count > 0
      expiration.querySelector('input').disabled = expiration.hidden
      const regular = Number(card.querySelector('[name="amount"]').value)
      const totalField = card.querySelector('[name="total_amount"]')
      const total = Number(totalField.value)
      preview.hidden = !fixed || !totalField.value || !count || !regular
      if (!preview.hidden) {
        const cents = Math.round(total * 100) - (count - 1) * Math.round(regular * 100)
        preview.textContent = cents <= 0
          ? this._t('recurringPlanInvalid')
          : `${this._t('recurringPlanPreview')}: ${count - 1} x ${this._money(regular)} + ${this._t('recurringLastPayment')} ${this._money(cents / 100)} = ${this._money(total)}`
      }
    }
    for (const field of ['kind', 'installment_count', 'amount', 'total_amount'])
      card.querySelector('[name="' + field + '"]')?.addEventListener('input', updateType)
    updateType()
    this._updateRecurringSplitTotal(card)
  }

  _updateRecurringSplitTotal(card) {
    const total = [...card.querySelectorAll('.recurring-split-input')].reduce(
      (sum, input) => sum + Number(input.value || 0),
      0,
    )
    const label = card.querySelector('#recurring-split-total')
    if (!label) return
    label.textContent = `${total.toFixed(2)}%`
    label.classList.toggle('bad', Math.abs(total - 100) > 0.05)
  }

  async _saveRecurring(event, id, close) {
    event.preventDefault()
    const form = event.currentTarget
    if (form.dataset.saving === '1') return
    const values = new FormData(form)
    const showError = (message) => {
      let notice = form.querySelector('[data-recurring-save-error]')
      if (!notice) {
        notice = document.createElement('div')
        notice.className = 'notice error'
        notice.setAttribute('role', 'alert')
        notice.setAttribute('data-recurring-save-error', '')
        form.querySelector('.modal-actions').before(notice)
      }
      notice.textContent = message
    }
    const installmentText = String(values.get('installment_count') || '').trim()
    const split = [
      ...event.currentTarget.querySelectorAll('.recurring-split-input'),
    ]
      .map((input) => ({
        payer_id: input.dataset.payer,
        percentage: Number(input.value || 0),
      }))
      .filter((part) => part.payer_id && part.percentage > 0)
    if (
      split.length &&
      Math.abs(split.reduce((sum, part) => sum + part.percentage, 0) - 100) >
        0.05
    ) {
      showError(this._t('splitHelp'))
      return
    }
    const payload = {
      type: id ? 'bill_tracker/recurring/update' : 'bill_tracker/recurring/add',
      ...(id ? { recurring_id: id } : {}),
      name: String(values.get('name') || '').trim(),
      kind: String(values.get('kind') || 'recurring'),
      category_id: String(values.get('category_id') || ''),
      house_id: String(values.get('house_id') || ''),
      ...(values.has('account_id') ? { account_id: String(values.get('account_id') || '') } : {}),
      amount: Number(values.get('amount') || 0),
      interval_months: Number(values.get('interval_months') || 1),
      start_date: String(values.get('start_date') || ''),
      end_date: String(values.get('end_date') || ''),
      auto_renew: values.get('auto_renew') === 'on',
      renewal_interval_months: Number(
        values.get('renewal_interval_months') || 12,
      ),
      provider: String(values.get('provider') || '').trim(),
      contract: String(values.get('contract') || '').trim(),
      color: String(values.get('color') || '').trim(),
      note: String(values.get('note') || '').trim(),
      active: values.get('active') === 'on',
      autopay: values.get('autopay') === 'on',
      autopay_joint: values.get('autopay') === 'on' && values.get('autopay_joint') === 'on',
      match_provider_bills: values.get('match_provider_bills') === 'on',
    }
    const payerId = String(values.get('payer_id') || '')
    if (payerId) payload.payer_id = payerId
    if (split.length) payload.split = split
    if (payload.kind === 'installment' || payload.kind === 'mortgage') {
      if (installmentText) payload.installment_count = Number(installmentText)
      const totalText = String(values.get('total_amount') || '').trim()
      payload.total_amount = totalText ? Number(totalText) : null
      payload.auto_renew = false
    }
    form.dataset.saving = '1'
    const saveButton = form.querySelector('[type="submit"]')
    if (saveButton) saveButton.disabled = true
    try {
      await this._hass.callWS(payload)
      close()
      await this._load(false)
    } catch (error) {
      showError(errorText(this._hass, error))
    } finally {
      form.dataset.saving = '0'
      if (saveButton) saveButton.disabled = false
    }
  }

  _openRecurringPayments(id, page = 0) {
    const rule = (this._data?.recurring_expenses || []).find(row => row.id === id)
    const modal = this.shadowRoot.getElementById('recurring-modal')
    const card = this.shadowRoot.getElementById('recurring-modal-card')
    if (!rule || !modal || !card) return
    const history = (this._data?.recurring_history || [])
      .filter(item => item.id === id)
      .sort((a, b) => String(b.due_date).localeCompare(String(a.due_date)))
    const pageSize = 12
    const currentPage = Math.max(0, Math.min(page, Math.max(0, Math.ceil(history.length / pageSize) - 1)))
    const pageRows = history.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
    const now = this._today()
    this._paymentPage = currentPage
    card.innerHTML = `
      <div class="modal-head"><div><h3>${escapeHtml(this._t('recurringPaymentsTitle'))}</h3>
        <div class="hint">${escapeHtml(rule.name)}</div></div>
        <button type="button" class="icon-close" id="recurring-close">×</button></div>
      <div class="info"><ha-icon icon="mdi:information-outline"></ha-icon>
        <span>${escapeHtml(this._t('recurringPaymentsHelp'))}</span></div>
      <div class="payment-history">
        ${pageRows.length ? pageRows.map(item => {
          const future = String(item.due_date) > now
          const paid = Boolean(item.paid)
          const label = paid ? this._t('recurringPaidInstallment')
            : future ? this._t('recurringFutureInstallment')
              : this._t('recurringUnpaidInstallment')
          const actual = paid && item.actual_amount != null ? item.actual_amount : item.amount
          return `<div class="payment-row">
            <div class="payment-row-main"><strong>${escapeHtml(this._date(item.due_date))}</strong>
              <small>${escapeHtml(paid ? this._t('recurringPaymentOn', { date: this._date(item.payment_date) }) : label)}</small>
              ${item.already_recorded ? `<small>${escapeHtml(this._t('recurringAlreadyRecorded'))}</small>` : ''}
            </div>
            <strong>${escapeHtml(this._money(actual))}</strong>
            <span class="status ${paid ? 'active' : future ? 'ended' : 'inactive'}">${escapeHtml(label)}</span>
            <button type="button" class="secondary" data-payment-date="${escapeHtml(item.due_date)}">${escapeHtml(this._t(paid ? 'recurringEditPayment' : 'recurringRecordPayment'))}</button>
          </div>`
        }).join('') : `<div class="empty">${escapeHtml(this._t('recurringNoPaymentsDue'))}</div>`}
      </div>
      ${history.length > pageSize ? `<div class="payment-pages">
        <button type="button" class="secondary" id="payment-prev" ${currentPage === 0 ? 'disabled' : ''}>${escapeHtml(this._t('recurringPrevious'))}</button>
        <span>${escapeHtml(this._t('recurringPageInfo', { from: currentPage * pageSize + 1, to: Math.min((currentPage + 1) * pageSize, history.length), total: history.length }))}</span>
        <button type="button" class="secondary" id="payment-next" ${(currentPage + 1) * pageSize >= history.length ? 'disabled' : ''}>${escapeHtml(this._t('recurringNext'))}</button>
      </div>` : ''}
      <div class="modal-actions"><button type="button" class="secondary" id="recurring-cancel">${escapeHtml(this._t('close'))}</button></div>`
    modal.hidden = false
    const close = () => { modal.hidden = true }
    card.querySelector('#recurring-close')?.addEventListener('click', close)
    card.querySelector('#recurring-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop').onclick = close
    card.querySelector('#payment-prev')?.addEventListener('click', () =>
      this._openRecurringPayments(id, currentPage - 1))
    card.querySelector('#payment-next')?.addEventListener('click', () =>
      this._openRecurringPayments(id, currentPage + 1))
    for (const button of card.querySelectorAll('[data-payment-date]')) {
      button.addEventListener('click', () =>
        this._openRecurringPaymentEditor(id, button.dataset.paymentDate, currentPage))
    }
  }

  _openRecurringPaymentEditor(recurringId, dueDate, page = 0) {
    const installment = (this._data?.recurring_history || [])
      .find(row => row.id === recurringId && row.due_date === dueDate)
    const modal = this.shadowRoot.getElementById('recurring-modal')
    const card = this.shadowRoot.getElementById('recurring-modal-card')
    if (!installment || !modal || !card) return
    const accounts = this._data?.accounts || []
    const payment = (this._data?.recurring_payments || [])
      .find(row => row.recurring_id === recurringId && row.due_date === dueDate)
    const rule = (this._data?.recurring_expenses || []).find(row => row.id === recurringId)
    const accountId = payment?.account_id || rule?.account_id || this._data?.default_account_id || ''
    card.innerHTML = `<form id="recurring-payment-form">
      <div class="modal-head"><div><h3>${escapeHtml(this._t(payment ? 'recurringEditPayment' : 'recurringRecordPayment'))}</h3>
        <div class="hint">${escapeHtml(this._date(dueDate))}</div></div>
        <button type="button" class="icon-close" id="recurring-close">×</button></div>
      <div class="form-grid">
        <label><span>${escapeHtml(this._t('recurringPaymentDate'))}</span>
          <input type="date" name="payment_date" required max="${this._today()}" value="${escapeHtml(payment?.payment_date || (dueDate > this._today() ? this._today() : dueDate))}"></label>
        <label><span>${escapeHtml(this._t('recurringPaymentAmount'))}</span>
          <input type="number" name="amount" required min="0.01" step="0.01" value="${escapeHtml(payment?.amount ?? installment.amount)}"></label>
        <label class="span2"><span>${escapeHtml(this._t('recurringAccount'))}</span>
          <select name="account_id" id="recurring-payment-account" ${accounts.length ? 'required' : ''}>
            ${!accounts.length ? `<option value="">${escapeHtml(this._t('recurringNoAccount'))}</option>` : ''}
            ${accounts.map(row => `<option value="${escapeHtml(row.id)}" ${row.id === accountId ? 'selected' : ''}>${escapeHtml(row.name)}</option>`).join('')}
          </select></label>
        <label class="span2"><span>${escapeHtml(this._t('recurringPaymentNote'))}</span>
          <textarea name="note" rows="2" maxlength="500">${escapeHtml(payment?.note || '')}</textarea></label>
        <label class="span2 payment-recorded-check"><input type="checkbox" name="already_recorded" id="payment-already-recorded" ${payment?.already_recorded ? 'checked' : ''}>
          <span>${escapeHtml(this._t('recurringAlreadyRecorded'))}</span></label>
        <p class="span2 hint">${escapeHtml(this._t('recurringAlreadyRecordedHelp'))}</p>
      </div>
      <div class="modal-actions">
        ${payment ? `<button type="button" class="secondary" id="payment-undo">${escapeHtml(this._t('recurringUndoPayment'))}</button>` : ''}
        <button type="button" class="secondary" id="recurring-cancel">${escapeHtml(this._t('cancel'))}</button>
        <button type="submit" class="primary">${escapeHtml(this._t('save'))}</button>
      </div>
    </form>`
    modal.hidden = false
    const back = () => this._openRecurringPayments(recurringId, page)
    card.querySelector('#recurring-close')?.addEventListener('click', back)
    card.querySelector('#recurring-cancel')?.addEventListener('click', back)
    modal.querySelector('.modal-backdrop').onclick = back
    const alreadyRecorded = card.querySelector('#payment-already-recorded')
    const accountSelect = card.querySelector('#recurring-payment-account')
    const updateAccount = () => {
      accountSelect.disabled = alreadyRecorded.checked
      accountSelect.required = !alreadyRecorded.checked && accounts.length > 0
    }
    alreadyRecorded.addEventListener('change', updateAccount)
    updateAccount()
    const form = card.querySelector('#recurring-payment-form')
    form.addEventListener('submit', async event => {
      event.preventDefault()
      if (this._paymentBusy) return
      this._paymentBusy = true
      const saveButton = form.querySelector('button[type="submit"]')
      saveButton.disabled = true
      const values = new FormData(form)
      try {
        await this._hass.callWS({
          type: 'bill_tracker/recurring/payment/set',
          recurring_id: recurringId,
          due_date: dueDate,
          payment_date: String(values.get('payment_date') || ''),
          amount: Number(values.get('amount') || 0),
          account_id: alreadyRecorded.checked ? '' : String(values.get('account_id') || ''),
          note: String(values.get('note') || ''),
          already_recorded: alreadyRecorded.checked,
        })
        await this._load(false)
        this._openRecurringPayments(recurringId, page)
      } catch (error) {
        this._error = errorText(this._hass, error)
        const previous = form.querySelector('.payment-save-error')
        if (previous) previous.remove()
        const message = document.createElement('div')
        message.className = 'notice error payment-save-error'
        message.setAttribute('role', 'alert')
        message.textContent = this._error
        form.querySelector('.modal-actions').before(message)
      } finally {
        this._paymentBusy = false
        saveButton.disabled = false
      }
    })
    card.querySelector('#payment-undo')?.addEventListener('click', async () => {
      if (this._paymentBusy || !window.confirm(this._t('recurringPaymentUndoConfirm'))) return
      this._paymentBusy = true
      try {
        await this._hass.callWS({
          type: 'bill_tracker/recurring/payment/delete',
          recurring_id: recurringId,
          due_date: dueDate,
        })
        await this._load(false)
        this._openRecurringPayments(recurringId, page)
      } catch (error) {
        this._error = errorText(this._hass, error)
        const previous = card.querySelector('.payment-save-error')
        if (previous) previous.remove()
        const message = document.createElement('div')
        message.className = 'notice error payment-save-error'
        message.setAttribute('role', 'alert')
        message.textContent = this._error
        card.querySelector('.modal-actions').before(message)
      } finally {
        this._paymentBusy = false
      }
    })
  }

  _openRecurringReimbursements(id) {
    const row = (this._data?.recurring_expenses || []).find(
      (item) => item.id === id,
    )
    const modal = this.shadowRoot.getElementById('recurring-modal')
    const card = this.shadowRoot.getElementById('recurring-modal-card')
    if (!row || !modal || !card) return
    const occurrences = (row.reimbursement_occurrences || [])
      .slice()
      .sort((a, b) =>
        String(b.due_date || '').localeCompare(String(a.due_date || '')),
      )
    card.innerHTML = `
      <div class="modal-head"><div><h3>${escapeHtml(this._t('recurringOccurrenceTitle'))}</h3><div class="hint">${escapeHtml(row.name)} · ${escapeHtml(this._t('recurringOccurrenceHelp'))}</div></div><button type="button" class="icon-close" id="recurring-close">×</button></div>
      <div class="occurrence-list">${
        occurrences.length
          ? occurrences
              .map((item) => {
                const status = item.reimbursement_status || 'none'
                const label =
                  status === 'done'
                    ? this._t('recurringReimbursed')
                    : status === 'partial'
                      ? this._t('reimbursementPartial')
                      : status === 'pending'
                        ? this._t('recurringToReimburse')
                        : this._t('recurringNoReimbursement')
                return `<div class="occurrence-row"><div><strong>${escapeHtml(this._date(item.due_date))}</strong><small>${escapeHtml([item.payer, (item.split || []).map((part) => `${part.name} ${Number(part.percentage || 0).toLocaleString(localeOf(this._hass), { maximumFractionDigits: 2 })}%`).join(' · ')].filter(Boolean).join(' · '))}</small></div><b>${escapeHtml(this._money(item.amount))}</b><div class="occurrence-state"><label class="reimbursement-toggle" title="${escapeHtml(this._t('recurringOccurrenceHelp'))}"><input type="checkbox" data-recurring-occurrence="${escapeHtml(item.id)}" ${item.reimbursement_done ? 'checked' : ''} ${item.reimbursement_can_toggle ? '' : 'disabled'}><span></span></label><span class="status reimbursement ${escapeHtml(status)}">${escapeHtml(label)}</span></div></div>`
              })
              .join('')
          : `<div class="empty">${escapeHtml(this._t('recurringNoReimbursement'))}</div>`
      }</div>
      <div class="modal-actions"><button type="button" class="secondary" id="recurring-cancel">${escapeHtml(this._t('cancel'))}</button></div>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#recurring-close')?.addEventListener('click', close)
    card.querySelector('#recurring-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    for (const input of card.querySelectorAll('[data-recurring-occurrence]')) {
      input.addEventListener('change', () =>
        this._setRecurringReimbursement(input, id),
      )
    }
  }

  async _setRecurringReimbursement(input, recurringId) {
    if (!this._hass || !input) return
    const done = Boolean(input.checked)
    input.disabled = true
    try {
      await this._hass.callWS({
        type: 'bill_tracker/recurring/set_reimbursement',
        occurrence_id: input.dataset.recurringOccurrence,
        done,
      })
      await this._load(false)
      this._openRecurringReimbursements(recurringId)
    } catch (error) {
      input.checked = !done
      input.disabled = false
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _toggleRecurring(id, active) {
    if (!this._hass || !id) return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/recurring/set_active',
        recurring_id: id,
        active,
      })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _deleteRecurring(id) {
    if (
      !this._hass ||
      !id ||
      !window.confirm(this._t('deleteRecurringConfirm'))
    )
      return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/recurring/delete',
        recurring_id: id,
      })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _openExport() {
    const modal = this.shadowRoot.getElementById('recurring-modal')
    const card = this.shadowRoot.getElementById('recurring-modal-card')
    if (!modal || !card) return
    card.innerHTML = `<div class="modal-head"><h3>${escapeHtml(this._t('exportRecurringTitle'))}</h3><button type="button" class="icon-close" id="export-close">×</button></div>
      <p class="export-help">${escapeHtml(this._t('exportCurrentFilters'))}</p>
      <div class="form-grid">
        <label><span>${escapeHtml(this._t('exportFrom'))}</span><input id="export-recurring-from" type="date"></label>
        <label><span>${escapeHtml(this._t('exportTo'))}</span><input id="export-recurring-to" type="date"></label>
        <label><span>${escapeHtml(this._t('exportType'))}</span><select id="export-recurring-kind"><option value="all">${escapeHtml(this._t('allRecurringKinds'))}</option><option value="subscription" ${this._kind === 'subscription' ? 'selected' : ''}>${escapeHtml(this._t('subscription'))}</option><option value="mortgage" ${this._kind === 'mortgage' ? 'selected' : ''}>${escapeHtml(this._t('mortgage'))}</option><option value="installment" ${this._kind === 'installment' ? 'selected' : ''}>${escapeHtml(this._t('installment'))}</option><option value="recurring" ${this._kind === 'recurring' ? 'selected' : ''}>${escapeHtml(this._t('recurringGeneric'))}</option></select></label>
        <label><span>${escapeHtml(this._t('exportFormat'))}</span><select id="export-recurring-format"><option value="csv">CSV</option><option value="xlsx">Excel (.xlsx)</option><option value="pdf">PDF</option></select></label>
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="export-cancel">${escapeHtml(this._t('cancel'))}</button><button type="button" class="primary" id="export-confirm">${escapeHtml(this._t('exportDownload'))}</button></div>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#export-close')?.addEventListener('click', close)
    card.querySelector('#export-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    card
      .querySelector('#export-confirm')
      ?.addEventListener('click', async () => {
        const format =
          card.querySelector('#export-recurring-format')?.value || 'csv'
        const fromDate =
          card.querySelector('#export-recurring-from')?.value || ''
        const toDate = card.querySelector('#export-recurring-to')?.value || ''
        const kind =
          card.querySelector('#export-recurring-kind')?.value || 'all'
        await this._exportCurrent(format, fromDate, toDate, kind)
        close()
      })
  }

  async _exportCurrent(format, fromDate = '', toDate = '', kind = 'all') {
    try {
      const result = await this._hass.callWS({
        type: 'bill_tracker/export_recurring',
        format,
        status: this._status,
        kind,
        from_date: fromDate,
        to_date: toDate,
        language: languageOf(this._hass),
      })
      downloadExportPayload(result, this._hass)
      this._error = null
    } catch (error) {
      this._error = this._t('exportFailed', {
        error: errorText(this._hass, error),
      })
      this._render()
    }
  }

  _styles() {
    return `
      :host{display:block;color:var(--primary-text-color)}*{box-sizing:border-box}.recurring-page{display:flex;flex-direction:column;gap:18px}.hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px}.hero h1{font-size:30px;margin:0 0 6px}.hero p{margin:0;color:var(--secondary-text-color);font-size:14px}.primary,.secondary,.actions button,.error-card button{appearance:none;border-radius:10px;padding:9px 13px;font:inherit;font-weight:650;cursor:pointer}.primary{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--primary-color);background:var(--primary-color);color:var(--text-primary-color,#fff)}.secondary,.actions button,.error-card button{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}.info{display:flex;align-items:flex-start;gap:9px;padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--primary-color) 8%,var(--card-background-color));border:1px solid color-mix(in srgb,var(--primary-color) 24%,var(--divider-color));color:var(--secondary-text-color);font-size:12px}.info ha-icon{color:var(--primary-color);--mdc-icon-size:18px;flex:none}.toolbar{display:grid;grid-template-columns:minmax(260px,1fr) repeat(3,minmax(160px,auto));gap:10px}.toolbar select,.search{height:44px;border:1px solid var(--divider-color);border-radius:11px;background:var(--card-background-color);color:var(--primary-text-color)}.toolbar select{padding:0 10px;font:inherit}.search{display:flex;align-items:center;gap:8px;padding:0 12px}.search ha-icon{color:var(--secondary-text-color);--mdc-icon-size:19px}.search input{flex:1;border:0;outline:0;background:transparent;color:inherit;font:inherit;min-width:0}.list-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;overflow:hidden}.recurring-row{display:grid;grid-template-columns:46px minmax(240px,1.4fr) minmax(160px,.7fr) minmax(170px,.75fr) auto auto;gap:14px;align-items:center;padding:15px 16px;border-top:1px solid var(--divider-color)}.recurring-row:first-child{border-top:0}.kind-icon{width:42px;height:42px;border-radius:12px;background:color-mix(in srgb,var(--primary-color) 11%,transparent);color:var(--primary-color);display:grid;place-items:center}.recurring-main,.recurring-due,.recurring-value{display:flex;flex-direction:column;gap:3px;min-width:0}.recurring-main span,.recurring-main small,.recurring-due span,.recurring-due small,.recurring-value small{font-size:11px;color:var(--secondary-text-color)}.recurring-main strong,.recurring-main small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.status{font-size:11px;padding:5px 8px;border-radius:999px;white-space:nowrap}.status.active{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 11%,transparent)}.status.inactive{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.status.ended{color:var(--secondary-text-color);background:var(--secondary-background-color)}.status-stack{display:flex;flex-direction:column;align-items:flex-start;gap:5px}.status.reimbursement.done{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 11%,transparent)}.status.reimbursement.pending{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.status.reimbursement.partial{color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 11%,transparent)}.status.reimbursement.none{color:var(--secondary-text-color);background:var(--secondary-background-color)}.actions{display:flex;gap:6px;flex-wrap:wrap}.actions button{padding:6px 9px;font-size:11px}.actions .danger{color:var(--error-color,#d32f2f)}.empty{padding:50px 16px;text-align:center;color:var(--secondary-text-color)}.notice{padding:11px 14px;border-radius:10px}.notice.error{background:color-mix(in srgb,var(--error-color,#d32f2f) 10%,var(--card-background-color));color:var(--error-color,#d32f2f);border:1px solid color-mix(in srgb,var(--error-color,#d32f2f) 28%,transparent)}.loading,.error-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:24px}.modal[hidden]{display:none}.modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:20px}.modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55)}.modal-card{position:relative;z-index:1;width:min(820px,100%);max-height:min(90vh,900px);overflow:auto;background:var(--card-background-color);border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.35);padding:20px}.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.modal-head h3{font-size:20px;margin:0}.icon-close{appearance:none;border:0;background:transparent;color:var(--secondary-text-color);font-size:28px;cursor:pointer}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.form-grid label{display:flex;flex-direction:column;gap:6px}.form-grid label>span,.hint{font-size:12px;color:var(--secondary-text-color)}.form-grid input,.form-grid select,.form-grid textarea{width:100%;min-height:42px;border:1px solid var(--divider-color);border-radius:9px;background:var(--secondary-background-color);color:var(--primary-text-color);padding:8px 11px;font:inherit;outline:none}.form-grid textarea{resize:vertical}.form-grid .check{flex-direction:row;align-items:center;padding-top:20px}.form-grid .check input{width:18px;min-height:18px;accent-color:var(--primary-color)}.span2{grid-column:1/-1}.split-box{border:1px solid var(--divider-color);border-radius:12px;padding:14px}.split-title{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px}.split-title small{font-size:12px;color:var(--secondary-text-color)}.split-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.split-total{text-align:right;margin-top:8px;font-size:12px;color:var(--success-color,#2e7d32)}.split-total.bad{color:var(--error-color,#d32f2f)}.occurrence-list{display:flex;flex-direction:column}.occurrence-row{display:grid;grid-template-columns:minmax(220px,1fr) auto minmax(210px,auto);gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--divider-color)}.occurrence-row:first-child{border-top:0}.occurrence-row>div:first-child{display:flex;flex-direction:column;gap:3px}.occurrence-row small{font-size:11px;color:var(--secondary-text-color)}.occurrence-state{display:flex;align-items:center;gap:7px}.reimbursement-toggle{position:relative;width:22px;height:22px;display:grid;place-items:center;cursor:pointer}.reimbursement-toggle input{position:absolute;opacity:0}.reimbursement-toggle span{width:18px;height:18px;border:2px solid var(--divider-color);border-radius:5px;display:grid;place-items:center}.reimbursement-toggle input:checked+span{border-color:var(--success-color,#2e7d32);background:var(--success-color,#2e7d32)}.reimbursement-toggle input:checked+span:after{content:'✓';color:white;font-size:11px;font-weight:800}.reimbursement-toggle input:disabled+span{opacity:.55;cursor:not-allowed}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:20px;padding-top:16px;border-top:1px solid var(--divider-color)}
      .payment-history{margin-top:16px;display:flex;flex-direction:column;gap:0}
      .payment-row{display:grid;grid-template-columns:minmax(160px,1fr) auto auto auto;align-items:center;gap:16px;padding:13px 0;border-bottom:1px solid var(--divider-color)}
      .payment-row-main{display:flex;flex-direction:column;gap:3px;min-width:0}.payment-row-main small{font-size:11px;color:var(--secondary-text-color)}
      .payment-row>strong{white-space:nowrap}.payment-row .status{text-align:center}
      .payment-pages{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;font-size:12px;color:var(--secondary-text-color)}
      .payment-pages button:disabled{opacity:.4;cursor:default}
      .payment-recorded-check{display:flex!important;flex-direction:row!important;align-items:center;gap:10px}
      .payment-recorded-check input{width:18px!important;min-height:18px!important;flex:none;accent-color:var(--primary-color)}
      [data-fixed-term][hidden],[data-renewable][hidden],#recurring-plan-preview[hidden]{display:none!important}
      .hero-actions{display:flex;gap:9px;flex-wrap:wrap}.hero-actions button{display:inline-flex;align-items:center;justify-content:center;gap:7px}.export-help{margin:0 0 16px;color:var(--secondary-text-color);font-size:13px;line-height:1.45}
      .recurring-page{container-type:inline-size}
      .toolbar{grid-template-columns:minmax(155px,1fr) minmax(210px,1.4fr) repeat(3,minmax(140px,1fr))}
      .toolbar select,.toolbar .search{width:100%;min-width:0}
      @container (max-width:1100px){.toolbar{grid-template-columns:repeat(3,minmax(0,1fr))}.toolbar .search{grid-column:span 2}}
      @container (max-width:700px){.toolbar{grid-template-columns:repeat(2,minmax(0,1fr))}.toolbar .search{grid-column:span 2}}
      @container (max-width:460px){.toolbar{grid-template-columns:minmax(0,1fr)}.toolbar .search{grid-column:auto}}
      @media(max-width:1050px){.recurring-row{grid-template-columns:46px minmax(200px,1fr) auto auto}.recurring-due{grid-column:2}.recurring-value{grid-column:3;grid-row:1 / span 2}.status-stack{grid-column:4;grid-row:1}.actions{grid-column:4;grid-row:2}}
      @media(max-width:720px){.hero{align-items:flex-start;flex-direction:column}.hero-actions{width:100%}.hero-actions button{flex:1}.toolbar{grid-template-columns:1fr}.recurring-row{grid-template-columns:42px minmax(0,1fr);padding:12px}.recurring-due,.recurring-value,.status-stack,.actions{grid-column:2;grid-row:auto}.actions{flex-wrap:wrap}.form-grid,.split-grid{grid-template-columns:1fr}.span2{grid-column:auto}.occurrence-row{grid-template-columns:1fr}.payment-row{grid-template-columns:1fr auto;gap:8px}.payment-row-main{grid-column:1}.payment-row .status{grid-column:1}.payment-row button{grid-column:2;grid-row:2 / span 2}.modal{padding:8px}.modal-card{padding:16px}}
    `
  }
}

class BillySettings extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._hass = null
    this._data = null
    this._parserData = null
    this._rejectedImports = []
    this._section = 'categories'
    this._loading = false
    this._error = null
    this._notice = ''
    this._unsubscribe = null
    this._unsubscribeImports = null
    this._backupBusy = false
    this._backupContent = ''
    this._backupFileName = ''
  }
  set section(value) {
    if (!['categories', 'payers', 'accounts', 'houses', 'sources', 'rejectedImports', 'transfer', 'system', 'developer'].includes(value)) return
    if (this._section === value) return
    this._section = value
    if (this._data) this._render()
  }

  set hass(value) {
    const previousConnection = this._hass?.connection
    const connectionChanged =
      previousConnection && previousConnection !== value?.connection
    const firstAssignment = !this._hass
    this._hass = value
    if (!this.isConnected) return
    if (connectionChanged) {
      this._unsubscribe?.()
      this._unsubscribe = null
      this._unsubscribeImports?.()
      this._unsubscribeImports = null
      this._subscribe()
    }
    if (firstAssignment || connectionChanged || !this._data) this._load()
  }

  get hass() {
    return this._hass
  }

  connectedCallback() {
    this._subscribe()
    this._load()
  }

  disconnectedCallback() {
    this._unsubscribe?.()
    this._unsubscribe = null
    this._unsubscribeImports?.()
    this._unsubscribeImports = null
  }

  _t(key, vars = {}) {
    return tFor(this._hass, key, vars)
  }

  _categoryLabel(category) {
    return billyCategoryLabel(this._hass, category)
  }

  async _maintainPdfArchive() {
    try {
      const plan = await this._hass.callWS({ type: 'bill_tracker/document/maintenance' })
      const lines = [
        `${this._t('archiveMoves')}: ${plan.moves.length}`,
        `${this._t('archiveOrphans')}: ${plan.orphans.length}`,
        `${this._t('archiveMissing')}: ${plan.missing.length}`,
        `${this._t('archiveConflicts')}: ${plan.conflicts.length}`,
        ...plan.moves.slice(0, 12).map(row => `${row.from} → ${row.to}`),
        ...plan.orphans.slice(0, 12).map(row => `${this._t('archiveTrashItem')}: ${row.path}`),
        ...plan.missing.slice(0, 12).map(row => `${this._t('archiveMissingItem')}: ${row.path}`),
        ...plan.conflicts.slice(0, 12).map(row => `${this._t('archiveConflictItem')}: ${row.path} (${row.reason})`),
      ]
      if (plan.conflicts.length) {
        window.alert(lines.join('\n'))
        return
      }
      if (!plan.moves.length && !plan.orphans.length) {
        window.alert(lines.join('\n'))
        return
      }
      const confirmText = this._t('archiveApply')
      if (!window.confirm(`${lines.join('\n')}\n\n${confirmText}`)) return
      const result = await this._hass.callWS({ type: 'bill_tracker/document/maintenance', revision: plan.revision })
      this._notice = this._t('archiveTidied', { moved: result.moved, trashed: result.trashed })
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _subscribe() {
    if (!this._hass || this._unsubscribe) return
    try {
      this._unsubscribe = await this._hass.connection.subscribeEvents(
        () => this._load(false),
        'bill_tracker_updated',
      )
      this._unsubscribeImports = await this._hass.connection.subscribeEvents(
        () => this._load(false),
        'bill_tracker_import_updated',
      )
    } catch (_error) {}
  }

  async _load(showLoading = true) {
    if (!this._hass || this._loading) return
    if (showLoading) this._loading = true
    this._render()
    try {
      const [data, parserData, rejectedImports, updateInfo] = await Promise.all([
        this._hass.callWS({ type: 'bill_tracker/list', forecast_months: 1 }),
        this._hass
          .callWS({ type: 'bill_tracker/parser/list' })
          .catch(() => null),
        this._hass
          .callWS({
            type: 'bill_tracker/parser/imports',
            status: 'rejected',
            limit: 500,
          })
          .catch(() => []),
        this._hass
          .callWS({ type: 'bill_tracker/update/status' })
          .catch(() => null),
      ])
      this._data = data
      this._parserData = parserData
      if (updateInfo) this._updateInfo = updateInfo
      this._rejectedImports = Array.isArray(rejectedImports)
        ? rejectedImports
        : rejectedImports?.imports || []
      this._error = null
    } catch (error) {
      this._error = errorText(this._hass, error)
    } finally {
      this._loading = false
      this._render()
    }
  }

  _sectionButton(key, icon) {
    return `<button type="button" class="settings-nav-item ${this._section === key ? 'active' : ''}" data-section="${key}"><ha-icon icon="${icon}"></ha-icon><span>${escapeHtml(this._t(key === 'categories' ? 'billTypes' : key))}</span></button>`
  }
  _houses() {
    const houses = this._data?.houses || []
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('houses'))}</h2><p>${escapeHtml(this._t('houseHelp'))}</p></div>
      <button type="button" id="add-house" class="primary">${escapeHtml(this._t('addHouse'))}</button></div>
      <div class="items">${houses.map(home => `<article class="item-row">
        <div class="avatar"><ha-icon icon="mdi:home-outline"></ha-icon></div>
        <div class="item-main"><strong>${escapeHtml(home.name)}</strong>
          ${home.id === this._data.default_house_id ? `<small>${escapeHtml(this._t('defaultHouse'))}</small>` : ''}</div>
        <div class="row-actions">
          <button type="button" data-edit-house="${escapeHtml(home.id)}">${escapeHtml(this._t('edit'))}</button>
          ${home.id !== this._data.default_house_id ? `<button type="button" data-default-house="${escapeHtml(home.id)}">${escapeHtml(this._t('setDefaultHouse'))}</button>` : ''}
          ${home.id !== this._data.default_house_id ? `<button type="button" class="danger" data-delete-house="${escapeHtml(home.id)}">${escapeHtml(this._t('delete'))}</button>` : ''}
        </div></article>`).join('')}</div>`
  }

  _openHouse(houseId = null) {
    const home = (this._data?.houses || []).find(row => row.id === houseId)
    const modal = this.shadowRoot.getElementById('modal')
    const card = this.shadowRoot.getElementById('modal-card')
    if (!modal || !card) return
    card.innerHTML = `<form id="house-form">
      <div class="modal-head"><h3>${escapeHtml(this._t(home ? 'editHouse' : 'addHouse'))}</h3>
        <button type="button" class="icon-close" data-close-house>×</button></div>
      <div class="form-grid"><label class="span2"><span>${escapeHtml(this._t('houseName'))}</span>
        <input name="name" required minlength="1" maxlength="80" value="${escapeHtml(home?.name || '')}"></label></div>
      <div class="modal-actions"><button type="button" class="secondary" data-close-house>${escapeHtml(this._t('cancel'))}</button>
        <button class="primary" type="submit">${escapeHtml(this._t('save'))}</button></div>
    </form>`
    modal.hidden = false
    const close = () => { modal.hidden = true }
    card.querySelectorAll('[data-close-house]').forEach(button => button.addEventListener('click', close))
    modal.querySelector('.modal-backdrop').onclick = close
    card.querySelector('#house-form').addEventListener('submit', async event => {
      event.preventDefault()
      const form = event.currentTarget
      const button = form.querySelector('[type="submit"]')
      button.disabled = true
      try {
        await this._hass.callWS({
          type: home ? 'bill_tracker/house/update' : 'bill_tracker/house/add',
          ...(home ? { house_id: home.id } : {}),
          name: form.elements.namedItem('name').value.trim(),
        })
        close()
        await this._load(false)
      } catch (error) {
        let notice = form.querySelector('[role="alert"]')
        if (!notice) {
          notice = document.createElement('div')
          notice.className = 'notice error'
          notice.setAttribute('role', 'alert')
          form.querySelector('.modal-actions').before(notice)
        }
        notice.textContent = errorText(this._hass, error)
      } finally { button.disabled = false }
    })
  }

  async _houseAction(type, houseId) {
    if (type === 'delete' && !window.confirm(this._t('houseDeleteConfirm'))) return
    try {
      await this._hass.callWS({
        type: type === 'delete' ? 'bill_tracker/house/delete' : 'bill_tracker/house/default',
        house_id: houseId,
      })
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _categories() {
    const rows = this._data?.categories || []
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('billTypes'))}</h2><p>${escapeHtml(this._t('settingsSubtitle'))}</p></div><div class="hero-actions">${this._hass?.user?.is_admin ? `<button id="maintain-pdf-archive">${escapeHtml(this._t('archiveTidy'))}</button>` : ''}<button class="primary" id="add-category">${escapeHtml(this._t('addBillType'))}</button></div></div>
      <div class="items">${
        rows.length
          ? rows
              .map(
                (row) => `<article class="item-row">
            <span class="color-dot" style="background:${safeColor(row.color)}"></span>
            <div class="item-main"><strong>${escapeHtml(this._categoryLabel(row))}</strong><small>${escapeHtml(`${row.interval_months} ${this._t('months')}${row.default_provider ? ` · ${row.default_provider}` : ''}`)}</small></div>
            <div class="item-statuses"><span class="status ${row.enabled ? 'enabled' : ''}">${escapeHtml(row.enabled ? this._t('enabled') : this._t('disabled'))}</span>${row.placeholder?.enabled ? `<span class="status">${escapeHtml(this._t('autoPlaceholder'))}</span>` : ''}${row.exclude_from_estimates ? `<span class="status estimate-excluded">${escapeHtml(this._t('excludedFromEstimates'))}</span>` : ''}</div>
            <div class="row-actions"><button data-edit-category="${escapeHtml(row.id)}">${escapeHtml(this._t('edit'))}</button><button class="danger" data-delete-category="${escapeHtml(row.id)}">${escapeHtml(this._t('delete'))}</button></div>
          </article>`,
              )
              .join('')
          : `<div class="empty">${escapeHtml(this._t('noCategories'))}</div>`
      }</div>`
  }

  _payers() {
    const rows = this._data?.payers || []
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('payers'))}</h2><p>${escapeHtml(this._t('settingsSubtitle'))}</p></div><button class="primary" id="add-payer">${escapeHtml(this._t('addPayer'))}</button></div>
      <div class="items">${
        rows.length
          ? rows
              .map(
                (row) => `<article class="item-row">
            <div class="avatar">${escapeHtml(
              String(row.name || '?')
                .trim()
                .slice(0, 1)
                .toUpperCase(),
            )}</div>
            <div class="item-main"><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(`${Number(row.share_percent || 0).toLocaleString(localeOf(this._hass), { maximumFractionDigits: 2 })}%${row.preferred_payment_method ? ` · ${paymentMethodName(this._hass, row.preferred_payment_method)}` : ''}`)}</small></div>
            <span class="status ${row.enabled ? 'enabled' : ''}">${escapeHtml(row.enabled ? this._t('enabled') : this._t('disabled'))}</span>
            <div class="row-actions"><button data-edit-payer="${escapeHtml(row.id)}">${escapeHtml(this._t('edit'))}</button><button class="danger" data-delete-payer="${escapeHtml(row.id)}">${escapeHtml(this._t('delete'))}</button></div>
          </article>`,
              )
              .join('')
          : `<div class="empty">${escapeHtml(this._t('noPayers'))}</div>`
      }</div>`
  }

  _sources() {
    const rows = this._parserData?.sources || []
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('sources'))}</h2><p>${escapeHtml(this._t('imapHelp'))}</p></div></div>
      <div class="items source-items">${
        rows.length
          ? rows
              .map(
                (row) =>
                  `<label class="source-row"><input type="checkbox" value="${escapeHtml(row.entry_id)}" ${row.selected ? 'checked' : ''}><div><strong>${escapeHtml(row.title || row.entry_id)}</strong><small>${escapeHtml(row.entry_id)}</small></div></label>`,
              )
              .join('')
          : `<div class="empty">${escapeHtml(this._t('noSources'))}</div>`
      }</div>
      ${rows.length ? `<div class="footer-actions"><button class="primary" id="save-sources">${escapeHtml(this._t('saveSources'))}</button></div>` : ''}`
  }

  _rejected() {
    const rows = this._rejectedImports || []
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('rejectedImports'))}</h2><p>${escapeHtml(this._t('rejectedImportsHelp'))}</p></div><span class="status warning">${rows.length}</span></div>
      <div class="items rejected-items">${
        rows.length
          ? rows
              .map((row) => {
                const data = row.data || {}
                const source = row.source || {}
                const provider =
                  data.provider || row.parser_id || this._t('unknownProvider')
                const details = [
                  data.invoice_number
                    ? `${this._t('invoiceNumber')}: ${data.invoice_number}`
                    : '',
                  source.uid ? `UID ${source.uid}` : '',
                  row.rejected_at
                    ? `${this._t('rejectedAt')}: ${new Date(row.rejected_at).toLocaleString(localeOf(this._hass))}`
                    : '',
                ]
                  .filter(Boolean)
                  .join(' · ')
                const amount =
                  data.amount == null
                    ? '—'
                    : new Intl.NumberFormat(localeOf(this._hass), {
                        style: 'currency',
                        currency:
                          data.currency ||
                          this._data?.currency ||
                          this._hass?.config?.currency ||
                          'EUR',
                      }).format(Number(data.amount || 0))
                return `<article class="item-row rejected-row">
                  <div class="avatar"><ha-icon icon="mdi:receipt-text-remove-outline"></ha-icon></div>
                  <div class="item-main"><strong>${escapeHtml(provider)}</strong><small>${escapeHtml(details || row.id)}</small>${source.subject ? `<small>${escapeHtml(source.subject)}</small>` : ''}</div>
                  <strong>${escapeHtml(amount)}</strong>
                  <div class="row-actions"><button class="primary" data-restore-rejected="${escapeHtml(row.id)}">${escapeHtml(this._t('restoreRejected'))}</button></div>
                </article>`
              })
              .join('')
          : `<div class="empty">${escapeHtml(this._t('noRejectedImports'))}</div>`
      }</div>`
  }

  _transfer() {
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('transferTitle'))}</h2><p>${escapeHtml(this._t('transferSubtitle'))}</p></div></div>
      <div class="transfer-settings-grid">
        <article class="transfer-settings-card featured">
          <div class="transfer-card-icon"><ha-icon icon="mdi:database-export-outline"></ha-icon></div>
          <div class="transfer-card-copy"><h3>${escapeHtml(this._t('fullBackup'))}</h3><p>${escapeHtml(this._t('fullBackupHelp'))}</p></div>
          <button class="primary" id="backup-export" type="button" ${this._backupBusy ? 'disabled' : ''}>${escapeHtml(this._t(this._backupBusy ? 'backupWorking' : 'downloadBackup'))}</button>
        </article>
        <article class="transfer-settings-card">
          <div class="transfer-card-icon"><ha-icon icon="mdi:database-import-outline"></ha-icon></div>
          <div class="transfer-card-copy"><h3>${escapeHtml(this._t('restoreBackup'))}</h3><p>${escapeHtml(this._t('restoreBackupHelp'))}</p></div>
          <label class="backup-picker"><span>${escapeHtml(this._t('backupFile'))}</span><input id="backup-file" type="file" accept=".json,application/json"><strong>${escapeHtml(this._backupFileName ? this._t('backupSelected', { name: this._backupFileName }) : this._t('noBackupFile'))}</strong></label>
          <button class="secondary" id="backup-import" type="button" ${!this._backupContent || this._backupBusy ? 'disabled' : ''}>${escapeHtml(this._t(this._backupBusy ? 'backupWorking' : 'restoreBackup'))}</button>
        </article>
      </div>
      <article class="history-export-note"><ha-icon icon="mdi:file-chart-outline"></ha-icon><div><strong>${escapeHtml(this._t('historyExportTitle'))}</strong><p>${escapeHtml(this._t('historyExportHelp'))}</p></div></article>`
  }

  _system() {
    const installed = this._parserData?.installed || []
    const catalog = this._parserData?.catalog?.parsers || []
    const catalogMap = new Map(catalog.map((row) => [String(row.id), row]))
    const updates = installed.filter((row) => {
      const remote = catalogMap.get(String(row.id))
      return (
        row.source !== 'custom' &&
        remote &&
        Number(remote.version || 0) > Number(row.version || 0)
      )
    }).length
    const info = [
      [this._t('version'), this._data?.version || BILLY_PANEL_VERSION],
      [
        this._t('currency'),
        this._data?.currency || this._hass?.config?.currency || 'EUR',
      ],
      [
        this._t('categoriesCount'),
        String((this._data?.categories || []).length),
      ],
      [this._t('payersCount'), String((this._data?.payers || []).length)],
      [this._t('parsersCount'), String(installed.length)],
    ]
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('system'))}</h2><p>${escapeHtml(this._t('catalogRefreshBody'))}</p></div></div>
      <div class="system-grid">${info.map(([label, value]) => `<div class="info-card"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join('')}</div>
      ${this._updateCard()}
      <article class="system-card"><ha-icon icon="mdi:update"></ha-icon><div><strong>${escapeHtml(this._t('catalogRefresh'))}</strong><p>${escapeHtml(this._t('catalogRefreshBody'))}</p><span class="status ${updates ? 'warning' : 'enabled'}">${escapeHtml(updates ? `${updates} ${this._t('updatesAvailable')}` : this._t('upToDate'))}</span></div></article>`
  }

  _updateCard() {
    const info = this._updateInfo
    const installed =
      info?.installed_version || this._data?.version || BILLY_PANEL_VERSION
    const latest = info?.latest_version || installed
    const available = Boolean(info?.update_available)
    const restart = Boolean(info?.restart_required)
    const pending = info?.pending_version || latest
    const busy = Boolean(this._updateBusy || info?.installing)
    const notes = String(info?.release_notes || '').trim()
    let message = this._t('billyUpToDate')
    if (restart) message = this._t('updateInstalledRestart', { version: pending })
    else if (available) message = this._t('billyUpdateAvailable', { version: latest })
    return `<article class="system-card"><ha-icon icon="mdi:cloud-download-outline"></ha-icon><div>
      <strong>${escapeHtml(this._t('billyUpdate'))}</strong>
      <p>${escapeHtml(message)}</p>
      <span class="status ${available || restart ? 'warning' : 'enabled'}">v${escapeHtml(installed)}${available || restart ? ` &rarr; v${escapeHtml(restart ? pending : latest)}` : ''}</span>
      ${
        notes
          ? `<details class="update-changelog"><summary>${escapeHtml(this._t('viewChangelog'))}</summary><pre>${escapeHtml(notes)}</pre></details>`
          : ''
      }
      <div class="update-actions">
        ${
          restart
            ? `<button class="primary small" id="update-restart" type="button">${escapeHtml(this._t('restartHomeAssistant'))}</button>`
            : `<button class="secondary small" id="update-check" type="button" ${busy ? 'disabled' : ''}>${escapeHtml(busy ? this._t('checkingForUpdates') : this._t('checkForUpdates'))}</button>${
                available
                  ? `<button class="primary small" id="update-install" type="button" ${busy ? 'disabled' : ''}>${escapeHtml(busy ? this._t('updating') : this._t('updateNow'))}</button>`
                  : ''
              }`
        }
      </div>
      ${this._updateNotice ? `<p class="update-notice">${escapeHtml(this._updateNotice)}</p>` : ''}
    </div></article>`
  }

  _developer() {
    const links = {
      github: 'https://github.com/robin994',
      linkedin: 'https://www.linkedin.com/in/roberto-tortora-379928109/',
      billy: 'https://github.com/robin994/billy',
      parser: 'https://github.com/robin994/billy-parser',
      donate: 'https://paypal.me/rtortora94',
    }
    return `<div class="section-head"><div><h2>${escapeHtml(this._t('developer'))}</h2><p>${escapeHtml(this._t('developerCredits'))}</p></div></div>
      <article class="developer-card">
        <div class="developer-avatar">RT</div>
        <div class="developer-copy"><h3>${escapeHtml(this._t('developerName'))}</h3><p>${escapeHtml(this._t('developerRole'))}</p><div class="link-actions"><a href="${links.github}" target="_blank" rel="noopener noreferrer"><ha-icon icon="mdi:github"></ha-icon>${escapeHtml(this._t('githubProfile'))}</a><a href="${links.linkedin}" target="_blank" rel="noopener noreferrer"><ha-icon icon="mdi:linkedin"></ha-icon>${escapeHtml(this._t('linkedinProfile'))}</a></div></div>
      </article>
      <div class="project-grid">
        <article class="project-card"><div class="project-icon"><ha-icon icon="mdi:receipt-text-outline"></ha-icon></div><div><h3>Billy</h3><p>${escapeHtml(this._t('billyRepository'))}</p></div><div class="project-actions"><a href="${links.billy}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('openRepository'))}</a><a class="star" href="${links.billy}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('starProject'))}</a></div></article>
        <article class="project-card"><div class="project-icon"><ha-icon icon="mdi:file-code-outline"></ha-icon></div><div><h3>billy-parser</h3><p>${escapeHtml(this._t('parserRepository'))}</p></div><div class="project-actions"><a href="${links.parser}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('openRepository'))}</a><a class="star" href="${links.parser}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('starProject'))}</a></div></article>
      </div>
      <article class="support-card"><div><ha-icon icon="mdi:heart-outline"></ha-icon></div><div><h3>${escapeHtml(this._t('supportDevelopment'))}</h3><p>${escapeHtml(this._t('supportDevelopmentBody'))}</p><a class="donate" href="${links.donate}" target="_blank" rel="noopener noreferrer">${escapeHtml(this._t('donate'))}</a></div></article>`
  }

  _render() {
    if (this._loading && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="loading">${escapeHtml(this._t('loading'))}</div>`
      return
    }
    if (this._error && !this._data) {
      this.shadowRoot.innerHTML = `<style>${this._styles()}</style><div class="error-card"><strong>${escapeHtml(this._t('error'))}</strong><p>${escapeHtml(this._error)}</p><button id="retry">${escapeHtml(this._t('retry'))}</button></div>`
      this.shadowRoot
        .getElementById('retry')
        ?.addEventListener('click', () => this._load())
      return
    }
    if (!this._data) return

    let content = this._categories()
    if (this._section === 'houses') content = this._houses()
    if (this._section === 'payers') content = this._payers()
    if (this._section === 'accounts') content = '<billy-accounts id="settings-accounts" mode="settings"></billy-accounts>'
    if (this._section === 'sources') content = this._sources()
    if (this._section === 'rejectedImports') content = this._rejected()
    if (this._section === 'transfer') content = this._transfer()
    if (this._section === 'system') content = this._system()
    if (this._section === 'developer') content = this._developer()

    this.shadowRoot.innerHTML = `
      <style>${this._styles()}</style>
      <div class="settings-page">
        <div class="settings-hero"><h1>${escapeHtml(this._t('settingsTitle'))}</h1><p>${escapeHtml(this._t('settingsSubtitle'))}</p></div>
        ${this._notice ? `<div class="notice">${escapeHtml(this._notice)}</div>` : ''}
        ${this._error ? `<div class="notice error">${escapeHtml(this._error)}</div>` : ''}
        <div class="settings-layout">
          <aside>${this._sectionButton('categories', 'mdi:shape-outline')}${this._sectionButton('payers', 'mdi:account-group-outline')}${this._sectionButton('houses', 'mdi:home-outline')}${this._sectionButton('accounts', 'mdi:wallet-outline')}${this._sectionButton('sources', 'mdi:email-outline')}${this._sectionButton('rejectedImports', 'mdi:receipt-text-remove-outline')}${this._sectionButton('transfer', 'mdi:swap-vertical-bold')}${this._sectionButton('system', 'mdi:cog-outline')}${this._sectionButton('developer', 'mdi:account-heart-outline')}</aside>
          <section class="settings-content">${content}</section>
        </div>
      </div>
      <div class="modal" id="modal" hidden><div class="modal-backdrop"></div><div class="modal-card" id="modal-card"></div></div>
    `

    for (const button of this.shadowRoot.querySelectorAll('[data-section]')) {
      button.addEventListener('click', () => {
        this._notice = ''
        this._error = null
        this.section = button.dataset.section
        this.dispatchEvent(new CustomEvent('billy-settings-section-changed', {
          bubbles: true, composed: true, detail: { section: this._section },
        }))
      })
    }
    const accounts = this.shadowRoot.getElementById('settings-accounts')
    if (accounts) accounts.hass = this._hass
    this.shadowRoot.getElementById('add-house')?.addEventListener('click', () => this._openHouse())
    for (const button of this.shadowRoot.querySelectorAll('[data-edit-house]')) {
      button.addEventListener('click', () => this._openHouse(button.dataset.editHouse))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-default-house]')) {
      button.addEventListener('click', () => this._houseAction('default', button.dataset.defaultHouse))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-delete-house]')) {
      button.addEventListener('click', () => this._houseAction('delete', button.dataset.deleteHouse))
    }
    this.shadowRoot
      .getElementById('add-category')
      ?.addEventListener('click', () => this._openCategory())
    this.shadowRoot.getElementById('maintain-pdf-archive')
      ?.addEventListener('click', () => this._maintainPdfArchive())
    this.shadowRoot
      .getElementById('add-payer')
      ?.addEventListener('click', () => this._openPayer())
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-edit-category]',
    )) {
      button.addEventListener('click', () =>
        this._openCategory(button.dataset.editCategory),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-delete-category]',
    )) {
      button.addEventListener('click', () =>
        this._deleteCategory(button.dataset.deleteCategory),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-edit-payer]',
    )) {
      button.addEventListener('click', () =>
        this._openPayer(button.dataset.editPayer),
      )
    }
    for (const button of this.shadowRoot.querySelectorAll(
      '[data-delete-payer]',
    )) {
      button.addEventListener('click', () =>
        this._deletePayer(button.dataset.deletePayer),
      )
    }
    this.shadowRoot
      .getElementById('save-sources')
      ?.addEventListener('click', () => this._saveSources())
    this.shadowRoot
      .querySelectorAll('[data-restore-rejected]')
      .forEach((button) =>
        button.addEventListener('click', () =>
          this._restoreRejectedImport(button.dataset.restoreRejected),
        ),
      )
    this.shadowRoot
      .getElementById('backup-export')
      ?.addEventListener('click', () => this._exportBackup())
    this.shadowRoot
      .getElementById('backup-file')
      ?.addEventListener('change', (event) => this._readBackup(event.target))
    this.shadowRoot
      .getElementById('backup-import')
      ?.addEventListener('click', () => this._importBackup())
    this.shadowRoot
      .getElementById('update-check')
      ?.addEventListener('click', () => this._checkForUpdate())
    this.shadowRoot
      .getElementById('update-install')
      ?.addEventListener('click', () => this._installUpdate())
    this.shadowRoot
      .getElementById('update-restart')
      ?.addEventListener('click', () => this._restartHomeAssistant())
  }

  async _restartHomeAssistant() {
    if (!window.confirm(this._t('confirmRestart'))) return
    try {
      await this._hass.callService('homeassistant', 'restart')
    } catch (error) {
      this._updateNotice = errorText(this._hass, error)
      this._render()
    }
  }

  async _checkForUpdate() {
    if (this._updateBusy) return
    this._updateBusy = true
    this._updateNotice = ''
    this._render()
    try {
      this._updateInfo = await this._hass.callWS({
        type: 'bill_tracker/update/status',
        refresh: true,
      })
    } catch (error) {
      this._updateNotice = errorText(this._hass, error)
    } finally {
      this._updateBusy = false
      this._render()
    }
  }

  async _installUpdate() {
    if (this._updateBusy) return
    if (!window.confirm(this._t('confirmUpdate'))) return
    this._updateBusy = true
    this._updateNotice = ''
    this._render()
    try {
      this._updateInfo = await this._hass.callWS({
        type: 'bill_tracker/update/install',
      })
      this._updateNotice = this._t('updateRestartRequired')
    } catch (error) {
      this._updateNotice = errorText(this._hass, error)
    } finally {
      this._updateBusy = false
      this._render()
    }
  }

  _downloadPayload(result) {
    if (!result?.content_base64) throw new Error(this._t('emptyBackup'))
    const binary = atob(result.content_base64)
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    const blob = new Blob([bytes], {
      type: result.mime_type || 'application/octet-stream',
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = result.filename || 'billy-backup.json'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  }

  async _exportBackup() {
    if (!this._hass || this._backupBusy) return
    this._backupBusy = true
    this._notice = ''
    this._error = null
    this._render()
    try {
      const result = await this._hass.callWS({
        type: 'bill_tracker/backup/export',
      })
      this._downloadPayload(result)
      this._notice = this._t('backupCreated', { filename: result.filename })
    } catch (error) {
      this._error = this._t('backupFailed', {
        error: errorText(this._hass, error),
      })
    } finally {
      this._backupBusy = false
      this._render()
    }
  }

  async _readBackup(input) {
    const file = input?.files?.[0]
    this._backupContent = ''
    this._backupFileName = file?.name || ''
    if (!file) {
      this._render()
      return
    }
    if (file.size > 10_000_000) {
      this._error = this._t('backupTooLarge')
      this._render()
      return
    }
    try {
      this._backupContent = await file.text()
      this._error = null
    } catch (error) {
      this._error = errorText(this._hass, error)
    }
    this._render()
  }

  async _importBackup() {
    if (!this._hass || !this._backupContent || this._backupBusy) return
    if (!window.confirm(this._t('confirmRestoreBackup'))) return
    this._backupBusy = true
    this._notice = ''
    this._error = null
    this._render()
    try {
      const result = await this._hass.callWS({
        type: 'bill_tracker/backup/import',
        content: this._backupContent,
      })
      this._backupContent = ''
      this._backupFileName = ''
      this._notice = this._t('backupRestored', {
        bills: Number(result.expenses || 0),
        recurring: Number(result.recurring_expenses || 0),
      })
      await this._load(false)
      this._section = 'transfer'
    } catch (error) {
      this._error = this._t('backupFailed', {
        error: errorText(this._hass, error),
      })
    } finally {
      this._backupBusy = false
      this._render()
    }
  }

  _openCategory(id = null) {
    const row = id
      ? (this._data?.categories || []).find((item) => item.id === id)
      : null
    const payers = this._data?.payers || []
    const allocation = new Map(categorySplit(this._data, row).map(part => [String(part.payer_id), part.percentage]))
    const houses = this._data?.houses || []
    const primaryHouseId = row?.placeholder?.house_id || this._data?.default_house_id || houses[0]?.id
    const houseRules = row?.house_placeholders || {}
    const mainRule = houseRules[primaryHouseId] || row?.placeholder || {}
    const extraHouses = houses.filter(home => home.id !== primaryHouseId)
    const modal = this.shadowRoot.getElementById('modal')
    const card = this.shadowRoot.getElementById('modal-card')
    if (!modal || !card) return
    card.innerHTML = `<form id="category-form">
      <div class="modal-head"><h3>${escapeHtml(row ? this._t('edit') : this._t('addBillType'))}</h3><button type="button" class="icon-close" id="modal-close">×</button></div>
      <div class="form-grid">
        <label class="span2"><span>${escapeHtml(this._t('name'))}</span><input name="name" required value="${escapeHtml(row?.name || '')}"></label>
        <label><span>${escapeHtml(this._t('interval'))}</span><select name="interval_months">${[1, 2, 3, 4, 6, 12].map((value) => `<option value="${value}" ${Number(row?.interval_months || 1) === value ? 'selected' : ''}>${value} ${escapeHtml(this._t('months'))}</option>`).join('')}</select></label>
        <label><span>${escapeHtml(this._t('color'))}</span><input name="color" type="color" value="${safeColor(row?.color || '#03a9f4')}"></label>
        <label><span>${escapeHtml(this._t('consumptionUnit'))}</span><input name="consumption_unit" value="${escapeHtml(row?.consumption_unit || '')}" placeholder="kWh, Smc…"></label>
        <label><span>${escapeHtml(this._t('defaultPayer'))}</span><select name="default_payer_id"><option value="">${escapeHtml(this._t('none'))}</option>${payers.map((payer) => `<option value="${escapeHtml(payer.id)}" ${row?.default_payer_id === payer.id ? 'selected' : ''}>${escapeHtml(payer.name)}</option>`).join('')}</select></label>
        ${payers.length ? `<div class="span2 split-box"><strong>${escapeHtml(this._t('defaultSplit'))}</strong><label class="check"><input type="checkbox" name="custom_split" ${row?.default_split?.length ? 'checked' : ''}><span>${escapeHtml(this._t('customSplit'))}<small>${escapeHtml(this._t('equalSplit'))}</small></span></label><div class="form-grid">${payers.map(payer => `<label><span>${escapeHtml(payer.name)} (%)</span><input class="category-split-input" data-payer="${escapeHtml(payer.id)}" type="number" min="0" max="100" step="0.01" required value="${escapeHtml(allocation.get(String(payer.id)) ?? 0)}"></label>`).join('')}</div><div class="split-total" id="category-split-total"></div></div>` : ''}
        <label><span>${escapeHtml(this._t('defaultProvider'))}</span><input name="default_provider" value="${escapeHtml(row?.default_provider || '')}"></label>
        <label><span>${escapeHtml(this._t('defaultContract'))}</span><input name="default_contract" value="${escapeHtml(row?.default_contract || '')}"></label>
        <label class="check span2"><input name="archive_enabled" type="checkbox" ${row?.document_archive?.enabled ? 'checked' : ''}><span><strong>${escapeHtml(this._t('archiveAuto'))}</strong><small>${escapeHtml(this._t('archiveHelp'))}</small></span></label>
        <label><span>${escapeHtml(this._t('archiveFolder'))}</span><input name="archive_subpath" value="${escapeHtml(row?.document_archive?.subpath || 'billy/documents')}" placeholder="billy/documents"></label>
        <label><span>${escapeHtml(this._t('archiveSourceHost'))}</span><input name="archive_source_host" placeholder="paperless.local:8000" value="${escapeHtml(row?.document_archive?.source_host || '')}"></label>
        <label class="check span2"><input name="enabled" type="checkbox" ${row?.enabled !== false ? 'checked' : ''}><span>${escapeHtml(this._t('enabled'))}</span></label>
        <div class="span2 hint"><strong>${escapeHtml(this._t('houseBillSchedules'))}</strong> – ${escapeHtml(this._t('houseBillScheduleHelp'))}</div>
        <label class="check span2"><input name="placeholder_enabled" type="checkbox" ${mainRule.enabled ? 'checked' : ''}><span><strong>${escapeHtml(this._t('autoPlaceholder'))} – ${escapeHtml(houses.find(home => home.id === primaryHouseId)?.name || this._t('house'))}</strong><small>${escapeHtml(this._t('placeholderHelp'))}</small></span></label>
        <div id="placeholder-settings" class="form-grid span2" style="display:${mainRule.enabled ? 'grid' : 'none'}">
          <label><span>${escapeHtml(this._t('placeholderDay'))}</span><input name="placeholder_day" type="number" min="1" max="31" value="${Number(mainRule.day || 1)}"></label>
          <label><span>${escapeHtml(this._t('placeholderAmount'))}</span><select name="placeholder_amount_mode">${['last', 'forecast', 'fixed'].map((mode) => `<option value="${mode}" ${(mainRule.amount_mode || 'last') === mode ? 'selected' : ''}>${escapeHtml(this._t(mode === 'last' ? 'placeholderLast' : mode === 'forecast' ? 'placeholderForecast' : 'placeholderFixed'))}</option>`).join('')}</select></label>
          <label><span>${escapeHtml(this._t('placeholderFixed'))}</span><input name="placeholder_fixed_amount" type="number" min="0" step="0.01" value="${Number(mainRule.fixed_amount || 0)}"></label>
          <label><span>${escapeHtml(this._t('placeholderDueDay'))}</span><input name="placeholder_due_day" type="number" min="1" max="31" value="${escapeHtml(mainRule.due_day ?? '')}"></label>
          <label class="span2"><span>${escapeHtml(this._t('placeholderStartMonth'))}</span><input name="placeholder_start_month" type="month" value="${escapeHtml(mainRule.start_month || '')}"><small>${escapeHtml(this._t('placeholderStartHelp'))}</small></label>
          <label><span>${escapeHtml(this._t('defaultProvider'))}</span><input name="placeholder_provider" value="${escapeHtml(mainRule.provider || '')}"></label>
          <label><span>${escapeHtml(this._t('defaultContract'))}</span><input name="placeholder_contract" value="${escapeHtml(mainRule.contract || '')}"></label>
        </div>
        ${extraHouses.map(home => {
          const schedule = houseRules[home.id] || {}
          return `<div class="span2 house-schedule" data-house-schedule="${escapeHtml(home.id)}">
            <label class="check"><input type="checkbox" name="house_enabled" ${schedule.enabled ? 'checked' : ''}><span><strong>${escapeHtml(this._t('autoPlaceholder'))} – ${escapeHtml(home.name)}</strong></span></label>
            <div class="form-grid house-schedule-settings" ${schedule.enabled ? '' : 'hidden'}>
              <label><span>${escapeHtml(this._t('placeholderDay'))}</span><input name="house_day" type="number" min="1" max="31" value="${Number(schedule.day || 1)}"></label>
              <label><span>${escapeHtml(this._t('placeholderAmount'))}</span><select name="house_amount_mode">${['last','forecast','fixed'].map(mode => `<option value="${mode}" ${(schedule.amount_mode || 'last') === mode ? 'selected' : ''}>${escapeHtml(this._t(mode === 'last' ? 'placeholderLast' : mode === 'forecast' ? 'placeholderForecast' : 'placeholderFixed'))}</option>`).join('')}</select></label>
              <label><span>${escapeHtml(this._t('placeholderFixed'))}</span><input name="house_fixed_amount" type="number" min="0" step="0.01" value="${Number(schedule.fixed_amount || 0)}"></label>
              <label><span>${escapeHtml(this._t('placeholderDueDay'))}</span><input name="house_due_day" type="number" min="1" max="31" value="${escapeHtml(schedule.due_day ?? '')}"></label>
              <label><span>${escapeHtml(this._t('placeholderStartMonth'))}</span><input name="house_start_month" type="month" value="${escapeHtml(schedule.start_month || '')}"></label>
              <label><span>${escapeHtml(this._t('defaultProvider'))}</span><input name="house_provider" value="${escapeHtml(schedule.provider || '')}"></label>
              <label><span>${escapeHtml(this._t('defaultContract'))}</span><input name="house_contract" value="${escapeHtml(schedule.contract || '')}"></label>
            </div>
          </div>`
        }).join('')}
        <label class="check span2"><input name="exclude_from_estimates" type="checkbox" ${row?.exclude_from_estimates ? 'checked' : ''}><span><strong>${escapeHtml(this._t('excludeFromEstimates'))}</strong><small>${escapeHtml(this._t('excludeFromEstimatesHelp'))}</small></span></label>
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="modal-cancel">${escapeHtml(this._t('cancel'))}</button><button type="submit" class="primary">${escapeHtml(this._t('save'))}</button></div>
    </form>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#modal-close')?.addEventListener('click', close)
    card.querySelector('#modal-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    const customSplit = card.querySelector('[name="custom_split"]')
    const updateAllocation = () => {
      const inputs = [...card.querySelectorAll('.category-split-input')]
      const total = inputs.reduce((sum, input) => sum + Number(input.value || 0), 0)
      const label = card.querySelector('#category-split-total')
      if (label) {
        label.textContent = `${total.toFixed(2)}%`
        label.classList.toggle('bad', Math.abs(total - 100) > 0.05)
      }
      for (const input of inputs) input.disabled = !customSplit?.checked
    }
    customSplit?.addEventListener('change', () => {
      if (!customSplit.checked) applyAllocation(card, '.category-split-input', categorySplit(this._data, null))
      updateAllocation()
    })
    for (const input of card.querySelectorAll('.category-split-input'))
      input.addEventListener('input', updateAllocation)
    updateAllocation()
    const placeholderToggle = card.querySelector('[name="placeholder_enabled"]')
    const updatePlaceholderFields = () => {
      const fields = card.querySelector('#placeholder-settings')
      fields.style.display = placeholderToggle.checked ? 'grid' : 'none'
      fields.querySelector('[name="placeholder_fixed_amount"]').disabled =
        card.querySelector('[name="placeholder_amount_mode"]').value !== 'fixed'
    }
    placeholderToggle.addEventListener('change', updatePlaceholderFields)
    card.querySelector('[name="placeholder_amount_mode"]').addEventListener('change', updatePlaceholderFields)
    updatePlaceholderFields()
    for (const rule of card.querySelectorAll('[data-house-schedule]')) {
      const toggle = rule.querySelector('[name="house_enabled"]')
      const settings = rule.querySelector('.house-schedule-settings')
      const update = () => { settings.style.display = toggle.checked ? 'grid' : 'none' }
      toggle.addEventListener('change', update)
      update()
    }
    card
      .querySelector('#category-form')
      ?.addEventListener('submit', (event) =>
        this._saveCategory(event, row?.id || null, primaryHouseId),
      )
  }

  async _saveCategory(event, id, primaryHouseId = null) {
    event.preventDefault()
    const form = event.currentTarget
    if (form.dataset.saving === '1') return
    const values = new FormData(form)
    const payload = {
      type: id ? 'bill_tracker/category/update' : 'bill_tracker/category/add',
      ...(id ? { category_id: id } : {}),
      name: String(values.get('name') || '').trim(),
      interval_months: Number(values.get('interval_months') || 1),
      enabled: values.get('enabled') === 'on',
      exclude_from_estimates: values.get('exclude_from_estimates') === 'on',
      default_payer_id: String(values.get('default_payer_id') || ''),
      default_split: values.get('custom_split') === 'on'
        ? [...form.querySelectorAll('.category-split-input')].map(input => ({
            payer_id: input.dataset.payer, percentage: Number(input.value || 0),
          }))
        : [],
      color: String(values.get('color') || ''),
      consumption_unit: String(values.get('consumption_unit') || '').trim(),
      default_provider: String(values.get('default_provider') || '').trim(),
      default_contract: String(values.get('default_contract') || '').trim(),
      document_archive: {
        enabled: values.get('archive_enabled') === 'on',
        subpath: String(values.get('archive_subpath') || 'billy/documents').trim(),
        source_host: String(values.get('archive_source_host') || '').trim(),
      },
      placeholder: {
        enabled: values.get('placeholder_enabled') === 'on',
        day: Number(values.get('placeholder_day') || 1),
        amount_mode: String(values.get('placeholder_amount_mode') || 'last'),
        fixed_amount: Number(values.get('placeholder_fixed_amount') || 0),
        due_day: values.get('placeholder_due_day') ? Number(values.get('placeholder_due_day')) : null,
        start_month: String(values.get('placeholder_start_month') || ''),
        provider: String(values.get('placeholder_provider') || '').trim(),
        contract: String(values.get('placeholder_contract') || '').trim(),
      },
    }
    if (primaryHouseId) {
      const houses = {
        [primaryHouseId]: { ...payload.placeholder },
      }
      for (const row of form.querySelectorAll('[data-house-schedule]')) {
        const control = (name) => row.querySelector('[name="' + name + '"]')
        houses[row.dataset.houseSchedule] = {
          enabled: control('house_enabled').checked,
          day: Number(control('house_day').value || 1),
          amount_mode: control('house_amount_mode').value,
          fixed_amount: Number(control('house_fixed_amount').value || 0),
          due_day: control('house_due_day').value ? Number(control('house_due_day').value) : null,
          start_month: control('house_start_month').value,
          provider: control('house_provider').value.trim(),
          contract: control('house_contract').value.trim(),
        }
      }
      payload.house_placeholders = houses
    }
    form.dataset.saving = '1'
    const saveButton = form.querySelector('[type="submit"]')
    if (saveButton) saveButton.disabled = true
    try {
      await this._hass.callWS(payload)
      this.shadowRoot.getElementById('modal').hidden = true
      this._notice = this._t('settingsSaved')
      this._error = null
      await this._load(false)
    } catch (error) {
      let notice = form.querySelector('[data-category-save-error]')
      if (!notice) {
        notice = document.createElement('div')
        notice.className = 'notice error'
        notice.setAttribute('role', 'alert')
        notice.setAttribute('data-category-save-error', '')
        form.querySelector('.modal-actions').before(notice)
      }
      notice.textContent = errorText(this._hass, error)
    } finally {
      form.dataset.saving = '0'
      if (saveButton) saveButton.disabled = false
    }
  }

  async _deleteCategory(id) {
    if (!window.confirm(this._t('confirmDeleteCategory'))) return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/category/delete',
        category_id: id,
      })
      this._notice = this._t('settingsSaved')
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error, this._t('categoryInUse'))
      this._render()
    }
  }

  _openPayer(id = null) {
    const row = id
      ? (this._data?.payers || []).find((item) => item.id === id)
      : null
    const modal = this.shadowRoot.getElementById('modal')
    const card = this.shadowRoot.getElementById('modal-card')
    if (!modal || !card) return
    card.innerHTML = `<form id="payer-form">
      <div class="modal-head"><h3>${escapeHtml(row ? this._t('edit') : this._t('addPayer'))}</h3><button type="button" class="icon-close" id="modal-close">×</button></div>
      <div class="form-grid">
        <label class="span2"><span>${escapeHtml(this._t('name'))}</span><input name="name" required value="${escapeHtml(row?.name || '')}"></label>
        <label><span>${escapeHtml(this._t('share'))}</span><input name="share_percent" type="number" min="0" max="100" step="0.01" value="${escapeHtml(row?.share_percent ?? 50)}"></label>
        <div class="span2"><strong>${escapeHtml(this._t('paymentMethods'))}</strong><p class="form-help">${escapeHtml(this._t('paymentMethodHelp'))}</p></div>
        <label><span>${escapeHtml(this._t('paypal'))}</span><input name="paypal_me" value="${escapeHtml(row?.payment_methods?.paypal || row?.paypal_me || '')}"></label>
        <label><span>${escapeHtml(this._t('revolut'))}</span><input name="revolut" value="${escapeHtml(row?.payment_methods?.revolut || '')}"></label>
        <label><span>${escapeHtml(this._t('venmo'))}</span><input name="venmo" value="${escapeHtml(row?.payment_methods?.venmo || '')}"></label>
        <label><span>${escapeHtml(this._t('cashapp'))}</span><input name="cashapp" value="${escapeHtml(row?.payment_methods?.cashapp || '')}"></label>
        <label class="span2"><span>${escapeHtml(this._t('preferredPaymentMethod'))}</span><select name="preferred_payment_method">
          ${['paypal', 'revolut', 'venmo', 'cashapp'].map((method) => `<option value="${method}" ${String(row?.preferred_payment_method || 'paypal') === method ? 'selected' : ''}>${escapeHtml(paymentMethodName(this._hass, method))}</option>`).join('')}
        </select></label>
        <label class="check span2"><input name="enabled" type="checkbox" ${row?.enabled !== false ? 'checked' : ''}><span>${escapeHtml(this._t('enabled'))}</span></label>
      </div>
      <div class="modal-actions"><button type="button" class="secondary" id="modal-cancel">${escapeHtml(this._t('cancel'))}</button><button type="submit" class="primary">${escapeHtml(this._t('save'))}</button></div>
    </form>`
    modal.hidden = false
    const close = () => {
      modal.hidden = true
    }
    card.querySelector('#modal-close')?.addEventListener('click', close)
    card.querySelector('#modal-cancel')?.addEventListener('click', close)
    modal.querySelector('.modal-backdrop')?.addEventListener('click', close)
    card
      .querySelector('#payer-form')
      ?.addEventListener('submit', (event) =>
        this._savePayer(event, row?.id || null),
      )
  }

  async _savePayer(event, id) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const payload = {
      type: id ? 'bill_tracker/payer/update' : 'bill_tracker/payer/add',
      ...(id ? { payer_id: id } : {}),
      name: String(values.get('name') || '').trim(),
      share_percent: Number(values.get('share_percent') || 0),
      paypal_me: String(values.get('paypal_me') || '').trim(),
      payment_methods: {
        paypal: String(values.get('paypal_me') || '').trim(),
        revolut: String(values.get('revolut') || '').trim(),
        venmo: String(values.get('venmo') || '').trim(),
        cashapp: String(values.get('cashapp') || '').trim(),
      },
      preferred_payment_method: String(
        values.get('preferred_payment_method') || '',
      ),
      enabled: values.get('enabled') === 'on',
    }
    try {
      await this._hass.callWS(payload)
      this.shadowRoot.getElementById('modal').hidden = true
      this._notice = this._t('settingsSaved')
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _deletePayer(id) {
    if (!window.confirm(this._t('confirmDeletePayer'))) return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/payer/delete',
        payer_id: id,
      })
      this._notice = this._t('settingsSaved')
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error, this._t('payerInUse'))
      this._render()
    }
  }

  async _saveSources() {
    const entryIds = [
      ...this.shadowRoot.querySelectorAll('.source-row input:checked'),
    ].map((input) => input.value)
    try {
      await this._hass.callWS({
        type: 'bill_tracker/parser/sources/set',
        entry_ids: entryIds,
      })
      this._notice = this._t('sourcesSaved')
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  async _restoreRejectedImport(id) {
    if (!this._hass || !id) return
    try {
      await this._hass.callWS({
        type: 'bill_tracker/parser/import/retry',
        import_id: id,
      })
      this._notice = this._t('restoreRejectedSuccess')
      this._error = null
      await this._load(false)
    } catch (error) {
      this._error = errorText(this._hass, error)
      this._render()
    }
  }

  _styles() {
    return `
      :host{display:block;color:var(--primary-text-color)}*{box-sizing:border-box}.settings-page{display:flex;flex-direction:column;gap:16px}.settings-hero h1{font-size:30px;line-height:1.1;margin:0 0 6px}.settings-hero p{margin:0;color:var(--secondary-text-color);font-size:14px}.settings-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:18px;align-items:start}.settings-layout aside{position:sticky;top:122px;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:3px}.settings-nav-item{appearance:none;border:0;background:transparent;color:var(--secondary-text-color);font:inherit;padding:11px 12px;border-radius:9px;display:flex;align-items:center;gap:10px;text-align:left;cursor:pointer}.settings-nav-item.active{background:color-mix(in srgb,var(--primary-color) 12%,transparent);color:var(--primary-color);font-weight:650}.settings-nav-item ha-icon{--mdc-icon-size:20px}.settings-content{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:16px;padding:20px;min-height:420px}.section-head{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;padding-bottom:18px;border-bottom:1px solid var(--divider-color)}.section-head h2{font-size:20px;margin:0 0 5px}.section-head p{font-size:13px;line-height:1.45;color:var(--secondary-text-color);margin:0;max-width:760px}.primary,.secondary,.row-actions button,.error-card button{appearance:none;border-radius:9px;padding:9px 13px;font:inherit;font-weight:600;cursor:pointer}.primary{border:1px solid var(--primary-color);background:var(--primary-color);color:var(--text-primary-color,#fff)}.secondary,.row-actions button,.error-card button{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}button:disabled{opacity:.55;cursor:not-allowed}.items{display:flex;flex-direction:column}.item-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:14px;padding:15px 2px;border-bottom:1px solid var(--divider-color)}.item-row:last-child{border-bottom:0}.color-dot{width:14px;height:42px;border-radius:99px}.avatar{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--primary-color) 13%,transparent);color:var(--primary-color);font-weight:700}.item-main{display:flex;flex-direction:column;gap:4px;min-width:0}.item-main strong{font-size:14px}.item-main small{color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.status{font-size:11px;padding:4px 8px;border-radius:999px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}.status.enabled{color:var(--success-color,#2e7d32);background:color-mix(in srgb,var(--success-color,#2e7d32) 12%,transparent)}.status.warning{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.row-actions{display:flex;gap:7px}.row-actions button{padding:7px 10px;font-size:12px}.row-actions .danger{color:var(--error-color,#d32f2f)}.source-items{padding-top:4px}.source-row{display:flex;align-items:center;gap:12px;padding:15px 4px;border-bottom:1px solid var(--divider-color);cursor:pointer}.source-row:last-child{border-bottom:0}.source-row input{width:18px;height:18px;accent-color:var(--primary-color)}.source-row div{display:flex;flex-direction:column;gap:3px}.source-row small{color:var(--secondary-text-color)}.footer-actions{display:flex;justify-content:flex-end;padding-top:18px;border-top:1px solid var(--divider-color)}.transfer-settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}.transfer-settings-card{border:1px solid var(--divider-color);border-radius:16px;padding:18px;display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start}.transfer-settings-card.featured{background:linear-gradient(135deg,color-mix(in srgb,var(--primary-color) 8%,var(--card-background-color)),var(--card-background-color));border-color:color-mix(in srgb,var(--primary-color) 28%,var(--divider-color))}.transfer-card-icon{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--primary-color) 12%,transparent);color:var(--primary-color)}.transfer-card-icon ha-icon{--mdc-icon-size:25px}.transfer-card-copy h3{margin:1px 0 5px;font-size:17px}.transfer-card-copy p,.history-export-note p{margin:0;color:var(--secondary-text-color);font-size:13px;line-height:1.5}.transfer-settings-card>button,.backup-picker{grid-column:1/-1}.backup-picker{display:flex;flex-direction:column;gap:7px;padding:12px;border:1px dashed var(--divider-color);border-radius:11px;background:var(--secondary-background-color)}.backup-picker span{font-size:12px;color:var(--secondary-text-color)}.backup-picker input{font:inherit;color:var(--primary-text-color)}.backup-picker strong{font-size:12px;font-weight:550;overflow-wrap:anywhere}.history-export-note{display:flex;gap:12px;align-items:flex-start;margin-top:14px;padding:15px;border-radius:13px;background:var(--secondary-background-color)}.history-export-note ha-icon{color:var(--secondary-text-color);--mdc-icon-size:22px;flex:none}.history-export-note strong{display:block;margin-bottom:4px;font-size:13px}.system-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin:18px 0}.info-card{border:1px solid var(--divider-color);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:4px}.info-card span{font-size:11px;color:var(--secondary-text-color)}.info-card strong{font-size:18px}.system-card{display:flex;gap:14px;padding:18px;border:1px solid var(--divider-color);border-radius:14px}.system-card>ha-icon{color:var(--primary-color);--mdc-icon-size:27px}.system-card div{display:flex;flex-direction:column;align-items:flex-start;gap:5px}.system-card p{margin:0 0 4px;color:var(--secondary-text-color);font-size:13px;line-height:1.45}.system-card>div{flex:1;min-width:0}.update-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.update-actions .small{padding:7px 11px;font-size:12px}.update-changelog{width:100%;margin-top:4px}.update-changelog summary{cursor:pointer;font-size:12px;color:var(--primary-color);font-weight:650}.update-changelog pre{white-space:pre-wrap;word-break:break-word;font:inherit;font-size:12px;line-height:1.5;background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:9px;padding:12px;margin:8px 0 0;max-height:280px;overflow:auto}.update-notice{margin:8px 0 0;font-size:12px;color:var(--primary-color)}.developer-card{display:flex;align-items:center;gap:18px;padding:20px;border:1px solid var(--divider-color);border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--primary-color) 8%,var(--card-background-color)),var(--card-background-color))}.developer-avatar{width:68px;height:68px;flex:none;border-radius:18px;background:var(--primary-color);color:var(--text-primary-color,#fff);display:grid;place-items:center;font-size:24px;font-weight:800}.developer-copy h3,.project-card h3,.support-card h3{margin:0;font-size:18px}.developer-copy p,.project-card p,.support-card p{margin:5px 0 0;color:var(--secondary-text-color);font-size:13px;line-height:1.5}.link-actions,.project-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.link-actions a,.project-actions a,.donate{display:inline-flex;align-items:center;gap:6px;padding:8px 11px;border:1px solid var(--divider-color);border-radius:9px;text-decoration:none;color:var(--primary-text-color);font-size:12px;font-weight:650}.link-actions a:hover,.project-actions a:hover{border-color:var(--primary-color);color:var(--primary-color)}.project-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}.project-card{border:1px solid var(--divider-color);border-radius:14px;padding:16px;display:grid;grid-template-columns:auto 1fr;gap:12px}.project-icon{width:42px;height:42px;border-radius:11px;background:color-mix(in srgb,var(--primary-color) 12%,transparent);color:var(--primary-color);display:grid;place-items:center}.project-actions{grid-column:1/-1}.project-actions .star{color:var(--warning-color,#f9a825)}.support-card{display:grid;grid-template-columns:auto 1fr;gap:14px;margin-top:14px;padding:18px;border:1px solid color-mix(in srgb,var(--error-color,#d32f2f) 20%,var(--divider-color));border-radius:14px}.support-card>div:first-child{width:46px;height:46px;border-radius:12px;background:color-mix(in srgb,var(--error-color,#d32f2f) 12%,transparent);color:var(--error-color,#d32f2f);display:grid;place-items:center}.donate{margin-top:12px;background:#0070ba;color:white!important;border-color:#0070ba!important}.notice{padding:11px 14px;border-radius:10px;background:color-mix(in srgb,var(--success-color,#2e7d32) 10%,var(--card-background-color));color:var(--success-color,#2e7d32);border:1px solid color-mix(in srgb,var(--success-color,#2e7d32) 28%,transparent);font-size:13px}.notice.error{background:color-mix(in srgb,var(--error-color,#d32f2f) 10%,var(--card-background-color));color:var(--error-color,#d32f2f);border-color:color-mix(in srgb,var(--error-color,#d32f2f) 28%,transparent)}.empty{padding:34px;text-align:center;color:var(--secondary-text-color)}.loading,.error-card{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:24px}.modal[hidden]{display:none}.modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:20px}.modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55)}.modal-card{position:relative;z-index:1;width:min(680px,100%);max-height:min(86vh,760px);overflow:auto;background:var(--card-background-color);border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.35);padding:20px}.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.modal-head h3{font-size:20px;margin:0}.icon-close{appearance:none;border:0;background:transparent;color:var(--secondary-text-color);font-size:28px;line-height:1;cursor:pointer}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.form-grid label{display:flex;flex-direction:column;gap:6px}.form-grid label>span{font-size:12px;color:var(--secondary-text-color)}.form-grid input,.form-grid select{width:100%;height:42px;border:1px solid var(--divider-color);border-radius:9px;background:var(--secondary-background-color);color:var(--primary-text-color);padding:0 11px;font:inherit;outline:none}.form-grid input:focus,.form-grid select:focus{border-color:var(--primary-color)}.form-grid input[type=color]{padding:4px}.span2{grid-column:1/-1}.form-grid .check{flex-direction:row;align-items:center}.form-grid .check input{width:18px;height:18px;accent-color:var(--primary-color)}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:20px;padding-top:16px;border-top:1px solid var(--divider-color)}
      .item-statuses{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.status.estimate-excluded{color:var(--warning-color,#f9a825);background:color-mix(in srgb,var(--warning-color,#f9a825) 12%,transparent)}.form-grid .check>span{display:flex;flex-direction:column;gap:2px}.form-grid .check>span strong{color:var(--primary-text-color);font-size:12px}.form-grid .check>span small{font-size:11px;line-height:1.35;color:var(--secondary-text-color)}
      @media(max-width:1000px){.settings-layout{grid-template-columns:1fr}.settings-layout aside{position:static;flex-direction:row;overflow-x:auto}.settings-nav-item{white-space:nowrap}.system-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:700px){.project-grid,.transfer-settings-grid{grid-template-columns:1fr}.developer-card{align-items:flex-start}.settings-hero h1{font-size:25px}.settings-content{padding:14px}.section-head{flex-direction:column}.section-head .primary{width:100%}.item-row{grid-template-columns:auto minmax(0,1fr) auto}.item-statuses{grid-column:2}.row-actions{grid-column:1/-1;justify-content:flex-end}.system-grid{grid-template-columns:1fr 1fr}.form-grid{grid-template-columns:1fr}.span2{grid-column:auto}.modal{padding:8px}.modal-card{padding:16px}}
    `
  }
}

class BillyPanel extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._hass = null
    this._rendered = false
    this._view = this._viewFromLocation()
    const params = new URLSearchParams(window.location.search)
    this._recurringType = params.get('tab') === 'income' ? 'income' : 'expenses'
    this._settingsSection = params.get('section') || 'categories'
    this._reimbursementHistoryPromise = null
    this._incomePromise = null
  }

  set hass(value) {
    this._hass = value
    this._syncHass()
    this._updateLabels()
  }

  get hass() {
    return this._hass
  }

  set narrow(_value) {}
  set route(_value) {}
  set panel(value) {
    this._panel = value
    this._applyVersion()
  }

  connectedCallback() {
    if (!this._rendered) this._render()
    this._syncHass()
    if (this._view === 'reimbursementArchive')
      this._ensureReimbursementHistoryModule()
    if (this._view === 'income' || (this._view === 'recurring' && this._recurringType === 'income'))
      this._ensureIncomeModule()
  }

  _t(key, vars = {}) {
    return tFor(this._hass, key, vars)
  }

  // The installed integration version, reported by the backend via the panel
  // config. Falls back to the value baked into this bundle.
  _billyVersion() {
    return this._panel?.config?.version || BILLY_PANEL_VERSION
  }

  _applyVersion() {
    const el = this.shadowRoot?.querySelector('.version')
    if (el) el.textContent = `v${this._billyVersion()}`
  }

  _viewFromLocation() {
    try {
      const view = new URLSearchParams(window.location.search).get('view')
      return [
        'dashboard',
        'bills',
        'recurring',
        'income',
        'accounts',
        'reimbursementArchive',
        'parsers',
        'settings',
      ].includes(view)
        ? view
        : 'dashboard'
    } catch (_error) {
      return 'dashboard'
    }
  }

  _render() {
    this._rendered = true
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;min-height:100%;color:var(--primary-text-color);background:var(--primary-background-color);box-sizing:border-box}*{box-sizing:border-box}.shell{min-height:100vh}.topbar{position:sticky;top:0;z-index:20;background:var(--app-header-background-color,var(--card-background-color));color:var(--app-header-text-color,var(--primary-text-color));border-bottom:1px solid var(--divider-color);box-shadow:0 1px 3px rgba(0,0,0,.08)}.topbar-inner{max-width:1560px;margin:0 auto;padding:16px 24px 0}.brand-row{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.title{font-size:25px;font-weight:750;line-height:1.15}.subtitle{color:var(--secondary-text-color);margin-top:4px;font-size:13px}.version{color:var(--secondary-text-color);font-size:11px;padding-top:6px;white-space:nowrap}nav{display:flex;gap:4px;margin-top:12px;overflow-x:auto}nav button{appearance:none;border:0;border-bottom:3px solid transparent;background:transparent;color:var(--secondary-text-color);font:inherit;font-weight:650;padding:11px 14px 10px;cursor:pointer;white-space:nowrap}nav button.active{color:var(--primary-color);border-bottom-color:var(--primary-color)}main{max-width:1560px;margin:0 auto;padding:24px}section[hidden],.recurring-view[hidden]{display:none!important}billy-bills,billy-recurring,billy-income,billy-accounts,billy-parser-manager,billy-dashboard,billy-settings,billy-reimbursement-history{display:block;width:100%}.recurring-tabs{display:flex;gap:8px;margin-bottom:18px;border-bottom:1px solid var(--divider-color);padding-bottom:12px}.recurring-tabs button{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);border-radius:10px;padding:10px 16px;cursor:pointer;font:inherit;font-weight:650}.recurring-tabs button.active{color:var(--primary-color);border-color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 8%,var(--card-background-color))}@media(max-width:700px){.topbar-inner{padding:13px 12px 0}main{padding:12px}.subtitle,.version{display:none}.recurring-tabs button{flex:1}}
      </style>
      <div class="shell">
        <header class="topbar">
          <div class="topbar-inner">
            <div class="brand-row"><div><div class="title">Billy</div><div class="subtitle" id="subtitle"></div></div><div class="version">v${this._billyVersion()}</div></div>
            <nav>
              <button type="button" data-view="dashboard"></button>
              <button type="button" data-view="bills"></button>
              <button type="button" data-view="recurring"></button>
              <button type="button" data-view="income"></button>
              <button type="button" data-view="accounts"></button>
              <button type="button" data-view="reimbursementArchive"></button>
              <button type="button" data-view="parsers"></button>
              <button type="button" data-view="settings"></button>
            </nav>
          </div>
        </header>
        <main>
          <section data-section="dashboard"><billy-dashboard id="dashboard"></billy-dashboard></section>
          <section data-section="bills" hidden><billy-bills id="bills-panel"></billy-bills></section>
          <section data-section="recurring" hidden>
            <div class="recurring-tabs" role="tablist">
              <button type="button" role="tab" data-recurring-type="expenses"></button>
              <button type="button" role="tab" data-recurring-type="income"></button>
            </div>
            <div class="recurring-view" data-recurring-view="expenses"><billy-recurring id="recurring-panel"></billy-recurring></div>
            <div class="recurring-view" data-recurring-view="income" hidden><billy-income mode="rules" id="recurring-income-panel"></billy-income></div>
          </section>
          <section data-section="income" hidden><billy-income mode="entries" id="income-panel"></billy-income></section>
          <section data-section="accounts" hidden><billy-accounts mode="overview" id="accounts-panel"></billy-accounts></section>
          <section data-section="reimbursementArchive" hidden><billy-reimbursement-history id="reimbursement-history-panel"></billy-reimbursement-history></section>
          <section data-section="parsers" hidden><billy-parser-manager id="parser-manager"></billy-parser-manager></section>
          <section data-section="settings" hidden><billy-settings id="settings-panel"></billy-settings></section>
        </main>
      </div>
    `

    for (const button of this.shadowRoot.querySelectorAll(
      'nav button[data-view]',
    )) {
      button.addEventListener('click', () => this._setView(button.dataset.view))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-recurring-type]')) {
      button.addEventListener('click', () => {
        this._recurringType = button.dataset.recurringType
        this._setView('recurring')
      })
    }
    this.shadowRoot.addEventListener('billy-navigate', (event) => {
      const view = event.detail?.view
      if (view === 'settings' && event.detail?.section) {
        this._settingsSection = event.detail.section
      }
      if (view === 'recurring' && event.detail?.recurringId)
        this._recurringType = 'expenses'
      if (view) this._setView(view)
      if (view === 'bills' && event.detail?.billId)
        this.shadowRoot.getElementById('bills-panel')
          ?.openBillFromAccount?.(event.detail.billId)
      if (view === 'recurring' && event.detail?.recurringId)
        this.shadowRoot.getElementById('recurring-panel')
          ?.openPaymentFromAccount?.(event.detail.recurringId, event.detail.dueDate)
    })
    this.shadowRoot.addEventListener('billy-settings-section-changed', (event) => {
      this._settingsSection = event.detail?.section || 'categories'
      if (this._view === 'settings') this._setView('settings')
    })
    this.shadowRoot.getElementById('settings-panel').section = this._settingsSection
    this._updateLabels()
    this._applyView()
  }

  _setView(view) {
    if (
      ![
        'dashboard',
        'bills',
        'recurring',
        'income',
        'accounts',
        'reimbursementArchive',
        'parsers',
        'settings',
      ].includes(view)
    )
      return
    this._view = view
    if (view === 'settings') this.shadowRoot.getElementById('settings-panel').section = this._settingsSection
    this._applyView()
    if (view === 'reimbursementArchive') this._ensureReimbursementHistoryModule()
    if (view === 'income' || (view === 'recurring' && this._recurringType === 'income'))
      this._ensureIncomeModule()
    try {
      const url = new URL(window.location.href)
      if (view === 'dashboard') url.searchParams.delete('view')
      else url.searchParams.set('view', view)
      if (view === 'recurring' && this._recurringType === 'income') url.searchParams.set('tab', 'income')
      else url.searchParams.delete('tab')
      if (view === 'settings' && this._settingsSection !== 'categories')
        url.searchParams.set('section', this._settingsSection)
      else url.searchParams.delete('section')
      window.history.replaceState(
        window.history.state,
        '',
        `${url.pathname}${url.search}${url.hash}`,
      )
    } catch (_error) {}
  }

  _applyView() {
    if (!this._rendered) return
    for (const section of this.shadowRoot.querySelectorAll('[data-section]')) {
      section.hidden = section.dataset.section !== this._view
    }
    for (const button of this.shadowRoot.querySelectorAll(
      'nav button[data-view]',
    )) {
      button.classList.toggle('active', button.dataset.view === this._view)
    }
    for (const container of this.shadowRoot.querySelectorAll('[data-recurring-view]')) {
      container.hidden = container.dataset.recurringView !== this._recurringType
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-recurring-type]')) {
      const active = button.dataset.recurringType === this._recurringType
      button.classList.toggle('active', active)
      button.setAttribute('aria-selected', String(active))
    }
    this._syncHass()
  }

  async _ensureIncomeModule() {
    if (customElements.get('billy-income')) {
      this._syncHass()
      return
    }
    if (!this._incomePromise) {
      this._incomePromise = import('./billy-income.js?v=0.25.0-r1').catch((error) => {
        this._incomePromise = null
        for (const id of ['income-panel', 'recurring-income-panel']) {
          const section = this.shadowRoot?.getElementById(id)
          if (section) section.textContent = this._t('incomeLoadFailed', { error: error.message || error })
        }
        console.error('Billy income module failed to load', error)
      })
    }
    await this._incomePromise
    this._syncHass()
  }

  async _ensureReimbursementHistoryModule() {
    if (customElements.get('billy-reimbursement-history')) {
      this._syncHass()
      return
    }
    if (!this._reimbursementHistoryPromise) {
      this._reimbursementHistoryPromise = import(
        './billy-reimbursement-history.js?v=0.25.0-r1'
      ).catch((error) => {
        this._reimbursementHistoryPromise = null
        const section = this.shadowRoot?.querySelector(
          '[data-section="reimbursementArchive"]',
        )
        if (section) {
          section.innerHTML =
            `<div style="padding:24px;border:1px solid var(--divider-color);border-radius:14px;background:var(--card-background-color);color:var(--error-color,#d32f2f)">${escapeHtml(this._t('historyLoadFailed'))}</div>`
        }
        console.error('Billy reimbursement history module failed to load', error)
        return null
      })
    }
    await this._reimbursementHistoryPromise
    this._syncHass()
  }

  _updateLabels() {
    if (!this._rendered) return
    this.shadowRoot.getElementById('subtitle').textContent = this._t('subtitle')
    this.shadowRoot.querySelector('.recurring-tabs').setAttribute('aria-label', this._t('recurring'))
    for (const view of [
      'dashboard',
      'bills',
      'recurring',
      'income',
      'accounts',
      'reimbursementArchive',
      'parsers',
      'settings',
    ]) {
      const button = this.shadowRoot.querySelector(`[data-view="${view}"]`)
      if (button) button.textContent = this._t(view)
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-recurring-type]')) {
      button.textContent = this._t(button.dataset.recurringType === 'income' ? 'recurringIncome' : 'recurringExpenses')
    }
  }

  _syncHass() {
    if (!this._rendered || !this._hass) return
    for (const id of [
      'dashboard',
      'bills-panel',
      'recurring-panel',
      'income-panel',
      'recurring-income-panel',
      'accounts-panel',
      'reimbursement-history-panel',
      'parser-manager',
      'settings-panel',
    ]) {
      const element = this.shadowRoot.getElementById(id)
      if (!element) continue
      if (
        (id === 'income-panel' || id === 'recurring-income-panel') &&
        !customElements.get('billy-income')
      )
        continue
      if (
        id === 'reimbursement-history-panel' &&
        !customElements.get('billy-reimbursement-history')
      )
        continue
      // The history element exists before its lazy-loaded class is registered.
      // Remove any pre-upgrade own property so the real setter receives hass.
      if (
        (id === 'income-panel' || id === 'recurring-income-panel') &&
        Object.prototype.hasOwnProperty.call(element, 'hass')
      )
        delete element.hass
      if (
        id === 'reimbursement-history-panel' &&
        Object.prototype.hasOwnProperty.call(element, 'hass')
      )
        delete element.hass
      element.hass = this._hass
    }
  }
}

if (!customElements.get('billy-dashboard'))
  customElements.define('billy-dashboard', BillyDashboard)
if (!customElements.get('billy-bills'))
  customElements.define('billy-bills', BillyBills)
if (!customElements.get('billy-recurring'))
  customElements.define('billy-recurring', BillyRecurring)
if (!customElements.get('billy-settings'))
  customElements.define('billy-settings', BillySettings)
if (!customElements.get('billy-panel'))
  customElements.define('billy-panel', BillyPanel)
