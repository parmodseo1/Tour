import Head from 'next/head'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ProductCard from '../../components/ProductCard'

const products = [
  { slug: 'sedan', title: 'Sedan', seats: 4, pricePerKm: 18, image: '/images/sedan.svg' },
  { slug: 'suv', title: 'SUV', seats: 6, pricePerKm: 28, image: '/images/suv.svg' },
  { slug: 'tempo', title: 'Tempo Traveller', seats: 12, pricePerKm: 16, image: '/images/tempo.svg' }
]

export default function Vehicles(){
  return (
    <>
      <Head><title>Vehicles — RK Taxi</title></Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Our Vehicles</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <ProductCard key={p.slug} {...p} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
