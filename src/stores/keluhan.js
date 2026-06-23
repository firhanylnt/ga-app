import { defineStore } from 'pinia'

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2) }

const SEED_KELUHAN = [
  { id: 'kel1', userId: 1, userName: 'Budi Santoso', kategori: 'Kendaraan', judul: 'AC Mobil Innova Tidak Dingin', deskripsi: 'AC pada Toyota Innova B 1234 AB tidak berfungsi dengan baik', status: 'proses', createdAt: '2026-06-20' },
  { id: 'kel2', userId: 1, userName: 'Budi Santoso', kategori: 'Ruangan', judul: 'Proyektor Ruang A Bermasalah', deskripsi: 'Layar proyektor di Ruang Rapat A tidak mau menampilkan gambar', status: 'selesai', createdAt: '2026-06-18' },
]

export const useKeluhanStore = defineStore('keluhan', {
  state: () => ({ list: [], seeded: false }),
  actions: {
    seed() {
      if (this.seeded) return
      this.list = SEED_KELUHAN
      this.seeded = true
    },
    add(data) { this.list.push({ ...data, id: genId(), status: 'baru', createdAt: new Date().toISOString().split('T')[0] }) },
    updateStatus(id, status) {
      const item = this.list.find(k => k.id === id)
      if (item) item.status = status
    },
  },
  persist: true,
})
