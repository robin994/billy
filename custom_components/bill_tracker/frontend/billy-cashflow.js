// Shared, dependency-free liquidity chart for Overview and Lovelace.
const LIQUIDITY_TEXT = {
  en: ['Cash balance projection', 'Household accounts · end-of-month estimates', 'Total', 'Minimum', 'Threshold', 'Income', 'Expenses', 'Net transfers', 'No accounts selected or configured.'],
  tr: ['Nakit bakiyesi tahmini', 'Hane hesapları · ay sonu tahminleri', 'Toplam', 'En düşük', 'Eşik', 'Gelirler', 'Giderler', 'Net transferler', 'Seçili veya yapılandırılmış hesap yok.'],
  it: ['Proiezione liquidità', 'Conti familiari · stime di fine mese', 'Totale', 'Minimo', 'Soglia', 'Entrate', 'Uscite', 'Trasferimenti netti', 'Nessun conto selezionato o configurato.'],
  es: ['Proyección de liquidez', 'Cuentas del hogar · estimaciones de fin de mes', 'Total', 'Mínimo', 'Umbral', 'Ingresos', 'Gastos', 'Transferencias netas', 'No hay cuentas seleccionadas o configuradas.'],
  fr: ['Projection de trésorerie', 'Comptes du foyer · estimations de fin de mois', 'Total', 'Minimum', 'Seuil', 'Revenus', 'Dépenses', 'Virements nets', 'Aucun compte sélectionné ou configuré.'],
  de: ['Liquiditätsprognose', 'Haushaltskonten · Schätzung zum Monatsende', 'Gesamt', 'Minimum', 'Schwelle', 'Einnahmen', 'Ausgaben', 'Nettotransfers', 'Keine Konten ausgewählt oder eingerichtet.'],
  pt: ['Projeção de liquidez', 'Contas da família · estimativas de fim do mês', 'Total', 'Mínimo', 'Limite', 'Receitas', 'Despesas', 'Transferências líquidas', 'Nenhuma conta selecionada ou configurada.'],
}

export function liquidityText(locale) {
  return LIQUIDITY_TEXT[String(locale || 'en').toLowerCase().split(/[-_]/)[0]] || LIQUIDITY_TEXT.en
}

const liquidityEscape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const liquidityColors = ['#1976d2', '#00897b', '#e65100', '#8e24aa', '#c62828', '#607d8b', '#ad7900', '#6d4c41']

export function renderLiquidity(data, config, locale, money) {
  const [title, , totalLabel, minimum, thresholdLabel, income, expenses, transfers, empty] = liquidityText(locale)
  const months = Math.max(1, Math.min(24, Math.trunc(Number(config.months) || 12)))
  const accountIds = config.accounts
  const selected = (data?.accounts || []).filter(row => accountIds === 'all' || accountIds == null || (Array.isArray(accountIds) && accountIds.includes(row.id)))
  const series = selected.map((row, i) => ({ ...row, color: liquidityColors[i % liquidityColors.length] }))
  if (config.show_total !== false && data?.total?.projection?.length) series.unshift({ ...data.total, name: totalLabel, color: 'var(--primary-text-color, #333)', total: true })
  for (const row of series) row.points = (row.projection || []).slice(0, months)
  const visible = series.filter(row => row.points.length)
  if (!visible.length) return `<div class="liquidity-empty">${liquidityEscape(empty)}</div>`

  const threshold = config.threshold == null || config.threshold === '' ? null : Number(config.threshold)
  const hasThreshold = threshold !== null && Number.isFinite(threshold)
  const values = visible.flatMap(row => row.points.map(point => Number(point.balance)))
  if (hasThreshold) values.push(threshold)
  values.push(0)
  const low = Math.min(...values), high = Math.max(...values)
  const padding = Math.max((high - low) * .08, 1)
  const min = low - padding, max = high + padding
  const width = 620, height = 220, left = 96, right = 18, top = 14, bottom = 35
  const count = Math.max(...visible.map(row => row.points.length))
  const x = index => left + (count === 1 ? (width-left-right)/2 : index * (width-left-right)/(count-1))
  const y = value => top + (max - Number(value)) * (height-top-bottom)/(max-min)
  const monthLabel = key => {
    const [year, month] = String(key).split('-').map(Number)
    return new Intl.DateTimeFormat(locale?.replace('_', '-'), { month: 'short', year: '2-digit' }).format(new Date(year, month - 1, 1))
  }
  const grid = Array.from({ length: 5 }, (_, i) => {
    const value = min + (max-min)*i/4
    return `<line x1="${left}" x2="${width-right}" y1="${y(value)}" y2="${y(value)}" stroke="var(--divider-color,#ddd)"/><text x="${left-7}" y="${y(value)+4}" text-anchor="end">${liquidityEscape(money(value))}</text>`
  }).join('')
  const labels = visible[0].points.map((point, i) => (i === count-1 || i % Math.max(1, Math.ceil(count/6)) === 0) ? `<text x="${x(i)}" y="${height-12}" text-anchor="middle">${liquidityEscape(monthLabel(point.month))}</text>` : '').join('')
  const lines = visible.map(row => {
    const points = row.points.map((point, i) => `${x(i)},${y(point.balance)}`).join(' ')
    return `<polyline fill="none" stroke="${row.color}" stroke-width="${row.total ? 3 : 2}" stroke-linejoin="round" points="${points}"/>${row.points.map((point,i) => `<circle cx="${x(i)}" cy="${y(point.balance)}" r="3" fill="${row.color}"><title>${liquidityEscape(`${row.name} · ${monthLabel(point.month)} · ${money(point.balance)}\n${income}: ${money(point.income)} · ${expenses}: ${money(point.expenses)} · ${transfers}: ${money(point.transfers_net)}`)}</title></circle>`).join('')}`
  }).join('')
  const summaries = visible.map(row => {
    const lowest = row.points.reduce((best, point) => point.balance < best.balance ? point : best)
    return `<div class="liquidity-series"><span><i style="background:${row.color}"></i>${liquidityEscape(row.name)}</span><strong>${liquidityEscape(money(row.points.at(-1).balance))}</strong><small>${liquidityEscape(`${minimum}: ${money(lowest.balance)} · ${monthLabel(lowest.month)}`)}</small></div>`
  }).join('')
  return `<style>
    .liquidity-plot{overflow-x:auto}.liquidity-chart{width:100%;min-width:460px;display:block}.liquidity-chart text{font:11px system-ui;fill:var(--secondary-text-color,#777)}
    .liquidity-series-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;margin-top:8px}
    .liquidity-series{display:flex;flex-direction:column;gap:4px;padding:10px;border:1px solid var(--divider-color,#ddd);border-radius:8px;min-width:0;overflow-wrap:anywhere}
    .liquidity-series span,.liquidity-series small,.liquidity-empty{color:var(--secondary-text-color);font-size:12px}.liquidity-series i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
    .liquidity-empty{padding:18px;text-align:center}.liquidity-threshold{font-size:12px;color:var(--error-color,#c62828)}
    </style><div class="liquidity-plot"><svg class="liquidity-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${liquidityEscape(title)}">${grid}${labels}${hasThreshold ? `<line class="liquidity-threshold-line" x1="${left}" x2="${width-right}" y1="${y(threshold)}" y2="${y(threshold)}" stroke="var(--error-color,#c62828)" stroke-dasharray="6 4"/>` : ''}${lines}</svg></div>
    ${hasThreshold ? `<span class="liquidity-threshold">${liquidityEscape(`${thresholdLabel}: ${money(threshold)}`)}</span>` : ''}<div class="liquidity-series-list">${summaries}</div>`
}
