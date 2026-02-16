import Link from 'next/link'

export default function Header() {
  return (
    <header className="header home-3">
      <div className="header-top bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2">
            <div className="text-sm">booking@rktouristservice.com • +91-78380 54695</div>
            <div className="text-sm">Follow us: <a href="#" className="ml-2">Facebook</a></div>
          </div>
        </div>
      </div>
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img src="/images/logo.svg" alt="RK Tourist Service" className="h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="px-3">Home</Link>
            <Link href="/vehicles" className="px-3">Vehicles</Link>
            <Link href="/about" className="px-3">About</Link>
            <Link href="/contact" className="px-3">Contact</Link>
            <Link href="/payment" className="px-3">Pay Now</Link>
            <Link href="/admin/bookings" className="px-3 text-sm text-gray-600">Admin</Link>
            <Link href="/" className="ml-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">Book Now</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
