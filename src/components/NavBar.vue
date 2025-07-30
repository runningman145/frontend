<script setup>
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { onMounted } from 'vue';

// Use the auth store
const authStore = useAuthStore();

// Initialize auth on component mount
onMounted(() => {
  authStore.initializeAuth();
});

function handleLogout() {
  authStore.logout();
}
</script>

<template>
<nav class="bg-gray-800">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <!-- Shopping Bag Logo -->
          <div class="h-8 w-8 flex items-center justify-center">
            <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"/>
              <circle cx="9" cy="13" r="1" fill="currentColor"/>
              <circle cx="15" cy="13" r="1" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            <!-- Public store navigation -->
            <RouterLink :to="{name: 'products'}" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Products</RouterLink>
            <RouterLink :to="{name: 'categories'}" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Categories</RouterLink>
            
            <!-- User dashboard (shown when logged in) -->
            <template v-if="authStore.isAuthenticated">
              <RouterLink :to="{name: 'dashboard'}" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Dashboard</RouterLink>
              
              <!-- Admin dashboard (shown only for admins) -->
              <RouterLink v-if="authStore.isAdmin" :to="{ name: 'admin' }" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Admin</RouterLink>
            </template>
          </div>
        </div>
      </div>
      
      <!-- Right side navigation -->
      <div class="flex items-center space-x-4">
        <!-- Authentication links (shown when not logged in) -->
        <template v-if="!authStore.isAuthenticated">
          <RouterLink :to="{name: 'register'}" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Register</RouterLink>
          <RouterLink :to="{name: 'login'}" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Login</RouterLink>
        </template>
        
        <!-- User info and logout (shown when logged in) -->
        <template v-if="authStore.isAuthenticated">
          <span class="text-gray-300 text-sm">Hello, {{ authStore.userName || authStore.user?.name || 'User' }}</span>
          <button @click="handleLogout" class="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">Logout</button>
        </template>
      </div>
    </div>
  </div>
</nav>
</template>

<style scoped>
</style>

