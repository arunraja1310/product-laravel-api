// src/app/store.js
import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import productsReducer from '../features/products/productsSlice'
import cartReducer from '../features/cart/cartSlice'
import ordersReducer from '../features/orders/ordersSlice'


const store = configureStore({
reducer: {
auth: authReducer,
products: productsReducer,
cart: cartReducer,
orders: ordersReducer,
}
})
export default store