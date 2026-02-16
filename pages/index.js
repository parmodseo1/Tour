import Head from 'next/head'
import { useState, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import VehicleCard from '../components/VehicleCard'
import ProductCard from '../components/ProductCard'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  const [pickup, setPickup] = useState('Dilshad Garden, Delhi')
  const [drop, setDrop] = useState('Connaught Place, Delhi')
  const [datetime, setDatetime] = useState('')
  const [vehicle, setVehicle] = useState('sedan')
  const [estimate, setEstimate] = useState(null)
  const [loading, setLoading] = useState(false)
  const bookingRef = useRef(null)

  const products = [
    { slug: 'sedan', title: 'Sedan', seats: 4, pricePerKm: 18, image: '' },
    { slug: 'suv', title: 'SUV', seats: 6, pricePerKm: 28, image: '' },
    { slug: 'tempo', title: 'Tempo Traveller', seats: 12, pricePerKm: 16, image: '' }
  ]

  async function getEstimate() {
    setLoading(true)
    const res = await fetch('/api/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pickup, drop, vehicle })
    })
    const data = await res.json()
    setEstimate(data)
    setLoading(false)
  }

  async function bookNow() {
    const payload = { type: 'ride', pickup, drop, datetime, vehicle, estimate }
    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (res.ok) {
      router.push('/ride')
    } else {
      alert('Failed to book, try again')
    }
  }

  return (
    <>
      <Head>
        <title>RK Taxi — Book Tempo Traveller & Cabs</title>
      </Head>
      <Header />

      <main className="container mx-auto px-4 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-4">Book a ride in minutes</h1>
            <p className="mb-6 text-gray-600">Get safe and affordable tempo traveller, car or coach rentals. Instant fares and 24/7 service.</p>

            <div className="space-y-3">
              <input value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Pickup location" className="w-full border p-3 rounded" />
              <input value={drop} onChange={e=>setDrop(e.target.value)} placeholder="Drop location" className="w-full border p-3 rounded" />
              <input value={datetime} onChange={e=>setDatetime(e.target.value)} type="datetime-local" className="w-full border p-3 rounded" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {products.map(p=> (
                  <ProductCard key={p.slug} {...p} onSelect={(s)=>{ setVehicle(s); bookingRef.current && bookingRef.current.scrollIntoView({behavior:'smooth'}) }} />
                ))}
              </div>

              <div ref={bookingRef} className="flex gap-3 mt-4">
                <button onClick={getEstimate} className="bg-blue-600 text-white px-4 py-2 rounded">{loading? 'Estimating...' : 'Get Estimate'}</button>
                <button onClick={bookNow} className="bg-green-600 text-white px-4 py-2 rounded">Book Now</button>
              </div>

              {estimate && (
                <div className="mt-4 p-4 border rounded bg-gray-50">
                  <div className="text-sm text-gray-600">Distance: {estimate.distance.toFixed(1)} km</div>
                  <div className="text-xl font-semibold">Estimated fare: ₹{estimate.fare.toFixed(2)}</div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Why choose us</h2>
            <ul className="list-disc ml-5 text-gray-700">
              <li>Competitive fares</li>
              <li>Verified drivers</li>
              <li>24/7 customer support</li>
              <li>Book tempo traveller for group trips</li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
