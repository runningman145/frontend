import { defineStore } from 'pinia'
import { ref } from 'vue'
import { categoriesAPI } from '@/services/api'

export const useCategoriesStore = defineStore('categories', () => {
  // State
  const categories = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Actions
  async function fetchCategories(pageId = 1, pageSize = 5) {
    isLoading.value = true
    error.value = null
    try {
      const response = await categoriesAPI.getAll(pageId, pageSize)
      categories.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch categories'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function createCategory(categoryData) {
    isLoading.value = true
    error.value = null
    try {
      const response = await categoriesAPI.create(categoryData)
      categories.value.push(response.data)
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to create category'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function updateCategory(id, categoryData) {
    isLoading.value = true
    error.value = null
    try {
      const response = await categoriesAPI.update(id, categoryData)
      const index = categories.value.findIndex(c => c.id === id)
      if (index > -1) {
        categories.value[index] = response.data
      }
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to update category'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function deleteCategory(id) {
    isLoading.value = true
    error.value = null
    try {
      await categoriesAPI.delete(id)
      const index = categories.value.findIndex(c => c.id === id)
      if (index > -1) {
        categories.value.splice(index, 1)
      }
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete category'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    categories,
    isLoading,
    error,
    // Actions
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory
  }
})
