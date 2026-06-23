<template>
  <AppLayout>
    <div class="mb-6 flex flex-wrap gap-2">
      <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
        :class="activeTab === t.key ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-300'"
        class="px-4 py-2 rounded-md text-sm font-medium transition">
        {{ t.label }}
        <span v-if="t.key === 'upcoming' && upcomingCount" class="ml-1 bg-orange-400 text-white text-xs rounded-full px-1.5">{{ upcomingCount }}</span>
      </button>
    </div>
    <div class="grid gap-4">
      <div v-for="b in currentList" :key="b.id" class="bg-white rounded-lg border border-gray-200 p-5">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <h3 class="font-semibold text-gray-800">{{ b.userName }}</h3>
              <StatusBadge :status="b.status" />
            </div>
            <p class="text-gray-600 text-sm">{{ b.tujuan }}</p>
            <div class="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
              <span><i class="fas fa-car mr-1"></i>{{ b.asetNama }}</span>
              <span><i class="fas fa-calendar-day mr-1"></i>{{ b.tanggalMulai }}{{ b.tanggalSelesai !== b.tanggalMulai ? ` s/d ${b.tanggalSelesai}` : '' }}</span>
              <span v-if="b.keterangan"><i class="fas fa-sticky-note mr-1"></i>{{ b.keterangan }}</span>
            </div>
          </div>
          <button v-if="b.status === 'approved'" @click="complete(b.id)"
            class="bg-green-600 text-white text-sm px-4 py-2 rounded-md hover:bg-green-700 whitespace-nowrap flex-shrink-0">
            <i class="fas fa-check mr-1"></i>Selesai
          </button>
        </div>
      </div>
      <div v-if="!currentList.length" class="bg-white rounded-lg border border-gray-200 p-12 text-center text-gray-400">
        Tidak ada tugas {{ tabs.find(t => t.key === activeTab)?.label.toLowerCase() }}
      </div>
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
  { key: 'upcoming', label: 'Mendatang' },
  { key: 'today', label: 'Hari Ini' },
  { key: 'completed', label: 'Selesai' },
]
const activeTab = ref('upcoming')
const today = new Date().toISOString().split('T')[0]

const upcomingCount = computed(() =>
  store.mobil.filter(b => b.status === 'approved' && b.tanggalMulai >= today).length
)

const currentList = computed(() => {
  if (activeTab.value === 'today') return store.mobil.filter(b => b.status === 'approved' && b.tanggalMulai === today)
  if (activeTab.value === 'completed') return store.mobil.filter(b => b.status === 'completed').slice().reverse()
  return store.mobil.filter(b => b.status === 'approved' && b.tanggalMulai >= today)
})

function complete(id) { store.updateStatus('mobil', id, 'completed') }
</script>
