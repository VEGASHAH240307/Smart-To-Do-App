import { useState } from 'react'
import { parseSmart } from '../utils/nlp.js'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  function add() {
    const clean = text.trim()
    if (!clean) return
    const parsed = parseSmart(clean) // title, tags, priority, dueDate
    onAdd({
      id: crypto.randomUUID(),
      title: parsed.title,
      done: false,
      createdAt: new Date().toISOString(),
      ...parsed
    })
    setText('')
  }

  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="row">
        <input
          className="input"
          placeholder="Add a task — try: ‘pay bills tomorrow 5pm #finance !high’"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
        />
        <button className="btn primary" onClick={add}>Add</button>
      </div>
    </div>
  )
}