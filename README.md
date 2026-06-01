# Onchain Protocol Valuation Tool

A live onchain valuation tool for DeFi protocols — built for crypto-native M&A and investment analysis.

**Live data. No manual inputs. Directly sourced from DeFiLlama and CoinGecko.**

## What It Does

Search any of 3,000+ DeFi protocols and instantly see:

| Multiple | Definition |
|---|---|
| **P/S** | Market Cap / Annualized Protocol Revenue |
| **P/Fees** | Market Cap / Annualized Gross Fees |
| **P/TVL** | Market Cap / Total Value Locked |
| **FDV/S** | Fully Diluted Valuation / Revenue |
| **FDV/TVL** | Dilution-adjusted TVL multiple |
| **Fee Capture** | Revenue / Gross Fees — protocol's margin proxy |

Multiples are color-coded against benchmark ranges: green (cheap), yellow (mid), red (expensive).

## Why Onchain Data

Traditional comparable company analysis relies on Factset or PitchBook — expensive, delayed, and unavailable for most crypto-native protocols. Onchain data is:

- **Public** — no data vendor required
- **Real-time** — fees and TVL update daily
- **Standardized** — DeFiLlama normalizes across chains and protocols

## Data Sources

- **[DeFiLlama](https://defillama.com)** — TVL, protocol fees, revenue, chain breakdowns
- **[CoinGecko](https://coingecko.com)** — Market cap, FDV, price, 24h change

## Tech Stack

- React 18 + Vite
- Axios for API calls
- No external UI libraries

## Getting Started

```bash
git clone https://github.com/harithelion/onchain-valuation
cd onchain-valuation
npm install
npm run dev
```

Open `http://localhost:5173`

## Context

Built as a research tool at [Relayzero](https://relayzero.com), a crypto-native M&A advisory firm. The goal is to bring the rigor of public markets comparable analysis to onchain protocol valuation.

---

*Built by [@harithelion](https://github.com/harithelion)*
