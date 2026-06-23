<template>
  <AppLayout>
    <!-- Karyawan Dashboard -->
    <div v-if="auth.role === 'karyawan'">
      <p class="text-gray-500 mb-6">Selamat datang, <strong>{{ auth.user.name }}</strong> — {{ auth.user.divisi }}</p>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Booking Aktif" :value="myActiveBookings" icon="fas fa-clipboard-list" sub="semua tipe" />
        <StatCard label="Menunggu Approval" :value="myPendingBookings" icon="fas fa-clock" />
        <StatCard label="ATK Pending" :value="myPendingATK" icon="fas fa-box" />
        <StatCard label="Keluhan Saya" :value="myKeluhan" icon="fas fa-bullhorn" />
      </div>
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <h3 class="font-semibold text-gray-700 mb-4">Booking Terbaru</h3>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-gray-500 border-b">
              <th class="pb-2">Jenis</th>
              <th class="pb-2">Aset</th>
              <th class="pb-2">Tanggal</th>
              <th class="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in recentBookings" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
              <td class="py-2 pr-4">{{ b.type }}</td>
              <td class="py-2 pr-4">{{ b.asetNama }}</td>
              <td class="py-2 pr-4">{{ b.tanggalMulai || b.tanggal }}</td>
              <td class="py-2"><StatusBadge :status="b.status" /></td>
            </tr>
            <tr v-if="!recentBookings.length">
              <td colspan="4" class="py-6 text-center text-gray-400">Belum ada booking</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Admin Dashboard -->
    <div v-else-if="auth.role === 'admin'">
      <p class="text-gray-500 mb-6">Dashboard Admin — Kelola semua peminjaman fasilitas BBT</p>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Pending Approval" :value="allPending" icon="fas fa-clock" sub="perlu tindakan" />
        <StatCard label="Booking Hari Ini" :value="todayBookings" icon="fas fa-calendar-day" />
        <StatCard label="Total Aset" :value="totalAset" icon="fas fa-database" />
        <StatCard label="Keluhan Baru" :value="keluhanBaru" icon="fas fa-bell" />
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="bg-white rounded-lg border border-gray-200 p-5">
          <h3 class="font-semibold text-gray-700 mb-4">Booking Pending</h3>
          <div v-for="b in pendingList.slice(0, 5)" :key="b.id" class="flex items-center justify-between py-2 border-b last:border-0 text-sm">
            <div>
              <p class="font-medium">{{ b.userName }}</p>
              <p class="text-gray-400">{{ b.type }} — {{ b.asetNama }}</p>
            </div>
            <StatusBadge status="pending" />
          </div>
          <p v-if="!pendingList.length" class="text-gray-400 text-sm py-4 text-center">Tidak ada booking pending</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-5">
          <h3 class="font-semibold text-gray-700 mb-4">Statistik Aset</h3>
          <div v-for="stat in asetStats" :key="stat.label" class="flex justify-between py-2 border-b last:border-0 text-sm">
            <span class="text-gray-600">{{ stat.label }}</span>
            <span class="font-medium">{{ stat.value }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Driver Dashboard -->
    <div v-else-if="auth.role === 'driver'">
      <p class="text-gray-500 mb-6">Selamat datang, <strong>{{ auth.user.name }}</strong></p>
      <div class="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Tugas Hari Ini" :value="driverTodayTasks" icon="fas fa-car" />
        <StatCard label="Tugas Terjadwal" :value="driverPendingTasks" icon="fas fa-clock" />
        <StatCard label="Tugas Selesai" :value="driverCompletedTasks" icon="fas fa-check-circle" />
      </div>
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <h3 class="font-semibold text-gray-700 mb-4">Tugas Mendatang</h3>
        <div v-for="b in approvedMobilBookings.slice(0, 5)" :key="b.id" class="py-3 border-b last:border-0">
          <div class="flex justify-between text-sm">
            <div>
              <p class="font-medium">{{ b.userName }}</p>
              <p class="text-gray-500">{{ b.tujuan }} — {{ b.asetNama }}</p>
            </div>
            <p class="text-gray-500 text-right">{{ b.tanggalMulai }}</p>
          </div>
        </div>
        <p v-if="!approvedMobilBookings.length" class="text-gray-400 text-sm py-4 text-center">Belum ada tugas terjadwal</p>
      </div>
    </div>

    <!-- Resepsionis Dashboard -->
    <div v-else-if="auth.role === 'resepsionis'">
      <p class="text-gray-500 mb-6">Dashboard Resepsionis — Kelola booking ruangan</p>
      <div class="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Booking Pending" :value="pendingRuangan" icon="fas fa-clock" />
        <StatCard label="Booking Hari Ini" :value="todayRuangan" icon="fas fa-calendar-day" />
        <StatCard label="Total Ruangan" :value="masterData.ruangan.length" icon="fas fa-building" />
      </div>
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <h3 class="font-semibold text-gray-700 mb-4">Booking Ruangan Terbaru</h3>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-gray-500 border-b">
              <th class="pb-2 pr-4">Pemohon</th>
              <th class="pb-2 pr-4">Ruangan</th>
              <th class="pb-2 pr-4">Tanggal</th>
              <th class="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in bookings.ruangan.slice(0, 5)" :key="b.id" class="border-b last:border-0">
              <td class="py-2 pr-4">{{ b.userName }}</td>
              <td class="py-2 pr-4">{{ b.asetNama }}</td>
              <td class="py-2 pr-4">{{ b.tanggal }}</td>
              <td class="py-2"><StatusBadge :status="b.status" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import AppLayout from '../layouts/AppLayout.vue'
import StatCard from '../components/StatCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useAuthStore } from '../stores/auth'
import { useBookingsStore } from '../stores/bookings'
import { useATKStore } from '../stores/atk'
import { useKeluhanStore } from '../stores/keluhan'
import { useMasterDataStore } from '../stores/masterData'

const auth = useAuthStore()
const bookings = useBookingsStore()
const atkStore = useATKStore()
const keluhanStore = useKeluhanStore()
const masterData = useMasterDataStore()

const today = new Date().toISOString().split('T')[0]

// Karyawan
const allMyBookings = computed(() => [
  ...bookings.mobil.filter(b => b.userId === auth.user?.id).map(b => ({ ...b, type: 'Mobil' })),
  ...bookings.ruangan.filter(b => b.userId === auth.user?.id).map(b => ({ ...b, type: 'Ruangan' })),
  ...bookings.drone.filter(b => b.userId === auth.user?.id).map(b => ({ ...b, type: 'Drone' })),
  ...bookings.alat.filter(b => b.userId === auth.user?.id).map(b => ({ ...b, type: 'Alat' })),
])
const myActiveBookings = computed(() => allMyBookings.value.filter(b => ['pending', 'approved'].includes(b.status)).length)
const myPendingBookings = computed(() => allMyBookings.value.filter(b => b.status === 'pending').length)
const myPendingATK = computed(() => atkStore.list.filter(a => a.userId === auth.user?.id && a.status === 'pending').length)
const myKeluhan = computed(() => keluhanStore.list.filter(k => k.userId === auth.user?.id).length)
const recentBookings = computed(() => allMyBookings.value.slice(-5).reverse())

// Admin
const allBookings = computed(() => [
  ...bookings.mobil.map(b => ({ ...b, type: 'Mobil' })),
  ...bookings.ruangan.map(b => ({ ...b, type: 'Ruangan' })),
  ...bookings.drone.map(b => ({ ...b, type: 'Drone' })),
  ...bookings.alat.map(b => ({ ...b, type: 'Alat' })),
])
const allPending = computed(() => allBookings.value.filter(b => b.status === 'pending').length + atkStore.list.filter(a => a.status === 'pending').length)
const pendingList = computed(() => allBookings.value.filter(b => b.status === 'pending'))
const todayBookings = computed(() => allBookings.value.filter(b => (b.tanggalMulai || b.tanggal) === today).length)
const totalAset = computed(() => masterData.mobil.length + masterData.ruangan.length + masterData.drone.length + masterData.alat.length)
const keluhanBaru = computed(() => keluhanStore.list.filter(k => k.status === 'baru').length)
const asetStats = computed(() => [
  { label: 'Kendaraan', value: `${masterData.mobil.filter(m => m.status === 'tersedia').length}/${masterData.mobil.length} tersedia` },
  { label: 'Ruangan', value: `${masterData.ruangan.filter(r => r.status === 'tersedia').length}/${masterData.ruangan.length} tersedia` },
  { label: 'Drone', value: `${masterData.drone.filter(d => d.status === 'tersedia').length}/${masterData.drone.length} tersedia` },
  { label: 'Alat Kantor', value: `${masterData.alat.filter(a => a.status === 'tersedia').length}/${masterData.alat.length} tersedia` },
])

// Driver
const approvedMobilBookings = computed(() => bookings.mobil.filter(b => b.status === 'approved'))
const driverTodayTasks = computed(() => approvedMobilBookings.value.filter(b => b.tanggalMulai === today).length)
const driverPendingTasks = computed(() => approvedMobilBookings.value.filter(b => b.tanggalMulai >= today).length)
const driverCompletedTasks = computed(() => bookings.mobil.filter(b => b.status === 'completed').length)

// Resepsionis
const pendingRuangan = computed(() => bookings.ruangan.filter(b => b.status === 'pending').length)
const todayRuangan = computed(() => bookings.ruangan.filter(b => b.tanggal === today).length)
</script>
