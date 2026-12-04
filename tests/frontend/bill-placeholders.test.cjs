const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const { JSDOM } = require('jsdom')

const frontend = path.join(__dirname, '../../custom_components/bill_tracker/frontend')
const translations = fs.readFileSync(path.join(frontend, 'billy-extra-i18n.js'), 'utf8').replace(/^export /gm, '')
function withoutImports(filename) {
  return fs.readFileSync(path.join(frontend, filename), 'utf8')
    .replace(/^import '[^']+'\n/gm, '')
    .replace(/^import\s*\{[\s\S]*?\}\s*from\s*'[^']+'\s*/gm, '')
}

function fixture(t, language = 'en') {
  const dom = new JSDOM('<!doctype html>', { runScripts: 'outside-only', url: 'https://ha.example/billy' })
  t.after(() => dom.window.close())
  dom.window.confirm = () => true
  dom.window.console.info = () => {}
  const legacyTranslations = fs.readFileSync(path.join(frontend, 'bill-tracker-i18n.js'), 'utf8').replace(/^export /gm, '')
  dom.window.eval(translations + '\n' + legacyTranslations + '\n' + fs.readFileSync(path.join(frontend, 'billy-cashflow.js'), 'utf8').replace(/^export /gm, '') + '\n' + withoutImports('billy-panel.js') + '\n' + withoutImports('billy-widgets.js') + '\n' + withoutImports('bill-tracker-card-impl.js'))
  const category = { id: 'power', name: 'Power', enabled: true, interval_months: 1, color: '#03a9f4', placeholder: { enabled: true, day: 1, amount_mode: 'last', fixed_amount: 0, start_month: '2026-10', due_day: null } }
  const expense = { id: 'provisional', category_id: 'power', category: 'Power', amount: 40, paid_year: 2026, paid_month: 10, year: 2026, month: 10, period_start_year: 2026, period_start_month: 10, period_end_year: 2026, period_end_month: 10, is_placeholder: true, paid: false, reimbursement_status: 'none', split: [] }
  const data = { categories: [category], active_categories: [category], expenses: [expense], payers: [], default_split: [], current_month_unpaid_bills: [expense] }
  const calls = []
  const hass = { language, config: { currency: 'EUR' }, callWS: async request => { calls.push(request); return request.type === 'bill_tracker/list' ? data : {} } }
  const element = tag => {
    const panel = dom.window.document.createElement(tag)
    panel._data = data
    panel._hass = hass
    panel._render()
    return panel
  }
  return { dom, data, category, expense, calls, hass, element }
}

test('type settings toggle shows schedule fields and posts all supported modes', async t => {
  const f = fixture(t)
  const panel = f.element('billy-settings')
  panel._openCategory('power')
  const form = panel.shadowRoot.querySelector('#category-form')
  const fields = form.querySelector('#placeholder-settings')
  const toggle = form.elements.placeholder_enabled
  const mode = form.elements.placeholder_amount_mode
  assert.equal(fields.style.display, 'grid')
  assert.equal(form.elements.placeholder_fixed_amount.disabled, true)
  toggle.checked = false
  toggle.dispatchEvent(new f.dom.window.Event('change'))
  assert.equal(fields.style.display, 'none')
  toggle.checked = true
  toggle.dispatchEvent(new f.dom.window.Event('change'))
  mode.value = 'fixed'
  mode.dispatchEvent(new f.dom.window.Event('change'))
  assert.equal(form.elements.placeholder_fixed_amount.disabled, false)
  form.elements.placeholder_day.value = '31'
  form.elements.placeholder_fixed_amount.value = '25.50'
  form.elements.placeholder_due_day.value = '20'
  form.elements.placeholder_start_month.value = '2026-11'
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, 'power')
  const posted = f.calls.find(row => row.type === 'bill_tracker/category/update')
  assert.deepEqual(JSON.parse(JSON.stringify(posted.placeholder)), { enabled: true, day: 31, amount_mode: 'fixed', fixed_amount: 25.5, due_day: 20, start_month: '2026-11', provider: '', contract: '' })
})

