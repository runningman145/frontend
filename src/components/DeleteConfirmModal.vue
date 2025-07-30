<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  user: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['confirm-delete', 'cancel-delete'])

function confirmDelete() {
  emit('confirm-delete')
}

function cancelDelete() {
  emit('cancel-delete')
}
</script>

<template>
  <!-- Delete Confirmation Modal -->
  <div v-if="show" class="fixed inset-0 bg-black/30 backdrop-blur-sm overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-xl rounded-lg bg-white">
      <div class="mt-3 text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
          <span class="text-red-600 text-xl">⚠️</span>
        </div>
        <h3 class="text-lg leading-6 font-medium text-gray-900 mt-4">Delete User</h3>
        <div class="mt-2 px-7 py-3">
          <p class="text-sm text-gray-500">
            Are you sure you want to delete {{ user?.name }}? This action cannot be undone.
          </p>
        </div>
        <div class="flex justify-center space-x-3 pt-4">
          <button @click="cancelDelete" type="button" 
                  class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            Cancel
          </button>
          <button @click="confirmDelete" type="button" 
                  class="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700">
            Delete User
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
