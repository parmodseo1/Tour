import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact(){
  return (
    <>
      <Head>
        <title>Contact — RK Tourist Service</title>
      </Head>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">Contact</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold">Office Address</h3>
            <p>161 nand nagari behind gagan cinema Delhi 110093</p>
            <h3 className="font-semibold mt-4">Call Us</h3>
            <p>+91-78380 54695<br/>+91-88606 51010</p>
            <h3 className="font-semibold mt-4">Email</h3>
            <p>booking@rktouristservice.com</p>
          </div>
          <div>
            <h3 className="font-semibold">Send a message</h3>
            <form id="contact-form" action="#" onSubmit={(e)=>e.preventDefault()} className="mt-4 space-y-3">
              <input name="name" placeholder="Your name" className="w-full border p-2" />
              <input name="email" placeholder="Email" className="w-full border p-2" />
              <textarea name="message" placeholder="Message" className="w-full border p-2" rows={4}></textarea>
              <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={async ()=>{
                const form = document.getElementById('contact-form')
                const data = new FormData(form)
                const obj = {}
                for (const [k,v] of data.entries()) obj[k]=v
                const res = await fetch('/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(obj)})
                if (res.ok) alert('Message sent')
              }}>Send</button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