test('new types remain opt in and allow an absent due day', async t => {
  const f = fixture(t)
  const panel = f.element('billy-settings')
  panel._openCategory()
  const form = panel.shadowRoot.querySelector('#category-form')
  assert.equal(form.elements.placeholder_enabled.checked, false)
  assert.equal(form.querySelector('#placeholder-settings').style.display, 'none')
  form.elements.name.value = 'Water'
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, null)
  const posted = f.calls.find(row => row.type === 'bill_tracker/category/add')
  assert.equal(posted.placeholder.enabled, false)
  assert.equal(posted.placeholder.due_day, null)
})

function categoryAllocations(f) {
  f.data.payers = [
    { id: 'a', name: 'A', enabled: true },
    { id: 'b', name: 'B', enabled: true },
  ]
  f.data.default_split = [{ payer_id: 'a', percentage: 80 }, { payer_id: 'b', percentage: 20 }]
  f.data.equal_split = [{ payer_id: 'a', percentage: 50 }, { payer_id: 'b', percentage: 50 }]
  f.category.default_split = []
  f.category.effective_default_split = f.data.equal_split
  const water = { ...f.category, id: 'water', name: 'Water', default_payer_id: 'b',
    default_split: [{ payer_id: 'b', percentage: 100 }],
    effective_default_split: [{ payer_id: 'b', percentage: 100 }] }
  f.data.categories.push(water)
  f.data.active_categories.push(water)
  f.data.houses = [{ id: 'home', name: 'Home' }]
  f.data.default_house_id = 'home'
  f.data.recurring_expenses = []
}

function splitValues(form, selector) {
  return Array.from(form.querySelectorAll(selector), input => [input.dataset.payer, Number(input.value)])
}

test('issue #29: category editor defaults to equal shares, saves custom shares and resets them', async t => {
  const f = fixture(t)
  categoryAllocations(f)
  const panel = f.element('billy-settings')
  panel._openCategory('power')
  let form = panel.shadowRoot.querySelector('#category-form')
  assert.deepEqual(splitValues(form, '.category-split-input'), [['a', 50], ['b', 50]])
  const toggle = form.elements.custom_split
  assert.equal(toggle.checked, false)
  toggle.checked = true
  toggle.dispatchEvent(new f.dom.window.Event('change'))
  const [a, b] = form.querySelectorAll('.category-split-input')
  assert.equal(a.disabled, false)
  a.value = '100'; b.value = '0'
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, 'power')
  const sent = f.calls.find(row => row.type === 'bill_tracker/category/update')
  assert.deepEqual(JSON.parse(JSON.stringify(sent.default_split)), [
    { payer_id: 'a', percentage: 100 }, { payer_id: 'b', percentage: 0 },
  ])
  panel._openCategory('water')
  form = panel.shadowRoot.querySelector('#category-form')
  assert.deepEqual(splitValues(form, '.category-split-input'), [['a', 0], ['b', 100]])
  form.elements.custom_split.checked = false
  form.elements.custom_split.dispatchEvent(new f.dom.window.Event('change'))
  assert.deepEqual(splitValues(form, '.category-split-input'), [['a', 50], ['b', 50]])
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, 'water')
  assert.deepEqual(JSON.parse(JSON.stringify(f.calls.filter(row => row.type === 'bill_tracker/category/update').at(-1).default_split)), [])
})

