export default function Footer(){
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <h4 className="font-bold">Quick Links</h4>
          <ul className="mt-2">
            <li><a href="/" className="text-gray-300">Home</a></li>
            <li><a href="/about" className="text-gray-300">About</a></li>
            <li><a href="/contact" className="text-gray-300">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Tempo Traveller Hire</h4>
          <ul className="mt-2 text-gray-300">
            <li>9 Seater Tempo Traveller</li>
            <li>12 Seater Tempo Traveller</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Bus and Car Rental</h4>
          <ul className="mt-2 text-gray-300">
            <li>27 Seater Luxury Coach</li>
            <li>35 Seater Luxury Coach</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Contact Us</h4>
          <ul className="mt-2 text-gray-300">
            <li>+91-78380 54695</li>
            <li>161 nand nagari behind gagan cinema delhi 110093</li>
            <li>booking@rktouristservice.com</li>
          </ul>
        </div>
      </div>
      <div className="bg-gray-900 text-center py-3">© 2025 RK Tourist Service</div>
    </footer>
  )
}
