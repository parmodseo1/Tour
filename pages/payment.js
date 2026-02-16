import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useState } from 'react'

export default function Payment(){
  const [amount, setAmount] = useState(1000)
  const [status, setStatus] = useState(null)

  async function pay(){
    // dummy payment flow
    setStatus('processing')
    await new Promise(r => setTimeout(r, 800))
    setStatus('success')
  }

  return (
    <>
      <Head><title>Payment — RK Taxi</title></Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-4">Pay Now</h1>
        <div className="max-w-md">
          <label className="block mb-2">Amount (INR)</label>
          <input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} className="w-full border p-2 rounded" />
          <button onClick={pay} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Pay</button>
          {status && <div className="mt-3">Status: {status}</div>}
        </div>
      </main>
      <Footer />
    </>
  )
}
