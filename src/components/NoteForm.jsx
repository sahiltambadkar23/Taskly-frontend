import React, { useEffect, useState } from 'react'

export default function NoteForm({ onCreate, editing, onUpdate, onCancel }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '')
      setContent(editing.content || '')
      setTags((editing.tags || []).join(', '))
      setPinned(editing.pinned || false)
    } else {
      setTitle(''); setContent(''); setTags(''); setPinned(false)
    }
  }, [editing])

  const submit = e => {
    e.preventDefault()
    const payload = {
      title,
      content,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      pinned
    }
    if (editing) onUpdate(editing._id, payload)
    else onCreate(payload)
    if (!editing) { setTitle(''); setContent(''); setTags(''); setPinned(false) }
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
      <div className="flex items-center gap-2">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="flex-1 px-3 py-2 border rounded" required />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={pinned} onChange={e => setPinned(e.target.checked)} /> pinned
        </label>
      </div>
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Content" className="w-full px-3 py-2 border rounded" rows={3} />
      <input value={tags} onChange={e => setTags(e.target.value)} placeholder="tags (comma separated)" className="w-full px-3 py-2 border rounded" />
      <div className="flex gap-2">
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
          {editing ? 'Update' : 'Create'}
        </button>
        {editing && <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>}
      </div>
    </form>
  )
}
