import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../auth'
import api from '@/lib/axios'

vi.mock('@/lib/axios')

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with default state', () => {
    const store = useAuthStore()
    expect(store.user).toBeNull()
    expect(store.isAuthenticated).toBe(false)
  })

  it('fetches user correctly', async () => {
    const store = useAuthStore()
    const mockUser = { id: 1, name: 'Test User' }

    // @ts-ignore
    api.get.mockResolvedValueOnce({ data: mockUser })

    await store.fetchUser()

    expect(store.user).toEqual(mockUser)
    expect(store.isAuthenticated).toBe(true)
    expect(api.get).toHaveBeenCalledWith('/api/user')
  })
})
