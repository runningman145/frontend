<script setup>
const props = defineProps({
  products: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['edit-product', 'delete-product'])

function editProduct(product) {
  emit('edit-product', product)
}

function deleteProduct(productId) {
  emit('delete-product', productId)
}
</script>

<template>
  <div class="bg-white border border-gray-200 rounded-lg shadow-sm">
    <div class="px-6 py-4 border-b border-gray-200">
      <h3 class="text-lg font-medium text-gray-900">My Products</h3>
    </div>
    <div class="overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Weight(g)</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-if="isLoading">
            <td colspan="6" class="px-6 py-4 text-center text-sm text-gray-500">
              Loading products...
            </td>
          </tr>
          <tr v-else-if="!products || products.length === 0">
            <td colspan="6" class="px-6 py-4 text-center text-sm text-gray-500">
              No products found
            </td>
          </tr>
          <tr v-else v-for="product in (products || [])" :key="product.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ product.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ product.price.toLocaleString('en-UK') }} UGX
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ product.size }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ (product.weight / 100).toFixed(2) }}g
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ product.category_name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
              <button 
                @click="editProduct(product)" 
                class="text-gray-600 hover:text-green-400 bg-white border border-gray-300 px-3 py-1 rounded-md text-xs font-medium hover:bg-gray-50 transition-colors duration-200"
              >
                Edit
              </button>
              <button 
                @click="deleteProduct(product.id)" 
                class="text-red-600 hover:text-red-900 bg-white border border-red-300 px-3 py-1 rounded-md text-xs font-medium hover:bg-red-50 transition-colors duration-200"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
