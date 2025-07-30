<script setup>
defineProps({
  stats: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <!-- Stats cards -->
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
    <div v-for="stat in stats" :key="stat.name" class="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
      <div class="flex items-center">
        <div class="flex-1">
          <p class="text-sm font-medium text-gray-600">{{ stat.name }}</p>
          <p class="text-2xl font-semibold text-gray-900">{{ stat.value }}</p>
        </div>
      </div>
      <div class="mt-4">
        <div class="flex items-center text-sm">
          <span :class="[
            stat.changeType === 'positive' ? 'text-green-600' : 
            stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600',
            'font-medium'
          ]">
            {{ stat.change }}
          </span>
          <span class="ml-2 text-gray-500">from last month</span>
        </div>
      </div>
    </div>
  </div>
</template>
