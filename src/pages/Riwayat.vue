<template>
  <AppLayout>
    <div class="mb-6 flex flex-wrap gap-2">
      <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
        :class="activeTab === t.key ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-300'"
        class="px-4 py-2 rounded-md text-sm font-medium transition">
        {{ t.label }}
      </button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Aset / Item</th>
            <th class="px-4 py-3">Detail</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in currentList" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.asetNama || atkLabel(b) }}</td>
            <td class="px-4 py-3 text-gray-500">{{ b.tujuan || b.keperluan || b.lokasi || '' }}</td>
            <td class="px-4 py-3">{{ b.tanggalMulai || b.tanggal || b.createdAt }}</td>
            <td class="px-4 py-3"><StatusBadge :status="b.status" /></td>
          </tr>
          <tr v-if="!currentList.length">
            <td colspan="4" class="px-4 py-10 text-center text-gray-400">Belum ada riwayat</td>
          </tr>
        </tbody>
      </table>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppLayout from '../layouts/AppLayout.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useAuthStore } from '../stores/auth'
import { useBookingsStore } from '../stores/bookings'
import { useATKStore } from '../stores/atk'

const auth = useAuthStore()
const store = useBookingsStore()
const atkStore = useATKStore()
const tabs = [
  { key: 'mobil', label: 'Mobil' },
  { key: 'ruangan', label: 'Ruangan' },
  { key: 'drone', label: 'Drone' },
  { key: 'alat', label: 'Alat Kantor' },
  { key: 'atk', label: 'ATK' },
]
const activeTab = ref('mobil')
const currentList = computed(() => {
  if (activeTab.value === 'atk') return atkStore.list.filter(a => a.userId === auth.user.id).slice().reverse()
  return store[activeTab.value].filter(b => b.userId === auth.user.id).slice().reverse()
})
function atkLabel(b) {
  if (!b.items) return ''
  return b.items.map(i => i.nama).join(', ')
}
</script>
