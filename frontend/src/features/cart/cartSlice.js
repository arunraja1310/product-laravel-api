// src/features/cart/cartSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/apiClient'


export const fetchCart = createAsyncThunk('cart/fetch', async () => { const res = await api.get('/cart'); return res.data })
export const addToCart = createAsyncThunk('cart/add', async (payload, { rejectWithValue }) => { try { const res = await api.post('/cart/add', payload); return res.data } catch(e){ return rejectWithValue(e.response?.data) } })
export const updateCartItem = createAsyncThunk('cart/update', async ({ id, quantity }) => { const res = await api.put(`/cart/item/${id}`, { quantity }); return res.data })
export const removeCartItem = createAsyncThunk('cart/remove', async (id) => { const res = await api.delete(`/cart/item/${id}`); return res.data })


const slice = createSlice({
name: 'cart',
initialState: { items: [], loading:false, error:null },
reducers: {},
extraReducers: builder => {
builder
.addCase(fetchCart.pending, (s) => { s.loading = true })
.addCase(fetchCart.fulfilled, (s,a) => { s.loading = false; s.items = a.payload.items || a.payload.items || [] })
.addCase(fetchCart.rejected, (s) => { s.loading = false })
.addCase(addToCart.fulfilled, (s,a) => { s.items = a.payload.items || a.payload })
.addCase(updateCartItem.fulfilled, (s,a) => { s.items = a.payload.items || a.payload })
.addCase(removeCartItem.fulfilled, (s,a) => { /*keep it simple, refetch on UI*/ })
}
})
export default slice.reducer