import { defineStore } from 'pinia'
import api from '@/lib/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any | null,
    isAuthenticated: false,
  }),
  actions: {
    async fetchUser() {
      try {
        const { data } = await api.get('/api/user')
        this.user = data
        this.isAuthenticated = true
      } catch (error) {
        this.user = null
        this.isAuthenticated = false
      }
    },
    async login(credentials: any) {
      await api.get('/sanctum/csrf-cookie')
      await api.post('/api/login', credentials)
      await this.fetchUser()
    },
    async register(details: any) {
      await api.get('/sanctum/csrf-cookie')
      await api.post('/api/register', details)
      await this.fetchUser()
    },
    async logout() {
      await api.post('/api/logout')
      this.user = null
      this.isAuthenticated = false
    }
  }
})
