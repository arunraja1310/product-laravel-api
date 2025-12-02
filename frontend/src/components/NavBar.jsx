// src/components/NavBar.js
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'


export default function NavBar(){
const { user } = useSelector(s => s.auth)
const dispatch = useDispatch()
const navigate = useNavigate()

const handleLogout = () => {
dispatch(logout())
navigate('/login')
}

return (
<nav className="bg-white shadow">
<div className="max-w-6xl mx-auto px-4">
<div className="flex justify-between">
<div className="flex space-x-4">
<Link to="/products" className="py-5 px-3">Products</Link>
{user && <Link to="/cart" className="py-5 px-3">Cart</Link>}
{user && <Link to="/orders" className="py-5 px-3">Orders</Link>}
{user?.role === 'admin' && <Link to="/dashboard/admin" className="py-5 px-3">Admin</Link>}
</div>
<div className="flex items-center space-x-4">
{!user && <Link to="/login" className="py-2 px-3">Login</Link>}
{!user && <Link to="/register" className="py-2 px-3">Register</Link>}
{user && <button onClick={handleLogout} className="py-2 px-3">Logout</button>}
</div>
</div>
</div>
</nav>
)
}