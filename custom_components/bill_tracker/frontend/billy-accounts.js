// Lightweight user-defined accounts ledger. No bank APIs.
const ACCOUNT_TEXT = {
  en: {
    title: 'Accounts',
    intro: 'Manage your accounts and internal transfers without bank connections.',
    addAccount: 'Add account', editAccount: 'Edit account',
    accountName: 'Account name', accountType: 'Account type',
    accountNameExample: 'e.g. Joint account',
    payer: 'Owner (payer)', choosePayer: 'Select a payer',
    noPayers: 'Create a payer in Settings before adding an account.',
    defaultAccount: 'Default for new bills and income',
    setDefault: 'Set as default', deleteAccount: 'Delete account',
    confirmDeleteAccount: 'Delete this account? Accounts with linked transactions cannot be deleted.',
    checking: 'Checking', savings: 'Savings', cash: 'Cash',
    prepaid: 'Prepaid card', investment: 'Investments', other: 'Other',
    total: 'Combined balance',
    openingDate: 'Opening date',
    openingBalance: 'Opening balance',
    adjustBalance: 'Edit current balance', currentBalance: 'Current balance',
    adjustmentHelp: 'Set the desired current balance. The difference is recorded today as manual income or expense, without changing prior transactions.',
    adjustmentNote: 'Reason (optional)',
    adjustmentUnchanged: 'No change: no manual movement will be recorded.',
    adjustmentInPreview: 'Manual income to record: {amount}',
    adjustmentOutPreview: 'Manual expense to record: {amount}',
    manualIncome: 'Manual income',
    manualExpense: 'Manual expense',
    setOpening: 'Create your first account',
    editOpening: 'Edit account',
    setupHelp: 'Create as many accounts as you need. Give each a name, type, opening date and initial balance.',
    dateHelp: 'The opening amounts already include all transactions before this date.',
    scopeHelp: 'Balances include confirmed income, paid bills, completed transfers and manual balance corrections. Manual corrections do not change the actual bills, income history or spending reports. Scheduled expenses, unpaid bills, forecasts and reimbursements are excluded. Unassigned older movements use the migration default account.',
    transfer: 'Internal transfer',
    addTransfer: 'Record a transfer',
    addRecurringTransfer: 'Schedule a transfer', recurringTransfers: 'Recurring transfers',
    accountId: 'Account ID (for automations)', destination: 'To account',
    nextDue: 'Next due date', startDate: 'First transfer date', endDate: 'End date (optional)',
    cadence: 'Frequency', everyMonths: 'Every {n} months', monthly: 'Monthly', yearly: 'Yearly',
    autoRegister: 'Automatically record on the due date', active: 'Active', paused: 'Paused',
    manual: 'Manual confirmation', automatic: 'Automatic', completed: 'Completed',
    recordDue: 'Record', skipDue: 'Skip', confirmSkip: 'Skip this occurrence?',
    confirmDeleteRule: 'Delete this schedule? Recorded transfers will remain.',
    recurringTransferHelp: 'Only recorded transfers affect balances. Automatic schedules also record missed due dates after a restart.',
    direction: 'From account',
    to: 'To {name}',
    date: 'Transfer date',
    amount: 'Amount',
    note: 'Note (optional)',
    transferHelp: 'Moves money between any two accounts without creating income or expense.',
    history: 'Account movements',
    historyHelp: 'Transfers and manual income/expense corrections, listed by date.',
    empty: 'No transfers or manual movements recorded.',
    edit: 'Edit',
    remove: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    confirmRemove: 'Delete this transfer? Your balances will be recalculated.',
    incoming: 'Confirmed income',
    outgoing: 'Paid bills',
    asOf: 'Balance as of {date}',
    needsTwo: 'Create at least two accounts to record an internal transfer.',
    accountError: 'Unable to save this account.',
    manageAccounts: 'Manage accounts in Settings',
    filterOutgoing: 'Show outgoing movements from {name}',
    filterAccount: 'Filter by account',
    filterDirection: 'Direction',
    allAccounts: 'All accounts',
    allDirections: 'All directions',
    outgoingTransfers: 'Outgoing',
    incomingTransfers: 'Incoming',
    noMatches: 'No movements match these filters.',
    loading: 'Loading accounts…',
    accountExpenses: 'Expenses paid from {name}',
    accountExpensesHelp: 'Paid bills and recorded recurring payments. Transfers and manual balance corrections are listed separately below.',
    billExpense: 'Bill',
    recurringExpense: 'Recurring payment',
    noAccountExpenses: 'No paid expenses have been recorded for this account.',
    closeAccountExpenses: 'Close expense history',
    moreAccountExpenses: 'Show more expenses ({shown} of {total})',
  },
  tr: {
    title: 'Hesaplar',
    intro: 'Banka bağlantısı kurmadan hesaplarınızı ve hesaplar arası transferlerinizi yönetin.',
    addAccount: 'Hesap ekle', editAccount: 'Hesabı düzenle',
    accountName: 'Hesap adı', accountType: 'Hesap türü',
    accountNameExample: 'Örn. Ortak hesap',
    payer: 'Hesap sahibi (ödeyen)', choosePayer: 'Ödeyen seçin',
    noPayers: 'Hesap eklemeden önce Ayarlar bölümünden bir ödeyen ekleyin.',
    defaultAccount: 'Yeni faturalar ve gelirler için varsayılan hesap',
    setDefault: 'Varsayılan olarak ayarla', deleteAccount: 'Hesabı sil',
    confirmDeleteAccount: 'Bu hesap silinsin mi? İşlem kaydı bulunan hesaplar silinemez.',
    checking: 'Vadesiz hesap', savings: 'Birikim hesabı', cash: 'Nakit',
    prepaid: 'Ön ödemeli kart', investment: 'Yatırım hesabı', other: 'Diğer',
    total: 'Toplam bakiye',
    openingDate: 'Açılış tarihi',
    openingBalance: 'Açılış bakiyesi',
    adjustBalance: 'Güncel bakiyeyi düzenle', currentBalance: 'Güncel bakiye',
    adjustmentHelp: 'Güncel bakiyeyi girin. Aradaki fark, önceki işlemler değişmeden bugünün tarihiyle elle girilen gelir veya gider olarak kaydedilir.',
    adjustmentNote: 'Neden (isteğe bağlı)',
    adjustmentUnchanged: 'Bakiye değişmedi. Yeni bir hesap hareketi kaydedilmeyecek.',
    adjustmentInPreview: 'Elle kaydedilecek gelir: {amount}',
    adjustmentOutPreview: 'Elle kaydedilecek gider: {amount}',
    manualIncome: 'Elle girilen gelir',
    manualExpense: 'Elle girilen gider',
    setOpening: 'İlk hesabınızı oluşturun',
    editOpening: 'Hesabı düzenle',
    setupHelp: 'İstediğiniz kadar hesap oluşturabilirsiniz. Her hesap için ad, tür, açılış tarihi ve açılış bakiyesi girin.',
    dateHelp: 'Bu tarihten önceki tüm işlemler açılış bakiyelerine zaten dahildir.',
    scopeHelp: 'Bakiyelere onaylanan gelirler, ödenen faturalar, tamamlanan transferler ve elle yapılan bakiye düzeltmeleri dahildir. Elle yapılan düzeltmeler faturaları, gelir geçmişini veya harcama raporlarını değiştirmez. Planlanan giderler, ödenmemiş faturalar, tahminler ve geri ödemeler bakiyeye dahil edilmez. Bir hesaba atanmamış eski hareketler için veri aktarımında belirlenen varsayılan hesap kullanılır.',
    transfer: 'Hesaplar arası transfer',
    addTransfer: 'Transfer kaydet',
    addRecurringTransfer: 'Transfer planla', recurringTransfers: 'Düzenli transferler',
    accountId: 'Hesap kimliği (otomasyonlar için)', destination: 'Hedef hesap',
    nextDue: 'Bir sonraki son ödeme tarihi', startDate: 'İlk transfer tarihi', endDate: 'Bitiş tarihi (isteğe bağlı)',
    cadence: 'Sıklık', everyMonths: '{n} ayda bir', monthly: 'Aylık', yearly: 'Yıllık',
    autoRegister: 'Son ödeme tarihinde otomatik olarak kaydet', active: 'Etkin', paused: 'Duraklatıldı',
    manual: 'Elle onay', automatic: 'Otomatik', completed: 'Tamamlandı',
    recordDue: 'Kaydet', skipDue: 'Atla', confirmSkip: 'Bu seferki transfer atlansın mı?',
    confirmDeleteRule: 'Bu plan silinsin mi? Kaydedilmiş transferler korunacak.',
    recurringTransferHelp: 'Yalnızca kaydedilen transferler bakiyeleri etkiler. Sistem yeniden başlatıldığında otomatik planlardaki tarihi geçmiş transferler de kaydedilir.',
    direction: 'Kaynak hesap',
    to: 'Hedef: {name}',
    date: 'Transfer tarihi',
    amount: 'Tutar',
    note: 'Not (isteğe bağlı)',
    transferHelp: 'Gelir veya gider oluşturmadan iki hesap arasında para aktarır.',
    history: 'Hesap hareketleri',
    historyHelp: 'Transferler ve elle yapılan gelir ve gider düzeltmeleri tarihe göre sıralanır.',
    empty: 'Henüz transfer veya elle girilmiş bir hesap hareketi yok.',
    edit: 'Düzenle',
    remove: 'Sil',
    save: 'Kaydet',
    cancel: 'İptal',
    confirmRemove: 'Bu transfer silinsin mi? Bakiyeleriniz yeniden hesaplanacak.',
    incoming: 'Onaylanan gelirler',
    outgoing: 'Ödenen faturalar',
    asOf: '{date} itibarıyla bakiye',
    needsTwo: 'Hesaplar arası transfer kaydetmek için en az iki hesap oluşturun.',
    accountError: 'Hesap kaydedilemedi.',
    manageAccounts: 'Hesapları Ayarlar bölümünden yönet',
    filterOutgoing: '{name} hesabından yapılan çıkışları göster',
    filterAccount: 'Hesaba göre filtrele',
    filterDirection: 'Yön',
    allAccounts: 'Tüm hesaplar',
    allDirections: 'Tüm yönler',
    outgoingTransfers: 'Giden',
    incomingTransfers: 'Gelen',
    noMatches: 'Bu filtrelere uyan hesap hareketi yok.',
    loading: 'Hesaplar yükleniyor…',
    accountExpenses: '{name} hesabından ödenen giderler',
    accountExpensesHelp: 'Ödenen faturalar ve kaydedilen düzenli ödemeler. Transferler ve elle yapılan bakiye düzeltmeleri aşağıda ayrıca listelenir.',
    billExpense: 'Fatura',
    recurringExpense: 'Düzenli ödeme',
    noAccountExpenses: 'Bu hesaptan ödenen bir gider henüz kaydedilmedi.',
    closeAccountExpenses: 'Gider geçmişini kapat',
    moreAccountExpenses: 'Daha fazla gider göster ({shown}/{total})',
  },
  it: {
    title: 'Conti',
    intro: 'Gestisci conti e giroconti liberamente, senza collegamenti bancari.',
    addAccount: 'Aggiungi conto', editAccount: 'Modifica conto',
    accountName: 'Nome del conto', accountType: 'Tipologia del conto',
    payer: 'Intestatario (pagatore)', choosePayer: 'Seleziona un pagatore',
    noPayers: 'Crea un pagatore nelle impostazioni prima di aggiungere un conto.',
    defaultAccount: 'Predefinito per nuove bollette ed entrate',
    setDefault: 'Imposta predefinito', deleteAccount: 'Elimina conto',
    confirmDeleteAccount: 'Eliminare il conto? I conti con movimenti associati non possono essere eliminati.',
    checking: 'Conto corrente', savings: 'Risparmio', cash: 'Contanti',
    prepaid: 'Carta prepagata', investment: 'Investimenti', other: 'Altro',
    total: 'Saldo complessivo',
    openingDate: 'Data saldo iniziale',
    openingBalance: 'Saldo iniziale',
    adjustBalance: 'Modifica saldo attuale', currentBalance: 'Saldo attuale',
    adjustmentHelp: 'Imposta il saldo corrente desiderato. La differenza viene registrata oggi come entrata o uscita manuale, senza alterare i movimenti precedenti.',
    adjustmentNote: 'Motivo (facoltativo)',
    adjustmentUnchanged: 'Saldo invariato: nessun movimento da registrare.',
    adjustmentInPreview: 'Entrata manuale da registrare: {amount}',
    adjustmentOutPreview: 'Uscita manuale da registrare: {amount}',
    manualIncome: 'Entrata manuale',
    manualExpense: 'Uscita manuale',
    setOpening: 'Crea il primo conto',
    editOpening: 'Modifica conto',
    setupHelp: 'Crea tutti i conti necessari indicando nome, tipologia, data e saldo iniziale.',
    dateHelp: 'I saldi iniziali comprendono già tutti i movimenti precedenti a questa data.',
    scopeHelp: 'Il saldo comprende entrate confermate, bollette pagate, giroconti completati e rettifiche manuali. Le rettifiche non modificano bollette, storico delle entrate o report delle spese. Ricorrenze previste, bollette non pagate, stime e rimborsi restano esclusi. I vecchi movimenti senza conto usano il predefinito della migrazione.',
    transfer: 'Giroconto',
    addTransfer: 'Registra giroconto',
    addRecurringTransfer: 'Programma giroconto', recurringTransfers: 'Giroconti ricorrenti',
    accountId: 'ID conto (per automazioni)', destination: 'Al conto',
    nextDue: 'Prossima scadenza', startDate: 'Data primo giroconto', endDate: 'Data fine (facoltativa)',
    cadence: 'Frequenza', everyMonths: 'Ogni {n} mesi', monthly: 'Mensile', yearly: 'Annuale',
    autoRegister: 'Registra automaticamente alla scadenza', active: 'Attivo', paused: 'In pausa',
    manual: 'Conferma manuale', automatic: 'Automatico', completed: 'Terminato',
    recordDue: 'Registra', skipDue: 'Salta', confirmSkip: 'Saltare questa scadenza?',
    confirmDeleteRule: 'Eliminare la programmazione? I giroconti registrati resteranno nello storico.',
    recurringTransferHelp: 'Solo i giroconti registrati modificano i saldi. Le ricorrenze automatiche recuperano anche le scadenze perse dopo un riavvio.',
    direction: 'Dal conto',
    to: 'Verso {name}',
    date: 'Data giroconto',
    amount: 'Importo',
    note: 'Nota (facoltativa)',
    transferHelp: 'Sposta denaro tra due conti qualsiasi senza generare entrate o spese.',
    history: 'Movimenti dei conti',
    historyHelp: 'Giroconti ed entrate/uscite manuali, ordinati per data.',
    empty: 'Nessun giroconto o movimento manuale registrato.',
    edit: 'Modifica',
    remove: 'Elimina',
    save: 'Salva',
    cancel: 'Annulla',
    confirmRemove: 'Eliminare il giroconto? I saldi saranno ricalcolati.',
    incoming: 'Entrate confermate',
    outgoing: 'Bollette pagate',
    asOf: 'Saldo al {date}',
    needsTwo: 'Crea almeno due conti per registrare un giroconto.',
    accountError: 'Impossibile salvare il conto.',
    manageAccounts: 'Gestisci conti nelle Impostazioni',
    filterOutgoing: 'Mostra i movimenti in uscita da {name}',
    filterAccount: 'Filtra per conto',
    filterDirection: 'Direzione',
    allAccounts: 'Tutti i conti',
    allDirections: 'Tutte le direzioni',
    outgoingTransfers: 'In uscita',
    incomingTransfers: 'In entrata',
    noMatches: 'Nessun movimento corrisponde ai filtri.',
    loading: 'Caricamento conti…',
    accountExpenses: 'Spese pagate da {name}',
    accountExpensesHelp: 'Bollette pagate e pagamenti ricorrenti registrati. Giroconti e rettifiche manuali sono riportati separatamente sotto.',
    billExpense: 'Bolletta',
    recurringExpense: 'Pagamento ricorrente',
    noAccountExpenses: 'Nessuna spesa pagata registrata per questo conto.',
    closeAccountExpenses: 'Chiudi lo storico spese',
    moreAccountExpenses: 'Mostra altre spese ({shown} di {total})',
  },
}
const ACCOUNT_OWNER_TEXT = {
  tr: ACCOUNT_TEXT.tr,
  es: { payer: 'Titular (pagador)', choosePayer: 'Selecciona un pagador', noPayers: 'Crea primero un pagador en Ajustes.',
    manageAccounts: 'Gestionar cuentas en Ajustes', filterOutgoing: 'Ver transferencias salientes de {name}',
    filterAccount: 'Filtrar por cuenta', filterDirection: 'Dirección', allAccounts: 'Todas las cuentas',
    allDirections: 'Todas las direcciones', outgoingTransfers: 'Salientes', incomingTransfers: 'Entrantes',
    noMatches: 'No hay transferencias con estos filtros.', loading: 'Cargando cuentas…' },
  fr: { payer: 'Titulaire (payeur)', choosePayer: 'Sélectionnez un payeur', noPayers: 'Créez un payeur dans les paramètres avant d’ajouter un compte.',
    manageAccounts: 'Gérer les comptes dans les paramètres', filterOutgoing: 'Afficher les virements sortants de {name}',
    filterAccount: 'Filtrer par compte', filterDirection: 'Direction', allAccounts: 'Tous les comptes',
    allDirections: 'Toutes les directions', outgoingTransfers: 'Sortants', incomingTransfers: 'Entrants',
    noMatches: 'Aucun virement ne correspond aux filtres.', loading: 'Chargement des comptes…' },
  de: { payer: 'Inhaber (Zahler)', choosePayer: 'Zahler auswählen', noPayers: 'Erstellen Sie zuerst einen Zahler in den Einstellungen.',
    manageAccounts: 'Konten in Einstellungen verwalten', filterOutgoing: 'Ausgehende Überweisungen von {name} anzeigen',
    filterAccount: 'Nach Konto filtern', filterDirection: 'Richtung', allAccounts: 'Alle Konten',
    allDirections: 'Alle Richtungen', outgoingTransfers: 'Ausgehend', incomingTransfers: 'Eingehend',
    noMatches: 'Keine passenden Überweisungen.', loading: 'Konten werden geladen…' },
  pt: { payer: 'Titular (pagador)', choosePayer: 'Selecione um pagador', noPayers: 'Crie primeiro um pagador nas Definições.',
    manageAccounts: 'Gerir contas nas Definições', filterOutgoing: 'Ver transferências de saída de {name}',
    filterAccount: 'Filtrar por conta', filterDirection: 'Direção', allAccounts: 'Todas as contas',
    allDirections: 'Todas as direções', outgoingTransfers: 'Saída', incomingTransfers: 'Entrada',
    noMatches: 'Nenhuma transferência corresponde aos filtros.', loading: 'A carregar contas…' },
}
Object.assign(ACCOUNT_OWNER_TEXT.es, {
  accountExpenses: 'Gastos pagados desde {name}',
  accountExpensesHelp: 'Facturas pagadas y pagos recurrentes registrados. Las transferencias y los ajustes manuales aparecen por separado.',
  billExpense: 'Factura', recurringExpense: 'Pago recurrente',
  noAccountExpenses: 'No hay gastos pagados para esta cuenta.',
  closeAccountExpenses: 'Cerrar historial de gastos',
  moreAccountExpenses: 'Mostrar más gastos ({shown} de {total})',
})
Object.assign(ACCOUNT_OWNER_TEXT.fr, {
  accountExpenses: 'Dépenses payées depuis {name}',
  accountExpensesHelp: 'Factures payées et paiements récurrents enregistrés. Virements et ajustements manuels sont affichés séparément.',
  billExpense: 'Facture', recurringExpense: 'Paiement récurrent',
  noAccountExpenses: 'Aucune dépense payée pour ce compte.',
  closeAccountExpenses: 'Fermer l’historique des dépenses',
  moreAccountExpenses: 'Afficher plus de dépenses ({shown} sur {total})',
})
Object.assign(ACCOUNT_OWNER_TEXT.de, {
  accountExpenses: 'Bezahlte Ausgaben von {name}',
  accountExpensesHelp: 'Bezahlte Rechnungen und erfasste wiederkehrende Zahlungen. Umbuchungen und manuelle Korrekturen stehen separat.',
  billExpense: 'Rechnung', recurringExpense: 'Wiederkehrende Zahlung',
  noAccountExpenses: 'Für dieses Konto sind keine bezahlten Ausgaben erfasst.',
  closeAccountExpenses: 'Ausgabenverlauf schließen',
  moreAccountExpenses: 'Weitere Ausgaben anzeigen ({shown} von {total})',
})
Object.assign(ACCOUNT_OWNER_TEXT.pt, {
  accountExpenses: 'Despesas pagas a partir de {name}',
  accountExpensesHelp: 'Faturas pagas e pagamentos recorrentes registados. Transferências e ajustes manuais aparecem separadamente.',
  billExpense: 'Fatura', recurringExpense: 'Pagamento recorrente',
  noAccountExpenses: 'Nenhuma despesa paga registada para esta conta.',
  closeAccountExpenses: 'Fechar histórico de despesas',
  moreAccountExpenses: 'Mostrar mais despesas ({shown} de {total})',
})
Object.assign(ACCOUNT_OWNER_TEXT.es, {
  addRecurringTransfer: 'Programar transferencia', recurringTransfers: 'Transferencias recurrentes',
  accountId: 'ID de cuenta (para automatizaciones)', destination: 'Cuenta de destino',
  nextDue: 'Próximo vencimiento', startDate: 'Fecha de la primera transferencia', endDate: 'Fecha final (opcional)',
  cadence: 'Frecuencia', everyMonths: 'Cada {n} meses', monthly: 'Mensual', yearly: 'Anual',
  autoRegister: 'Registrar automáticamente al vencimiento', active: 'Activa', paused: 'En pausa',
  manual: 'Confirmación manual', automatic: 'Automática', completed: 'Finalizada',
  recordDue: 'Registrar', skipDue: 'Omitir', confirmSkip: '¿Omitir este vencimiento?',
  confirmDeleteRule: '¿Eliminar la programación? Las transferencias registradas se conservarán.',
  recurringTransferHelp: 'Solo las transferencias registradas afectan a los saldos. Las programaciones automáticas recuperan los vencimientos pendientes tras un reinicio.',
})
Object.assign(ACCOUNT_OWNER_TEXT.fr, {
  addRecurringTransfer: 'Programmer un virement', recurringTransfers: 'Virements récurrents',
  accountId: 'Identifiant du compte (pour les automatisations)', destination: 'Compte destinataire',
  nextDue: 'Prochaine échéance', startDate: 'Date du premier virement', endDate: 'Date de fin (facultative)',
  cadence: 'Fréquence', everyMonths: 'Tous les {n} mois', monthly: 'Mensuel', yearly: 'Annuel',
  autoRegister: 'Enregistrer automatiquement à échéance', active: 'Actif', paused: 'En pause',
  manual: 'Confirmation manuelle', automatic: 'Automatique', completed: 'Terminé',
  recordDue: 'Enregistrer', skipDue: 'Ignorer', confirmSkip: 'Ignorer cette échéance ?',
  confirmDeleteRule: 'Supprimer cette programmation ? Les virements enregistrés seront conservés.',
  recurringTransferHelp: 'Seuls les virements enregistrés affectent les soldes. Les programmations automatiques rattrapent les échéances manquées après un redémarrage.',
})
Object.assign(ACCOUNT_OWNER_TEXT.de, {
  addRecurringTransfer: 'Umbuchung planen', recurringTransfers: 'Wiederkehrende Umbuchungen',
  accountId: 'Konto-ID (für Automatisierungen)', destination: 'Zielkonto',
  nextDue: 'Nächste Fälligkeit', startDate: 'Datum der ersten Umbuchung', endDate: 'Enddatum (optional)',
  cadence: 'Intervall', everyMonths: 'Alle {n} Monate', monthly: 'Monatlich', yearly: 'Jährlich',
  autoRegister: 'Am Fälligkeitstag automatisch buchen', active: 'Aktiv', paused: 'Pausiert',
  manual: 'Manuelle Bestätigung', automatic: 'Automatisch', completed: 'Abgeschlossen',
  recordDue: 'Buchen', skipDue: 'Überspringen', confirmSkip: 'Diese Fälligkeit überspringen?',
  confirmDeleteRule: 'Terminplan löschen? Gebuchte Umbuchungen bleiben erhalten.',
  recurringTransferHelp: 'Nur gebuchte Umbuchungen beeinflussen den Kontostand. Automatische Terminpläne holen verpasste Fälligkeiten nach einem Neustart nach.',
})
Object.assign(ACCOUNT_OWNER_TEXT.pt, {
  addRecurringTransfer: 'Agendar transferência', recurringTransfers: 'Transferências recorrentes',
  accountId: 'ID da conta (para automatizações)', destination: 'Conta de destino',
  nextDue: 'Próximo vencimento', startDate: 'Data da primeira transferência', endDate: 'Data de fim (opcional)',
  cadence: 'Frequência', everyMonths: 'A cada {n} meses', monthly: 'Mensal', yearly: 'Anual',
  autoRegister: 'Registar automaticamente no vencimento', active: 'Ativa', paused: 'Em pausa',
  manual: 'Confirmação manual', automatic: 'Automática', completed: 'Concluída',
  recordDue: 'Registar', skipDue: 'Ignorar', confirmSkip: 'Ignorar este vencimento?',
  confirmDeleteRule: 'Eliminar o agendamento? As transferências registadas serão mantidas.',
  recurringTransferHelp: 'Apenas as transferências registadas afetam os saldos. Os agendamentos automáticos recuperam os vencimentos perdidos após um reinício.',
})
const e = (value) => String(value ?? '').replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

