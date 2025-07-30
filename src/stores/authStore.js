import { defineStore } from "pinia";
import { ref, computed } from 'vue';
import { authAPI } from '@/services/api';

export const useAuthStore = defineStore('auth', () => {
    // State
    const user = ref(null);
    const token = ref(localStorage.getItem('token') || null);
    const isLoading = ref(false);

    // Getters
    const isAuthenticated = computed(() => !!token.value && !!user.value);
    const isAdmin = computed(() => user.value?.role === 'admin');
    const userName = computed(() => user.value?.name || '');

    // Actions
    async function login(credentials) {
        isLoading.value = true;
        try {
            const response = await authAPI.login(credentials);
            const { user: userData, token: authToken } = response.data;
            
            // Set user and token
            user.value = userData;
            token.value = authToken;
            
            // Store token in localStorage
            localStorage.setItem('token', authToken);
            localStorage.setItem('user', JSON.stringify(userData));
            
            return { success: true };
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message || 'Login failed';
            return { success: false, error: errorMessage };
        } finally {
            isLoading.value = false;
        }
    }

    async function register(userData) {
        isLoading.value = true;
        try {
            const response = await authAPI.register(userData);
            const { user: newUser, token: authToken } = response.data;
            
            // Set user and token
            user.value = newUser;
            token.value = authToken;
            
            // Store in localStorage
            localStorage.setItem('token', authToken);
            localStorage.setItem('user', JSON.stringify(newUser));
            
            return { success: true };
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
            return { success: false, error: errorMessage };
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchProfile() {
        if (!token.value) return;
        
        try {
            const response = await authAPI.getProfile();
            user.value = response.data;
            localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
            console.error('Failed to fetch profile:', error);
            logout();
        }
    }

    function logout() {
        user.value = null;
        token.value = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    function initializeAuth() {
        // Check if user is already logged in on app start
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (storedToken && storedUser) {
            token.value = storedToken;
            user.value = JSON.parse(storedUser);
            // Optionally fetch fresh profile data
            fetchProfile();
        }
    }

    return {
        // State
        user,
        token,
        isLoading,
        // Getters
        isAuthenticated,
        isAdmin,
        userName,
        // Actions
        login,
        register,
        logout,
        initializeAuth,
        fetchProfile
    };
});