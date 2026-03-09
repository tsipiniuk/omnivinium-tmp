import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import users from './users'
import Home from '../views/Dashboard.vue'
import auth from './auth'

const PUBLIC_PATHS = ['/login']

function canAccess(code: string): boolean {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user?.role?.is_full_access) return true
    return user?.granted_codes?.includes(code) ?? false
  } catch {
    return false
  }
}

function isAdmin(): boolean {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    return user?.role?.is_full_access || user?.role?.role_type === 'ADMINISTRATOR'
  } catch {
    return false
  }
}

const RouterMain: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'dashboard',
    component: Home,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    meta: { layout: 'empty-layout' },
    component: () => import('@/views/NotFound.vue'),
  },
]

const routes = [...RouterMain, ...auth, ...users]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.query.locale) {
    localStorage.setItem('locale', to.query.locale as string)
  }

  const token = localStorage.getItem('token')
  const isPublic = PUBLIC_PATHS.includes(to.path)

  if (!token && !isPublic) return next('/login')
  if (token && isPublic) return next('/')

  const permission = to.meta?.permission as string | undefined
  if (permission && !canAccess(permission)) return next({ name: 'dashboard' })

  if (to.meta?.adminOnly && !isAdmin()) return next({ name: 'dashboard' })

  next()
})

export default router
