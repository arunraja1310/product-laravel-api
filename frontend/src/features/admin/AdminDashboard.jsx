// src/features/admin/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NavBar from "../../components/NavBar";
import api from "../../api/apiClient";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const [p, o] = await Promise.all([
        api.get("/products").finally(() => setLoadingProducts(false)),
        api.get("/admin/orders").finally(() => setLoadingOrders(false))
      ]);
      setProducts(p.data.data || p.data);
      setOrders(o.data || []);
    } catch (e) {
      console.error(e);
      setLoadingProducts(false);
      setLoadingOrders(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    const baseClass = "px-2 py-1 rounded text-sm font-medium";
    switch (status) {
      case "Pending":
        return `${baseClass} bg-yellow-100 text-yellow-800`;
      case "Confirmed":
        return `${baseClass} bg-blue-100 text-blue-800`;
      case "Packed":
        return `${baseClass} bg-orange-100 text-orange-800`;
      case "Shipped":
        return `${baseClass} bg-purple-100 text-purple-800`;
      case "Delivered":
        return `${baseClass} bg-green-100 text-green-800`;
      default:
        return `${baseClass} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-xl mb-4">Admin Dashboard</h2>
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold mb-2">Quick Actions</h3>
          <div className="flex gap-4">
            <Link to="/admin/products" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Manage Products
            </Link>
            <Link to="/admin/products/add" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Add New Product
            </Link>
            <Link to="/admin/orders" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
              Manage Orders
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Products</h3>
            {loadingProducts ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2 text-gray-600">Loading products...</span>
              </div>
            ) : products.length === 0 ? (
              <div className="text-gray-500 text-center py-4">No products found</div>
            ) : (
              products.map((p) => (
                <div key={p.id} className="border p-2 mb-2">
                  {p.name} — ₹{p.price} — Stock: {p.stock}
                </div>
              ))
            )}
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Orders</h3>
            {loadingOrders ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2 text-gray-600">Loading orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-gray-500 text-center py-4">No orders found</div>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="border p-3 mb-2 rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Order #{o.id}</div>
                      <div className="text-sm text-gray-600">{o.user?.email}</div>
                    </div>
                    <span className={getStatusBadgeClass(o.status)}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
