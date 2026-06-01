import { fmt, fmtMultiple, fmtPct, rateMultiple } from '../utils/format'

const colorMap = { cheap: 'var(--accent)', mid: 'var(--yellow)', expensive: 'var(--red)', neutral: 'var(--text-secondary)' }

function StatCell({ label, value, sub }) {
  return (
    <div style={{ background: 'var(--bg-card)', padding: '14px 16px' }}>
      <div style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '6px' }}>{label}</div>
      <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>{value}</div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{sub}</div>}
    </div>
  )
}

function MultipleCell({ label, desc, value, rateKey }) {
  const display = fmtMultiple(value)
  const rating = display !== '—' ? rateMultiple(rateKey, value) : 'neutral'
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '3px' }}>
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</div>
        <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{desc}</div>
      </div>
      <div style={{ fontSize: '15px', fontWeight: 500, fontFamily: 'var(--font-display)', color: colorMap[rating] }}>{display}</div>
    </div>
  )
}

export default function ValuationCard({ data }) {
  const { name, symbol, thumb, category, chains, tvl, marketCap, fdv, price, priceChange24h, annualFees, annualRevenue, multiples, fees30d, revenue30d } = data
  const up = priceChange24h >= 0

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '4px', overflow: 'hidden', animation: 'fadeUp 0.3s ease' }}>
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }`}</style>

      <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        {thumb ? <img src={thumb} alt={name} style={{ width: 36, height: 36, borderRadius: '50%', marginTop: 2 }} />
          : <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--border-bright)', marginTop: 2 }} />}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700 }}>{name}</span>
            {symbol && <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>${symbol}</span>}
          </div>
          <div style={{ marginTop: '4px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {category && <span style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '3px', padding: '1px 8px', fontSize: '11px', color: 'var(--text-secondary)' }}>{category}</span>}
            {chains?.slice(0, 3).map(c => <span key={c} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '3px', padding: '1px 8px', fontSize: '11px', color: 'var(--text-secondary)' }}>{c}</span>)}
            {chains?.length > 3 && <span style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '3px', padding: '1px 8px', fontSize: '11px', color: 'var(--text-secondary)' }}>+{chains.length - 3}</span>}
          </div>
        </div>
        {price && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 600 }}>${price.toLocaleString(undefined, { maximumFractionDigits: price < 1 ? 4 : 2 })}</div>
            <div style={{ fontSize: '12px', marginTop: '2px', color: up ? 'var(--accent)' : 'var(--red)' }}>{up ? '▲' : '▼'} {Math.abs(priceChange24h).toFixed(2)}% 24h</div>
          </div>
        )}
      </div>

      <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '14px' }}>Market Data</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border)' }}>
          <StatCell label="Market Cap" value={fmt(marketCap)} />
          <StatCell label="FDV" value={fmt(fdv)} sub={multiples.fdvToMcap ? `${multiples.fdvToMcap.toFixed(1)}x mcap` : null} />
          <StatCell label="TVL" value={fmt(tvl)} />
          <StatCell label="Annual Fees" value={fmt(annualFees)} sub={fees30d ? `${fmt(fees30d)} 30d` : null} />
          <StatCell label="Annual Revenue" value={fmt(annualRevenue)} sub={revenue30d ? `${fmt(revenue30d)} 30d` : null} />
          <StatCell label="Fee Capture" value={fmtPct(multiples.feeCapture)} sub="rev / fees" />
        </div>
      </div>

      <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '14px' }}>Valuation Multiples</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          <MultipleCell label="P/S" desc="Mkt Cap / Annual Revenue" value={multiples.pToS} rateKey="pToS" />
          <MultipleCell label="P/Fees" desc="Mkt Cap / Annual Fees" value={multiples.pToFees} rateKey="pToFees" />
          <MultipleCell label="P/TVL" desc="Mkt Cap / TVL" value={multiples.pToTvl} rateKey="pToTvl" />
          <MultipleCell label="FDV/S" desc="FDV / Annual Revenue" value={multiples.fdvToS} rateKey="fdvToS" />
          <MultipleCell label="FDV/TVL" desc="FDV / TVL" value={multiples.fdvToTvl} rateKey="fdvToTvl" />
          <MultipleCell label="FDV/Mkt Cap" desc="Dilution risk" value={multiples.fdvToMcap} rateKey="fdvToMcap" />
        </div>
      </div>

      <div style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Data: DeFiLlama · CoinGecko · fees annualized from trailing data</span>
        <a href="https://relayzero.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: 'var(--accent)', textDecoration: 'none' }}>relayzero.com</a>
      </div>
    </div>
  )
}
