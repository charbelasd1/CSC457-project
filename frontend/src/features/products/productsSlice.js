/**
 * productsSlice.js
 * 
 * This file implements Redux state management for products using Redux Toolkit.
 * It defines async thunks for API operations and a slice with reducers to handle
 * product state changes throughout the application.
 */

// Import Redux Toolkit utilities for creating thunks and slices
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
// Import API client for making HTTP requests
import client from '../../api/client.js'

/**
 * Async Thunks - Handle API operations and dispatch actions based on their status
 */

/**
 * Fetches all products from the API
 * @returns {Promise<Array>} Array of product objects
 */
export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await client.get('/products')
  return res.data
})

/**
 * Fetches a single product by its ID
 * @param {string|number} id - The product ID to fetch
 * @returns {Promise<Object>} The product object
 */
export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await client.get(`/products/${id}`)
  return res.data
})

/**
 * Creates a new product
 * @param {Object} payload - The product data to create
 * @returns {Promise<Object>} The created product object
 */
export const createProduct = createAsyncThunk('products/create', async (payload) => {
  const res = await client.post('/products', payload)
  return res.data
})

/**
 * Updates an existing product
 * @param {Object} params - Object containing id and data
 * @param {string|number} params.id - The product ID to update
 * @param {Object} params.data - The updated product data
 * @returns {Promise<Object>} The updated product object
 */
export const updateProduct = createAsyncThunk('products/update', async ({ id, data }) => {
  const res = await client.put(`/products/${id}`, data)
  return res.data
})

/**
 * Deletes a product by its ID
 * @param {string|number} id - The product ID to delete
 * @returns {Promise<Object>} The response data, typically containing deleted ID
 */
export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
  const res = await client.delete(`/products/${id}`)
  return res.data
})

/**
 * Products Slice - Defines the state structure and reducers for products
 */
const productsSlice = createSlice({
  name: 'products',
  // Initial state structure
  initialState: {
    items: [],       // Array of all products
    selected: null,  // Currently selected product (for details/edit views)
    status: 'idle',  // API request status: 'idle', 'loading', 'succeeded', 'failed'
    error: null      // Error message if request fails
  },
  // Standard reducers for synchronous operations
  reducers: {
    /**
     * Clears the currently selected product
     */
    clearSelected(state) {
      state.selected = null
    }
  },
  // Extra reducers to handle async thunk actions
  extraReducers: (builder) => {
    builder
      // --- Fetch All Products ---
      .addCase(fetchProducts.pending, (state) => {
        // Request started
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        // Request successful
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        // Request failed
        state.status = 'failed'
        state.error = action.error.message
      })
      
      // --- Fetch Product By ID ---
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selected = action.payload  // Store the fetched product as selected
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      
      // --- Create Product ---
      .addCase(createProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Add the new product to the items array
        state.items.push(action.payload)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      
      // --- Update Product ---
      .addCase(updateProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Find and update the product in the items array
        const idx = state.items.findIndex(i => i.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
        // Also update selected product if it's the same one
        if (state.selected && state.selected.id === action.payload.id) {
          state.selected = action.payload
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      
      // --- Delete Product ---
      .addCase(deleteProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Get the ID of the deleted product (handle different API response formats)
        const deletedId = action.payload.deleted?.id ?? action.meta.arg
        // Remove the deleted product from the items array
        state.items = state.items.filter(i => i.id !== deletedId)
        // Clear selected product if it was the one deleted
        if (state.selected && state.selected.id === deletedId) {
          state.selected = null
        }
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

// Export the synchronous action creator
export const { clearSelected } = productsSlice.actions
// Export the reducer as default
export default productsSlice.reducer
