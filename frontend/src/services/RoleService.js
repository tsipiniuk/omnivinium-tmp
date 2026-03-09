import http, { handleResponse } from './HttpCommon'

const BASE = '/api/v1/roles'

export default {
  getRoles:    ()          => handleResponse(http.get(BASE)),
  getRole:     (id)        => handleResponse(http.get(`${BASE}/${id}`)),
  createRole:  (role)      => handleResponse(http.post(BASE, { role })),
  updateRole:  (id, role)  => handleResponse(http.put(`${BASE}/${id}`, { role })),
  deleteRole:  (id, replacementRoleId) =>
    handleResponse(http.delete(`${BASE}/${id}`, { params: { replacement_role_id: replacementRoleId } })),
  duplicateRole:         (id)        => handleResponse(http.post(`${BASE}/${id}/duplicate`)),
  getRolePermissions:    (id)        => handleResponse(http.get(`${BASE}/${id}/permissions`)),
  updateRolePermissions: (id, codes) =>
    handleResponse(http.put(`${BASE}/${id}/permissions`, { privilege_codes: codes })),
}
