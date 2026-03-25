<script setup>
import { ref, onMounted, computed } from 'vue'
import { useCategoriesStore } from '@/stores/categoriesStore'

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

const categoriesStore = useCategoriesStore()

// Image upload state
const selectedImage = ref(null)
const imagePreview = ref(null)

// Load categories when component mounts
onMounted(() => {
  categoriesStore.fetchCategories()
})

function handleImageSelect(event) {
  const file = event.target.files[0]
  if (file) {
    selectedImage.value = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

function saveProduct() {
  // Add the selected image file to the product data
  if (selectedImage.value) {
    props.product.imageFile = selectedImage.value
  }
  
  emit('save-product')
}

function cancelProduct() {
  // Reset image state
  selectedImage.value = null
  imagePreview.value = null
  emit('cancel-product')
}
</script>

<template>
  <div v-if="show" class="fixed inset-0 bg-black/30 backdrop-blur-sm overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-xl rounded-lg bg-white">
      <div class="mt-3">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          {{ editingProduct ? 'Edit Product' : 'Add New Product' }}
        </h3>
        <p v-if="editingProduct" class="text-sm text-gray-600 mb-4">
          Fill in only the fields you want to update. All fields are optional when editing.
        </p>
        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label 
                  for="productName" 
                  class="block text-sm font-medium text-gray-700">
              Product Name{{ editingProduct ? ' (optional)' : '' }}
            </label>
            <input 
                  v-model="product.name" 
                  type="text" id="productName" 
                  :required="!editingProduct"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
          <div>
            <label 
              for="productPrice" 
              class="block text-sm font-medium text-gray-700">
              Price(UGX){{ editingProduct ? ' (optional)' : '' }}
            </label>
            <input 
              v-model="product.price" 
              type="number" 
              step="0"
              min="0"
              id="productPrice" 
              :required="!editingProduct"
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
           <div>
            <label for="productSize" class="block text-sm font-medium text-gray-700">
              Size{{ editingProduct ? ' (optional)' : '' }}
            </label>
            <input v-model="product.size" type="text" id="productSize" :required="!editingProduct"
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
           <div>
            <label for="productWeight" class="block text-sm font-medium text-gray-700">Weight</label>
            <input v-model="product.weight" type="number" step="0.01" min="0" id="productWeight" 
                   class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
          </div>
          
          <div>
            <label for="productCategory" class="block text-sm font-medium text-gray-700">
              Category{{ editingProduct ? ' (optional)' : '' }}
            </label>
            <select v-model="product.category" id="productCategory" :required="!editingProduct"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
              <option value="">Select a category</option>
              <option v-for="category in categoriesStore.categories" :key="category.id" :value="category.name">
                {{ category.name }}
              </option>
            </select>
          </div>
          
          <div>
            <label for="productImage" class="block text-sm font-medium text-gray-700">Product Image</label>
            <input 
              @change="handleImageSelect" 
              type="file" 
              id="productImage" 
              accept="image/*"
              class="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100">
            
            <!-- Image Preview -->
            <div v-if="imagePreview" class="mt-2">
              <img :src="imagePreview" alt="Image preview" class="w-32 h-32 object-cover rounded-md border">
            </div>
            
            <!-- Current image (when editing) -->
            <div v-else-if="editingProduct && product.image" class="mt-2">
              <img :src="product.image" alt="Current product image" class="w-32 h-32 object-cover rounded-md border">
              <p class="text-xs text-gray-500 mt-1">Current image</p>
            </div>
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
