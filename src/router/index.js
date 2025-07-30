import ProductCategory from '@/components/ProductCategory.vue'
import ProductList from '@/components/ProductList.vue'
import DashboardView from '@/views/Dashboard.vue'
import AdminDashboardView from '@/views/AdminDashboard.vue'
import LoginView from '@/views/Login.vue'
import RegisterView from '@/views/Register.vue'
import { createRouter, createWebHistory } from 'vue-router'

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
    },
    {
        path: '/login', 
        component: LoginView,
        name: 'login',
    },
    {
        path: '/dashboard',
        component: DashboardView,
        name: 'dashboard',
    },
    {
        path: '/admin',
        component: AdminDashboardView,
        name: 'admin',
    },
    {
        path: '/categories',
        component: ProductCategory,
        name: 'categories',
    }
  ],
});

export default router
