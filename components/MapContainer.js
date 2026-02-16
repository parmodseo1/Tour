'use client'

import React, { useEffect, useState, useRef } from 'react'
import Map, { Marker, Source, Layer } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { motion } from 'framer-motion'
import useStore from '../stores/useStore'

const driverColor = '#1f93ff'

export default function MapContainer() {
  const [viewport, setViewport] = useState({
    latitude: 28.6139,
    longitude: 77.209,
    zoom: 12
  })
  const [userPos, setUserPos] = useState(null)
  const [drivers, setDrivers] = useState([])
  const mapRef = useRef()

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const lat = pos.coords.latitude
        const lon = pos.coords.longitude
        setUserPos({ latitude: lat, longitude: lon })
        setViewport((v) => ({ ...v, latitude: lat, longitude: lon }))

        // spawn some mock drivers around user
        const mock = Array.from({ length: 6 }).map((_, i) => ({
          id: i + 1,
          latitude: lat + (Math.random() - 0.5) * 0.02,
          longitude: lon + (Math.random() - 0.5) * 0.02,
          heading: Math.random() * 360
        }))
        setDrivers(mock)
      })
    }
  }, [])

  // move drivers slightly to simulate motion
  useEffect(() => {
    const id = setInterval(() => {
      setDrivers((ds) =>
        ds.map((d) => ({
          ...d,
          latitude: d.latitude + (Math.random() - 0.5) * 0.0005,
          longitude: d.longitude + (Math.random() - 0.5) * 0.0005,
          heading: (d.heading + (Math.random() - 0.5) * 30) % 360
        }))
      )
    }, 1500)

    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full h-[60vh] rounded-md overflow-hidden shadow-md">
      <Map
        ref={mapRef}
        initialViewState={viewport}
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        style={{ width: '100%', height: '100%' }}
        onMove={(evt) => setViewport(evt.viewState)}
      >
        {userPos && (
          <Marker latitude={userPos.latitude} longitude={userPos.longitude} anchor="center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="bg-white rounded-full p-1"
            >
              <div className="w-4 h-4 bg-blue-600 rounded-full" />
            </motion.div>
          </Marker>
        )}

        {drivers.map((d) => (
          <Marker key={d.id} latitude={d.latitude} longitude={d.longitude} anchor="center">
            <motion.div
              animate={{ rotate: d.heading }}
              transition={{ type: 'spring', stiffness: 80 }}
            >
              <div style={{ width: 10, height: 10, background: driverColor, borderRadius: 6, boxShadow: '0 0 6px rgba(31,147,255,0.6)' }} />
            </motion.div>
          </Marker>
        ))}
      </Map>
    </div>
  )
}
