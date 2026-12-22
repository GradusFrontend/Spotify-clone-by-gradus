import axios from 'axios'
import { getAccessToken } from './auth'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

api.interceptors.request.use(async config => {
    config.headers.Authorization = `Bearer ${await getAccessToken({ force: config.retried })}`
    return config
})

// If Spotify rejects the token early, refresh it and repeat the request once
api.interceptors.response.use(undefined, error => {
    const { config, response } = error
    if (response?.status !== 401 || config.retried) throw error
    return api({ ...config, retried: true })
})

export default api
