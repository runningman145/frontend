<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCategoriesStore } from '@/stores/categoriesStore'
import { useProductsStore } from '@/stores/productsStore'

const router = useRouter()
const categoriesStore = useCategoriesStore()
const productsStore = useProductsStore()

// Load categories when component mounts
onMounted(() => {
  categoriesStore.fetchCategories(1, 5) // Load first page with 20 categories
})

// Handle category click to filter products
function handleCategoryClick(category) {
  // Filter products by category and navigate to products page
  productsStore.fetchProductsByCategory(category.name, 1, 5)
  router.push({ name: 'products', query: { category: category.name } })
}
</script>

<template>
  <div class="bg-gray-100">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
        <h2 class="text-2xl font-bold text-gray-900">Categories</h2>

        <!-- Loading state -->
        <div v-if="categoriesStore.isLoading" class="text-center py-12">
          <div class="text-gray-500">Loading categories...</div>
        </div>

        <!-- Error state -->
        <div v-else-if="categoriesStore.error" class="text-center py-12">
          <div class="text-red-500">{{ categoriesStore.error }}</div>
          <button 
            @click="categoriesStore.fetchCategories()" 
            class="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Try Again
          </button>
        </div>

        <!-- Categories grid -->
        <div v-else-if="categoriesStore.categories.length > 0" class="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:space-y-0 lg:gap-x-6">
          <div 
            v-for="category in categoriesStore.categories" 
            :key="category.id || category.name" 
            class="group relative cursor-pointer"
            @click="handleCategoryClick(category)"
          >
            <img 
              :src="category.imageSrc || category.image" 
              :alt="category.imageAlt || category.name" 
              class="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square" 
            />
            <h3 class="mt-6 text-sm text-gray-500">
              <span class="absolute inset-0" />
              {{ category.name }}
            </h3>
            <p class="text-base font-semibold text-gray-900">{{ category.description }}</p>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else class="text-center py-12">
          <div class="text-gray-500">No categories available</div>
        </div>
      </div>
    </div>
  </div>
</template>

