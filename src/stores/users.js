import { defineStore } from 'pinia'

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2) }

const SEED_USERS = [
  { id: '1', nama: 'Budi Santoso', email: 'karyawan@bbt.go.id', role: 'karyawan', divisi: 'Operasional', status: 'aktif' },
  { id: '2', nama: 'Siti Rahayu', email: 'admin@bbt.go.id', role: 'admin', divisi: 'General Affair', status: 'aktif' },
  { id: '3', nama: 'Ahmad Fauzi', email: 'driver@bbt.go.id', role: 'driver', divisi: 'Transportasi', status: 'aktif' },
  { id: '4', nama: 'Dewi Lestari', email: 'resepsionis@bbt.go.id', role: 'resepsionis', divisi: 'Administrasi', status: 'aktif' },
]

export const useUsersStore = defineStore('users', {
  state: () => ({ list: [], seeded: false }),
  actions: {
    seed() {
      if (this.seeded) return
      this.list = SEED_USERS
      this.seeded = true
    },
    add(data) { this.list.push({ ...data, id: genId() }) },
    update(id, data) {
      const idx = this.list.findIndex(u => u.id === id)
      if (idx !== -1) this.list[idx] = { ...this.list[idx], ...data }
    },
    remove(id) { this.list = this.list.filter(u => u.id !== id) },
  },
  persist: true,
})
