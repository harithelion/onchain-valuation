export const config = { runtime: 'edge' }

export default async function handler(req) {
  const url = new URL(req.url)
  const path = url.pathname.replace('/api/coingecko', '')
  const search = url.search

  const target = `https://api.coingecko.com/api/v3${path}${search}`

  const response = await fetch(target, {
    headers: { 'Accept': 'application/json' }
  })

  const data = await response.text()

  return new Response(data, {
    status: response.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }
  })
}
