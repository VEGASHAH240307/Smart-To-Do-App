import { useEffect, useMemo, useState } from 'react'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'
import Filters from './components/Filters.jsx'
import StatsBar from './components/StatsBar.jsx'
import BulkActions from './components/BulkActions.jsx'
import { loadTodos, saveTodos } from './utils/storage.js'

export default function App() {
  const [todos, setTodos] = useState(() => loadTodos())
  const [filter, setFilter] = useState({ query: '', status: 'all', tag: 'all', sort: 'smart' })

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const filtered = useMemo(() => {
    let list = [...todos]
    // Basic filtering (expand later with NLP)
    if (filter.query) list = list.filter(t => t.title.toLowerCase().includes(filter.query.toLowerCase()))
    if (filter.status !== 'all') list = list.filter(t => (filter.status === 'done' ? t.done : !t.done))
    if (filter.tag !== 'all') list = list.filter(t => t.tags?.includes(filter.tag))

    // Smart sort placeholder: incomplete first, then by due date
    list.sort((a, b) => (a.done === b.done ? (a.dueDate || '').localeCompare(b.dueDate || '') : a.done ? 1 : -1))

    return list
  }, [todos, filter])

  return (
    <div className="container">
      <header className="topbar">
        <img src="/icon.svg" alt="logo" />
        <h1>Smart To‑Do</h1>
      </header>

      <StatsBar todos={todos} />
      <TodoInput onAdd={t => setTodos(prev => [t, ...prev])} />
      <Filters value={filter} onChange={setFilter} todos={todos} />
      <TodoList
        items={filtered}
        onToggle={id => setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))}
        onDelete={id => setTodos(prev => prev.filter(t => t.id !== id))}
        onEdit={(id, patch) => setTodos(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)))}
      />
      <BulkActions
        onClearDone={() => setTodos(prev => prev.filter(t => !t.done))}
        onMarkAllDone={() => setTodos(prev => prev.map(t => ({ ...t, done: true })))}
      />

      <footer className="footer">No backend • Data saved locally</footer>
    </div>
  )
}