test('issue #29: bills and recurring expenses inherit category allocation and allow manual overrides', async t => {
  const f = fixture(t)
  categoryAllocations(f)
  const bills = f.element('billy-bills')
  bills._load = async () => {}
  bills._openBill()
  const billForm = bills.shadowRoot.querySelector('#bill-form')
  assert.deepEqual(splitValues(billForm, '.split-input'), [['a', 50], ['b', 50]])
  billForm.elements.category_id.value = 'water'
  billForm.elements.category_id.dispatchEvent(new f.dom.window.Event('change'))
  assert.deepEqual(splitValues(billForm, '.split-input'), [['a', 0], ['b', 100]])
  assert.equal(billForm.elements.payer_id.value, 'b')
  billForm.querySelector('[data-payer="a"]').value = '25'
  billForm.querySelector('[data-payer="b"]').value = '75'
  billForm.elements.amount.value = '100'
  await bills._submitBill({ preventDefault() {}, currentTarget: billForm }, () => {})
  const bill = f.calls.find(row => row.type === 'bill_tracker/add')
  assert.deepEqual(JSON.parse(JSON.stringify(bill.split)), [
    { payer_id: 'a', percentage: 25 }, { payer_id: 'b', percentage: 75 },
  ])
  const recurring = f.element('billy-recurring')
  recurring._load = async () => {}
  recurring._openRecurring()
  const form = recurring.shadowRoot.querySelector('#recurring-form')
  assert.deepEqual(splitValues(form, '.recurring-split-input'), [['a', 50], ['b', 50]])
  form.elements.category_id.value = 'water'
  form.elements.category_id.dispatchEvent(new f.dom.window.Event('change'))
  assert.deepEqual(splitValues(form, '.recurring-split-input'), [['a', 0], ['b', 100]])
  assert.equal(form.elements.payer_id.value, 'b')
  form.elements.name.value = 'Water service'
  form.elements.amount.value = '25'
  await recurring._saveRecurring({ preventDefault() {}, currentTarget: form }, null, () => {})
  const rule = f.calls.find(row => row.type === 'bill_tracker/recurring/add')
  assert.equal(rule.category_id, 'water')
  assert.deepEqual(JSON.parse(JSON.stringify(rule.split)), [{ payer_id: 'b', percentage: 100 }])
})

test('v0.17.1: bill types configure independent automatic bills for two houses', async t => {
  const f = fixture(t)
  f.data.houses = [{ id: 'home-a', name: 'Main house' }, { id: 'home-b', name: 'Holiday house' }]
  f.data.default_house_id = 'home-a'
  f.category.placeholder.house_id = 'home-a'
  const settings = f.element('billy-settings')
  settings._openCategory('power')
  const form = settings.shadowRoot.getElementById('category-form')
  const second = form.querySelector('[data-house-schedule="home-b"]')
  assert.ok(second, 'second house should have its own automatic bill fields')
  const enabled = second.querySelector('[name="house_enabled"]')
  enabled.checked = true
  enabled.dispatchEvent(new f.dom.window.Event('change', { bubbles: true }))
  assert.equal(second.querySelector('.house-schedule-settings').style.display, 'grid')
  second.querySelector('[name="house_start_month"]').value = '2026-11'
  second.querySelector('[name="house_amount_mode"]').value = 'fixed'
  second.querySelector('[name="house_fixed_amount"]').value = '90'
  second.querySelector('[name="house_provider"]').value = 'Holiday power provider'
  await settings._saveCategory({ preventDefault() {}, currentTarget: form }, 'power', 'home-a')
  const sent = f.calls.find(item => item.type === 'bill_tracker/category/update')
  assert.ok(sent.house_placeholders)
  assert.equal(sent.house_placeholders['home-a'].enabled, true)
  assert.equal(sent.house_placeholders['home-b'].enabled, true)
  assert.equal(sent.house_placeholders['home-b'].fixed_amount, 90)
  assert.equal(sent.house_placeholders['home-b'].provider, 'Holiday power provider')
})

test('issue #17 follow-up: bill type save keeps the form open after a server validation error', async t => {
  const f = fixture(t)
  f.data.houses = [{ id: 'house-default', name: 'Home' }]
  f.data.default_house_id = 'house-default'
  const panel = f.element('billy-settings')
  panel._openCategory('power')
  const form = panel.shadowRoot.getElementById('category-form')
  const modal = panel.shadowRoot.getElementById('modal')
  form.elements.placeholder_provider.value = 'Local utility'
  form.elements.placeholder_contract.value = 'New contract'
  f.hass.callWS = async () => { throw new Error("not a valid option at 'placeholder.contract'") }
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, 'power', 'house-default')
  assert.equal(modal.hidden, false)
  assert.equal(panel.shadowRoot.getElementById('category-form'), form)
  assert.equal(form.elements.placeholder_provider.value, 'Local utility')
  assert.equal(form.elements.placeholder_contract.value, 'New contract')
  assert.match(form.querySelector('[data-category-save-error]').textContent, /placeholder\.contract/)
  assert.equal(form.querySelector('[type="submit"]').disabled, false)
  f.hass.callWS = async request => {
    f.calls.push(request)
    return request.type === 'bill_tracker/list' ? f.data : {}
  }
  await panel._saveCategory({ preventDefault() {}, currentTarget: form }, 'power', 'house-default')
  const sent = f.calls.find(request => request.type === 'bill_tracker/category/update')
  assert.equal(sent.placeholder.provider, 'Local utility')
  assert.equal(sent.placeholder.contract, 'New contract')
  assert.equal(sent.house_placeholders['house-default'].provider, 'Local utility')
  assert.equal(modal.hidden, true)
})

