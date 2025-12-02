// Admin Products List Component
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import NavBar from '../../components/NavBar';
import { fetchProducts } from '../products/productsSlice';

export default function AdminProductsList() {
const dispatch = useDispatch();
const { list: products, loading } = useSelector((state) => state.products);
const navigate = useNavigate();

useEffect(() => {
dispatch(fetchProducts());
}, [dispatch]);


return (
<div>
<NavBar />
<div className="max-w-6xl mx-auto p-4">
<div className="flex justify-between items-center mb-6">
<h2 className="text-2xl font-bold">All Products</h2>
<button 
  onClick={() => navigate('/admin/products/add')}
  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
>
  Add New Product
</button>
</div>
{loading ? (
<div className="text-center py-4">Loading...</div>
) : (
<div className="bg-white rounded shadow overflow-hidden">
<table className="w-full">
<thead className="bg-gray-50">
<tr>
<th className="px-4 py-3 text-left font-semibold">Name</th>
<th className="px-4 py-3 text-left font-semibold">Price</th>
<th className="px-4 py-3 text-left font-semibold">Stock</th>
<th className="px-4 py-3 text-left font-semibold">Status</th>
<th className="px-4 py-3 text-left font-semibold">Actions</th>
</tr>
</thead>
<tbody>
{products?.map((p) => (
<tr key={p.id} className="border-t hover:bg-gray-50">
<td className="px-4 py-3">{p.name}</td>
<td className="px-4 py-3">₹{p.price}</td>
<td className="px-4 py-3">{p.stock}</td>
<td className="px-4 py-3">
  <span className={`px-2 py-1 rounded text-sm ${
    p.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  }`}>
    {p.status}
  </span>
</td>
<td className="px-4 py-3">
<button 
  onClick={() => navigate(`/admin/products/edit/${p.id}`)}
  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
>
  Edit
</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
</div>
</div>
);
}