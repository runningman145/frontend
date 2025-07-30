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
      users.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch users'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function updateUser(id, userData) {
    isLoading.value = true
    error.value = null
    try {
      const response = await usersAPI.update(id, userData)
      const index = users.value.findIndex(u => u.id === id)
      if (index > -1) {
        users.value[index] = response.data
      }
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to update user'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function deleteUser(id) {
    isLoading.value = true
    error.value = null
    try {
      await usersAPI.delete(id)
      const index = users.value.findIndex(u => u.id === id)
      if (index > -1) {
        users.value.splice(index, 1)
      }
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete user'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function toggleUserStatus(id) {
    isLoading.value = true
    error.value = null
    try {
      const response = await usersAPI.toggleStatus(id)
      const index = users.value.findIndex(u => u.id === id)
      if (index > -1) {
        users.value[index] = response.data
      }
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to toggle user status'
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
    updateUser,
    deleteUser,
    toggleUserStatus
  }
})