test('checking a provisional bill opens amount confirmation before paying it', async t => {
  const f = fixture(t)
  const bills = f.element('billy-bills')
  bills._load = async () => {}
  bills._subscribe = () => {}
  f.dom.window.document.body.append(bills)
  assert.match(bills._rowsHtml(), /Provisional bill/)
  const input = bills.shadowRoot.querySelector('[data-paid-id]')
  input.checked = true
  await bills._setPaid(input)
  assert.equal(input.checked, false)
  assert.equal(f.calls.length, 0)
  const form = bills.shadowRoot.querySelector('#bill-form')
  assert.equal(form.elements.paid.checked, true)
  assert.equal(bills.shadowRoot.activeElement, form.elements.amount)
  form.elements.amount.value = '67.50'
  await bills._submitBill({ preventDefault() {}, currentTarget: form }, () => {})
  const update = f.calls.find(row => row.type === 'bill_tracker/update')
  assert.equal(update.expense_id, 'provisional')
  assert.equal(update.amount, 67.5)
  assert.equal(update.paid, true)
})

test('ordinary bills retain the immediate payment toggle', async t => {
  const f = fixture(t)
  f.expense.is_placeholder = false
  const bills = f.element('billy-bills')
  const input = bills.shadowRoot.querySelector('[data-paid-id]')
  input.checked = true
  await bills._setPaid(input)
  assert.equal(f.calls[0].type, 'bill_tracker/set_paid')
})

test('bill editor lets users choose the account for a payment without changing its payer', async t => {
  const f = fixture(t)
  f.data.accounts = [
    { id: 'bank', name: 'Family bank', account_type: 'checking' },
    { id: 'cash', name: 'Cash', account_type: 'cash' },
  ]
  f.data.default_account_id = 'bank'
  f.expense.account_id = 'cash'
  const bills = f.element('billy-bills')
  bills._load = async () => {}
  bills._openBill(f.expense.id)
  const form = bills.shadowRoot.querySelector('#bill-form')
  assert.equal(form.elements.account_id.value, 'cash')
  form.elements.account_id.value = 'bank'
  await bills._submitBill({ preventDefault() {}, currentTarget: form }, () => {})
  const payload = f.calls.find(row => row.type === 'bill_tracker/update')
  assert.ok(payload)
  assert.equal(payload.account_id, 'bank')
  assert.equal(payload.expense_id, f.expense.id)
})

test('archived bill PDF opens an inline viewer and revokes the temporary URL on close', async t => {
  const f = fixture(t, 'it')
  f.expense.document_path = 'billy/documents/2026/10/bill.pdf'
  const urls = []
  f.dom.window.URL.createObjectURL = () => 'blob:https://ha.example/pdf'
  f.dom.window.URL.revokeObjectURL = value => urls.push(value)
  f.hass.callWS = async msg => {
    f.calls.push(msg)
    if (msg.type === 'bill_tracker/document/read') return {
      mime_type: 'application/pdf',
      filename: 'bill.pdf',
      content_base64: Buffer.from('%PDF-1.4\nhello').toString('base64'),
    }
    return {}
  }
  const bills = f.element('billy-bills')
  assert.match(bills.shadowRoot.textContent, /Visualizza PDF/)
  await bills._openArchivedDocument(f.expense.id)
  const viewer = bills.shadowRoot.querySelector('#bill-pdf-modal')
  assert.equal(viewer.hidden, false)
  assert.equal(viewer.querySelector('iframe').src, 'blob:https://ha.example/pdf')
  viewer.querySelector('button[data-close-pdf]').click()
  assert.equal(viewer.hidden, true)
  assert.deepEqual(urls, ['blob:https://ha.example/pdf'])
  assert.deepEqual(f.calls.map(msg => msg.type), ['bill_tracker/document/read'])
})

