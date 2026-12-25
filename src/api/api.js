import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_WEBAPP_BASE_URL
export const API_TIMEOUT = 45000

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
})

export const demoRequestApi = {
  createDemoRequest: (data) => apiClient.post('/marketing/demo-requests', data),
}

export default {
  apiClient,
  demoRequestApi,
}
