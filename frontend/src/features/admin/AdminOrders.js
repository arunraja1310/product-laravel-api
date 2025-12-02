// Admin Orders Component
import React, { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import api from '../../api/apiClient';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingStatus, setLoadingStatus] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/admin/orders');
      setOrders(response.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    setLoadingStatus(`${orderId}-${status}`);
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      fetchOrders();
    } catch (e) {
      alert('Failed to update status');
    } finally {
      setLoadingStatus(null);
    }
  };

  const getStatusButtonClass = (status, isLoading) => {
    const baseClass = "mr-2 mb-1 px-3 py-1 rounded text-white font-medium transition-opacity flex items-center gap-1";
    const disabledClass = isLoading ? "opacity-50 cursor-not-allowed" : "hover:opacity-80";
    switch (status) {
      case "Pending":
        return `${baseClass} ${disabledClass} bg-yellow-500 hover:bg-yellow-600`;
      case "Confirmed":
        return `${baseClass} ${disabledClass} bg-blue-500 hover:bg-blue-600`;
      case "Packed":
        return `${baseClass} ${disabledClass} bg-orange-500 hover:bg-orange-600`;
      case "Shipped":
        return `${baseClass} ${disabledClass} bg-purple-500 hover:bg-purple-600`;
      case "Delivered":
        return `${baseClass} ${disabledClass} bg-green-500 hover:bg-green-600`;
      default:
        return `${baseClass} ${disabledClass} bg-gray-500 hover:bg-gray-600`;
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">Manage Orders</h2>
        
        {loading ? (
          <div className="text-center py-8">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-8 rounded shadow text-center">
            <p className="text-gray-500">No orders found</p>
          </div>
        ) : (
          <div className="bg-white rounded shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Order ID</th>
                    <th className="px-4 py-3 text-left font-semibold">Customer</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Total</th>
                    <th className="px-4 py-3 text-left font-semibold">Date</th>
                    <th className="px-4 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">#{order.id}</td>
                      <td className="px-4 py-3">{order.user?.email || 'N/A'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-sm font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-purple-100 text-purple-800' :
                          order.status === 'Packed' ? 'bg-orange-100 text-orange-800' :
                          order.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">₹{order.total || 'N/A'}</td>
                      <td className="px-4 py-3">
                        {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {["Pending", "Confirmed", "Packed", "Shipped", "Delivered"].map((status) => (
                            <button
                              key={status}
                              onClick={() => updateStatus(order.id, status)}
                              disabled={loadingStatus === `${order.id}-${status}`}
                              className={getStatusButtonClass(status, loadingStatus === `${order.id}-${status}`)}
                            >
                              {loadingStatus === `${order.id}-${status}` && (
                                <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"></div>
                              )}
                              {status}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}