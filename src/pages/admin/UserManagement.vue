<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <p class="text-sm text-gray-500">{{ usersStore.list.length }} pengguna terdaftar</p>
      <button @click="openAdd" class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-light">+ Tambah User</button>
    </div>
    <div class="bg-white rounded-lg border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 border-b">
          <tr class="text-left text-gray-500">
            <th class="px-4 py-3">Nama</th>
            <th class="px-4 py-3">Email</th>
            <th class="px-4 py-3">Role</th>
            <th class="px-4 py-3">Divisi</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in usersStore.list" :key="u.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="px-4 py-3 font-medium">{{ u.nama }}</td>
            <td class="px-4 py-3 text-gray-500">{{ u.email }}</td>
            <td class="px-4 py-3">
              <span class="bg-blue-100 text-blue-700 text-xs rounded px-2 py-0.5">{{ ROLE_LABELS[u.role] }}</span>
            </td>
            <td class="px-4 py-3">{{ u.divisi }}</td>
            <td class="px-4 py-3">
              <span :class="u.status === 'aktif' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
                class="text-xs px-2 py-0.5 rounded-full">{{ u.status }}</span>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(u)" class="text-blue-500 text-xs hover:underline mr-2">Edit</button>
              <button @click="deleteUser(u.id)" class="text-red-500 text-xs hover:underline">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal :show="showForm" :title="editing ? 'Edit User' : 'Tambah User'" @close="closeForm">
      <form @submit.prevent="save" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
          <input v-model="form.nama" required type="text" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input v-model="form.email" required type="email" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select v-model="form.role" required class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="karyawan">Karyawan</option>
            <option value="admin">Admin GA</option>
            <option value="driver">Driver</option>
            <option value="resepsionis">Resepsionis</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Divisi</label>
          <input v-model="form.divisi" required type="text" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select v-model="form.status" class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="aktif">Aktif</option>
            <option value="nonaktif">Non-aktif</option>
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
import { ref, reactive } from 'vue'
import AppLayout from '../../layouts/AppLayout.vue'
import Modal from '../../components/Modal.vue'
import { useUsersStore } from '../../stores/users'

const usersStore = useUsersStore()
const ROLE_LABELS = { karyawan: 'Karyawan', admin: 'Admin GA', driver: 'Driver', resepsionis: 'Resepsionis' }
const showForm = ref(false)
const editing = ref(null)
const form = reactive({ nama: '', email: '', role: 'karyawan', divisi: '', status: 'aktif' })

function openAdd() {
  editing.value = null
  Object.assign(form, { nama: '', email: '', role: 'karyawan', divisi: '', status: 'aktif' })
  showForm.value = true
}

function openEdit(u) {
  editing.value = u.id
  Object.assign(form, { ...u })
  showForm.value = true
}

function closeForm() { showForm.value = false }

function save() {
  if (editing.value) usersStore.update(editing.value, { ...form })
  else usersStore.add({ ...form })
  closeForm()
}

function deleteUser(id) {
  if (confirm('Hapus user ini?')) usersStore.remove(id)
}
</script>
