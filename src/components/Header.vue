<template>
  <header class="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
    <h1 class="text-lg font-semibold text-gray-800">{{ title }}</h1>
    <div class="text-sm text-gray-500">{{ today }}</div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const TITLES = {
  '/dashboard': 'Dashboard',
  '/booking/mobil': 'Booking Mobil',
  '/booking/ruangan': 'Booking Ruangan',
  '/booking/drone': 'Booking Drone',
  '/booking/alat': 'Booking Alat Kantor',
  '/atk': 'Permohonan ATK',
  '/keluhan': 'Keluhan',
  '/riwayat': 'Riwayat Saya',
  '/admin/kelola': 'Kelola Peminjaman',
  '/admin/master-data': 'Master Data',
  '/admin/users': 'User Management',
  '/driver/tugas': 'Tugas Driver',
  '/resepsionis/ruangan': 'Kelola Booking Ruangan',
}
const title = computed(() => TITLES[route.path] || 'GA System')
const today = computed(() => new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
</script>
