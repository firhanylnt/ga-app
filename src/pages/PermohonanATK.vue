<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-gray-500 text-sm">Pengajuan kebutuhan alat tulis kantor</p>
      <button @click="showForm = true" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Buat Permohonan</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">No</th>
            <th class="px-4 py-3">Item ATK</th>
            <th class="px-4 py-3">Keperluan</th>
            <th class="px-4 py-3">Tanggal</th>
            <th class="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(a, i) in myList" :key="a.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 text-gray-400">{{ i + 1 }}</td>
            <td class="px-4 py-3">
              <div class="flex flex-wrap gap-1">
                <span v-for="item in a.items" :key="item.nama"
                  class="inline-block bg-gray-100 text-gray-700 text-xs rounded px-2 py-0.5">
                  {{ item.nama }} ({{ item.jumlah }} {{ item.satuan }})
                </span>
              </div>
            </td>
            <td class="px-4 py-3">{{ a.keperluan }}</td>
            <td class="px-4 py-3">{{ a.createdAt }}</td>
            <td class="px-4 py-3"><StatusBadge :status="a.status" /></td>
          </tr>
          <tr v-if="!myList.length">
            <td colspan="5" class="px-4 py-10 text-center text-gray-400">Belum ada permohonan ATK</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal :show="showForm" title="Permohonan ATK" @close="showForm = false">
      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <div class="flex justify-between items-center mb-2">
            <label class="block text-sm font-medium text-gray-700">Daftar Item ATK</label>
            <button type="button" @click="addItem" class="text-primary text-xs font-medium hover:underline">+ Tambah Item</button>
          </div>
          <div v-for="(item, i) in form.items" :key="i" class="flex gap-2 mb-2">
            <input v-model="item.nama" type="text" required placeholder="Nama ATK"
              class="flex-1 border border-gray-300 rounded px-3 py-2 text-sm" />
            <input v-model.number="item.jumlah" type="number" required min="1" placeholder="Jml"
              class="w-16 border border-gray-300 rounded px-3 py-2 text-sm" />
            <input v-model="item.satuan" type="text" required placeholder="Satuan"
              class="w-24 border border-gray-300 rounded px-3 py-2 text-sm" />
            <button v-if="form.items.length > 1" type="button" @click="removeItem(i)"
              class="text-red-400 hover:text-red-600 text-xl leading-none px-1">×</button>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keperluan</label>
          <textarea v-model="form.keperluan" rows="2" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="Jelaskan keperluan ATK" />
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
import { useATKStore } from '../stores/atk'

const auth = useAuthStore()
const store = useATKStore()
const showForm = ref(false)
const form = reactive({ items: [{ nama: '', jumlah: 1, satuan: 'pcs' }], keperluan: '' })
const myList = computed(() => store.list.filter(a => a.userId === auth.user.id).slice().reverse())

function addItem() { form.items.push({ nama: '', jumlah: 1, satuan: 'pcs' }) }
function removeItem(i) { form.items.splice(i, 1) }
function submit() {
  store.add({ items: JSON.parse(JSON.stringify(form.items)), keperluan: form.keperluan, userId: auth.user.id, userName: auth.user.name })
  Object.assign(form, { items: [{ nama: '', jumlah: 1, satuan: 'pcs' }], keperluan: '' })
  showForm.value = false
}
</script>
