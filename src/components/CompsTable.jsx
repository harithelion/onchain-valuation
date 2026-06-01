import { fmt, fmtMultiple, fmtPct, rateMultiple } from '../utils/format'

const colorMap = { cheap: 'var(--accent)', mid: 'var(--yellow)', expensive: 'var(--red)', neutral: 'var(--text-secondary)' }

const COLS = [
  { key: 'name',          label: 'Protocol',      format: null },
  { key: 'marketCap',     label: 'Mkt Cap',       format: fmt },
  { key: 'fdv',           label: 'FDV',           format: fmt },
  { key: 'tvl',           label: 'TVL',           format: fmt },
  { key: 'annualRevenue', label: 'Ann. Revenue',  format: fmt },
  { key: 'annualFees',    label: 'Ann. Fees',     format: fmt },
  { key: 'pToS',          label: 'P/S',           format: fmtMultiple, rate: true },
  { key: 'pToFees',       label: 'P/Fees',        format: fmtMultiple, rate: true },
  { key: 'pToTvl',        label: 'P/TVL',         format: fmtMultiple, rate: true },
  { key: 'fdvToS',        label: 'FDV/S',         format: fmtMultiple, rate: true },
  { key: 'fdvToTvl',      label: 'FDV/TVL',       format: fmtMultiple, rate: true },
  { key: 'feeCapture',    label: 'Fee Capture',   format: fmtPct },
]

function getVal(row, key) {
  if (key === 'name') return row.name
  const multKeys = ['pToS','pToFees','pToTvl','fdvToS','fdvToTvl','feeCapture']
  if (multKeys.includes(key)) return row.multiples?.[key]
  return row[key]
}

export default function CompsTable({ protocols, activeSlug, onRemove }) {
  if (!protocols || protocols.length === 0) return null

  return (
    <div style={{ marginTop: '12px', animation: 'fadeUp 0.3s ease' }}>
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }`}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
          Comps Table — {protocols.length} protocol{protocols.length > 1 ? 's' : ''}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>scroll →</div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
          <thead>
            <tr style={{ background: 'var(--bg-elevated)' }}>
              {COLS.map(col => (
                <th key={col.key} style={{
                  padding: '10px 14px', textAlign: col.key === 'name' ? 'left' : 'right',
                  fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: 'var(--text-tertiary)', fontWeight: 500, whiteSpace: 'nowrap',
                  borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)',
                }}>
                  {col.label}
                </th>
              ))}
              <th style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', width: '32px' }} />
            </tr>
          </thead>
          <tbody>
            {protocols.map((row, i) => {
              const isActive = row.slug === activeSlug
              return (
                <tr key={row.slug} style={{
                  background: isActive ? 'var(--accent-dim)' : i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-elevated)',
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.15s',
                }}>
                  {COLS.map(col => {
                    const val = getVal(row, col.key)
                    let display, color

                    if (col.key === 'name') {
                      display = (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {row.thumb && <img src={row.thumb} alt="" style={{ width: 16, height: 16, borderRadius: '50%' }} />}
                          <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)', fontWeight: isActive ? 600 : 400 }}>{row.name}</span>
                          {row.symbol && <span style={{ color: 'var(--text-tertiary)', fontSize: '10px' }}>${row.symbol}</span>}
                        </div>
                      )
                      color = null
                    } else if (col.rate && val !== null && val !== undefined) {
                      const rating = rateMultiple(col.key, val)
                      color = colorMap[rating]
                      display = col.format(val)
                    } else {
                      display = col.format ? col.format(val) : val
                      color = 'var(--text-primary)'
                    }

                    return (
                      <td key={col.key} style={{
                        padding: '10px 14px', textAlign: col.key === 'name' ? 'left' : 'right',
                        fontSize: '13px', color: color || 'var(--text-primary)',
                        whiteSpace: 'nowrap', borderRight: '1px solid var(--border)',
                        fontWeight: col.rate ? 500 : 400,
                      }}>
                        {display}
                      </td>
                    )
                  })}
                  <td style={{ padding: '10px 14px', textAlign: 'center' }}>
                    <button onClick={() => onRemove(row.slug)} style={{
                      background: 'none', border: 'none', color: 'var(--text-tertiary)',
                      cursor: 'pointer', fontSize: '14px', lineHeight: 1, padding: '2px 4px',
                      borderRadius: '3px', transition: 'color 0.15s',
                    }}
                      onMouseEnter={e => e.target.style.color = 'var(--red)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-tertiary)'}>
                      ×
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text-tertiary)' }}>
        Color: <span style={{ color: 'var(--accent)' }}>■</span> cheap &nbsp;
        <span style={{ color: 'var(--yellow)' }}>■</span> mid &nbsp;
        <span style={{ color: 'var(--red)' }}>■</span> expensive &nbsp;— relative to benchmark ranges
      </div>
    </div>
  )
}
