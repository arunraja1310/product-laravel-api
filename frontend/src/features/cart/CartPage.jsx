// src/features/cart/CartPage.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, updateCartItem, removeCartItem } from "./cartSlice";
import api from "../../api/apiClient";

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, []);

  const placeOrder = async () => {
    try {
      const res = await api.post("/orders/place");
      alert("Order placed: " + res.data.id);
      dispatch(fetchCart());
    } catch (e) {
      alert(e.response?.data?.message || "Failed to place order");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl mb-4">Your Cart</h2>
      {loading && <div>Loading...</div>}
      {!loading && (!items || items.length === 0) && (
        <div>Your cart is empty</div>
      )}
      <div className="space-y-3">
        {(items || []).map((it) => (
          <div
            key={it.id}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{it.product.name}</div>
              <div>Qty: {it.quantity}</div>
              <div>Price: ₹{it.price}</div>
            </div>
            <div className="space-x-2">
              <button
                onClick={() =>
                  dispatch(
                    updateCartItem({ id: it.id, quantity: it.quantity + 1 })
                  )
                }
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>
              <button
                onClick={() =>
                  dispatch(
                    updateCartItem({
                      id: it.id,
                      quantity: Math.max(1, it.quantity - 1),
                    })
                  )
                }
                className="px-2 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <button
                onClick={() => dispatch(removeCartItem(it.id))}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <button
          onClick={placeOrder}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
