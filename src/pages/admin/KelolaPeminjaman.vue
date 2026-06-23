<template>
  <AppLayout>
    <div class="mb-6 flex flex-wrap gap-2">
      <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
        :class="activeTab === t.key ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-300'"
        class="px-4 py-2 rounded-md text-sm font-medium transition relative">
        {{ t.label }}
        <span v-if="pendingCount[t.key]"
          class="ml-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{{ pendingCount[t.key] }}</span>
      </button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200 overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Pemohon</th>
            <th class="px-4 py-3">Aset / Item</th>
            <th class="px-4 py-3">Detail</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in currentList" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.userName }}</td>
            <td class="px-4 py-3">{{ b.asetNama || itemSummary(b) }}</td>
            <td class="px-4 py-3 text-gray-500 text-xs max-w-xs truncate">{{ b.tujuan || b.keperluan || b.lokasi || '' }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ b.tanggalMulai || b.tanggal || b.createdAt }}</td>
            <td class="px-4 py-3"><StatusBadge :status="b.status" /></td>
            <td class="px-4 py-3">
              <div v-if="b.status === 'pending'" class="flex gap-2">
                <button @click="approve(b.id)"
                  class="bg-green-100 text-green-700 text-xs px-2 py-1 rounded hover:bg-green-200 font-medium">Setujui</button>
                <button @click="reject(b.id)"
                  class="bg-red-100 text-red-700 text-xs px-2 py-1 rounded hover:bg-red-200 font-medium">Tolak</button>
              </div>
              <span v-else class="text-gray-400 text-xs">—</span>
            </td>
          </tr>
          <tr v-if="!currentList.length">
            <td colspan="6" class="px-4 py-10 text-center text-gray-400">Tidak ada data</td>
          </tr>
        </tbody>
      </table>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppLayout from '../../layouts/AppLayout.vue'
import StatusBadge from '../../components/StatusBadge.vue'
import { useBookingsStore } from '../../stores/bookings'
import { useATKStore } from '../../stores/atk'

const bookings = useBookingsStore()
const atkStore = useATKStore()
const tabs = [
  { key: 'mobil', label: 'Mobil' },
  { key: 'ruangan', label: 'Ruangan' },
  { key: 'drone', label: 'Drone' },
  { key: 'alat', label: 'Alat Kantor' },
  { key: 'atk', label: 'ATK' },
]
const activeTab = ref('mobil')

const pendingCount = computed(() => ({
  mobil: bookings.mobil.filter(b => b.status === 'pending').length,
  ruangan: bookings.ruangan.filter(b => b.status === 'pending').length,
  drone: bookings.drone.filter(b => b.status === 'pending').length,
  alat: bookings.alat.filter(b => b.status === 'pending').length,
  atk: atkStore.list.filter(a => a.status === 'pending').length,
}))

const currentList = computed(() =>
  activeTab.value === 'atk' ? atkStore.list : bookings[activeTab.value]
)

function itemSummary(b) {
  return b.items ? b.items.map(i => `${i.nama} (${i.jumlah} ${i.satuan})`).join(', ') : ''
}

function approve(id) {
  if (activeTab.value === 'atk') atkStore.updateStatus(id, 'approved')
  else bookings.updateStatus(activeTab.value, id, 'approved')
}

function reject(id) {
  if (activeTab.value === 'atk') atkStore.updateStatus(id, 'rejected')
  else bookings.updateStatus(activeTab.value, id, 'rejected')
}
</script>
