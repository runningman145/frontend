import { defineStore } from 'pinia'
import { ref } from 'vue'
import { productsAPI } from '@/services/api'

export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Actions
  async function fetchProducts(pageId = 1, pageSize = 10) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getAll(pageId, pageSize)
      products.value = response.data || []
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch products'
      products.value = [] // Reset to empty array on error
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchProductsByCategory(categoryName, pageId = 1, pageSize = 10) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getByCategory(categoryName, pageId, pageSize)
      products.value = response.data || []
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch products'
      products.value = [] // Reset to empty array on error
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchMyProducts(pageId = 1, pageSize = 10) {
    isLoading.value = true
    error.value = null
    try {
      const response = await productsAPI.getMyProducts(pageId, pageSize)
      products.value = response.data || []
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch your products'
      products.value = [] // Reset to empty array on error
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function createProduct(productData) {
    isLoading.value = true
    error.value = null
    try {
      // Create FormData to match server expectations
      const formData = new FormData()
      formData.append('name', productData.name)
      formData.append('size', productData.size)
      formData.append('price', productData.price || 0) 
      formData.append('category_name', productData.category)
      
      if (productData.weight) {
        formData.append('weight', Math.round(parseFloat(productData.weight) * 100) || 0) 
      }
      
      // Add image if provided
      if (productData.imageFile) {
        formData.append('image', productData.imageFile)
      }
      
      const response = await productsAPI.create(formData)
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
      // Create FormData to match server expectations - only append non-empty fields
      const formData = new FormData()
      
      // Only append fields that have values
      if (productData.name && productData.name.trim()) {
        formData.append('name', productData.name.trim())
      }
      if (productData.size && productData.size.trim()) {
        formData.append('size', productData.size.trim())
      }
      if (productData.price && parseFloat(productData.price) > 0) {
        formData.append('price', productData.price)
      }
      if (productData.category && productData.category.trim()) {
        formData.append('category_name', productData.category.trim())
      }
      if (productData.weight && parseFloat(productData.weight) > 0) {
        formData.append('weight', Math.round(parseFloat(productData.weight) * 100))
      }
      if (productData.imageFile) {
        formData.append('image', productData.imageFile)
      }
      
      const response = await productsAPI.update(id, formData)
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
    fetchMyProducts,
    createProduct,
    updateProduct,
    deleteProduct
  }
})
