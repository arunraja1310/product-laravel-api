// src/features/products/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/apiClient'

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/products')
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products')
    }
  }
)

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await api.post('/admin/products', productData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create product')
    }
  }
)

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/products/${id}`, data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update product')
    }
  }
)

const slice = createSlice({
name: 'products',
initialState: { list: [], loading: false, error: null },
reducers: {},
extraReducers: builder => {
builder
.addCase(fetchProducts.pending, s => { s.loading = true; s.error = null })
.addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.list = a.payload.data || a.payload })
.addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.payload })
.addCase(createProduct.pending, s => { s.loading = true; s.error = null })
.addCase(createProduct.fulfilled, (s, a) => { s.loading = false; s.list.push(a.payload.data || a.payload) })
.addCase(createProduct.rejected, (s, a) => { s.loading = false; s.error = a.payload })
.addCase(updateProduct.pending, s => { s.loading = true; s.error = null })
.addCase(updateProduct.fulfilled, (s, a) => { 
  s.loading = false; 
  const index = s.list.findIndex(p => p.id === (a.payload.data || a.payload).id);
  if (index !== -1) s.list[index] = a.payload.data || a.payload;
})
.addCase(updateProduct.rejected, (s, a) => { s.loading = false; s.error = a.payload })
}
})
export default slice.reducer

