import { defineStore } from 'pinia'

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2) }

const SEED = {
  mobil: [
    { id: 'mob1', userId: 1, userName: 'Budi Santoso', asetId: 'car1', asetNama: 'Toyota Innova B 1234 AB', tujuan: 'Kunjungan Site Bekasi', tanggalMulai: '2026-06-20', tanggalSelesai: '2026-06-20', keterangan: 'Perlu driver', status: 'approved', createdAt: '2026-06-18' },
    { id: 'mob2', userId: 1, userName: 'Budi Santoso', asetId: 'car2', asetNama: 'Honda CR-V B 5678 CD', tujuan: 'Rapat Kementerian', tanggalMulai: '2026-06-25', tanggalSelesai: '2026-06-25', keterangan: '', status: 'pending', createdAt: '2026-06-22' },
  ],
  ruangan: [
    { id: 'rua1', userId: 1, userName: 'Budi Santoso', asetId: 'room1', asetNama: 'Ruang Rapat A', tanggal: '2026-06-24', jamMulai: '09:00', jamSelesai: '11:00', keperluan: 'Rapat Divisi', peserta: 10, status: 'approved', createdAt: '2026-06-20' },
    { id: 'rua2', userId: 1, userName: 'Budi Santoso', asetId: 'room2', asetNama: 'Ruang Rapat B', tanggal: '2026-06-26', jamMulai: '13:00', jamSelesai: '15:00', keperluan: 'Presentasi Proyek', peserta: 8, status: 'pending', createdAt: '2026-06-22' },
  ],
  drone: [
    { id: 'drn1', userId: 1, userName: 'Budi Santoso', asetId: 'drn1', asetNama: 'DJI Mavic 3', tanggalMulai: '2026-06-28', tanggalSelesai: '2026-06-28', lokasi: 'Site Karawang', keperluan: 'Pemetaan lahan', status: 'pending', createdAt: '2026-06-22' },
  ],
  alat: [
    { id: 'alt1', userId: 1, userName: 'Budi Santoso', asetId: 'alt1', asetNama: 'Proyektor Epson EB-X51', tanggalMulai: '2026-06-24', tanggalSelesai: '2026-06-24', keperluan: 'Presentasi internal', status: 'approved', createdAt: '2026-06-21' },
  ],
}

export const useBookingsStore = defineStore('bookings', {
  state: () => ({
    mobil: [],
    ruangan: [],
    drone: [],
    alat: [],
    seeded: false,
  }),
  actions: {
    seed() {
      if (this.seeded) return
      this.mobil = SEED.mobil
      this.ruangan = SEED.ruangan
      this.drone = SEED.drone
      this.alat = SEED.alat
      this.seeded = true
    },
    addBooking(type, data) {
      this[type].push({ ...data, id: genId(), status: 'pending', createdAt: new Date().toISOString().split('T')[0] })
    },
    updateStatus(type, id, status) {
      const item = this[type].find(b => b.id === id)
      if (item) item.status = status
    },
    remove(type, id) {
      this[type] = this[type].filter(b => b.id !== id)
    },
  },
  persist: true,
})
