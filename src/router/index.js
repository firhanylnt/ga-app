import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/login', component: () => import('../pages/Login.vue'), meta: { public: true } },
  { path: '/dashboard', component: () => import('../pages/Dashboard.vue') },
  { path: '/booking/mobil', component: () => import('../pages/booking/BookingMobil.vue'), meta: { roles: ['karyawan', 'admin'] } },
  { path: '/booking/ruangan', component: () => import('../pages/booking/BookingRuangan.vue'), meta: { roles: ['karyawan', 'admin'] } },
  { path: '/booking/drone', component: () => import('../pages/booking/BookingDrone.vue'), meta: { roles: ['karyawan', 'admin'] } },
  { path: '/booking/alat', component: () => import('../pages/booking/BookingAlat.vue'), meta: { roles: ['karyawan', 'admin'] } },
  { path: '/atk', component: () => import('../pages/PermohonanATK.vue'), meta: { roles: ['karyawan', 'admin'] } },
  { path: '/keluhan', component: () => import('../pages/Keluhan.vue') },
  { path: '/riwayat', component: () => import('../pages/Riwayat.vue'), meta: { roles: ['karyawan'] } },
  { path: '/admin/kelola', component: () => import('../pages/admin/KelolaPeminjaman.vue'), meta: { roles: ['admin'] } },
  { path: '/admin/master-data', component: () => import('../pages/admin/MasterData.vue'), meta: { roles: ['admin'] } },
  { path: '/admin/users', component: () => import('../pages/admin/UserManagement.vue'), meta: { roles: ['admin'] } },
  { path: '/driver/tugas', component: () => import('../pages/driver/TugasDriver.vue'), meta: { roles: ['driver'] } },
  { path: '/resepsionis/ruangan', component: () => import('../pages/resepsionis/KelolaRuangan.vue'), meta: { roles: ['resepsionis'] } },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.public) return next()
  if (!auth.isLoggedIn) return next('/login')
  if (to.meta.roles && !to.meta.roles.includes(auth.role)) return next('/dashboard')
  next()
})

export default router
