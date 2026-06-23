<template>
  <aside class="w-64 bg-primary min-h-screen flex flex-col flex-shrink-0">
    <div class="p-5 border-b border-primary-light">
      <h2 class="text-white font-bold text-lg">GA System</h2>
      <p class="text-blue-300 text-xs">Badan Bank Tanah</p>
    </div>
    <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
      <RouterLink v-for="item in menuItems" :key="item.path" :to="item.path"
        class="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-blue-100 hover:bg-primary-light hover:text-white transition"
        active-class="bg-primary-light text-white">
        <i :class="[item.icon, 'w-4 text-center']"></i>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
    <div class="p-4 border-t border-primary-light">
      <div class="text-blue-200 text-xs mb-2">
        <p class="font-medium text-white">{{ auth.user?.name }}</p>
        <p>{{ roleLabel }}</p>
      </div>
      <button @click="logout" class="w-full text-left text-xs text-blue-300 hover:text-white transition">
        Keluar →
      </button>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const ROLE_LABELS = { karyawan: 'Karyawan', admin: 'Admin GA', driver: 'Driver', resepsionis: 'Resepsionis' }
const roleLabel = computed(() => ROLE_LABELS[auth.role] || '')

const ALL_MENUS = {
  karyawan: [
    { path: '/dashboard', icon: 'fas fa-chart-pie', label: 'Dashboard' },
    { path: '/booking/mobil', icon: 'fas fa-car', label: 'Booking Mobil' },
    { path: '/booking/ruangan', icon: 'fas fa-building', label: 'Booking Ruangan' },
    { path: '/booking/drone', icon: 'fas fa-helicopter', label: 'Booking Drone' },
    { path: '/booking/alat', icon: 'fas fa-print', label: 'Booking Alat Kantor' },
    { path: '/atk', icon: 'fas fa-box', label: 'Permohonan ATK' },
    { path: '/keluhan', icon: 'fas fa-clipboard-list', label: 'Keluhan' },
    { path: '/riwayat', icon: 'fas fa-history', label: 'Riwayat Saya' },
  ],
  admin: [
    { path: '/dashboard', icon: 'fas fa-chart-pie', label: 'Dashboard' },
    { path: '/admin/kelola', icon: 'fas fa-tasks', label: 'Kelola Peminjaman' },
    { path: '/admin/master-data', icon: 'fas fa-database', label: 'Master Data' },
    { path: '/admin/users', icon: 'fas fa-users', label: 'User Management' },
    { path: '/keluhan', icon: 'fas fa-clipboard-list', label: 'Keluhan' },
  ],
  driver: [
    { path: '/dashboard', icon: 'fas fa-chart-pie', label: 'Dashboard' },
    { path: '/driver/tugas', icon: 'fas fa-car', label: 'Tugas Driver' },
  ],
  resepsionis: [
    { path: '/dashboard', icon: 'fas fa-chart-pie', label: 'Dashboard' },
    { path: '/resepsionis/ruangan', icon: 'fas fa-building', label: 'Kelola Ruangan' },
  ],
}

const menuItems = computed(() => ALL_MENUS[auth.role] || [])

function logout() {
  auth.logout()
  router.push('/login')
}
</script>
