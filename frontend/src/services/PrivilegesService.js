import http, { handleResponse } from './HttpCommon'

export default {
  getPrivileges: () => handleResponse(http.get('/api/v1/privileges')),
}
