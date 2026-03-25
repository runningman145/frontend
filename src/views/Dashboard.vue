<script setup>
import { ref, onMounted, computed } from 'vue'
import StatsCard from '@/components/StatsCard.vue'
import ProductTable from '@/components/ProductTable.vue'
import ProductModal from '@/components/ProductModal.vue'
import { useProductsStore } from '@/stores/productsStore'

// Use products store
const productsStore = useProductsStore()

// User's product data - computed from store
const userStats = computed(() => [
  { 
    name: 'My Products', 
    value: (productsStore.products?.length || 0).toString(),
  },
])

const showProductForm = ref(false)
const editingProduct = ref(null)
const newProduct = ref({ name: '', price: '', size: '', weight: '', category: '', image: '', imageFile: null })

// Load products on component mount
onMounted(() => {
  productsStore.fetchMyProducts(1, 10) // Load first page with 10 items
})

function addProduct() {
  showProductForm.value = true
  editingProduct.value = null
  newProduct.value = { name: '', price: '', size: '', weight: '', category: '', image: '', imageFile: null }
}

function editProduct(product) {
  showProductForm.value = true
  editingProduct.value = product.id
  newProduct.value = { 
    ...product, 
    category: product.category_name,
    price: product.price.toLocaleString('en-UK'),
    weight: product.weight ? (product.weight / 100).toFixed(1) : '',
    imageFile: null 
  }
}

async function deleteProduct(productId) {
  const result = await productsStore.deleteProduct(productId)
  if (!result.success) {
    alert(`Error: ${result.error}`)
  }
}

async function saveProduct() {
  // Basic validation - only require fields for new products
  if (!editingProduct.value) {
    // For new products, all fields are required
    if (!newProduct.value.name || !newProduct.value.price.toLocaleString('en-UK') || !newProduct.value.size || !newProduct.value.category) {
      alert('Please fill in all required fields: Name, Price, Size, and Category')
      return
    }
  } else {
    // For updates, at least one field should be provided
    if (!newProduct.value.name && !newProduct.value.price && !newProduct.value.size && 
        !newProduct.value.category && !newProduct.value.weight && !newProduct.value.imageFile) {
      alert('Please provide at least one field to update')
      return
    }
  }

  let result
  if (editingProduct.value) {
    // Update existing product
    result = await productsStore.updateProduct(editingProduct.value, newProduct.value)
  } else {
    // Add new product
    result = await productsStore.createProduct(newProduct.value)
  }
  
  if (result.success) {
    showProductForm.value = false
    // Refresh the products list to ensure consistency
    await productsStore.fetchMyProducts()
  } else {
    alert(`Error: ${result.error}`)
  }
}

function cancelProduct() {
  showProductForm.value = false
  editingProduct.value = null
  newProduct.value = { name: '', price: '', size: '', weight: '', category: '', image: '', imageFile: null }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="py-6">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Page header -->
        <div class="md:flex md:items-center md:justify-between">
          <div class="min-w-0 flex-1">
            <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
              My Dashboard
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              Manage your products
            </p>
          </div>
          <div class="mt-4 flex md:ml-4 md:mt-0">
            <button @click="addProduct" type="button" class="inline-flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-800">
              Add Product
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Stats cards -->
      <StatsCard :stats="userStats" />

      <!-- Product Form Modal -->
      <ProductModal 
        :show="showProductForm"
        :editing-product="editingProduct"
        :product="newProduct"
        @save-product="saveProduct"
        @cancel-product="cancelProduct"
      />

      <!-- Products Table -->
      <ProductTable 
        :products="productsStore.products"
        :is-loading="productsStore.isLoading"
        @edit-product="editProduct"
        @delete-product="deleteProduct"
      />
    </div>
  </div>
</template>