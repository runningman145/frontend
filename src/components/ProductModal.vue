<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  editingProduct: {
    type: Number,
    default: null
  },
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['save-product', 'cancel-product'])

function saveProduct() {
  emit('save-product')
}

function cancelProduct() {
  emit('cancel-product')
}
</script>

<template>
  <!-- Product Form Modal -->
  <div v-if="show" class="fixed inset-0 bg-black/30 backdrop-blur-sm overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-xl rounded-lg bg-white">
      <div class="mt-3">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          {{ editingProduct ? 'Edit Product' : 'Add New Product' }}
        </h3>
        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label 
                  for="productName" 
                  class="block text-sm font-medium text-gray-700">Product Name
            </label>
            <input 
                  v-model="product.name" 
                  type="text" id="productName" 
                  required 
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
          <div>
            <label 
              for="productPrice" 
              class="block text-sm font-medium text-gray-700">Price
            </label>
            <input 
              v-model="product.price" 
              type="text" id="productPrice" 
              required 
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
           <div>
            <label for="productSize" class="block text-sm font-medium text-gray-700">Size</label>
            <input v-model="product.size" type="text" id="productSize" required 
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
           <div>
            <label for="productWeight" class="block text-sm font-medium text-gray-700">Weight</label>
            <input v-model="product.weight" type="text" id="productWeight" required 
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
           <div>
            <label for="productCategory" class="block text-sm font-medium text-gray-700">Category</label>
            <input v-model="product.category" type="text" id="productCategory" required 
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
          <div class="flex justify-end space-x-3 pt-4">
            <button @click="cancelProduct" type="button" 
                    class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" 
                    class="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-transparent rounded-md hover:bg-gray-700">
              {{ editingProduct ? 'Update' : 'Add' }} Product
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
