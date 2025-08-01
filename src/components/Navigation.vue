<template>
  <div class="bg-white">
    <!-- Mobile menu -->
    <TransitionRoot as="template" :show="open">
      <Dialog class="relative z-40 lg:hidden" @close="open = false">
        <TransitionChild as="template" enter="transition-opacity ease-linear duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="transition-opacity ease-linear duration-300" leave-from="opacity-100" leave-to="opacity-0">
          <div class="fixed inset-0 bg-black/25" />
        </TransitionChild>
        <div class="fixed inset-0 z-40 flex">
          <TransitionChild as="template" enter="transition ease-in-out duration-300 transform" enter-from="-translate-x-full" enter-to="translate-x-0" leave="transition ease-in-out duration-300 transform" leave-from="translate-x-0" leave-to="-translate-x-full">
            <DialogPanel class="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
              <div class="flex px-4 pt-5 pb-2">
                <button type="button" class="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400" @click="open = false">
                  <span class="absolute -inset-0.5" />
                  <span class="sr-only">Close menu</span>
                  <XMarkIcon class="size-6" aria-hidden="true" />
                </button>
              </div>

  

              <div class="space-y-6 border-t border-gray-200 px-4 py-6">
                <div v-for="page in navigation.pages" :key="page.name" class="flow-root">
                  <RouterLink 
                    :to="{ name: page.route }" 
                    class="-m-2 block p-2 font-medium text-gray-900"
                    @click="open = false"
                  >
                    {{ page.name }}
                  </RouterLink>
                </div>
              </div>

              <div class="space-y-6 border-t border-gray-200 px-4 py-6">
                <template v-if="authStore.isAuthenticated">
                  <div class="flow-root">
                    <span class="-m-2 block p-2 font-medium text-gray-900">Hello, {{ authStore.userName }}</span>
                  </div>
                  <div class="flow-root">
                    <RouterLink 
                      :to="{ name: 'dashboard' }" 
                      class="-m-2 block p-2 font-medium text-gray-900"
                      @click="open = false"
                    >
                      Dashboard
                    </RouterLink>
                  </div>
                  <div class="flow-root">
                    <button 
                      @click="handleLogout" 
                      class="-m-2 block p-2 font-medium text-gray-900 w-full text-left"
                    >
                      Sign out
                    </button>
                  </div>
                </template>
                <template v-else>
                  <div class="flow-root">
                    <RouterLink 
                      :to="{ name: 'login' }" 
                      class="-m-2 block p-2 font-medium text-gray-900"
                      @click="open = false"
                    >
                      Sign in
                    </RouterLink>
                  </div>
                  <div class="flow-root">
                    <RouterLink 
                      :to="{ name: 'register' }" 
                      class="-m-2 block p-2 font-medium text-gray-900"
                      @click="open = false"
                    >
                      Create account
                    </RouterLink>
                  </div>
                </template>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </TransitionRoot>

    <header class="relative bg-white">
      <p class="flex h-10 items-center justify-center bg-gray-800 px-4 text-sm font-medium text-white sm:px-6 lg:px-8">This store is still under construction!</p>

      <nav aria-label="Top" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="border-b border-gray-200">
          <div class="flex h-16 items-center">
            <button type="button" class="relative rounded-md bg-white p-2 text-gray-400 lg:hidden" @click="open = true">
              <span class="absolute -inset-0.5" />
              <span class="sr-only">Open menu</span>
              <Bars3Icon class="size-6" aria-hidden="true" />
            </button>

            <!-- Logo -->
            <div class="ml-4 flex lg:ml-0">
              <RouterLink :to="{ name: 'products' }" class="flex items-center space-x-2">
                <ShoppingBagIcon class="h-8 w-8 text-gray-800" aria-hidden="true" />
                <span class="text-xl font-bold text-gray-900">Shop</span>
                <span class="sr-only">ShopApp - Your Shopping Destination</span>
              </RouterLink>
            </div>

            <!-- Flyout menus -->
            <div class="hidden lg:ml-8 lg:block lg:self-stretch">
              <div class="flex h-full space-x-8">
                <RouterLink 
                  v-for="page in navigation.pages" 
                  :key="page.name" 
                  :to="{ name: page.route }" 
                  class="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800"
                >
                  {{ page.name }}
                </RouterLink>
              </div>
            </div>

            <div class="ml-auto flex items-center">
              <div class="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                <template v-if="authStore.isAuthenticated">
                  <span class="text-sm text-gray-700">Hello, {{ authStore.userName }}</span>
                  <span class="h-6 w-px bg-gray-200" aria-hidden="true" />
                  <RouterLink 
                    :to="{ name: 'dashboard' }" 
                    class="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Dashboard
                  </RouterLink>
                  <span class="h-6 w-px bg-gray-200" aria-hidden="true" />
                  <button 
                    @click="handleLogout" 
                    class="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Sign out
                  </button>
                </template>
                <template v-else>
                  <RouterLink 
                    :to="{ name: 'login' }" 
                    class="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Sign in
                  </RouterLink>
                  <span class="h-6 w-px bg-gray-200" aria-hidden="true" />
                  <RouterLink 
                    :to="{ name: 'register' }" 
                    class="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Create account
                  </RouterLink>
                </template>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import {
  Dialog,
  DialogPanel,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'
import { Bars3Icon, XMarkIcon, ShoppingBagIcon } from '@heroicons/vue/24/outline'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}

const navigation = {
  pages: [
    { name: 'Products', route: 'products' },
    { name: 'Categories', route: 'categories' },
  ],
}

const open = ref(false)
</script>