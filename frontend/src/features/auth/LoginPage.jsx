// src/features/auth/LoginPage.js
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from './authSlice'
import { Navigate, useLocation } from 'react-router-dom'
import NavBar from '../../components/NavBar'


export default function LoginPage(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const dispatch = useDispatch()
const { user, loading, error } = useSelector(s => s.auth)
const location = useLocation()


const handle = async (e) => {
e.preventDefault()
await dispatch(login({ email, password }))
}
if (user) return <Navigate to="/" replace state={{ from: location }} />


return (
<div>
<NavBar />
<div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
<h2 className="text-xl mb-4">Login</h2>
{error && <div className="text-red-600 mb-2">{error.message || JSON.stringify(error)}</div>}
<form onSubmit={handle}>
<input className="w-full border p-2 mb-2" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<input className="w-full border p-2 mb-4" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
<button className="w-full bg-blue-600 text-white p-2 rounded">{loading? 'Logging...':'Login'}</button>
</form>
</div>
</div>
)
}