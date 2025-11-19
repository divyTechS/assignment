import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import API from '../services/api'

export default function ProtectedRoute({ children }){
  const [loading, setLoading] = useState(true)
  const [authed, setAuthed] = useState(false)

  useEffect(()=>{
    const check = async () => {
      const token = localStorage.getItem('token')
      if (!token) { setAuthed(false); setLoading(false); return }
      try {
        await API.get('/profile')
        setAuthed(true)
      } catch (err) {
        setAuthed(false)
      } finally { setLoading(false) }
    }
    check()
  },[])

  if (loading) return <div>Loading...</div>
  if (!authed) return <Navigate to="/login" replace />
  return children
}
