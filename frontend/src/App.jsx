import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-blue-600">
              ✓
            </div>
            <h1 className="text-2xl font-bold text-white">TaskHub</h1>
          </div>
          {!isDashboard && (
            <nav className="flex space-x-6">
              <Link to="/login" className="text-white hover:text-blue-200 transition font-medium">Login</Link>
              <Link to="/register" className="text-white hover:text-blue-200 transition font-medium">Register</Link>
            </nav>
          )}
        </div>
      </header>

      <main className="min-h-screen">
        <Routes>
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path="/" element={<Login/>} />
        </Routes>
      </main>
    </div>
  )
}
