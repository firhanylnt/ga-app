<template>
  <AppLayout>
    <div class="mb-6 flex flex-wrap gap-2">
      <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
        :class="activeTab === t.key ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-300'"
        class="px-4 py-2 rounded-md text-sm font-medium transition">
        {{ t.label }}
        <span v-if="t.key === 'pending' && pendingCount"
          class="ml-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{{ pendingCount }}</span>
      </button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200 overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Pemohon</th>
            <th class="px-4 py-3">Ruangan</th>
            <th class="px-4 py-3">Keperluan</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Jam</th>
            <th class="px-4 py-3">Peserta</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in currentList" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.userName }}</td>
            <td class="px-4 py-3">{{ b.asetNama }}</td>
            <td class="px-4 py-3">{{ b.keperluan }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ b.tanggal }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ b.jamMulai }} - {{ b.jamSelesai }}</td>
            <td class="px-4 py-3">{{ b.peserta }} org</td>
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
            <td colspan="8" class="px-4 py-10 text-center text-gray-400">Tidak ada booking ruangan</td>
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

const store = useBookingsStore()
const tabs = [
  { key: 'all', label: 'Semua' },
  { key: 'pending', label: 'Menunggu' },
  { key: 'approved', label: 'Disetujui' },
  { key: 'rejected', label: 'Ditolak' },
]
const activeTab = ref('all')
const pendingCount = computed(() => store.ruangan.filter(b => b.status === 'pending').length)
const currentList = computed(() =>
  activeTab.value === 'all' ? store.ruangan : store.ruangan.filter(b => b.status === activeTab.value)
)

function approve(id) { store.updateStatus('ruangan', id, 'approved') }
function reject(id) { store.updateStatus('ruangan', id, 'rejected') }
</script>
