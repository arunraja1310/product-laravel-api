// src/components/ProtectedRoute.js
import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'


export default function ProtectedRoute({ children, adminOnly=false }){
const { user } = useSelector(state => state.auth)
const location = useLocation()

if (!user) {
return <Navigate to="/login" state={{ from: location }} replace />
}

if (adminOnly && user.role !== 'admin') {
return <Navigate to="/products" replace />
}

return children
}