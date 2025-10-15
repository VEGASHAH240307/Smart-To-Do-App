// Minimal parser: title + (#tags) + (!priority) + natural-ish dates like "today", "tomorrow", "in 2 days", "5pm"
export function parseSmart(input) {
  const tags = Array.from(input.matchAll(/#([A-Za-z0-9_-]+)/g)).map(m => m[1])
  const prio = /!(high|med|low)/i.exec(input)?.[1]?.toLowerCase() || null
  const withoutTags = input.replace(/#([A-Za-z0-9_-]+)/g,'').replace(/!(high|med|low)/ig,'').trim()
  const { title, dueDate } = extractDate(withoutTags)
  return { title, tags, priority: prio, dueDate }
}

function extractDate(text) {
  const now = new Date()
  let due = null
  let rest = text

  const rules = [
    { re: /\b(today)\b/i, fn: () => now },
    { re: /\b(tomorrow)\b/i, fn: () => addDays(now,1) },
    { re: /\bin\s+(\d+)\s+(day|days)\b/i, fn: (_,n) => addDays(now, +n) },
    { re: /\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/i, fn: (_,h,m,ap) => timeToday(now, +h, m?+m:0, ap) },
  ]

  for (const r of rules) {
    const m = r.re.exec(text)
    if (m) {
      due = r.fn(...m)
      rest = text.slice(0, m.index) + text.slice(m.index + m[0].length)
      break
    }
  }

  return { title: rest.trim(), dueDate: due ? due.toISOString() : null }
}

function addDays(d,n){ const x = new Date(d); x.setDate(x.getDate()+n); return x }
function timeToday(base,h,m,ap){
  const x = new Date(base)
  if (ap.toLowerCase() === 'pm' && h < 12) h += 12
  if (ap.toLowerCase() === 'am' && h === 12) h = 0
  x.setHours(h, m, 0, 0)
  return x
}