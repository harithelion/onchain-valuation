export function fmt(n, decimals = 2) {
  if (n === null || n === undefined || isNaN(n)) return '—'
  const abs = Math.abs(n)
  if (abs >= 1e9) return `$${(n / 1e9).toFixed(decimals)}B`
  if (abs >= 1e6) return `$${(n / 1e6).toFixed(decimals)}M`
  if (abs >= 1e3) return `$${(n / 1e3).toFixed(decimals)}K`
  return `$${n.toFixed(decimals)}`
}

export function fmtMultiple(n) {
  if (n === null || n === undefined || isNaN(n) || !isFinite(n) || n <= 0) return '—'
  if (n > 10000) return '>10,000x'
  return `${n.toFixed(1)}x`
}

export function fmtPct(n) {
  if (n === null || n === undefined || isNaN(n)) return '—'
  return `${(n * 100).toFixed(1)}%`
}

export function fmtRaw(n, decimals = 2) {
  if (n === null || n === undefined || isNaN(n)) return '—'
  return n.toFixed(decimals)
}

export function computeMultiples({ marketCap, fdv, tvl, annualFees, annualRevenue }) {
  return {
    pToS: marketCap && annualRevenue ? marketCap / annualRevenue : null,
    pToFees: marketCap && annualFees ? marketCap / annualFees : null,
    pToTvl: marketCap && tvl ? marketCap / tvl : null,
    fdvToS: fdv && annualRevenue ? fdv / annualRevenue : null,
    fdvToTvl: fdv && tvl ? fdv / tvl : null,
    feeCapture: annualFees && annualRevenue ? annualRevenue / annualFees : null,
    fdvToMcap: fdv && marketCap ? fdv / marketCap : null,
  }
}

export function rateMultiple(key, value) {
  if (!value || value <= 0) return 'neutral'
  const thresholds = {
    pToS:     { low: 5,   high: 50 },
    pToFees:  { low: 10,  high: 100 },
    pToTvl:   { low: 0.1, high: 2 },
    fdvToS:   { low: 10,  high: 100 },
    fdvToTvl: { low: 0.2, high: 3 },
  }
  const t = thresholds[key]
  if (!t) return 'neutral'
  if (value < t.low) return 'cheap'
  if (value > t.high) return 'expensive'
  return 'mid'
}
