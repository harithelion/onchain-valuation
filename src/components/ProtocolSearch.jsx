import { useState, useEffect, useRef } from 'react'

const S = {
  wrapper: { position: 'relative', width: '100%' },
  inputRow: {
    display: 'flex', alignItems: 'center', gap: '12px',
    background: 'var(--bg-elevated)', border: '1px solid var(--border-bright)',
    borderRadius: '4px', padding: '0 16px', transition: 'border-color 0.15s',
  },
  inputRowFocused: { borderColor: 'var(--accent)' },
  label: {
    color: 'var(--accent)', fontSize: '11px', letterSpacing: '0.1em',
    textTransform: 'uppercase', whiteSpace: 'nowrap', fontWeight: 500,
  },
  input: {
    flex: 1, background: 'transparent', border: 'none', outline: 'none',
    color: 'var(--text-primary)', fontSize: '15px', fontFamily: 'var(--font-mono)',
    padding: '16px 0', caretColor: 'var(--accent)',
  },
  count: { color: 'var(--text-tertiary)', fontSize: '11px', whiteSpace: 'nowrap' },
  dropdown: {
    position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
    background: 'var(--bg-card)', border: '1px solid var(--border-bright)',
    borderRadius: '4px', zIndex: 100, maxHeight: '320px', overflowY: 'auto',
  },
  item: {
    display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px',
    cursor: 'pointer', borderBottom: '1px solid var(--border)', transition: 'background 0.1s',
  },
  itemActive: { background: 'var(--accent-dim)' },
  logo: { width: '20px', height: '20px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 },
  logoPlaceholder: { width: '20px', height: '20px', borderRadius: '50%', background: 'var(--border-bright)', flexShrink: 0 },
  itemName: { flex: 1, color: 'var(--text-primary)', fontSize: '13px' },
  itemCategory: { color: 'var(--text-tertiary)', fontSize: '11px', letterSpacing: '0.05em' },
  noResults: { padding: '20px 16px', color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center' },
}

export default function ProtocolSearch({ protocols, onSelect, loading }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const dropdownRef = useRef(null)

  const filtered = query.length < 2 ? [] : protocols
    .filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.slug.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 30)

  const showDropdown = focused && query.length >= 2

  useEffect(() => { setActiveIdx(0) }, [query])

  function handleKey(e) {
    if (!showDropdown) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, filtered.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && filtered[activeIdx]) select(filtered[activeIdx])
    else if (e.key === 'Escape') setFocused(false)
  }

  function select(protocol) {
    setQuery(protocol.name)
    setFocused(false)
    onSelect(protocol)
  }

  useEffect(() => {
    if (dropdownRef.current) {
      const items = dropdownRef.current.querySelectorAll('[data-item]')
      if (items[activeIdx]) items[activeIdx].scrollIntoView({ block: 'nearest' })
    }
  }, [activeIdx])

  return (
    <div style={S.wrapper}>
      <div style={{ ...S.inputRow, ...(focused ? S.inputRowFocused : {}) }}>
        <span style={S.label}>Protocol</span>
        <input
          style={S.input}
          value={query}
          placeholder={loading ? 'Loading protocols...' : 'Search 3,000+ protocols...'}
          disabled={loading}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
        />
        {query.length >= 2 && <span style={S.count}>{filtered.length} results</span>}
      </div>
      {showDropdown && (
        <div style={S.dropdown} ref={dropdownRef}>
          {filtered.length === 0
            ? <div style={S.noResults}>No protocols found</div>
            : filtered.map((p, i) => (
              <div key={p.slug} data-item style={{ ...S.item, ...(i === activeIdx ? S.itemActive : {}) }}
                onMouseEnter={() => setActiveIdx(i)} onMouseDown={() => select(p)}>
                {p.logo
                  ? <img src={p.logo} alt="" style={S.logo} onError={e => e.target.style.display = 'none'} />
                  : <div style={S.logoPlaceholder} />}
                <span style={S.itemName}>{p.name}</span>
                <span style={S.itemCategory}>{p.category}</span>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
