import fs from 'fs'
import path from 'path'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function Bookings({ bookings }){
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-4">Bookings (admin)</h1>
        {!bookings.length && <div>No bookings yet</div>}
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="p-4 border rounded">
              <div><strong>ID:</strong> {b.id}</div>
              <div><strong>When:</strong> {b.receivedAt}</div>
              <div><strong>Type:</strong> {b.data.type || 'booking'}</div>
              <div><strong>Pickup:</strong> {b.data.pickup}</div>
              <div><strong>Drop:</strong> {b.data.drop}</div>
              <div><strong>Vehicle:</strong> {b.data.vehicle}</div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

export async function getServerSideProps(){
  const file = path.join(process.cwd(), 'data', 'bookings.json')
  let bookings = []
  try{
    if (fs.existsSync(file)) bookings = JSON.parse(fs.readFileSync(file,'utf8')||'[]')
  }catch(e){ bookings = [] }
  bookings = bookings.reverse()
  return { props: { bookings } }
}
