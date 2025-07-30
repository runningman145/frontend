<script setup>
const props = defineProps({
  users: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <!-- Quick Stats Summary -->
  <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
    <!-- Top Performers -->
    <div class="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Top Performing Users</h3>
      <div class="space-y-3">
        <div v-for="user in users.slice().sort((a, b) => b.products - a.products).slice(0, 3)" 
             :key="user.id" class="flex items-center justify-between">
          <div class="flex items-center">
            <div class="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
              <span class="text-xs font-medium text-gray-700">{{ user.name.charAt(0) }}</span>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-900">{{ user.name }}</p>
              <p class="text-xs text-gray-500">{{ user.products }} products</p>
            </div>
          </div>
          <span class="text-sm font-medium text-gray-900">{{ user.revenue }}</span>
        </div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Platform Activity</h3>
      <div class="space-y-3">
        <div class="flex items-center text-sm">
          <span class="h-2 w-2 bg-green-400 rounded-full mr-3"></span>
          <span class="text-gray-700">5 new users registered today</span>
        </div>
        <div class="flex items-center text-sm">
          <span class="h-2 w-2 bg-blue-400 rounded-full mr-3"></span>
          <span class="text-gray-700">23 new products listed</span>
        </div>
      </div>
    </div>
  </div>
</template>
