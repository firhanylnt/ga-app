<template>
  <AppLayout>
    <div class="mb-6 flex flex-wrap gap-2">
      <button v-for="t in tabs" :key="t.key" @click="activeTab = t.key"
        :class="activeTab === t.key ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-300'"
        class="px-4 py-2 rounded-md text-sm font-medium transition">{{ t.label }}</button>
    </div>
    <div class="flex justify-between items-center mb-4">
      <p class="text-sm text-gray-500">{{ currentList.length }} data terdaftar</p>
      <button @click="openAdd" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Tambah</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200 overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th v-for="col in currentCols" :key="col.key" class="px-4 py-3">{{ col.label }}</th>
            <th v-if="activeTab !== 'atk'" class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in currentList" :key="item.id" class="border-b last:border-0 hover:bg-gray-50">
            <td v-for="col in currentCols" :key="col.key" class="px-4 py-3">{{ item[col.key] }}</td>
            <td v-if="activeTab !== 'atk'" class="px-4 py-3">
              <span :class="item.status === 'tersedia' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'"
                class="text-xs px-2 py-0.5 rounded-full">{{ item.status }}</span>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(item)" class="text-blue-500 text-xs hover:underline mr-2">Edit</button>
              <button @click="deleteItem(item.id)" class="text-red-500 text-xs hover:underline">Hapus</button>
            </td>
          </tr>
          <tr v-if="!currentList.length">
            <td :colspan="currentCols.length + (activeTab !== 'atk' ? 2 : 1)" class="px-4 py-10 text-center text-gray-400">Tidak ada data</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal :show="showForm" :title="editing ? 'Edit Data' : 'Tambah Data'" @close="closeForm">
      <form @submit.prevent="saveItem" class="space-y-3">
        <div v-for="col in currentCols" :key="col.key">
          <label class="block text-sm font-medium text-gray-700 mb-1">{{ col.label }}</label>
          <input v-model="form[col.key]" :type="col.type || 'text'" required
            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div v-if="activeTab !== 'atk'">
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select v-model="form.status" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="tersedia">Tersedia</option>
            <option value="dipinjam">Dipinjam</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" @click="closeForm" class="px-4 py-2 text-sm border border-gray-300 rounded-md">Batal</button>
          <button type="submit" class="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-light">Simpan</button>
        </div>
      </form>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import AppLayout from '../../layouts/AppLayout.vue'
import Modal from '../../components/Modal.vue'
import { useMasterDataStore } from '../../stores/masterData'

const store = useMasterDataStore()
const tabs = [
  { key: 'mobil', label: 'Kendaraan' },
  { key: 'ruangan', label: 'Ruangan' },
  { key: 'drone', label: 'Drone' },
  { key: 'alat', label: 'Alat Kantor' },
  { key: 'atk', label: 'ATK' },
]
const COLS = {
  mobil: [
    { key: 'nama', label: 'Nama Kendaraan' },
    { key: 'plat', label: 'Plat Nomor' },
    { key: 'warna', label: 'Warna' },
    { key: 'tahun', label: 'Tahun', type: 'number' },
  ],
  ruangan: [
    { key: 'nama', label: 'Nama Ruangan' },
    { key: 'kapasitas', label: 'Kapasitas (org)', type: 'number' },
    { key: 'lantai', label: 'Lantai' },
    { key: 'fasilitas', label: 'Fasilitas' },
  ],
  drone: [
    { key: 'nama', label: 'Nama Drone' },
    { key: 'serialNumber', label: 'Serial Number' },
    { key: 'kondisi', label: 'Kondisi' },
  ],
  alat: [
    { key: 'nama', label: 'Nama Alat' },
    { key: 'kode', label: 'Kode' },
    { key: 'kondisi', label: 'Kondisi' },
  ],
  atk: [
    { key: 'nama', label: 'Nama ATK' },
    { key: 'satuan', label: 'Satuan' },
    { key: 'stok', label: 'Stok', type: 'number' },
  ],
}

const activeTab = ref('mobil')
const showForm = ref(false)
const editing = ref(null)
const form = reactive({})

const currentCols = computed(() => COLS[activeTab.value])
const currentList = computed(() => store[activeTab.value])

function openAdd() {
  editing.value = null
  Object.keys(form).forEach(k => delete form[k])
  form.status = 'tersedia'
  showForm.value = true
}

function openEdit(item) {
  editing.value = item.id
  Object.assign(form, { ...item })
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  editing.value = null
}

function saveItem() {
  if (editing.value) store.update(activeTab.value, editing.value, { ...form })
  else store.add(activeTab.value, { ...form })
  closeForm()
}

function deleteItem(id) {
  if (confirm('Hapus data ini?')) store.remove(activeTab.value, id)
}
</script>
