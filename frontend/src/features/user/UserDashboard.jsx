// src/features/user/UserDashboard.jsx
import React from 'react'
import NavBar from '../../components/NavBar'
export default function UserDashboard(){
return (
<div>
<NavBar />
<div className="max-w-4xl mx-auto p-4">
<h2 className="text-xl">User Dashboard</h2>
<p>Browse products, manage cart and orders from the navigation.</p>
</div>
</div>
)
}