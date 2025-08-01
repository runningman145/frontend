<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const formData = ref({
  fullName: '',
  userName: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errorMessage = ref('')

async function handleRegister() {
  errorMessage.value = ''
  
  // Basic validation
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Passwords do not match'
    return
  }
  
  // Prepare data for backend (exclude confirmPassword)
  const registrationData = {
    full_name: formData.value.fullName,
    username: formData.value.userName,
    email: formData.value.email,
    password: formData.value.password
  }
  
  const result = await authStore.register(registrationData)
  
  if (result.success) {
    // Redirect to dashboard after successful registration
    router.push({ name: 'dashboard' })
  } else {
    errorMessage.value = result.error || 'Registration failed. Please try again.'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-start justify-center px-6 pt-16 pb-12 lg:px-8 bg-gray-50">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h2 class="text-2xl/9 font-bold tracking-tight text-gray-900">Create your account</h2>
      </div>

      <div class="bg-white border border-gray-300 rounded-lg shadow-md p-8">
        <form @submit.prevent="handleRegister" class="space-y-6">
          <!-- Error message -->
          <div v-if="errorMessage" class="rounded-md bg-red-50 p-4">
            <div class="text-sm text-red-700">{{ errorMessage }}</div>
          </div>
          
          <div>
            <label for="fullName" class="block text-sm/6 font-medium text-gray-900">Full name</label>
            <div class="mt-2">
              <input 
                type="text" 
                name="fullName" 
                id="fullName" 
                v-model="formData.fullName"
                autocomplete="name" 
                required 
                class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:text-sm/6" 
              />
            </div>
          </div>

          <div>
            <label for="userName" class="block text-sm/6 font-medium text-gray-900">Username</label>
            <div class="mt-2">
              <input 
                type="text" 
                name="userName" 
                id="userName" 
                v-model="formData.userName"
                autocomplete="username" 
                required 
                class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:text-sm/6" 
              />
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
            <div class="mt-2">
              <input 
                type="email" 
                name="email" 
                id="email" 
                v-model="formData.email"
                autocomplete="email" 
                required 
                class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:text-sm/6" 
              />
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm/6 font-medium text-gray-900">Password</label>
            <div class="mt-2">
              <input 
                type="password" 
                name="password" 
                id="password" 
                v-model="formData.password"
                autocomplete="new-password" 
                required 
                class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:text-sm/6" 
              />
            </div>
          </div>

          <div>
            <label for="confirmPassword" class="block text-sm/6 font-medium text-gray-900">Confirm password</label>
            <div class="mt-2">
              <input 
                type="password" 
                name="confirmPassword" 
                id="confirmPassword" 
                v-model="formData.confirmPassword"
                autocomplete="new-password" 
                required 
                class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-600 sm:text-sm/6" 
              />
            </div>
          </div>

          <div>
            <button 
              type="submit" 
              :disabled="authStore.isLoading"
              class="flex w-full justify-center rounded-md bg-gray-800 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ authStore.isLoading ? 'Creating account...' : 'Create account' }}
            </button>
          </div>
        </form>

        <p class="mt-10 text-center text-sm/6 text-gray-500">
          Already have an account?
          {{ ' ' }}
          <RouterLink :to="{name: 'login'}" class="font-semibold text-gray-600 hover:text-gray-500">Sign in here</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>