function localToday() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

class BillyAccounts extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._data = null
    this._hass = null
    this._error = ''
    this._mode = 'full'
    this._transferAccount = 'all'
    this._transferDirection = 'all'
    this._selectedAccount = null
    this._expenseVisibleCount = 25
    this._unsubscribe = null
    this._subscribing = false
    this._subscriptionToken = 0
    this._loading = false
    this._reloadPending = false
  }
  static get observedAttributes() { return ['mode'] }
  attributeChangedCallback(name, previous, next) {
    if (name !== 'mode' || previous === next) return
    this._mode = ['overview', 'settings'].includes(next) ? next : 'full'
    if (this._data) this._render()
  }
  set hass(value) {
    const previousLanguage = this._language()
    const previousConnection = this._hass?.connection
    this._hass = value
    if (!this.isConnected) return
    if (previousConnection !== value?.connection) {
      this._unsubscribeEvents()
      this._subscribe()
      this._load()
    } else if (!this._data && !this._loading && !this._error) this._load()
    else if (previousLanguage !== this._language()) this._render()
  }
  set data(value) { this._data = value; this._render() }
  connectedCallback() {
    this._subscribe()
    if (!this._data) this._load()
    else this._render()
  }
  disconnectedCallback() { this._unsubscribeEvents() }
  _unsubscribeEvents() {
    this._subscriptionToken++
    this._subscribing = false
    this._unsubscribe?.()
    this._unsubscribe = null
  }
  async _subscribe() {
    const connection = this._hass?.connection
    if (!this.isConnected || !connection?.subscribeEvents || this._unsubscribe || this._subscribing) return
    const token = ++this._subscriptionToken
    this._subscribing = true
    try {
      const unsubscribe = await connection.subscribeEvents(() => {
        if (this.isConnected && this._hass?.connection === connection) this._load()
      }, 'bill_tracker_updated')
      if (token === this._subscriptionToken && this.isConnected && this._hass?.connection === connection) {
        this._unsubscribe = unsubscribe
      } else unsubscribe?.()
    } catch (_error) {
      // A failed subscription does not prevent a direct data refresh.
    } finally {
      if (token === this._subscriptionToken) this._subscribing = false
    }
  }
  async _load() {
    if (!this._hass) return
    if (this._loading) {
      this._reloadPending = true
      return
    }
    this._loading = true
    const hass = this._hass
    const connection = hass.connection
    try {
      const result = await hass.callWS({ type: 'bill_tracker/list', forecast_months: 12 })
      if (this._hass?.connection === connection) {
        this._error = ''
        this.data = result
      }
    } catch (error) {
      if (this._hass?.connection === connection) {
        this._error = error?.message || String(error)
        this._render()
      }
    } finally {
      this._loading = false
      if (this._reloadPending || this._hass?.connection !== connection) {
        this._reloadPending = false
        this._load()
      }
    }
  }
  _goToSettings() {
    this.dispatchEvent(new CustomEvent('billy-navigate', {
      bubbles: true, composed: true, detail: { view: 'settings', section: 'accounts' },
    }))
  }
  _language() {
    return String(this._hass?.language || this._hass?.locale?.language || 'en').split(/[-_]/)[0].toLowerCase()
  }
  _t(key, replacements = {}) {
    const language = this._language()
    const labels = ACCOUNT_TEXT[language] || ACCOUNT_OWNER_TEXT[language] || ACCOUNT_TEXT.en
    let result = labels[key] || (language !== 'tr' && ACCOUNT_TEXT.en[key]) || key
    for (const [name, value] of Object.entries(replacements)) result = result.replaceAll(`{${name}}`, String(value))
    return result
  }
  _money(amount) {
    try {
      return new Intl.NumberFormat((this._hass?.locale?.language || this._hass?.language || 'en').replace('_', '-'), {
        style: 'currency', currency: this._data?.currency || 'EUR',
      }).format(Number(amount || 0))
    } catch (_error) {
      return `${Number(amount || 0).toFixed(2)} ${this._data?.currency || 'EUR'}`
    }
  }
  async _request(payload) {
    if (!this._hass) return false
    try {
      await this._hass.callWS(payload)
      this._error = ''
    } catch (error) {
      this._error = error?.message || String(error)
      const modal = this.shadowRoot.getElementById('accounts-modal')
      if (modal && !modal.hidden) {
        const form = modal.querySelector('form')
        let notice = modal.querySelector('[data-form-error]')
        if (!notice && form) {
          notice = this.ownerDocument.createElement('p')
          notice.setAttribute('data-form-error', '')
          notice.className = 'error'
          notice.setAttribute('role', 'alert')
          form.prepend(notice)
        }
        if (notice) notice.textContent = this._error
      } else {
        this._render()
      }
      return false
    }
    // A successful write must not be retried just because the follow-up
    // snapshot fails. Repeated transfer writes would duplicate money moves.
    try {
      const refreshed = await this._hass.callWS({ type: 'bill_tracker/list', forecast_months: 12 })
      this.data = refreshed
    } catch (error) {
      this._error = error?.message || String(error)
      this._render()
    }
    return true
  }
  _transferRow(record) {
    const names = Object.fromEntries((this._data?.accounts || []).map((row) => [row.id, row.name]))
    return `<article class="transfer-row">
      <span class="transfer-icon"><ha-icon icon="mdi:swap-horizontal"></ha-icon></span>
      <div class="transfer-main">
        <strong>${e(names[record.from_account] || record.from_account)} → ${e(names[record.to_account] || record.to_account)}</strong>
        <small>${e(record.transfer_date)}${record.note ? ' · ' + e(record.note) : ''}</small>
      </div>
      <strong class="transfer-amount">${e(this._money(record.amount))}</strong>
      <div class="actions">
        <button type="button" data-edit-transfer="${e(record.id)}">${e(this._t('edit'))}</button>
        <button type="button" class="danger" data-delete-transfer="${e(record.id)}">${e(this._t('remove'))}</button>
      </div>
    </article>`
  }
  _transferRuleRow(rule) {
    const names = Object.fromEntries((this._data?.accounts || []).map(row => [row.id, row.name]))
    const due = rule.active && rule.next_due_date && rule.next_due_date <= localToday()
    const cadence = rule.interval_months === 1 ? this._t('monthly') : rule.interval_months === 12 ? this._t('yearly') : this._t('everyMonths', { n: rule.interval_months })
    return `<article class="transfer-row">
      <span class="transfer-icon"><ha-icon icon="mdi:calendar-sync"></ha-icon></span>
      <div class="transfer-main"><strong>${e(names[rule.from_account] || rule.from_account)} → ${e(names[rule.to_account] || rule.to_account)}</strong>
      <small>${e(cadence)} · ${e(this._t(rule.auto_register ? 'automatic' : 'manual'))} · ${e(this._t(!rule.active ? 'paused' : rule.next_due_date ? 'active' : 'completed'))}</small>
      ${rule.next_due_date ? `<small>${e(this._t('nextDue'))}: ${e(rule.next_due_date)}</small>` : ''}
      ${rule.note ? `<small>${e(rule.note)}</small>` : ''}</div>
      <strong class="transfer-amount">${e(this._money(rule.amount))}</strong>
      <div class="actions">
        ${due ? `<button type="button" data-record-rule="${e(rule.id)}">${e(this._t('recordDue'))}</button><button type="button" data-skip-rule="${e(rule.id)}">${e(this._t('skipDue'))}</button>` : ''}
        <button type="button" data-edit-rule="${e(rule.id)}">${e(this._t('edit'))}</button>
        <button type="button" class="danger" data-delete-rule="${e(rule.id)}">${e(this._t('remove'))}</button>
      </div></article>`
  }
  _manualRow(movement) {
    const record = movement.record
    const incoming = Number(record.amount) > 0
    return `<article class="transfer-row manual-row">
      <span class="transfer-icon"><ha-icon icon="mdi:${incoming ? 'plus-circle-outline' : 'minus-circle-outline'}"></ha-icon></span>
      <div class="transfer-main">
        <strong>${e(this._t(incoming ? 'manualIncome' : 'manualExpense'))} · ${e(movement.accountName)}</strong>
        <small>${e(record.date)}${record.note ? ' · ' + e(record.note) : ''}</small>
      </div>
      <strong class="transfer-amount">${incoming ? '+' : '−'}${e(this._money(Math.abs(record.amount)))}</strong>
    </article>`
  }
  _accountExpenses(accountId) {
    if (!accountId) return []
    const defaultId = this._data?.default_account_id
    const bills = (this._data?.expenses || [])
      .filter(row => row.paid && !row.is_placeholder &&
        (row.account_id || defaultId) === accountId)
      .map(row => ({
        kind: 'bill', id: row.id,
        name: [row.category, row.provider].filter(Boolean).join(' · '),
        date: row.payment_date ||
          (row.paid_year && row.paid_month
            ? `${row.paid_year}-${String(row.paid_month).padStart(2, '0')}` : ''),
        amount: Number(row.amount || 0),
      }))
    const names = Object.fromEntries((this._data?.recurring_expenses || [])
      .map(row => [row.id, row.name]))
    const recurring = (this._data?.recurring_payments || [])
      .filter(row => !row.already_recorded && row.account_id === accountId)
      .map(row => ({
        kind: 'recurring', id: row.recurring_id, dueDate: row.due_date,
        name: names[row.recurring_id] || row.recurring_id,
        date: row.payment_date || row.due_date || '',
        amount: Number(row.amount || 0),
      }))
    return [...bills, ...recurring].sort((a, b) =>
      b.date.localeCompare(a.date) || String(a.id).localeCompare(String(b.id)))
  }
  _navigateExpense(row) {
    this.dispatchEvent(new CustomEvent('billy-navigate', {
      bubbles: true, composed: true,
      detail: row.kind === 'bill'
        ? { view: 'bills', billId: row.id }
        : { view: 'recurring', recurringId: row.id, dueDate: row.dueDate },
    }))
  }
  _render() {
    if (!this._data) {
      this.shadowRoot.textContent = this._error || this._t('loading')
      return
    }
    const balances = this._data.account_balances || {}
    const rows = balances.accounts || []
    const configured = rows.length > 0
    const history = [
      ...(this._data.internal_transfers || []).map(record => ({
        kind: 'transfer', record, date: record.transfer_date,
      })),
      ...(this._data.accounts || []).flatMap(account =>
        (account.balance_adjustments || []).map(record => ({
          kind: 'manual', record, date: record.date,
          accountId: account.id, accountName: account.name,
        }))),
    ].sort((a, b) => b.date.localeCompare(a.date))
    const manage = this._mode !== 'overview'
    const transfers = this._mode !== 'settings'
    if (this._transferAccount !== 'all' && !rows.some(row => row.id === this._transferAccount)) {
      this._transferAccount = 'all'
      this._transferDirection = 'all'
    }
    if (this._selectedAccount && !rows.some(row => row.id === this._selectedAccount)) {
      this._selectedAccount = null
    }
    const selectedAccount = rows.find(row => row.id === this._selectedAccount)
    const accountExpenses = this._accountExpenses(this._selectedAccount)
    const visibleExpenses = accountExpenses.slice(0, this._expenseVisibleCount)
    const filteredHistory = history.filter(row => {
      if (this._transferAccount === 'all') return true
      if (row.kind === 'manual') {
        if (row.accountId !== this._transferAccount) return false
        if (this._transferDirection === 'outgoing') return row.record.amount < 0
        if (this._transferDirection === 'incoming') return row.record.amount > 0
        return true
      }
      if (this._transferDirection === 'outgoing') return row.record.from_account === this._transferAccount
      if (this._transferDirection === 'incoming') return row.record.to_account === this._transferAccount
      return row.record.from_account === this._transferAccount || row.record.to_account === this._transferAccount
    })
    const payerNames = Object.fromEntries((this._data.payers || []).map((payer) => [payer.id, payer.name]))
    this.shadowRoot.innerHTML = `<style>${this._styles()}</style>
      <div class="account-page">
        ${this._error ? `<div class="error" role="alert">${e(this._error)}</div>` : ''}
        <div class="header">
          <div><h2>${e(this._t('title'))}</h2><p>${e(this._t('intro'))}</p></div>
          <div class="actions">
            ${manage ? `<button type="button" class="primary" data-add-account ${!(this._data.payers || []).length ? 'disabled' : ''}>${e(this._t('addAccount'))}</button>` : `<button type="button" data-manage-accounts>${e(this._t('manageAccounts'))}</button>`}
            ${transfers && rows.length >= 2 ? `<button type="button" class="primary" data-add-transfer>${e(this._t('addTransfer'))}</button>` : ''}
            ${transfers && rows.length >= 2 ? `<button type="button" data-add-rule>${e(this._t('addRecurringTransfer'))}</button>` : ''}
          </div>
        </div>
        ${!(this._data.payers || []).length ? `<p class="hint">${e(this._t('noPayers'))}</p>` : ''}
        ${configured ? `
          <div class="account-cards">
            ${rows.map((row) => `<article class="account-card ${!manage ? 'selectable' : ''} ${this._selectedAccount === row.id ? 'selected' : ''}" ${!manage ? `data-filter-outgoing="${e(row.id)}" role="button" tabindex="0" aria-label="${e(this._t('accountExpenses', { name: row.name }))}"` : ''}>
              <div class="account-label">
                <ha-icon icon="mdi:wallet-outline"></ha-icon>
                <span>${e(row.name)}</span>
                ${row.is_default ? `<ha-icon icon="mdi:star" title="${e(this._t('defaultAccount'))}"></ha-icon>` : ''}
              </div>
              <small>${e(this._t(row.account_type))} · ${e(row.opening_date)}</small>
              <small>${e(this._t('payer'))}: ${e(payerNames[row.payer_id] || row.payer_id || '')}</small>
              <strong class="account-balance">${e(this._money(row.balance))}</strong>
              <small>${e(this._t('openingBalance'))}: ${e(this._money(row.opening_balance))}</small>
              <div class="account-breakdown">
                <span>+${e(this._money(row.income))} · ${e(this._t('incoming'))}</span>
                <span>−${e(this._money(row.expenses))} · ${e(this._t('outgoing'))}</span>
                ${row.manual_income ? `<span>+${e(this._money(row.manual_income))} · ${e(this._t('manualIncome'))}</span>` : ''}
                ${row.manual_expenses ? `<span>−${e(this._money(row.manual_expenses))} · ${e(this._t('manualExpense'))}</span>` : ''}
              </div>
              ${manage ? `<div class="actions account-actions">
                <button data-edit-account="${e(row.id)}">${e(this._t('edit'))}</button>
                <button data-adjust-balance="${e(row.id)}">${e(this._t('adjustBalance'))}</button>
                ${!row.is_default ? `<button data-default-account="${e(row.id)}">${e(this._t('setDefault'))}</button>` : ''}
                <button class="danger" data-delete-account="${e(row.id)}">${e(this._t('remove'))}</button>
              </div>` : ''}
            </article>`).join('')}
            <article class="account-card combined">
              <div class="account-label"><ha-icon icon="mdi:cash-multiple"></ha-icon>
                <span>${e(this._t('total'))}</span></div>
              <strong class="account-balance">${e(this._money(balances.total))}</strong>
              <small>${e(this._t('asOf', { date: balances.as_of }))}</small>
            </article>
          </div>
          <p class="hint">${e(this._t('scopeHelp'))}</p>
          ${transfers && selectedAccount ? `<section class="account-expenses" id="account-expenses">
            <div class="history-head">
              <div><h3>${e(this._t('accountExpenses', { name: selectedAccount.name }))}</h3>
                <p class="hint">${e(this._t('accountExpensesHelp'))}</p></div>
              <button type="button" data-close-account-expenses>${e(this._t('closeAccountExpenses'))}</button>
            </div>
            ${visibleExpenses.length ? visibleExpenses.map((row, index) => `
              <article class="transfer-row expense-row">
                <span class="transfer-icon"><ha-icon icon="mdi:${row.kind === 'bill' ? 'receipt-text-outline' : 'calendar-check-outline'}"></ha-icon></span>
                <div class="transfer-main"><strong>${e(row.name || this._t(row.kind === 'bill' ? 'billExpense' : 'recurringExpense'))}</strong>
                  <small>${e(this._t(row.kind === 'bill' ? 'billExpense' : 'recurringExpense'))} · ${e(row.date)}</small></div>
                <strong class="transfer-amount">−${e(this._money(row.amount))}</strong>
                <div class="actions"><button type="button" data-edit-account-expense="${index}">${e(this._t('edit'))}</button></div>
              </article>`).join('') : `<div class="empty">${e(this._t('noAccountExpenses'))}</div>`}
            ${accountExpenses.length > visibleExpenses.length ? `<button type="button" data-more-account-expenses>${e(this._t('moreAccountExpenses', { shown: visibleExpenses.length, total: accountExpenses.length }))}</button>` : ''}
          </section>` : ''}
          ${transfers && rows.length < 2 ? `<p class="hint">${e(this._t('needsTwo'))}</p>` : ''}
          ${transfers && (this._data.recurring_transfers || []).length ? `<section class="history"><h3>${e(this._t('recurringTransfers'))}</h3><p class="hint">${e(this._t('recurringTransferHelp'))}</p>${this._data.recurring_transfers.map(rule => this._transferRuleRow(rule)).join('')}</section>` : ''}
          ${transfers ? `<section class="history">
            <div class="history-head"><h3>${e(this._t('history'))}</h3>
              <span class="hint">${e(this._t('historyHelp'))}</span></div>
            <div class="transfer-filters">
              <label>${e(this._t('filterAccount'))}
                <select id="transfer-account">
                  <option value="all">${e(this._t('allAccounts'))}</option>
                  ${rows.map(row => `<option value="${e(row.id)}" ${this._transferAccount === row.id ? 'selected' : ''}>${e(row.name)}</option>`).join('')}
                </select>
              </label>
              <label>${e(this._t('filterDirection'))}
                <select id="transfer-direction" ${this._transferAccount === 'all' ? 'disabled' : ''}>
                  <option value="all" ${this._transferDirection === 'all' ? 'selected' : ''}>${e(this._t('allDirections'))}</option>
                  <option value="outgoing" ${this._transferDirection === 'outgoing' ? 'selected' : ''}>${e(this._t('outgoingTransfers'))}</option>
                  <option value="incoming" ${this._transferDirection === 'incoming' ? 'selected' : ''}>${e(this._t('incomingTransfers'))}</option>
                </select>
              </label>
            </div>
            ${filteredHistory.length ? filteredHistory.map(row =>
              row.kind === 'manual' ? this._manualRow(row) : this._transferRow(row.record)).join('')
              : `<div class="empty">${e(this._t(history.length ? 'noMatches' : 'empty'))}</div>`}
          </section>` : ''}
        ` : `<div class="setup">
          <ha-icon icon="mdi:bank-outline"></ha-icon><h3>${e(this._t('setOpening'))}</h3>
          <p>${e(this._t('setupHelp'))}</p>
          ${manage ? `<button type="button" class="primary" data-create-first ${!(this._data.payers || []).length ? 'disabled' : ''}>${e(this._t('setOpening'))}</button>` : `<button type="button" class="primary" data-manage-accounts>${e(this._t('manageAccounts'))}</button>`}
        </div>`}
        <div class="modal" id="accounts-modal" hidden>
          <div class="backdrop"></div><div class="dialog" id="accounts-dialog"></div>
        </div>
      </div>`
    for (const button of this.shadowRoot.querySelectorAll('[data-add-account], [data-create-first]')) {
      button.addEventListener('click', () => this._openAccount())
    }
    this.shadowRoot.querySelectorAll('[data-manage-accounts]').forEach(button =>
      button.addEventListener('click', () => this._goToSettings()))
    this.shadowRoot.querySelectorAll('[data-filter-outgoing]').forEach(card => {
      const activate = () => {
        if (this._selectedAccount !== card.dataset.filterOutgoing)
          this._expenseVisibleCount = 25
        this._transferAccount = card.dataset.filterOutgoing
        this._transferDirection = 'outgoing'
        this._selectedAccount = card.dataset.filterOutgoing
        this._render()
        this.shadowRoot.getElementById('account-expenses')
          ?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
      }
      card.addEventListener('click', activate)
      card.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        activate()
      })
    })
    this.shadowRoot.querySelector('[data-close-account-expenses]')?.addEventListener('click', () => {
      this._selectedAccount = null
      this._render()
    })
    this.shadowRoot.querySelector('[data-more-account-expenses]')?.addEventListener('click', () => {
      this._expenseVisibleCount += 25
      this._render()
    })
    this.shadowRoot.querySelectorAll('[data-edit-account-expense]').forEach(button =>
      button.addEventListener('click', () =>
        this._navigateExpense(accountExpenses[Number(button.dataset.editAccountExpense)])))
    this.shadowRoot.getElementById('transfer-account')?.addEventListener('change', event => {
      this._transferAccount = event.target.value
      if (this._transferAccount === 'all') this._transferDirection = 'all'
      this._render()
    })
    this.shadowRoot.getElementById('transfer-direction')?.addEventListener('change', event => {
      this._transferDirection = event.target.value
      this._render()
    })
    for (const button of this.shadowRoot.querySelectorAll('[data-edit-account]')) {
      button.addEventListener('click', () => this._openAccount(button.dataset.editAccount))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-adjust-balance]')) {
      button.addEventListener('click', () => this._openBalanceAdjustment(button.dataset.adjustBalance))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-default-account]')) {
      button.addEventListener('click', () => this._request({
        type: 'bill_tracker/accounts/default', account_id: button.dataset.defaultAccount,
      }))
    }
    for (const button of this.shadowRoot.querySelectorAll('[data-delete-account]')) {
      button.addEventListener('click', async () => {
        if (window.confirm(this._t('confirmDeleteAccount'))) {
          await this._request({
            type: 'bill_tracker/accounts/delete', account_id: button.dataset.deleteAccount,
          })
        }
      })
    }
    this.shadowRoot.querySelector('[data-add-transfer]')?.addEventListener('click', () => this._openTransfer())
    this.shadowRoot.querySelector('[data-add-rule]')?.addEventListener('click', () => this._openTransfer(null, true))
    this.shadowRoot.querySelectorAll('[data-edit-rule]').forEach(button => button.addEventListener('click', () => this._openTransfer(button.dataset.editRule, true)))
    this.shadowRoot.querySelectorAll('[data-delete-rule]').forEach(button => button.addEventListener('click', async () => {
      if (window.confirm(this._t('confirmDeleteRule'))) await this._request({ type: 'bill_tracker/accounts/recurring_transfer/delete', rule_id: button.dataset.deleteRule })
    }))
    this.shadowRoot.querySelectorAll('[data-record-rule], [data-skip-rule]').forEach(button => button.addEventListener('click', async () => {
      const skip = !!button.dataset.skipRule
      if (skip && !window.confirm(this._t('confirmSkip'))) return
      const rule = (this._data.recurring_transfers || []).find(item => item.id === (button.dataset.skipRule || button.dataset.recordRule))
      if (rule) await this._request({ type: 'bill_tracker/accounts/recurring_transfer/process', rule_id: rule.id, due_date: rule.next_due_date, skip })
    }))
    this.shadowRoot.querySelectorAll('[data-edit-transfer]').forEach((button) =>
      button.addEventListener('click', () => this._openTransfer(button.dataset.editTransfer)))
    this.shadowRoot.querySelectorAll('[data-delete-transfer]').forEach((button) =>
      button.addEventListener('click', async () => {
        if (!window.confirm(this._t('confirmRemove'))) return
        await this._request({
          type: 'bill_tracker/accounts/transfer/delete', transfer_id: button.dataset.deleteTransfer,
        })
      }))
  }
  _modal(markup, onSave) {
    const modal = this.shadowRoot.getElementById('accounts-modal')
    if (!modal) return
    modal.querySelector('#accounts-dialog').innerHTML = markup
    modal.hidden = false
    const close = () => { modal.hidden = true }
    modal.querySelector('.backdrop').onclick = close
    modal.querySelector('[data-close]')?.addEventListener('click', close)
    let saving = false
    modal.querySelector('form')?.addEventListener('submit', async (event) => {
      event.preventDefault()
      if (saving) return
      saving = true
      const form = event.currentTarget
      const submit = form.querySelector('[type="submit"]')
      if (submit) submit.disabled = true
      try {
        if (await onSave(new FormData(form))) close()
      } finally {
        saving = false
        if (submit) submit.disabled = false
      }
    })
    return modal
  }
  _openAccount(id = null) {
    const row = (this._data?.accounts || []).find((item) => item.id === id)
    const payers = this._data?.payers || []
    if (!payers.length) return
    // A datalist displays its values, so map Turkish labels back to the stored IDs on save.
    const kinds = ['checking', 'savings', 'cash', 'prepaid', 'investment', 'other']
    const typeValue = (kind) => this._language() === 'tr' && kinds.includes(kind) ? this._t(kind) : kind
    const typeId = (value) => {
      // An existing custom type can have the same text as a translated suggestion.
      if (value === row?.account_type) return value
      return kinds.find(kind => typeValue(kind) === value) || value
    }
    this._modal(`<form>
      <h2>${e(this._t(row ? 'editAccount' : 'addAccount'))}</h2>
      <p class="hint">${e(this._t('dateHelp'))}</p>
      <div class="fields">
        <label>${e(this._t('accountName'))}
          <input name="name" maxlength="90" required value="${e(row?.name || '')}" placeholder="${e(this._t('accountNameExample'))}"></label>
        <label>${e(this._t('payer'))}
          <select name="payer_id" required>
            ${row ? '' : `<option value="" selected disabled>${e(this._t('choosePayer'))}</option>`}
            ${payers.map((payer) =>
              `<option value="${e(payer.id)}" ${payer.id === row?.payer_id ? 'selected' : ''}>${e(payer.name)}</option>`).join('')}
          </select></label>
        <label>${e(this._t('accountType'))}
          <input name="account_type" maxlength="50" required list="account-types" value="${e(typeValue(row?.account_type || 'checking'))}">
          <datalist id="account-types">
            ${kinds.map((kind) =>
              `<option value="${e(typeValue(kind))}" label="${e(this._t(kind))}"></option>`).join('')}
          </datalist>
        </label>
        <label>${e(this._t('openingDate'))}
          <input name="opening_date" type="date" max="${localToday()}" required value="${e(row?.opening_date || localToday())}"></label>
        <label>${e(this._t('openingBalance'))}
          <input name="opening_balance" type="number" step="0.01" required value="${e(row?.opening_balance ?? 0)}"></label>
        ${row ? `<label class="wide">${e(this._t('accountId'))}<input readonly value="${e(row.id)}"></label>` : ''}
        <label class="wide check"><input name="make_default" type="checkbox" ${!this._data?.accounts?.length || row?.id === this._data?.default_account_id ? 'checked' : ''}>
          ${e(this._t('defaultAccount'))}</label>
      </div>
      <div class="modal-actions"><button type="button" data-close>${e(this._t('cancel'))}</button>
        <button type="submit" class="primary">${e(this._t('save'))}</button></div>
    </form>`, (data) => this._request({
      type: row ? 'bill_tracker/accounts/update' : 'bill_tracker/accounts/add',
      ...(row ? { account_id: row.id } : {}),
      name: String(data.get('name') || '').trim(),
      payer_id: String(data.get('payer_id') || ''),
      account_type: typeId(String(data.get('account_type') || '').trim()),
      opening_date: String(data.get('opening_date') || ''),
      opening_balance: Number(data.get('opening_balance')),
      make_default: data.get('make_default') === 'on',
    }))
  }
  _openBalanceAdjustment(id) {
    const account = (this._data?.account_balances?.accounts || []).find(row => row.id === id)
    if (!account || account.balance == null) return
    const modal = this._modal(`<form>
      <h2>${e(this._t('adjustBalance'))} — ${e(account.name)}</h2>
      <p class="hint">${e(this._t('adjustmentHelp'))}</p>
      <div class="fields">
        <label>${e(this._t('currentBalance'))}
          <input name="balance" type="number" step="0.01" required value="${e(account.balance)}"></label>
        <label class="wide">${e(this._t('adjustmentNote'))}
          <textarea name="note" maxlength="500" rows="2"></textarea></label>
      </div>
      <p class="hint" role="status" data-adjustment-preview></p>
      <div class="modal-actions"><button type="button" data-close>${e(this._t('cancel'))}</button>
        <button type="submit" class="primary">${e(this._t('save'))}</button></div>
    </form>`, data => this._request({
      type: 'bill_tracker/accounts/adjust_balance', account_id: id,
      balance: Number(data.get('balance')), note: String(data.get('note') || ''),
    }))
    const balanceInput = modal?.querySelector('[name="balance"]')
    const preview = modal?.querySelector('[data-adjustment-preview]')
    if (!balanceInput || !preview) return
    const updatePreview = () => {
      const balance = Number(balanceInput.value)
      if (!balanceInput.value.trim() || !Number.isFinite(balance)) {
        preview.textContent = ''
        return
      }
      const cents = Math.round(balance * 100) - Math.round(account.balance * 100)
      preview.textContent = !cents ? this._t('adjustmentUnchanged') : this._t(
        cents > 0 ? 'adjustmentInPreview' : 'adjustmentOutPreview',
        { amount: this._money(Math.abs(cents) / 100) },
      )
    }
    balanceInput.addEventListener('input', updatePreview)
    updatePreview()
  }
  _openTransfer(id = null, recurring = false) {
    const accounts = this._data?.accounts || []
    if (accounts.length < 2) return
    const row = ((recurring ? this._data?.recurring_transfers : this._data?.internal_transfers) || []).find((item) => item.id === id)
    const initial = row?.from_account || this._data?.default_account_id || accounts[0].id
    const other = accounts.find((account) => account.id !== initial)?.id
    const destination = row?.to_account || other
    const options = (selected) => accounts.map((account) =>
      `<option value="${e(account.id)}" ${account.id === selected ? 'selected' : ''}>${e(account.name)}</option>`
    ).join('')
    const modal = this._modal(`<form>
      <h2>${e(this._t(recurring ? 'addRecurringTransfer' : 'transfer'))}</h2>
      <p class="hint">${e(this._t(recurring ? 'recurringTransferHelp' : 'transferHelp'))}</p>
      <div class="fields">
        <label>${e(this._t('direction'))}
          <select name="from_account" required>${options(initial)}</select>
        </label>
        <label>${e(this._t('destination'))}
          <select name="to_account" required>${options(destination)}</select></label>
        <label>${e(this._t('amount'))}<input name="amount" type="number" min="0.01" step="0.01" required value="${e(row?.amount ?? '')}"></label>
        <label>${e(this._t(recurring ? 'startDate' : 'date'))}<input name="transfer_date" type="date" ${recurring ? '' : `max="${localToday()}"`} required value="${e(row?.start_date || row?.transfer_date || localToday())}"></label>
        ${recurring ? `<label>${e(this._t('cadence'))}<select name="interval_months">${[1, 2, 3, 4, 6, 12].map(n => `<option value="${n}" ${n === (row?.interval_months || 1) ? 'selected' : ''}>${e(n === 1 ? this._t('monthly') : n === 12 ? this._t('yearly') : this._t('everyMonths', { n }))}</option>`).join('')}</select></label>
        <label>${e(this._t('endDate'))}<input name="end_date" type="date" value="${e(row?.end_date || '')}"></label>
        <label class="wide check"><input name="auto_register" type="checkbox" ${row?.auto_register ? 'checked' : ''}> ${e(this._t('autoRegister'))}</label>
        <label class="wide check"><input name="active" type="checkbox" ${row?.active !== false ? 'checked' : ''}> ${e(this._t('active'))}</label>` : ''}
        <label class="wide">${e(this._t('note'))}<textarea name="note" rows="3" maxlength="500">${e(row?.note || '')}</textarea></label>
      </div>
      <div class="modal-actions"><button type="button" data-close>${e(this._t('cancel'))}</button>
        <button type="submit" class="primary">${e(this._t('save'))}</button></div>
    </form>`, async (data) => {
      return this._request({
        type: `bill_tracker/accounts/${recurring ? 'recurring_transfer' : 'transfer'}/${row ? 'update' : 'add'}`,
        ...(row ? { [recurring ? 'rule_id' : 'transfer_id']: row.id } : {}),
        from_account: String(data.get('from_account') || ''),
        to_account: String(data.get('to_account') || ''),
        amount: Number(data.get('amount')),
        ...(recurring ? { start_date: String(data.get('transfer_date') || ''), interval_months: Number(data.get('interval_months')), end_date: String(data.get('end_date') || ''), auto_register: data.has('auto_register'), active: data.has('active') } : { transfer_date: String(data.get('transfer_date') || '') }),
        note: String(data.get('note') || ''),
      })
    })
    modal?.querySelector('[name="from_account"]')?.addEventListener('change', (event) => {
      const target = modal.querySelector('[name="to_account"]')
      if (target.value === event.currentTarget.value)
        target.value = accounts.find((account) => account.id !== event.currentTarget.value)?.id || ''
    })
  }
  _styles() {
    return `
      :host{display:block;color:var(--primary-text-color);font:inherit}*{box-sizing:border-box}
      h2{font-size:21px;margin:0 0 5px}h3{font-size:16px;margin:0 0 7px}
      p{margin:0}.header{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
      .header p,.hint{color:var(--secondary-text-color);font-size:12px;line-height:1.6}
      .account-page{display:flex;flex-direction:column;gap:16px}
      button{appearance:none;border:1px solid var(--divider-color);border-radius:9px;padding:9px 12px;font:inherit;font-weight:600;cursor:pointer;color:var(--primary-text-color);background:var(--card-background-color)}
      .primary{background:var(--primary-color);color:white;border-color:var(--primary-color)}
      .danger{color:var(--error-color,#d32f2f)}
      .actions{display:flex;gap:8px;flex-wrap:wrap}
      .account-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
      .account-card{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:12px;min-width:0}
      .account-card.combined{background:color-mix(in srgb,var(--primary-color) 8%,var(--card-background-color))}
      .account-label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:650}
      .account-label ha-icon{--mdc-icon-size:21px;color:var(--primary-color)}
      .account-balance{font-size:clamp(21px,2.3vw,29px);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      .account-card small{color:var(--secondary-text-color);font-size:12px}
      .account-breakdown{display:flex;flex-direction:column;gap:5px;font-size:11px;color:var(--secondary-text-color)}
      .history,.account-expenses{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:13px;padding:15px}
      .account-expenses{scroll-margin-top:110px}
      .history-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
      .account-card.selectable{cursor:pointer;transition:border-color .15s ease,background-color .15s ease}
      .account-card.selectable:hover,.account-card.selectable:focus-visible{border-color:var(--primary-color);outline:2px solid transparent;background:color-mix(in srgb,var(--primary-color) 6%,var(--secondary-background-color))}
      .account-card.selected{border-color:var(--primary-color);box-shadow:inset 0 0 0 1px var(--primary-color)}
      .transfer-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:16px}
      .transfer-filters label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--secondary-text-color)}
      .transfer-filters select{font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:9px;padding:9px 11px;width:100%;min-width:0}
      .transfer-row{border-top:1px solid var(--divider-color);display:grid;grid-template-columns:34px minmax(160px,1fr) auto auto;align-items:center;gap:12px;padding:13px 0}
      .transfer-row:first-of-type{border-top:0}.transfer-icon{border-radius:50%;background:color-mix(in srgb,var(--primary-color) 10%,transparent);color:var(--primary-color);width:31px;height:31px;display:grid;place-items:center}
      .transfer-icon ha-icon{--mdc-icon-size:19px}.transfer-main{display:flex;flex-direction:column;gap:5px;min-width:0}
      .transfer-main strong{font-size:13px}.transfer-main small{font-size:11px;color:var(--secondary-text-color);overflow-wrap:anywhere}
      .transfer-amount{font-size:15px;white-space:nowrap}.empty{padding:35px 15px;text-align:center;color:var(--secondary-text-color)}
      .setup{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:13px;padding:35px 20px;text-align:center;display:flex;align-items:center;flex-direction:column;gap:13px}
      .setup ha-icon{--mdc-icon-size:44px;color:var(--primary-color)}.setup p{max-width:570px;color:var(--secondary-text-color);font-size:14px;line-height:1.65}
      .modal[hidden]{display:none}.modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:16px}
      .backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55)}
      .dialog{position:relative;z-index:1;background:var(--card-background-color);border-radius:14px;width:min(650px,100%);max-height:90vh;overflow:auto;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.28)}
      .fields{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:17px}
      .fields label{display:flex;flex-direction:column;gap:7px;font-size:12px;color:var(--secondary-text-color)}
      .fields input,.fields select,.fields textarea{font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:9px;padding:9px 11px;min-height:42px;width:100%;min-width:0}
      .fields label.check{flex-direction:row;align-items:center}.fields input[type=checkbox]{width:18px;height:18px;min-height:0;flex-shrink:0}
      .fields .wide{grid-column:1/-1}.transfer-target{font-size:13px;padding:12px;border-radius:9px;background:var(--secondary-background-color);color:var(--primary-text-color)}
      .modal-actions{display:flex;gap:8px;justify-content:flex-end;margin-top:20px}
      .error{border-radius:9px;border:1px solid var(--error-color,#d32f2f);padding:13px;color:var(--error-color,#d32f2f)}
      @media(max-width:900px){.account-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.account-card.combined{grid-column:1/-1}}
      @media(max-width:700px){.account-cards{grid-template-columns:1fr}.account-card.combined{grid-column:auto}.transfer-filters{grid-template-columns:1fr}.transfer-row{grid-template-columns:32px minmax(0,1fr)}.transfer-amount,.transfer-row .actions{grid-column:2}.fields{grid-template-columns:1fr}.fields .wide{grid-column:auto}.dialog{padding:17px}.header .actions{width:100%}}
    `
  }
}
if (!customElements.get('billy-accounts')) customElements.define('billy-accounts', BillyAccounts)
