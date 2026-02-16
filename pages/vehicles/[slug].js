import Head from 'next/head'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useRouter } from 'next/router'

const vehicleData = {
  '9-seater-luxury-tempo-traveller': { title: '9 Seater Luxury Tempo Traveller', seats: 9 },
  '12-seater-luxury-tempo-traveller': { title: '12 Seater Luxury Tempo Traveller', seats: 12 },
  '14-seater-luxury-tempo-traveller': { title: '14 Seater Luxury Tempo Traveller', seats: 14 },
}

export default function Vehicle(){
  const { query } = useRouter()
  const slug = query.slug || ''
  const info = vehicleData[slug] || { title: slug.replace(/-/g,' '), seats: 'various' }

  return (
    <>
      <Head>
        <title>{info.title} — RK Tourist Service</title>
      </Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">{info.title}</h1>
        <p>Seats: {info.seats}</p>
        <p className="mt-4">Call <strong>+91-78380 54695</strong> to book this vehicle or use the booking form on the home page.</p>
      </main>
      <Footer />
    </>
  )
}
