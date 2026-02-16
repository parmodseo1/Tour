'use client'

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import useStore from '../stores/useStore'

const sampleRides = [
  { id: 'uberx', name: 'UberX', price: 120, eta: '5 min' },
  { id: 'uberxl', name: 'UberXL', price: 200, eta: '7 min' },
  { id: 'lux', name: 'Luxury', price: 350, eta: '9 min' }
]

export default function BookingPanel() {
  const { pickup, drop, setPickup, setDrop, selectedRide, setSelectedRide, setStatus, setDriver } = useStore()
  const [localPickup, setLocalPickup] = useState('')
  const [localDrop, setLocalDrop] = useState('')
  const [searching, setSearching] = useState(false)
  const panelRef = useRef()

  const onConfirm = () => {
    // optimistic UI
    setStatus('searching')
    setSearching(true)

    // fake network: after 2s show matched driver
    setTimeout(() => {
      setDriver({ name: 'Amit', vehicle: 'MH12-AB-1234', eta: '3 min', photo: null })
      setStatus('matched')
      setSearching(false)
    }, 2200)
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="bg-white rounded-lg p-4 shadow">
        <motion.div layout className="space-y-3">
          <div>
            <label className="text-xs text-gray-500">Pickup</label>
            <motion.input
              value={localPickup}
              onChange={(e) => setLocalPickup(e.target.value)}
              onFocus={() => setPickup(null)}
              placeholder="Search pickup or drag on map"
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Drop</label>
            <motion.input
              value={localDrop}
              onChange={(e) => setLocalDrop(e.target.value)}
              onFocus={() => setDrop(null)}
              placeholder="Where to?"
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>

          <div className="mt-2">
            <label className="text-xs text-gray-500">Choose ride</label>
            <div className="flex gap-3 overflow-x-auto py-3">
              {sampleRides.map((r) => (
                <motion.div
                  key={r.id}
                  layout
                  onClick={() => setSelectedRide(r)}
                  className={`min-w-[140px] p-3 rounded-lg border cursor-pointer ${selectedRide?.id === r.id ? 'ring-2 ring-indigo-400' : 'bg-gray-50'}`}
                >
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm text-gray-600">₹{r.price}</div>
                  <div className="text-xs text-gray-400">{r.eta} away</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-2">
            <button
              onClick={onConfirm}
              className="w-full bg-indigo-600 text-white py-3 rounded-md shadow-md"
            >
              {searching ? 'Searching for drivers…' : 'Confirm Ride'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
