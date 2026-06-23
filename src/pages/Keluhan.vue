<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-gray-500 text-sm">Laporkan keluhan terkait fasilitas kantor</p>
      <button @click="showForm = true" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Buat Keluhan</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Judul</th>
            <th class="px-4 py-3">Kategori</th>
            <th class="px-4 py-3">Pelapor</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Status</th>
            <th v-if="auth.role === 'admin'" class="px-4 py-3">Update Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="k in displayList" :key="k.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3">
              <p class="font-medium">{{ k.judul }}</p>
              <p class="text-gray-400 text-xs mt-0.5">{{ k.deskripsi }}</p>
            </td>
            <td class="px-4 py-3">
              <span class="bg-blue-100 text-blue-700 text-xs rounded px-2 py-0.5">{{ k.kategori }}</span>
            </td>
            <td class="px-4 py-3">{{ k.userName }}</td>
            <td class="px-4 py-3">{{ k.createdAt }}</td>
            <td class="px-4 py-3"><StatusBadge :status="k.status" /></td>
            <td v-if="auth.role === 'admin'" class="px-4 py-3">
              <select :value="k.status" @change="updateStatus(k.id, $event.target.value)"
                class="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none">
                <option value="baru">Baru</option>
                <option value="proses">Diproses</option>
                <option value="selesai">Selesai</option>
              </select>
            </td>
          </tr>
          <tr v-if="!displayList.length">
            <td :colspan="auth.role === 'admin' ? 6 : 5" class="px-4 py-10 text-center text-gray-400">Belum ada keluhan</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal :show="showForm" title="Buat Keluhan" @close="showForm = false">
      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
          <select v-model="form.kategori" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="">-- Pilih Kategori --</option>
            <option>Kendaraan</option>
            <option>Ruangan</option>
            <option>Drone</option>
            <option>Alat Kantor</option>
            <option>ATK</option>
            <option>Lainnya</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Judul Keluhan</label>
          <input v-model="form.judul" type="text" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Ringkasan keluhan" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea v-model="form.deskripsi" rows="3" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Jelaskan keluhan secara detail" />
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
import AppLayout from '../layouts/AppLayout.vue'
import Modal from '../components/Modal.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useAuthStore } from '../stores/auth'
import { useKeluhanStore } from '../stores/keluhan'

const auth = useAuthStore()
const store = useKeluhanStore()
const showForm = ref(false)
const form = reactive({ kategori: '', judul: '', deskripsi: '' })
const displayList = computed(() =>
  auth.role === 'admin' ? store.list : store.list.filter(k => k.userId === auth.user.id)
)

function submit() {
  store.add({ ...form, userId: auth.user.id, userName: auth.user.name })
  Object.assign(form, { kategori: '', judul: '', deskripsi: '' })
  showForm.value = false
}

function updateStatus(id, status) { store.updateStatus(id, status) }
</script>
