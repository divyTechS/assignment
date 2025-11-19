import React from 'react'

export default function TaskItem({task, onEdit, onDelete, onToggle}){
  return (
    <div className={`p-5 rounded-xl shadow-lg border transition-all hover:shadow-xl ${
      task.completed
        ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
        : 'bg-white border-gray-200 hover:border-blue-300'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task)}
            className="w-5 h-5 mt-1 cursor-pointer accent-green-500 rounded focus:ring-2 focus:ring-green-500"
          />
          <div className="flex-1">
            <h3 className={`font-bold text-lg ${
              task.completed ? 'line-through text-gray-500' : 'text-gray-800'
            }`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`text-sm mt-2 ${
                task.completed ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {task.description}
              </p>
            )}
            <div className="text-xs text-gray-400 mt-3">
              {new Date(task.createdAt).toLocaleDateString()} at {new Date(task.createdAt).toLocaleTimeString()}
            </div>
          </div>
        </div>
        <div className="flex gap-2 ml-4">
          <button
            onClick={() => onEdit(task)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition text-sm"
          >
            ✎ Edit
          </button>
          <button
            onClick={() => onDelete(task)}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition text-sm"
          >
            🗑 Delete
          </button>
        </div>
      </div>
    </div>
  )
}
