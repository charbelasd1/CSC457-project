import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '../../api/client.js'

// Thunks (async actions)
export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await client.get('/products')
  return res.data
})

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await client.get(`/products/${id}`)
  return res.data
})

export const createProduct = createAsyncThunk('products/create', async (payload) => {
  const res = await client.post('/products', payload)
  return res.data
})

export const updateProduct = createAsyncThunk('products/update', async ({ id, data }) => {
  const res = await client.put(`/products/${id}`, data)
  return res.data
})

export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
  const res = await client.delete(`/products/${id}`)
  return res.data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selected: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearSelected(state) {
      state.selected = null
    }
  },
  extraReducers: (builder) => {
    builder
      // fetch all
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // fetch by id
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selected = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // create
      .addCase(createProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items.push(action.payload)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // update
      .addCase(updateProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const idx = state.items.findIndex(i => i.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
        if (state.selected && state.selected.id === action.payload.id) {
          state.selected = action.payload
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // delete
      .addCase(deleteProduct.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const deletedId = action.payload.deleted?.id ?? action.meta.arg
        state.items = state.items.filter(i => i.id !== deletedId)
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

export const { clearSelected } = productsSlice.actions
export default productsSlice.reducer
