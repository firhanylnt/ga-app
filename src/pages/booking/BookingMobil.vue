<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-gray-500 text-sm">Pesan kendaraan dinas untuk keperluan operasional</p>
      <button @click="showForm = true" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">
        + Buat Booking
      </button>
    </div>

    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Kendaraan</th>
            <th class="px-4 py-3">Tujuan</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Keterangan</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in myBookings" :key="b.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ b.asetNama }}</td>
            <td class="px-4 py-3">{{ b.tujuan }}</td>
            <td class="px-4 py-3">{{ b.tanggalMulai }}</td>
            <td class="px-4 py-3 text-gray-400">{{ b.keterangan || '—' }}</td>
            <td class="px-4 py-3"><StatusBadge :status="b.status" /></td>
            <td class="px-4 py-3">
              <button v-if="b.status === 'pending'" @click="cancelBooking(b.id)"
                class="text-red-500 text-xs hover:underline">Batalkan</button>
            </td>
          </tr>
          <tr v-if="!myBookings.length">
            <td colspan="6" class="px-4 py-10 text-center text-gray-400">Belum ada booking kendaraan</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal :show="showForm" title="Buat Booking Mobil" @close="showForm = false">
      <form @submit.prevent="submitBooking" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Kendaraan</label>
          <select v-model="form.asetId" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="">-- Pilih Kendaraan --</option>
            <option v-for="m in availableMobil" :key="m.id" :value="m.id">{{ m.nama }} ({{ m.plat }}) — {{ m.warna }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tujuan</label>
          <input v-model="form.tujuan" required type="text" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Tujuan perjalanan" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Mulai</label>
            <input v-model="form.tanggalMulai" required type="date" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Selesai</label>
            <input v-model="form.tanggalSelesai" required type="date" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
          <textarea v-model="form.keterangan" rows="2" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Keterangan tambahan (opsional)" />
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" @click="showForm = false" class="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50">Batal</button>
          <button type="submit" class="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-light">Kirim Permohonan</button>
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
const form = reactive({ asetId: '', tujuan: '', tanggalMulai: '', tanggalSelesai: '', keterangan: '' })

const myBookings = computed(() => store.mobil.filter(b => b.userId === auth.user.id).slice().reverse())
const availableMobil = computed(() => masterData.mobil.filter(m => m.status === 'tersedia'))

function submitBooking() {
  const aset = masterData.mobil.find(m => m.id === form.asetId)
  store.addBooking('mobil', { ...form, userId: auth.user.id, userName: auth.user.name, asetNama: `${aset.nama} ${aset.plat}` })
  Object.assign(form, { asetId: '', tujuan: '', tanggalMulai: '', tanggalSelesai: '', keterangan: '' })
  showForm.value = false
}

function cancelBooking(id) {
  store.updateStatus('mobil', id, 'rejected')
}
</script>
