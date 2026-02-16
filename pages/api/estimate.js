export default function handler(req, res){
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { pickup = '', drop = '', vehicle = 'sedan' } = req.body || {}

  // simple deterministic pseudo-distance based on input strings
  function strHash(s){
    let h = 0
    for (let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i)) & 0xffffffff
    return Math.abs(h)
  }

  const h1 = strHash(pickup || '')
  const h2 = strHash(drop || '')
  let distance = Math.abs(h1 - h2) % 5000 // some number
  distance = Math.max(1, (distance % 2000) / 10) // 0.1 km resolution, cap

  // base rates per vehicle (₹ per km)
  const rates = { sedan: 18, suv: 28, tempo: 16 }
  const rate = rates[vehicle] || 20
  const fare = distance * rate + 50 // base booking fee

  return res.status(200).json({ distance, fare, rate })
}
