<template>
  <span :class="classes" class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium">
    {{ LABELS[status] || status }}
  </span>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps(['status'])
const LABELS = {
  pending: 'Menunggu',
  approved: 'Disetujui',
  rejected: 'Ditolak',
  completed: 'Selesai',
  baru: 'Baru',
  proses: 'Diproses',
  selesai: 'Selesai',
}
const COLOR_MAP = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
  baru: 'bg-gray-100 text-gray-800',
  proses: 'bg-yellow-100 text-yellow-800',
  selesai: 'bg-green-100 text-green-800',
}
const classes = computed(() => COLOR_MAP[props.status] || 'bg-gray-100 text-gray-800')
</script>
