<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-white text-2xl font-bold">GA</span>
        </div>
        <h1 class="text-2xl font-bold text-primary">Aplikasi General Affair</h1>
        <p class="text-gray-500 text-sm mt-1">Badan Bank Tanah</p>
      </div>
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input v-model="email" type="email" required placeholder="nama@bbt.go.id"
            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input v-model="password" type="password" required placeholder="••••••••"
            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <p v-if="error" class="text-red-500 text-sm mb-4">{{ error }}</p>
        <button type="submit" class="w-full bg-primary text-white py-2 rounded-md font-medium hover:bg-primary-light transition">
          Masuk
        </button>
      </form>
      <div class="mt-6 p-3 bg-gray-50 rounded-md text-xs text-gray-500">
        <p class="font-medium mb-1">Demo Accounts:</p>
        <p>karyawan@bbt.go.id | admin@bbt.go.id</p>
        <p>driver@bbt.go.id | resepsionis@bbt.go.id</p>
        <p class="mt-1">Password: password123</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    auth.login(email.value, password.value)
    router.push('/dashboard')
  } catch (e) {
    error.value = e.message
  }
}
</script>
