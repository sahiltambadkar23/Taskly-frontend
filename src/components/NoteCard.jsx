import React from 'react'
import { FiEdit, FiTrash2, FiStar } from 'react-icons/fi'

export default function NoteCard({ note, onEdit, onDelete, onTogglePinned }) {
  return (
    <div className="bg-white p-4 rounded shadow tilt">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold">{note.title}</h3>
        <div className="flex items-center gap-2">
          <button onClick={() => onTogglePinned(note)} title="Toggle pinned">
            <FiStar className={note.pinned ? 'text-yellow-400' : 'text-gray-300'} />
          </button>
          <button onClick={() => onEdit(note)} title="Edit"><FiEdit /></button>
          <button onClick={() => onDelete(note._id)} title="Delete"><FiTrash2 /></button>
        </div>
      </div>
      <p className="text-sm text-gray-700 mt-2">{note.content}</p>
      <div className="mt-3 flex gap-2 flex-wrap">
        {(note.tags || []).map(t => <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">{t}</span>)}
      </div>
    </div>
  )
}
