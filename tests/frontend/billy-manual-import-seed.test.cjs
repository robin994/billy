const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const { JSDOM } = require('jsdom')

const frontend = path.join(__dirname, '../../custom_components/bill_tracker/frontend')
function source(name) {
  return fs.readFileSync(path.join(frontend, name), 'utf8')
    .replace(/^import '[^']+'\n/gm, '')
    .replace(/^import\s*\{[\s\S]*?\}\s*from\s*'[^']+'\s*/gm, '')
    .replace(/^export /gm, '')
}

function seed(t, data) {
  const dom = new JSDOM('<!doctype html><body></body>', {
    runScripts: 'outside-only', url: 'https://ha.example/billy?view=bills',
  })
  t.after(() => dom.window.close())
  dom.window.console.info = () => {}
  dom.window.eval(source('bill-tracker-i18n.js') + '\n' + source('billy-extra-i18n.js') + '\n' + source('billy-panel.js'))
  const panel = dom.window.document.createElement('billy-bills')
  panel.hass = { language: 'en', user: { id: 'test-user' }, config: { currency: 'EUR' } }
  return panel._manualImportSeed({ data })
}

test('manual import seed files a prepaid annual renewal under the invoice month', (t) => {
  const row = seed(t, { period_start: '2026-11-08', period_end: '2027-11-08', issue_date: '2026-11-10', amount: 44.27 })
  assert.equal(row.year, 2026)
  assert.equal(row.month, 11)
  assert.equal(row.period_end_year, 2027)
})

test('manual import seed keeps a prepaid quarter on its period end', (t) => {
  const row = seed(t, { period_start: '2027-04-01', period_end: '2027-06-30', issue_date: '2027-03-28' })
  assert.equal(row.year, 2027)
  assert.equal(row.month, 6)
})

test('manual import seed keeps a long postpaid period on its period end', (t) => {
  const row = seed(t, { period_start: '2026-01-01', period_end: '2026-06-30', issue_date: '2026-07-10' })
  assert.equal(row.year, 2026)
  assert.equal(row.month, 6)
})
