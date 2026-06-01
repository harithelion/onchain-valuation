import axios from 'axios'

export async function fetchProtocolList() {
  const res = await axios.get('/api/defillama/protocols')
  return res.data
}

export async function fetchProtocol(slug) {
  const res = await axios.get(`/api/defillama/protocol/${slug}`)
  return res.data
}

export async function fetchProtocolFees(slug) {
  try {
    const res = await axios.get(`/api/defillama/summary/fees/${slug}?dataType=dailyFees`)
    return res.data
  } catch {
    return null
  }
}

export async function fetchProtocolRevenue(slug) {
  try {
    const res = await axios.get(`/api/defillama/summary/fees/${slug}?dataType=dailyRevenue`)
    return res.data
  } catch {
    return null
  }
}

export async function fetchCoinMarket(coinId) {
  try {
    const res = await axios.get(`/api/coingecko/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false
      }
    })
    return res.data
  } catch {
    return null
  }
}

export async function searchCoinGecko(query) {
  try {
    const res = await axios.get(`/api/coingecko/search`, {
      params: { query }
    })
    return res.data.coins || []
  } catch {
    return []
  }
}

export function annualizeFromDaily(data, days = 365) {
  if (!data || !data.length) return null
  const recent = data.slice(-days)
  return recent.reduce((sum, [, val]) => sum + (val || 0), 0)
}

export function annualizeFrom30d(data) {
  if (!data || !data.length) return null
  const recent = data.slice(-30)
  const sum30 = recent.reduce((sum, [, val]) => sum + (val || 0), 0)
  return sum30 * (365 / 30)
}
