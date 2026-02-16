import Link from 'next/link'

export default function ProductCard({ slug, title, seats, pricePerKm, image, onSelect }){
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <div className="h-40 bg-gray-200 flex items-center justify-center">
        {image ? (
          <img src={image} alt={title} className="h-40 object-cover w-full" />
        ) : (
          <div className="text-gray-500">No image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <div className="text-sm text-gray-600">{seats} seats • ₹{pricePerKm}/km</div>
        <div className="mt-3 flex items-center gap-2">
          <button onClick={() => onSelect && onSelect(slug)} className="flex-1 bg-blue-600 text-white px-3 py-2 rounded">Select</button>
          <Link href={`/vehicles/${slug}`} className="text-sm text-blue-600">Details</Link>
        </div>
      </div>
    </div>
  )
}
