import TodoItem from './TodoItem.jsx'

export default function TodoList({ items, onToggle, onDelete, onEdit }) {
  if (!items.length) return <div className="card" style={{opacity:.7}}>No tasks yet. Add your first above.</div>
  return (
    <div className="list">
      {items.map(t => (
        <TodoItem key={t.id} item={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  )
}