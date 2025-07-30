import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('categoryStore', {
    state: () => ({
        categories: [],
    }),
    action: {
        // fetch categories from backend
    }
})
