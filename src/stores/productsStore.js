import { defineStore } from 'pinia'
import { ref } from 'vue'
import { productsAPI } from '@/services/api'

export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Actions
  async function fetchProducts() {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getAll()
      products.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch products'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchProductsByCategory(categoryId) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getByCategory(categoryId)
      products.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch products'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function searchProducts(query) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.search(query)
      products.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to search products'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchFeaturedProducts() {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getFeatured()
      products.value = response.data
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch featured products'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function createProduct(productData) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.create(productData)
      products.value.push(response.data)
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to create product'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function updateProduct(id, productData) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.update(id, productData)
      const index = products.value.findIndex(p => p.id === id)
      if (index > -1) {
        products.value[index] = response.data
      }
      return { success: true, data: response.data }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to update product'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function deleteProduct(id) {
    isLoading.value = true
    error.value = null
    try {
      await productsAPI.delete(id)
      const index = products.value.findIndex(p => p.id === id)
      if (index > -1) {
        products.value.splice(index, 1)
      }
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete product'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    products,
    isLoading,
    error,
    // Actions
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
    fetchFeaturedProducts,
    createProduct,
    updateProduct,
    deleteProduct
  }
})