test('editing a bill asks confirmation before PDF upload, replacement and removal', async t => {
  const f = fixture(t, 'it')
  f.expense.is_placeholder = false
  const bytes = Uint8Array.from(Buffer.from('%PDF-1.4\n' + 'X'.repeat(210000)))
  let allowed = false
  const prompts = []
  f.dom.window.confirm = message => { prompts.push(message); return allowed }
  f.hass.callWS = async msg => {
    f.calls.push(msg)
    if (msg.type === 'bill_tracker/document/upload') {
      if (msg.chunk_index === msg.total_chunks - 1) {
        return { complete: true, bill: {
          ...f.expense, document_path: 'billy/documents/2026/10/new.pdf',
          document_sha256: 'checksum', document_url: '', document_error: null,
        }}
      }
      return { complete: false }
    }
    if (msg.type === 'bill_tracker/document/delete') {
      return { ...f.expense, document_path: null, document_url: '', document_error: null }
    }
    return {}
  }
  const bills = f.element('billy-bills')
  bills._openBill(f.expense.id)
  const card = bills.shadowRoot.querySelector('#bill-modal-card')
  assert.ok(card.querySelector('#bill-pdf-file'))
  assert.ok(card.querySelector('[data-pdf-upload]'))
  const file = { name: 'bill.pdf', type: 'application/pdf', size: bytes.length,
    async arrayBuffer() { return bytes.buffer } }
  Object.defineProperty(card.querySelector('#bill-pdf-file'), 'files', {
    configurable: true, value: [file],
  })
  await bills._uploadBillDocument(f.expense.id, card)
  assert.equal(f.calls.length, 0)
  assert.match(prompts[0], /Confermi il caricamento/)

  allowed = true
  await bills._uploadBillDocument(f.expense.id, card)
  const pieces = f.calls.filter(msg => msg.type === 'bill_tracker/document/upload')
  assert.equal(pieces.length, 2)
  assert.equal(pieces[0].total_size, bytes.length)
  assert.equal(Buffer.concat(pieces.map(part => Buffer.from(part.content_base64, 'base64'))).length, bytes.length)
  assert.ok(bills.shadowRoot.querySelector('[data-open-document]'))
  assert.ok(card.querySelector('[data-pdf-remove]'))
  assert.match(card.textContent, /PDF salvato/)

  allowed = false
  await bills._removeBillDocument(f.expense.id, card)
  assert.equal(f.calls.filter(msg => msg.type === 'bill_tracker/document/delete').length, 0)
  assert.match(prompts.at(-1), /eliminazione definitiva/)
  allowed = true
  await bills._removeBillDocument(f.expense.id, card)
  assert.equal(f.calls.filter(msg => msg.type === 'bill_tracker/document/delete').length, 1)
  assert.equal(f.expense.document_path, null)
  assert.match(card.textContent, /Nessun PDF allegato/)
})

test('PDF updates do not close the bill editor before unsaved fields are handled', t => {
  const f = fixture(t)
  const bills = f.element('billy-bills')
  let reloads = 0
  bills._load = async () => { reloads++ }
  bills._openBill(f.expense.id)
  const form = bills.shadowRoot.querySelector('#bill-form')
  form.elements.note.value = 'Unsaved note'
  bills._reloadWhenEditorClosed()
  assert.equal(reloads, 0)
  assert.equal(form.elements.note.value, 'Unsaved note')
  assert.equal(bills._pendingReload, true)
  bills.shadowRoot.querySelector('#bill-cancel').click()
  assert.equal(reloads, 1)
  assert.equal(bills._pendingReload, false)
})

