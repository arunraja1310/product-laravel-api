// src/App.js
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import ProductList from './features/products/ProductList'
import AdminProductsList from './features/admin/AdminProductsList'
import AdminDashboard from './features/admin/AdminDashboard'
import AdminAddProduct from './features/admin/AdminAddProduct'
import AdminEditProduct from './features/admin/AdminEditProduct'
import AdminOrders from './features/admin/AdminOrders'
import UserDashboard from './features/user/UserDashboard'
import CartPage from './features/cart/CartPage'
import OrdersPage from './features/orders/OrdersPage'
import ProtectedRoute from './components/ProtectedRoute'


export default function App(){
return (
<div className="min-h-screen bg-gray-100">

<Routes>
<Route path="/" element={<Navigate to="/products" replace />} />
<Route path="/login" element={<LoginPage />} />
<Route path="/register" element={<RegisterPage />} />


<Route path="/products" element={<><NavBar /><ProductList /></>} />


<Route path="/cart" element={<><NavBar /><ProtectedRoute><CartPage /></ProtectedRoute></> } />
<Route path="/orders" element={<><NavBar /><ProtectedRoute><OrdersPage /></ProtectedRoute></> } />


<Route path="/dashboard/admin" element={<ProtectedRoute adminOnly><AdminDashboard/></ProtectedRoute>} />
<Route path="/admin/products/add" element={<ProtectedRoute adminOnly><AdminAddProduct/></ProtectedRoute>} />
<Route path="/admin/products/edit/:id" element={<ProtectedRoute adminOnly><AdminEditProduct/></ProtectedRoute>} />
<Route path="/admin/products" element={<ProtectedRoute adminOnly><AdminProductsList/></ProtectedRoute>} />
<Route path="/admin/orders" element={<ProtectedRoute adminOnly><AdminOrders/></ProtectedRoute>} />


<Route path="/dashboard/user" element={<ProtectedRoute><UserDashboard/></ProtectedRoute>} />


</Routes>
</div>
)
}