import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import users from './users'
import Home from '../views/Dashboard.vue'
import auth from './auth'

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

let allRoutes: Array<RouteRecordRaw> = []
allRoutes = allRoutes.concat(RouterMain, auth, users)
const routes = allRoutes

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.query.locale) {
    localStorage.setItem('locale', to.query.locale as string)
  }
  next()
  return
})

export default router
