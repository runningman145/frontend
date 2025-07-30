<script setup>
import { ref, onMounted, computed } from 'vue'
import StatsCard from '@/components/StatsCard.vue'
import UserTable from '@/components/UserTable.vue'
import DeleteConfirmModal from '@/components/DeleteConfirmModal.vue'
import AdminStatsSection from '@/components/AdminStatsSection.vue'
import { useUsersStore } from '@/stores/usersStore'
import { useProductsStore } from '@/stores/productsStore'

// Use stores
const usersStore = useUsersStore()
const productsStore = useProductsStore()

// Admin statistics - computed from stores
const adminStats = computed(() => [
  { 
    name: 'Total Users', 
    value: usersStore.users.length.toString(), 
    change: '+12.5%', 
    changeType: 'positive' 
  },
  { 
    name: 'Total Products', 
    value: productsStore.products.length.toString(), 
    change: '+8.1%', 
    changeType: 'positive' 
  },
])

// Load data on component mount
onMounted(() => {
  usersStore.fetchUsers()
  productsStore.fetchProducts()
})

const showDeleteConfirm = ref(false)
const userToDelete = ref(null)

function deleteUser(user) {
  userToDelete.value = user
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  if (userToDelete.value) {
    const result = await usersStore.deleteUser(userToDelete.value.id)
    if (!result.success) {
      alert(`Error: ${result.error}`)
    }
  }
  showDeleteConfirm.value = false
  userToDelete.value = null
}

function cancelDelete() {
  showDeleteConfirm.value = false
  userToDelete.value = null
}

async function toggleUserStatus(user) {
  const result = await usersStore.toggleUserStatus(user.id)
  if (!result.success) {
    alert(`Error: ${result.error}`)
  }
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
              Admin Dashboard
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              Product overview and user management
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Admin Stats cards -->
      <StatsCard :stats="adminStats" />

      <!-- Delete Confirmation Modal -->
      <DeleteConfirmModal 
        :show="showDeleteConfirm"
        :user="userToDelete"
        @confirm-delete="confirmDelete"
        @cancel-delete="cancelDelete"
      />

      <!-- Users Management Table -->
      <UserTable 
        :users="usersStore.users"
        @delete-user="deleteUser"
        @toggle-user-status="toggleUserStatus"
      />

      <!-- Admin Stats Section -->
      <AdminStatsSection :users="usersStore.users" />
    </div>
  </div>
</template>
