// src/features/orders/OrdersPage.jsx
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrders } from './ordersSlice'


export default function OrdersPage(){
const dispatch = useDispatch()
const { list, loading } = useSelector(s => s.orders)
useEffect(()=>{ dispatch(fetchOrders()) }, [])
return (
<div className="max-w-4xl mx-auto p-4">
<h2 className="text-xl mb-4">Your Orders</h2>
{loading && <div>Loading...</div>}
{!loading && list.map(o => (
<div key={o.id} className="bg-white p-3 rounded shadow mb-3">
<div>Order #{o.id} — ₹{o.total} — {o.status}</div>
<div className="text-sm text-gray-600">{new Date(o.created_at).toLocaleString()}</div>
<div className="mt-2">
{o.items.map(it => (
<div key={it.id} className="border-t py-2">{it.product.name} x {it.quantity} = ₹{it.price * it.quantity}</div>
))}
</div>
</div>
))}
</div>
)
}