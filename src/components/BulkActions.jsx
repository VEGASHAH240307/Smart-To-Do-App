export default function BulkActions({ onClearDone, onMarkAllDone }) {
  return (
    <div className="card" style={{ display:'flex', gap:8, justifyContent:'flex-end', marginTop:12 }}>
      <button className="btn" onClick={onMarkAllDone}>Mark all done</button>
      <button className="btn danger" onClick={onClearDone}>Clear completed</button>
    </div>
  )
}