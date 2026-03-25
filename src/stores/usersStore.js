import { defineStore } from 'pinia'
import { ref } from 'vue'
import { usersAPI } from '@/services/api'

export const useUsersStore = defineStore('users', () => {
  // State
  const users = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Actions
  async function fetchUsers() {
    isLoading.value = true
    error.value = null
    try {
      const response = await usersAPI.getAll()
      users.value = response.data || []
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch users'
      users.value = [] // Reset to empty array on error
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    users,
    isLoading,
    error,
    // Actions
    fetchUsers,
  }
})
