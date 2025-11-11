import { RouteRecordRaw } from 'vue-router'

const Users: Array<RouteRecordRaw> = [
  {
    path: '/users/new',
    name: 'user-new',
    component: () => import('@/views/user/UserEdit.vue'),
  },
  {
    path: '/users',
    name: 'users',
    component: () => import('@/views/user/Users.vue'),
  },
  {
    path: '/users/:id/edit',
    name: 'user-edit',
    component: () => import('@/views/user/UserEdit.vue'),
  },
  {
    path: '/me',
    name: 'profile',
    component: () => import('@/views/user/Profile.vue'),
  },
]

export default Users
