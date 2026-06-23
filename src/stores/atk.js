import { defineStore } from 'pinia'

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2) }

const SEED_ATK = [
  { id: 'atk1', userId: 1, userName: 'Budi Santoso', items: [{ nama: 'Pulpen', jumlah: 10, satuan: 'pcs' }, { nama: 'Kertas A4', jumlah: 2, satuan: 'rim' }], keperluan: 'Stok habis', status: 'approved', createdAt: '2026-06-15' },
  { id: 'atk2', userId: 1, userName: 'Budi Santoso', items: [{ nama: 'Stabilo', jumlah: 5, satuan: 'pcs' }], keperluan: 'Kebutuhan rapat', status: 'pending', createdAt: '2026-06-22' },
]

export const useATKStore = defineStore('atk', {
  state: () => ({ list: [], seeded: false }),
  actions: {
    seed() {
      if (this.seeded) return
      this.list = SEED_ATK
      this.seeded = true
    },
    add(data) {
      this.list.push({ ...data, id: genId(), status: 'pending', createdAt: new Date().toISOString().split('T')[0] })
    },
    updateStatus(id, status) {
      const item = this.list.find(a => a.id === id)
      if (item) item.status = status
    },
  },
  persist: true,
})
