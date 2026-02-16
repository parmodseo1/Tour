import dynamic from 'next/dynamic'
import BookingPanel from '../components/BookingPanel'
import Head from 'next/head'

const MapContainer = dynamic(() => import('../components/MapContainer'), { ssr: false })

export default function BookingPage() {
  return (
    <>
      <Head>
        <title>Booking — Prototype</title>
      </Head>

      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 gap-6">
            <MapContainer />
            <BookingPanel />
          </div>
        </div>
      </main>
    </>
  )
}
