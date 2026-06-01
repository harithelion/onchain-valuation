import { useState, useCallback } from 'react'
import {
  fetchProtocolList,
  fetchProtocol,
  fetchProtocolFees,
  fetchProtocolRevenue,
  fetchCoinMarket,
  searchCoinGecko,
  annualizeFromDaily
} from '../api/defillama'
import { computeMultiples } from '../utils/format'

export function useProtocolData() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  const load = useCallback(async (protocol) => {
    setLoading(true)
    setError(null)
    setData(null)

    try {
      const slug = protocol.slug

      const [protocolData, feesData, revenueData] = await Promise.all([
        fetchProtocol(slug),
        fetchProtocolFees(slug),
        fetchProtocolRevenue(slug),
      ])

      const tvl = protocolData?.currentChainTvls
        ? Object.values(protocolData.currentChainTvls).reduce((a, b) => a + b, 0)
        : protocolData?.tvl || null

      let annualFees = null
      let annualRevenue = null

      if (feesData?.totalDataChart?.length) {
        annualFees = annualizeFromDaily(feesData.totalDataChart)
      } else if (feesData?.total30d) {
        annualFees = feesData.total30d * (365 / 30)
      }

      if (revenueData?.totalDataChart?.length) {
        annualRevenue = annualizeFromDaily(revenueData.totalDataChart)
      } else if (revenueData?.total30d) {
        annualRevenue = revenueData.total30d * (365 / 30)
      }

      let marketCap = null
      let fdv = null
      let price = null
      let priceChange24h = null
      let symbol = null
      let thumb = null

      const geckoId = protocolData?.gecko_id || protocol.gecko_id

      if (geckoId) {
        const coinData = await fetchCoinMarket(geckoId)
        if (coinData) {
          marketCap = coinData.market_data?.market_cap?.usd || null
          fdv = coinData.market_data?.fully_diluted_valuation?.usd || null
          price = coinData.market_data?.current_price?.usd || null
          priceChange24h = coinData.market_data?.price_change_percentage_24h || null
          symbol = coinData.symbol?.toUpperCase()
          thumb = coinData.image?.small
        }
      } else {
        const results = await searchCoinGecko(protocolData?.name || slug)
        if (results.length > 0) {
          const top = results[0]
          symbol = top.symbol?.toUpperCase()
          thumb = top.thumb
          const coinData = await fetchCoinMarket(top.id)
          if (coinData) {
            marketCap = coinData.market_data?.market_cap?.usd || null
            fdv = coinData.market_data?.fully_diluted_valuation?.usd || null
            price = coinData.market_data?.current_price?.usd || null
            priceChange24h = coinData.market_data?.price_change_percentage_24h || null
          }
        }
      }

      const multiples = computeMultiples({ marketCap, fdv, tvl, annualFees, annualRevenue })

      setData({
        name: protocolData?.name || protocol.name,
        symbol,
        thumb,
        slug,
        category: protocolData?.category || protocol.category,
        chains: protocolData?.chains || [],
        tvl,
        marketCap,
        fdv,
        price,
        priceChange24h,
        annualFees,
        annualRevenue,
        multiples,
        fees30d: feesData?.total30d || null,
        revenue30d: revenueData?.total30d || null,
      })
    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to load protocol data')
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, load }
}

export async function getProtocolList() {
  const list = await fetchProtocolList()
  return list.map(p => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    gecko_id: p.gecko_id,
    tvl: p.tvl,
    chains: p.chains,
    logo: p.logo,
  }))
}
