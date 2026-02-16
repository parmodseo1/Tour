export default function VehicleCard({ id, title, seats, selected, onSelect }){
  return (
    <button onClick={onSelect} className={`border p-3 rounded w-full text-left ${selected ? 'border-blue-600 bg-blue-50' : ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-gray-600">{seats} seats</div>
        </div>
        <div className="text-sm text-gray-500">₹/km</div>
      </div>
    </button>
  )
}
