import { RouteRecordRaw } from 'vue-router'

const Auth: Array<RouteRecordRaw> = [
  {
    path: '/login',
    name: 'login',
    meta: { layout: 'empty-layout' },
    component: () => import('@/views/auth/Login.vue'),
  },
]

export default Auth
