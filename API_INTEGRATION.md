# Vue Frontend with Go Backend Integration

This guide explains how to integrate your Vue.js frontend with your Go backend using Axios.

## Setup Complete ✅

I've already set up the following for you:

### 1. API Service (`src/services/api.js`)
- Configured Axios instance with base URL
- Request/Response interceptors for authentication
- Organized API endpoints by feature (auth, products, users, categories)

### 2. Pinia Stores
- **authStore.js**: Handles authentication with real API calls
- **productsStore.js**: Manages product CRUD operations
- **usersStore.js**: Handles user management for admin features

### 3. Environment Configuration (`.env`)
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## Expected Go Backend API Structure

Your Go backend should provide these endpoints:

### Authentication Endpoints
```
POST /api/auth/login
POST /api/auth/register
GET  /api/auth/profile
POST /api/auth/refresh
```

### Products Endpoints
```
GET    /api/products                    - Get all products
GET    /api/products/:id                - Get product by ID
GET    /api/products?category=:id       - Get products by category
GET    /api/products/featured           - Get featured products
GET    /api/products/search?q=:query    - Search products
POST   /api/products                    - Create new product
PUT    /api/products/:id                - Update product
DELETE /api/products/:id                - Delete product
```

### Users Endpoints (Admin)
```
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
PATCH  /api/users/:id/toggle-status
```

### Categories Endpoints
```
GET    /api/categories         - Get all categories
GET    /api/categories/:id     - Get category by ID
POST   /api/categories         - Create new category (admin)
PUT    /api/categories/:id     - Update category (admin)
DELETE /api/categories/:id     - Delete category (admin)
```

## Expected JSON Response Formats

### Login Response
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "jwt_token_here"
}
```

### Product Response
```json
{
  "id": 1,
  "name": "Product Name",
  "price": "$99.99",
  "size": "M",
  "weight": 500,
  "category": "Electronics",
  "description": "Product description here",
  "image": "https://example.com/image.jpg",
  "imageSrc": "https://example.com/image.jpg",
  "imageAlt": "Alt text for image",
  "featured": true,
  "inStock": true,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### Products List Response
```json
[
  {
    "id": 1,
    "name": "Product 1",
    "price": "$99.99",
    "image": "https://example.com/image1.jpg",
    "category": "Electronics"
  },
  {
    "id": 2,
    "name": "Product 2", 
    "price": "$149.99",
    "image": "https://example.com/image2.jpg",
    "category": "Accessories"
  }
]
```

### Category Response
```json
{
  "id": 1,
  "name": "Electronics",
  "description": "Work from home accessories",
  "image": "https://example.com/category-image.jpg",
  "imageSrc": "https://example.com/category-image.jpg",
  "imageAlt": "Electronics category image",
  "productCount": 25,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### Error Response
```json
{
  "message": "Error description here"
}
```

## How to Use

### 1. Start Your Go Backend
Make sure your Go server is running on `http://localhost:8080`

### 2. Update API Base URL (if different)
Edit `.env` file if your backend runs on a different port:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 3. Using the Stores in Components

#### Authentication Example
```vue
<script setup>
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

async function handleLogin(credentials) {
  const result = await authStore.login(credentials)
  if (result.success) {
    // Success - user is now logged in
    router.push('/dashboard')
  } else {
    // Show error message
    alert(result.error)
  }
}
</script>
```

#### Products Example
```vue
<script setup>
import { useProductsStore } from '@/stores/productsStore'
import { onMounted } from 'vue'

const productsStore = useProductsStore()

onMounted(() => {
  productsStore.fetchProducts()
})

async function createProduct(productData) {
  const result = await productsStore.createProduct(productData)
  if (!result.success) {
    alert(result.error)
  }
}
</script>

<template>
  <div v-if="productsStore.isLoading">Loading...</div>
  <div v-else-if="productsStore.error">Error: {{ productsStore.error }}</div>
  <div v-else>
    <!-- Display products -->
    <div v-for="product in productsStore.products" :key="product.id">
      {{ product.name }}
    </div>
  </div>
</template>
```

## CORS Configuration

Make sure your Go backend has CORS configured to allow requests from your frontend:

```go
// Example Go CORS middleware
func enableCORS(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
        w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
        
        if r.Method == "OPTIONS" {
            w.WriteHeader(http.StatusOK)
            return
        }
        
        next.ServeHTTP(w, r)
    })
}
```

## JWT Authentication

The API service automatically:
- Adds `Authorization: Bearer {token}` header to requests
- Handles 401 responses by redirecting to login
- Stores/retrieves tokens from localStorage

## Error Handling

All API calls return a consistent format:
```javascript
{
  success: boolean,
  data?: any,      // On success
  error?: string   // On failure
}
```

## Testing API Integration

1. Start your Go backend
2. Start the Vue dev server: `npm run dev`
3. Try logging in with valid credentials
4. Check browser Network tab to see API requests
5. Check browser Console for any errors

## Troubleshooting

### CORS Errors
- Ensure your Go backend has CORS middleware configured
- Check that the allowed origins include your frontend URL

### 404 Errors
- Verify your Go backend routes match the expected endpoints
- Check that the API base URL in `.env` is correct

### Authentication Issues
- Ensure your Go backend returns user and token in the expected format
- Check that JWT tokens are being properly validated

### Network Errors
- Verify your Go backend is running
- Check the network tab in browser dev tools
- Ensure firewall isn't blocking the connection

## Features Included

✅ User authentication (login/register)  
✅ Product CRUD operations  
✅ User management (admin only)  
✅ Loading states and error handling  
✅ Automatic token management  
✅ Request/response interceptors  
✅ Environment configuration  
✅ Component separation and reusability  

Your Vue frontend is now ready to communicate with your Go backend! 🚀
