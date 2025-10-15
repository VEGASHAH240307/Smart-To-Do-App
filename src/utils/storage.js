const KEY = 'smart-todo:v1'

export function loadTodos() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export function saveTodos(todos) {
  try { localStorage.setItem(KEY, JSON.stringify(todos)) } catch {}
}