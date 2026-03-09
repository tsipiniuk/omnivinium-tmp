import { RouteRecordRaw } from 'vue-router'

const Users: Array<RouteRecordRaw> = [
  {
    path: '/users',
    name: 'users',
    meta: { permission: 'users.view' },
    component: () => import('@/views/user/Users.vue'),
  },
  {
    path: '/users/new',
    name: 'user-new',
    meta: { adminOnly: true },
    component: () => import('@/views/user/UserEdit.vue'),
  },
  {
    path: '/users/:id/edit',
    name: 'user-edit',
    meta: { adminOnly: true },
    component: () => import('@/views/user/UserEdit.vue'),
  },
  {
    path: '/me',
    name: 'profile',
    component: () => import('@/views/user/Profile.vue'),
  },
]

export default Users
