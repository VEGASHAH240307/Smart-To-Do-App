import { useState } from 'react'

export default function TodoItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(item.title)

  function save() {
    const title = draft.trim()
    if (title && title !== item.title) onEdit(item.id, { title })
    setEditing(false)
  }

  return (
    <div className="item">
      <input className="checkbox" type="checkbox" checked={item.done} onChange={() => onToggle(item.id)} />
      <div>
        {editing ? (
          <input className="input" value={draft} onChange={e=>setDraft(e.target.value)} onBlur={save} onKeyDown={e=>e.key==='Enter'&&save()} autoFocus />
        ) : (
          <div className="title" onDoubleClick={()=>setEditing(true)}>{item.title}</div>
        )}
        <div className="meta">
          {item.priority && <span className={item.priority === 'high' ? 'warn' : ''}>prio: {item.priority}</span>}
          {item.dueDate && <span className={isOverdue(item.dueDate) && !item.done ? 'overdue' : ''}>due: {fmt(item.dueDate)}</span>}
          {(item.tags||[]).map(tag => <span key={tag} className="tag">#{tag}</span>)}
        </div>
      </div>
      <div className="actions">
        <button className="btn" onClick={()=>setEditing(v=>!v)}>{editing? 'Save' : 'Edit'}</button>
        <button className="btn danger" onClick={()=>onDelete(item.id)}>Delete</button>
      </div>
    </div>
  )
}

function isOverdue(iso) {
  try { return new Date(iso) < new Date() } catch { return false }
}
function fmt(iso) {
  try { return new Date(iso).toLocaleString() } catch { return iso }
}