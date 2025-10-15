export default function Filters({ value, onChange, todos }) {
  const tags = Array.from(new Set(todos.flatMap(t => t.tags || [])))

  return (
    <div className="card" style={{ marginBottom: 12, display: 'grid', gap: 8 }}>
      <div className="row">
        <input
          className="input"
          placeholder="Search…"
          value={value.query}
          onChange={e => onChange({ ...value, query: e.target.value })}
        />
        <select className="btn" value={value.status} onChange={e => onChange({ ...value, status: e.target.value })}>
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="done">Done</option>
        </select>
        <select className="btn" value={value.tag} onChange={e => onChange({ ...value, tag: e.target.value })}>
          <option value="all">All tags</option>
          {tags.map(t => <option key={t} value={t}>#{t}</option>)}
        </select>
        <select className="btn" value={value.sort} onChange={e => onChange({ ...value, sort: e.target.value })}>
          <option value="smart">Smart</option>
          <option value="due">Due date</option>
          <option value="created">Created</option>
        </select>
      </div>
    </div>
  )
}