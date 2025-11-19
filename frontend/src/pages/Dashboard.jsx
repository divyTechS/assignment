import React, { useEffect, useState } from 'react'
import API from '../services/api'
import TaskItem from '../components/TaskItem'

export default function Dashboard(){
  const [profile, setProfile] = useState(null)
  const [tasks, setTasks] = useState([])
  const [query, setQuery] = useState('')
  const [form, setForm] = useState({ title: '', description: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchProfile = async () => {
    try {
      const res = await API.get('/profile')
      setProfile(res.data)
    } catch (err) {
      console.error('Failed to fetch profile')
    }
  }

  const fetchTasks = async (q='') => {
    try {
      setLoading(true)
      const res = await API.get('/tasks', { params: { q } })
      setTasks(res.data)
      setError('')
    } catch (err) {
      setError('Failed to fetch tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{ fetchProfile(); fetchTasks() }, [])

  const logout = () => { localStorage.removeItem('token'); window.location.href = '/login' }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Task title is required')
      return
    }
    try {
      await API.post('/tasks', form)
      setForm({ title: '', description: '' })
      setError('')
      fetchTasks(query)
    } catch (err) {
      setError('Failed to create task')
    }
  }

  const onDelete = async (task) => {
    try {
      await API.delete(`/tasks/${task._id}`)
      fetchTasks(query)
    } catch (err) {
      setError('Failed to delete task')
    }
  }

  const onToggle = async (task) => {
    try {
      await API.put(`/tasks/${task._id}`, { completed: !task.completed })
      fetchTasks(query)
    } catch (err) {
      setError('Failed to update task')
    }
  }

  const onEdit = async (task) => {
    const title = prompt('New title', task.title)
    if (title && title.trim()) {
      try {
        await API.put(`/tasks/${task._id}`, { title })
        fetchTasks(query)
      } catch (err) {
        setError('Failed to update task')
      }
    }
  }

  const onSearch = (e) => { e.preventDefault(); fetchTasks(query) }
  const completedCount = tasks.filter(t => t.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">Welcome back, {profile?.name}!</h2>
            <p className="text-gray-300 flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              {completedCount} of {tasks.length} tasks completed
            </p>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition shadow-lg"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
            <button onClick={() => setError('')} className="ml-2 text-red-900 font-semibold">×</button>
          </div>
        )}

        {/* Create Task Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <form onSubmit={onSubmit} className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Create New Task</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Task Title</label>
                  <input
                    value={form.title}
                    onChange={e=>setForm({...form, title:e.target.value})}
                    placeholder="What needs to be done?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Description (Optional)</label>
                  <textarea
                    value={form.description}
                    onChange={e=>setForm({...form, description:e.target.value})}
                    placeholder="Add details about your task..."
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
                >
                  + Add Task
                </button>
              </div>
            </form>
          </div>

          {/* Stats Card */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h4 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h4>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-blue-600 text-sm font-semibold">Total Tasks</p>
                <p className="text-3xl font-bold text-blue-700 mt-1">{tasks.length}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-600 text-sm font-semibold">Completed</p>
                <p className="text-3xl font-bold text-green-700 mt-1">{completedCount}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-orange-600 text-sm font-semibold">Pending</p>
                <p className="text-3xl font-bold text-orange-700 mt-1">{tasks.length - completedCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <form onSubmit={onSearch} className="flex gap-3">
            <input
              value={query}
              onChange={e=>setQuery(e.target.value)}
              placeholder="🔍 Search tasks..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white text-gray-800"
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg"
            >
              Search
            </button>
          </form>
        </div>

        {/* Tasks List */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Your Tasks</h3>
          {loading && <div className="text-gray-300 text-center py-8">Loading tasks...</div>}
          {!loading && tasks.length === 0 && (
            <div className="text-center py-12 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
              <p className="text-gray-300 text-lg">✨ No tasks yet. Create one to get started!</p>
            </div>
          )}
          <div className="space-y-3">
            {tasks.map(t=> <TaskItem key={t._id} task={t} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
