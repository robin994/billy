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

function panelWith(t, imports) {
  const dom = new JSDOM('<!doctype html><body></body>', {
    runScripts: 'outside-only', url: 'https://ha.example/billy?view=bills',
  })
  t.after(() => dom.window.close())
  dom.window.console.info = () => {}
  dom.window.eval(source('bill-tracker-i18n.js') + '\n' + source('billy-extra-i18n.js') + '\n' + source('billy-panel.js'))
  const panel = dom.window.document.createElement('billy-bills')
  panel._data = { categories: [], expenses: [], payers: [] }
  panel.hass = { language: 'en', user: { id: 'test-user' }, config: { currency: 'EUR' } }
  panel._imports = imports
  const box = dom.window.document.createElement('div')
  box.innerHTML = panel._pendingImportsHtml()
  return box
}

const imported = { id: 'old', status: 'imported', data: { provider: 'Gas Co', amount: 42 } }

test('a deleted imported bill can be imported again without joining the review queue', (t) => {
  const box = panelWith(t, [{ ...imported, bill_deleted: true }])

  assert.equal(box.querySelector('.review-card'), null)
  assert.equal(box.querySelector('details.deleted-imports').open, false)
  assert.equal(box.querySelector('[data-import-retry]').dataset.importRetry, 'old')
})

test('imported rows whose bill still exists are not listed', (t) => {
  assert.equal(panelWith(t, [imported]).innerHTML, '')
})

test('the deleted list sits next to the pending review queue', (t) => {
  const box = panelWith(t, [
    { id: 'new', status: 'pending', data: {} },
    { ...imported, bill_deleted: true },
  ])

  assert.ok(box.querySelector('.review-card [data-import-approve="new"]'))
  assert.ok(box.querySelector('.deleted-imports [data-import-retry="old"]'))
})
