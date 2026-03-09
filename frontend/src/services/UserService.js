import http, { handleResponse } from './HttpCommon'

const BASE = '/api/v1/users'

export default {
  getUsers:   (params) => handleResponse(http.get(BASE, { params })),
  getUser:    (id)     => handleResponse(http.get(`${BASE}/${id}`)),
  createUser: (user)   => handleResponse(http.post(BASE, { user })),
  updateUser: (id, user) => handleResponse(http.put(`${BASE}/${id}`, { user })),
  deleteUser: (id)     => handleResponse(http.delete(`${BASE}/${id}`)),
}
