// src/features/orders/ordersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/apiClient'


export const fetchOrders = createAsyncThunk('orders/fetch', async () => { const res = await api.get('/orders'); return res.data })


const slice = createSlice({
name: 'orders',
initialState: { list: [], loading:false },
reducers: {},
extraReducers: builder => {
builder
.addCase(fetchOrders.pending, (s) => { s.loading = true })
.addCase(fetchOrders.fulfilled, (s,a) => { s.loading = false; s.list = a.payload })
.addCase(fetchOrders.rejected, (s) => { s.loading = false })
}
})
export default slice.reducer