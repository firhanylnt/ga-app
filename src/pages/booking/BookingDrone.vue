<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-gray-500 text-sm">Peminjaman drone operasional</p>
      <button @click="showForm = true" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Buat Booking</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Drone</th>
            <th class="px-4 py-3">Lokasi</th>
            <th class="px-4 py-3">Keperluan</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in myBookings" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.asetNama }}</td>
            <td class="px-4 py-3">{{ b.lokasi }}</td>
            <td class="px-4 py-3">{{ b.keperluan }}</td>
            <td class="px-4 py-3">{{ b.tanggalMulai }}</td>
            <td class="px-4 py-3"><StatusBadge :status="b.status" /></td>
            <td class="px-4 py-3">
              <button v-if="b.status === 'pending'" @click="cancel(b.id)" class="text-red-500 text-xs hover:underline">Batalkan</button>
            </td>
          </tr>
          <tr v-if="!myBookings.length">
            <td colspan="6" class="px-4 py-10 text-center text-gray-400">Belum ada booking drone</td>
          </tr>
        </tbody>
      </table>
    </div>
    <Modal :show="showForm" title="Booking Drone" @close="showForm = false">
      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Drone</label>
          <select v-model="form.asetId" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="">-- Pilih Drone --</option>
            <option v-for="d in masterData.drone.filter(x => x.status === 'tersedia')" :key="d.id" :value="d.id">{{ d.nama }} ({{ d.serialNumber }})</option>
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Mulai</label>
            <input v-model="form.tanggalMulai" type="date" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Selesai</label>
            <input v-model="form.tanggalSelesai" type="date" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Lokasi Penggunaan</label>
          <input v-model="form.lokasi" type="text" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Nama lokasi / alamat" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keperluan</label>
          <textarea v-model="form.keperluan" rows="2" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Jelaskan keperluan penggunaan drone" />
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" @click="showForm = false" class="px-4 py-2 text-sm border border-gray-300 rounded-md">Batal</button>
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
const form = reactive({ asetId: '', tanggalMulai: '', tanggalSelesai: '', lokasi: '', keperluan: '' })
const myBookings = computed(() => store.drone.filter(b => b.userId === auth.user.id).slice().reverse())

function submit() {
  const aset = masterData.drone.find(d => d.id === form.asetId)
  store.addBooking('drone', { ...form, userId: auth.user.id, userName: auth.user.name, asetNama: aset.nama })
  Object.assign(form, { asetId: '', tanggalMulai: '', tanggalSelesai: '', lokasi: '', keperluan: '' })
  showForm.value = false
}

function cancel(id) { store.updateStatus('drone', id, 'rejected') }
</script>
