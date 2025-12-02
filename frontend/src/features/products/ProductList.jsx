// src/features/products/ProductList.jsx
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './productsSlice'
import api from '../../api/apiClient'


export default function ProductList(){
const dispatch = useDispatch()
const { list, loading } = useSelector(s => s.products)
const user = JSON.parse(localStorage.getItem('user') || '{}')
const isAdmin = user.role === 'admin'


useEffect(()=>{ dispatch(fetchProducts()) }, [])


const addToCart = async (product) => {
try {
await api.post('/cart/add', { product_id: product.id, quantity: 1 })
alert('Added to cart')
} catch (e) { alert(e.response?.data?.message || 'Failed') }
}


return (
<div className="max-w-6xl mx-auto p-4">
<h1 className="text-2xl mb-4">Products</h1>
{loading && <div>Loading...</div>}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{list.map(p => (
<div key={p.id} className="bg-white p-4 rounded shadow">
<h3 className="font-semibold">{p.name}</h3>
<p className="text-sm">{p.description}</p>
<div className="mt-2">Price: ₹{p.price}</div>
<div className="mt-2">Stock: {p.stock}</div>
{!isAdmin && (
<button onClick={()=>addToCart(p)} className="mt-3 bg-blue-600 text-white px-3 py-1 rounded">Add to cart</button>
)}
</div>
))}
</div>
</div>
)
}