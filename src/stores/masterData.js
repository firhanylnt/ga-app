import { defineStore } from 'pinia'

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2) }

const SEED_DATA = {
  mobil: [
    { id: 'car1', nama: 'Toyota Innova', plat: 'B 1234 AB', warna: 'Hitam', tahun: 2022, status: 'tersedia' },
    { id: 'car2', nama: 'Honda CR-V', plat: 'B 5678 CD', warna: 'Putih', tahun: 2021, status: 'tersedia' },
    { id: 'car3', nama: 'Toyota Avanza', plat: 'B 9012 EF', warna: 'Silver', tahun: 2020, status: 'dipinjam' },
  ],
  ruangan: [
    { id: 'room1', nama: 'Ruang Rapat A', kapasitas: 20, lantai: '3', fasilitas: 'AC, Proyektor, Whiteboard', status: 'tersedia' },
    { id: 'room2', nama: 'Ruang Rapat B', kapasitas: 12, lantai: '3', fasilitas: 'AC, TV 55"', status: 'tersedia' },
    { id: 'room3', nama: 'Aula Utama', kapasitas: 100, lantai: '1', fasilitas: 'AC, Sound System, Proyektor', status: 'tersedia' },
  ],
  drone: [
    { id: 'drn1', nama: 'DJI Mavic 3', serialNumber: 'DJI-M3-001', kondisi: 'Baik', status: 'tersedia' },
    { id: 'drn2', nama: 'DJI Mini 4 Pro', serialNumber: 'DJI-M4-001', kondisi: 'Baik', status: 'tersedia' },
  ],
  alat: [
    { id: 'alt1', nama: 'Proyektor Epson EB-X51', kode: 'PRJ-001', kondisi: 'Baik', status: 'tersedia' },
    { id: 'alt2', nama: 'Proyektor Epson EB-X52', kode: 'PRJ-002', kondisi: 'Baik', status: 'dipinjam' },
    { id: 'alt3', nama: 'Printer HP LaserJet', kode: 'PRT-001', kondisi: 'Baik', status: 'tersedia' },
    { id: 'alt4', nama: 'Kamera Canon EOS', kode: 'CAM-001', kondisi: 'Baik', status: 'tersedia' },
  ],
  atk: [
    { id: 'atk1', nama: 'Pulpen', satuan: 'pcs', stok: 50 },
    { id: 'atk2', nama: 'Kertas A4', satuan: 'rim', stok: 10 },
    { id: 'atk3', nama: 'Stabilo', satuan: 'pcs', stok: 20 },
    { id: 'atk4', nama: 'Amplop', satuan: 'pcs', stok: 100 },
    { id: 'atk5', nama: 'Map Plastik', satuan: 'pcs', stok: 30 },
  ],
}

export const useMasterDataStore = defineStore('masterData', {
  state: () => ({ mobil: [], ruangan: [], drone: [], alat: [], atk: [], seeded: false }),
  actions: {
    seed() {
      if (this.seeded) return
      Object.assign(this, SEED_DATA)
      this.seeded = true
    },
    add(type, data) { this[type].push({ ...data, id: genId() }) },
    update(type, id, data) {
      const idx = this[type].findIndex(i => i.id === id)
      if (idx !== -1) this[type][idx] = { ...this[type][idx], ...data }
    },
    remove(type, id) { this[type] = this[type].filter(i => i.id !== id) },
  },
  persist: true,
})
