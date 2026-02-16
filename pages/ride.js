import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import fs from 'fs'
import path from 'path'

export default function Ride({ booking }){
  if (!booking) {
    return (
      <>
        <Header />
        <main className="container mx-auto px-4 py-12">No recent booking found.</main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Head><title>Booking Confirmed</title></Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-4">Booking Confirmed</h1>
        <p>Booking ID: <strong>{booking.id}</strong></p>
        <p>Pickup: {booking.data.pickup}</p>
        <p>Drop: {booking.data.drop}</p>
        <p>Vehicle: {booking.data.vehicle}</p>
        <p>Estimated fare: ₹{booking.data.estimate?.fare?.toFixed(2) || 'N/A'}</p>
        <p className="mt-4">We will contact you shortly with driver details.</p>
      </main>
      <Footer />
    </>
  )
}

export async function getStaticProps(){
  const file = path.join(process.cwd(), 'data', 'bookings.json')
  let booking = null
  try{
    if (fs.existsSync(file)){
      const arr = JSON.parse(fs.readFileSync(file,'utf8')||'[]')
      booking = arr.length ? arr[arr.length-1] : null
    }
  }catch(e){ booking = null }

  return { props: { booking } }
}
