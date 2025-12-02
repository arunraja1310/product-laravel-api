// Admin Add Product Component
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import NavBar from '../../components/NavBar';
import { createProduct } from '../products/productsSlice';

export default function AdminAddProduct() {
const dispatch = useDispatch();
const navigate = useNavigate();
const [form, setForm] = useState({
name: "",
description: "",
price: "",
stock: "",
status: "active"
});


const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
};


const handleSubmit = (e) => {
e.preventDefault();
dispatch(createProduct(form)).then(() => navigate("/admin/products"));
};


return (
<div>
<NavBar />
<div className="max-w-2xl mx-auto p-4">
<h2 className="text-2xl font-bold mb-6">Add New Product</h2>
<form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
<input 
  name="name" 
  value={form.name} 
  onChange={handleChange} 
  placeholder="Product Name" 
  className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
  required 
/>
<textarea 
  name="description" 
  value={form.description} 
  onChange={handleChange} 
  placeholder="Description"
  className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
  required
></textarea>
<input 
  name="price" 
  type="number" 
  value={form.price} 
  onChange={handleChange} 
  placeholder="Price" 
  className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
  required 
/>
<input 
  name="stock" 
  type="number" 
  value={form.stock} 
  onChange={handleChange} 
  placeholder="Stock" 
  className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
  required 
/>
<select 
  name="status" 
  value={form.status} 
  onChange={handleChange}
  className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
>
<option value="active">Active</option>
<option value="inactive">Inactive</option>
</select>
<button 
  type="submit"
  className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition-colors"
>
  Add Product
</button>
</form>
</div>
</div>
);
}