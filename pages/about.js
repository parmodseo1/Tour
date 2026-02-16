import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About(){
  return (
    <>
      <Head>
        <title>About — RK Tourist Service</title>
      </Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">About RK Tourist Service</h1>
        <p className="mb-4">We proudly introduce ourselves as one of the leading Tempo Traveller rental companies in Delhi providing tempo, minibus, coach and car rental services since 2005. We offer safe, punctual, and well-maintained vehicles for family, corporate and tour groups.</p>
        <p>Call us at <strong>+91-78380 54695</strong> for faster booking assistance.</p>
      </main>
      <Footer />
    </>
  )
}
