import ProductCategory from '@/components/ProductCategory.vue'
import ProductList from '@/components/ProductList.vue'
import DashboardView from '@/views/Dashboard.vue'
import AdminDashboardView from '@/views/AdminDashboard.vue'
import LoginView from '@/views/Login.vue'
import RegisterView from '@/views/Register.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: ProductList,
      name: 'products'
    },
    {
        path: '/register',  
        component: RegisterView,
        name: 'register',
        meta: { requiresGuest: true }
    },
    {
        path: '/login', 
        component: LoginView,
        name: 'login',
        meta: { requiresGuest: true }
    },
    {
        path: '/dashboard',
        component: DashboardView,
        name: 'dashboard',
        meta: { requiresAuth: true }
    },
    {
        path: '/admin',
        component: AdminDashboardView,
        name: 'admin',
        meta: { requiresAuth: true }
    },
    {
        path: '/categories',
        component: ProductCategory,
        name: 'categories',
    }
  ],
});

// Router Guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Initialize auth store if not already done
  if (!authStore.user && localStorage.getItem('token')) {
    authStore.initializeAuth()
  }
  
  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // Redirect to login if not authenticated
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }
  }
  
  // Check if route requires guest (not authenticated)
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    // Redirect authenticated users to dashboard
    next({ name: 'dashboard' })
    return
  }
  
  // Allow navigation
  next()
})

export default router
