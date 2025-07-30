<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/productsStore'

const route = useRoute()
const productsStore = useProductsStore()

// Load products when component mounts
onMounted(() => {
  loadProducts()
})

// Watch for route changes to handle category filtering
watch(() => route.query.category, () => {
  loadProducts()
})

// Load products based on route query parameters
function loadProducts() {
  const categoryId = route.query.category
  if (categoryId) {
    productsStore.fetchProductsByCategory(categoryId)
  } else {
    productsStore.fetchProducts()
  }
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <h2 class="sr-only">Products</h2>

      <!-- Loading state -->
      <div v-if="productsStore.isLoading" class="text-center py-12">
        <div class="text-gray-500">Loading products...</div>
      </div>

      <!-- Error state -->
      <div v-else-if="productsStore.error" class="text-center py-12">
        <div class="text-red-500">{{ productsStore.error }}</div>
        <button 
          @click="productsStore.fetchProducts()" 
          class="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Try Again
        </button>
      </div>

      <!-- Products grid -->
      <div v-else-if="productsStore.products.length > 0" class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        <div 
          v-for="product in productsStore.products" 
          :key="product.id" 
          class="group cursor-pointer"
        >
          <img 
            :src="product.imageSrc || product.image" 
            :alt="product.imageAlt || product.name" 
            class="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8" 
          />
          <h3 class="mt-4 text-sm text-gray-700">{{ product.name }}</h3>
          <p class="mt-1 text-lg font-medium text-gray-900">{{ product.price }}</p>
          <p v-if="product.category" class="text-xs text-gray-500">{{ product.category }}</p>
        </div>
      </div>

      <!-- Empty state -->
      <div v-else class="text-center py-12">
        <div class="text-gray-500">No products available</div>
      </div>
    </div>
  </div>
</template>
