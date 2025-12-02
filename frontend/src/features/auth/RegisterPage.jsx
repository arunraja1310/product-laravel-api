// src/features/auth/RegisterPage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "./authSlice";
import NavBar from "../../components/NavBar";
import { Navigate } from "react-router-dom";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((s) => s.auth);

  const handle = async (e) => {
    e.preventDefault();
    await dispatch(register({ name, email, password }));
  };
  if (user) return <Navigate to="/" replace />;
  return (
    <div>
      <NavBar />
      <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">Register</h2>
        {error && (
          <div className="text-red-600 mb-2">
            {error.message || JSON.stringify(error)}
          </div>
        )}
        <form onSubmit={handle}>
          <input
            className="w-full border p-2 mb-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />
          <input
            className="w-full border p-2 mb-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            className="w-full border p-2 mb-4"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button className="w-full bg-green-600 text-white p-2 rounded">
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