test('compact bill card opens the same amount confirmation before paying a provisional bill', async t => {
  const f = fixture(t, 'it')
  const card = f.element('bill-tracker-card-impl')
  const input = f.dom.window.document.createElement('input')
  input.type = 'checkbox'
  input.dataset.id = f.expense.id
  input.checked = true
  await card._togglePaid(input)
  assert.equal(f.calls.length, 0)
  assert.equal(input.checked, false)
  assert.equal(card.shadowRoot.getElementById('paid-status').checked, true)
  assert.equal(card.shadowRoot.getElementById('amount').value, '40')
  assert.equal(card._t('placeholderBill'), 'Bolletta provvisoria — conferma l’importo')
})

test('issue #29: legacy Lovelace editor applies category allocation on selection', t => {
  const f = fixture(t)
  categoryAllocations(f)
  const card = f.element('bill-tracker-card-impl')
  card._formOpen = true
  card._render()
  const form = card.shadowRoot.getElementById('expense-form')
  assert.deepEqual(splitValues(form, '.split-input'), [['a', 50], ['b', 50]])
  const category = card.shadowRoot.getElementById('category')
  category.value = 'water'
  category.dispatchEvent(new f.dom.window.Event('change'))
  assert.deepEqual(splitValues(form, '.split-input'), [['a', 0], ['b', 100]])
  assert.equal(card.shadowRoot.getElementById('payer').value, 'b')
})

test('overview shows a provisional bill with no due date', t => {
  const f = fixture(t)
  const dashboard = f.element('billy-dashboard')
  assert.match(dashboard._dueThisMonth(), /Power/)
  assert.match(dashboard._dueThisMonth(), /Provisional bill/)
})

test('overview uses the shared household liquidity chart', t => {
  const f = fixture(t, 'it')
  const projection = [{ month: '2026-10', balance: 100, income: 200, expenses: 300, transfers_net: 0 }]
  f.data.liquidity = { configured: true, total: { projection }, accounts: [{ id: 'bank', name: 'Banca', projection }] }
  const dashboard = f.element('billy-dashboard')
  const chart = dashboard.shadowRoot.querySelector('.liquidity-chart')
  assert.ok(chart)
  assert.equal(chart.getAttribute('aria-label'), 'Proiezione liquidità')
  assert.equal(chart.querySelectorAll('polyline').length, 2)
  assert.match(dashboard.shadowRoot.querySelector('.liquidity-series-list').textContent, /Totale.*Banca/)
})

test('Upcoming month filter includes overdue, undated and zero entries without collapsing equal invoices', t => {
  const f = fixture(t)
  f.data.current_month_unpaid_bills.push({ ...f.expense, id: 'other', amount: 0, due_date: '2026-10-01' })
  f.data.current_month_unpaid_bills.push({ ...f.expense, id: 'equal' })
  f.data.upcoming = [{ amount: 999, key: '2099-01', source: 'bill_forecast' }]
  const card = f.element('billy-upcoming-card')
  card.setConfig({ filter: 'unpaid_this_month', limit: 8 })
  const items = card._items()
  assert.equal(items.length, 3)
  assert.equal(items[0].amount, 40)
  assert.equal(items[2].amount, 0)
  assert.match(card.shadowRoot.innerHTML, /Unpaid this month/)
  const filter = card.shadowRoot.querySelector('[data-upcoming-filter]')
  filter.value = 'all'
  filter.dispatchEvent(new f.dom.window.Event('change'))
  assert.equal(card._config.filter, 'all')
})

for (const [language, label] of Object.entries({ en: 'Unpaid this month', it: 'Da pagare questo mese', es: 'Pendientes este mes', fr: 'Impayées ce mois-ci', de: 'Diesen Monat offen', pt: 'Por pagar este mês' })) {
  test(`placeholder controls and Upcoming filter are translated in ${language}`, t => {
    const f = fixture(t, language)
    const card = f.element('billy-upcoming-card')
    card.setConfig({ filter: 'unpaid_this_month' })
    assert.match(card.shadowRoot.innerHTML, new RegExp(label))
    const settings = f.element('billy-settings')
    settings._openCategory('power')
    assert.doesNotMatch(settings.shadowRoot.querySelector('#category-form').textContent, /placeholderDay|autoPlaceholder/)
  })
}
