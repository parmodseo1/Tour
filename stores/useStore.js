import create from 'zustand'

export const useStore = create((set) => ({
  pickup: null,
  drop: null,
  selectedRide: null,
  status: 'idle', // idle | searching | matched | on_trip
  driver: null,
  setPickup: (p) => set({ pickup: p }),
  setDrop: (d) => set({ drop: d }),
  setSelectedRide: (r) => set({ selectedRide: r }),
  setStatus: (s) => set({ status: s }),
  setDriver: (drv) => set({ driver: drv })
}))

export default useStore
