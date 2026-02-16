import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const data = req.body || {}
  const file = path.join(process.cwd(), 'data', 'bookings.json')

  try {
    let arr = []
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, 'utf8')
      arr = JSON.parse(raw || '[]')
    } else {
      // ensure directory exists
      fs.mkdirSync(path.join(process.cwd(), 'data'), { recursive: true })
    }

    const entry = { id: Date.now(), receivedAt: new Date().toISOString(), data }
    arr.push(entry)
    fs.writeFileSync(file, JSON.stringify(arr, null, 2), 'utf8')

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('booking save error', err)
    return res.status(500).json({ error: 'Failed to save booking' })
  }
}
