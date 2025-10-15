export default function StatsBar({ todos }) {
  const total = todos.length
  const done = todos.filter(t => t.done).length
  const open = total - done
  return (
    <div className="card" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
      <div className="row">
        <span className="badge">Total: {total}</span>
        <span className="badge">Open: {open}</span>
        <span className="badge">Done: {done}</span>
      </div>
      <small style={{opacity:.7}}>Double‑click a task to edit</small>
    </div>
  )
}