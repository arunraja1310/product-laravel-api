// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/apiClient'


export const login = createAsyncThunk('auth/login', async (cred, { rejectWithValue }) => {
try {
const res = await api.post('/auth/login', cred)
return res.data
} catch (e) {
return rejectWithValue(e.response?.data || { message: 'Login failed' })
}
})


export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
try {
const res = await api.post('/auth/register', payload)
return res.data
} catch (e) {
return rejectWithValue(e.response?.data || { message: 'Register failed' })
}
})


const initialState = {
token: localStorage.getItem('token') || null,
user: null,
loading: false,
error: null
}


const slice = createSlice({
name: 'auth',
initialState,
reducers: {
logout(state){ state.token = null; state.user = null; localStorage.removeItem('token') },
setCredentials(state, action){ state.token = action.payload.token; state.user = action.payload.user; localStorage.setItem('token', action.payload.token) }
},
extraReducers: (builder) => {
builder
.addCase(login.pending, (s) => { s.loading = true; s.error = null })
.addCase(login.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.access_token || a.payload.token; s.user = a.payload.user; localStorage.setItem('token', s.token) })
.addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.payload })


.addCase(register.pending, (s) => { s.loading = true; s.error = null })
.addCase(register.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.access_token || a.payload.token; s.user = a.payload.user; localStorage.setItem('token', s.token) })
.addCase(register.rejected, (s, a) => { s.loading = false; s.error = a.payload })
}
})
export const { logout, setCredentials } = slice.actions
export default slice.reducer