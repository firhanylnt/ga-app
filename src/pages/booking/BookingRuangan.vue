<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-gray-500 text-sm">Reservasi ruang rapat untuk keperluan meeting</p>
      <button @click="showForm = true" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Buat Booking</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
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
          <tr v-for="b in myBookings" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.asetNama }}</td>
            <td class="px-4 py-3">{{ b.keperluan }}</td>
            <td class="px-4 py-3">{{ b.tanggal }}</td>
            <td class="px-4 py-3">{{ b.jamMulai }} - {{ b.jamSelesai }}</td>
            <td class="px-4 py-3">{{ b.peserta }} org</td>
            <td class="px-4 py-3"><StatusBadge :status="b.status" /></td>
            <td class="px-4 py-3">
              <button v-if="b.status === 'pending'" @click="cancel(b.id)" class="text-red-500 text-xs hover:underline">Batalkan</button>
            </td>
          </tr>
          <tr v-if="!myBookings.length">
            <td colspan="7" class="px-4 py-10 text-center text-gray-400">Belum ada booking ruangan</td>
          </tr>
        </tbody>
      </table>
    </div>
    <Modal :show="showForm" title="Booking Ruangan" @close="showForm = false">
      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Ruangan</label>
          <select v-model="form.asetId" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="">-- Pilih Ruangan --</option>
            <option v-for="r in masterData.ruangan" :key="r.id" :value="r.id">{{ r.nama }} (Kapasitas {{ r.kapasitas }} org) — Lantai {{ r.lantai }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
          <input v-model="form.tanggal" type="date" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Jam Mulai</label>
            <input v-model="form.jamMulai" type="time" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Jam Selesai</label>
            <input v-model="form.jamSelesai" type="time" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keperluan</label>
          <input v-model="form.keperluan" type="text" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Keperluan meeting" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Jumlah Peserta</label>
          <input v-model.number="form.peserta" type="number" required min="1" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" @click="showForm = false" class="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md">Batal</button>
          <button type="submit" class="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-light">Kirim</button>
        </div>
      </form>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import AppLayout from '../../layouts/AppLayout.vue'
import Modal from '../../components/Modal.vue'
import StatusBadge from '../../components/StatusBadge.vue'
import { useAuthStore } from '../../stores/auth'
import { useBookingsStore } from '../../stores/bookings'
import { useMasterDataStore } from '../../stores/masterData'

const auth = useAuthStore()
const store = useBookingsStore()
const masterData = useMasterDataStore()
const showForm = ref(false)
const form = reactive({ asetId: '', tanggal: '', jamMulai: '', jamSelesai: '', keperluan: '', peserta: 1 })
const myBookings = computed(() => store.ruangan.filter(b => b.userId === auth.user.id).slice().reverse())

function submit() {
  const aset = masterData.ruangan.find(r => r.id === form.asetId)
  store.addBooking('ruangan', { ...form, userId: auth.user.id, userName: auth.user.name, asetNama: aset.nama })
  Object.assign(form, { asetId: '', tanggal: '', jamMulai: '', jamSelesai: '', keperluan: '', peserta: 1 })
  showForm.value = false
}

function cancel(id) { store.updateStatus('ruangan', id, 'rejected') }
</script>
