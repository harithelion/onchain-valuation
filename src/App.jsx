import { useState, useEffect } from 'react'
import ProtocolSearch from './components/ProtocolSearch'
import ValuationCard from './components/ValuationCard'
import CompsTable from './components/CompsTable'
import { useProtocolData, getProtocolList } from './hooks/useProtocolData'

const FEATURED = ['uniswap', 'aave', 'curve-dex', 'makerdao', 'lido', 'compound', 'gmx', 'hyperliquid']
const MAX_COMPS = 10

export default function App() {
  const [protocols, setProtocols] = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [comps, setComps] = useState([])
  const { data, loading, error, load } = useProtocolData()

  useEffect(() => {
    getProtocolList()
      .then(list => setProtocols(list))
      .catch(console.error)
      .finally(() => setListLoading(false))
  }, [])

  function handleSelect(protocol) {
    load(protocol)
  }

  function addToComps(d) {
    if (!d) return
    setComps(prev => {
      if (prev.find(p => p.slug === d.slug)) return prev
      if (prev.length >= MAX_COMPS) return [...prev.slice(1), d]
      return [...prev, d]
    })
  }

  useEffect(() => {
    if (data) addToComps(data)
  }, [data])

  function removeFromComps(slug) {
    setComps(prev => prev.filter(p => p.slug !== slug))
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ padding: '20px 32px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '16px', letterSpacing: '-0.01em' }}>RELAYZERO</span>
          <span style={{ color: 'var(--border-bright)', fontSize: '12px' }}>/</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', letterSpacing: '0.05em' }}>protocol valuations</span>
        </div>
        <a href="https://relayzero.com" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '12px', color: 'var(--text-tertiary)', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          relayzero.com ↗
        </a>
      </nav>

      <main style={{ flex: 1, maxWidth: '960px', width: '100%', margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 800, lineHeight: 1.1, marginBottom: '12px', letterSpacing: '-0.02em' }}>
            Onchain Protocol<br />
            <span style={{ color: 'var(--accent)' }}>Valuation Tool</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, maxWidth: '520px' }}>
            Live P/S, P/Fees, P/TVL, and FDV multiples for DeFi protocols — sourced directly from DeFiLlama and CoinGecko.
            Built for crypto-native M&amp;A analysis.
          </p>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <ProtocolSearch protocols={protocols} onSelect={handleSelect} loading={listLoading} />
        </div>

        {!data && !loading && (
          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '12px' }}>Quick Access</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {protocols.filter(p => FEATURED.includes(p.slug)).map(p => (
                <button key={p.slug} onClick={() => handleSelect(p)}
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '3px', padding: '6px 14px', color: 'var(--text-secondary)', fontSize: '12px', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'var(--font-mono)', letterSpacing: '0.03em' }}
                  onMouseEnter={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.color = 'var(--accent)' }}
                  onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-secondary)' }}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-tertiary)' }}>
            <div style={{ fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Fetching onchain data...</div>
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '6px' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite` }} />
              ))}
            </div>
            <style>{`@keyframes pulse { 0%,100% { opacity:0.2; transform:scale(0.8) } 50% { opacity:1; transform:scale(1) } }`}</style>
          </div>
        )}

        {error && (
          <div style={{ padding: '20px', background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: '4px', color: 'var(--red)', fontSize: '13px' }}>
            Error: {error}
          </div>
        )}

        {data && !loading && <ValuationCard data={data} />}

        {comps.length > 0 && (
          <CompsTable
            protocols={comps}
            activeSlug={data?.slug}
            onRemove={removeFromComps}
          />
        )}

        {!data && !loading && comps.length === 0 && (
          <div style={{ marginTop: '48px', padding: '20px 24px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '4px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '12px' }}>Methodology</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                ['P/S', 'Market Cap / Annualized Protocol Revenue. Revenue = fees retained by protocol treasury/token holders.'],
                ['P/Fees', 'Market Cap / Annualized Gross Fees. Gross fees include LP revenue distributed to liquidity providers.'],
                ['P/TVL', 'Market Cap / Total Value Locked. Applicable to lending, DEX, and yield protocols.'],
                ['FDV/TVL', 'Fully Diluted Valuation / TVL. Captures dilution risk from unlocked token supply.'],
              ].map(([label, desc]) => (
                <div key={label}>
                  <div style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '4px', fontWeight: 500 }}>{label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer style={{ padding: '24px 32px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Built by <a href="https://github.com/harithelion" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>@harithelion</a> · Relayzero</span>
        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Data: DeFiLlama · CoinGecko</span>
      </footer>
    </div>
  )
}
