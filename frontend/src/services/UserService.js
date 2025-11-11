import { http, handleResponse } from './HttpCommon'

export default class UserService {
  getUsers(params) {
    return handleResponse(http.get('/users', { params }))
  }

  setUser(user) {
    return handleResponse(http.post('/users', { user }))
  }

  getUser(id) {
    return handleResponse(http.get(`/users/${id}`))
  }

  updateUser(id, user) {
    return handleResponse(http.put(`/users/${id}`, { user }))
  }

  deleteUser(id) {
    return handleResponse(http.delete(`/users/${id}`))
  }

  getRoles() {
    return handleResponse(http.get('/users/roles'))
  }
}
