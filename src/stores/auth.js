import { defineStore } from 'pinia'

const ACCOUNTS = [
  { id: 1, email: 'karyawan@bbt.go.id', password: 'password123', role: 'karyawan', name: 'Budi Santoso', divisi: 'Operasional' },
  { id: 2, email: 'admin@bbt.go.id', password: 'password123', role: 'admin', name: 'Siti Rahayu', divisi: 'General Affair' },
  { id: 3, email: 'driver@bbt.go.id', password: 'password123', role: 'driver', name: 'Ahmad Fauzi', divisi: 'Transportasi' },
  { id: 4, email: 'resepsionis@bbt.go.id', password: 'password123', role: 'resepsionis', name: 'Dewi Lestari', divisi: 'Administrasi' },
]

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null }),
  getters: {
    isLoggedIn: (s) => !!s.user,
    role: (s) => s.user?.role,
  },
  actions: {
    login(email, password) {
      const account = ACCOUNTS.find(a => a.email === email && a.password === password)
      if (!account) throw new Error('Email atau password salah')
      this.user = account
    },
    logout() {
      this.user = null
    },
  },
  persist: true,
})
