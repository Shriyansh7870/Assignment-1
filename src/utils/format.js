export const rupee = (n) => '₹' + n.toLocaleString('en-IN')

/** Minutes since midnight → "4:30 PM". */
export function fmtTime(m) {
  const hh = Math.floor(m / 60)
  const mm = m % 60
  const ap = hh >= 12 ? 'PM' : 'AM'
  const h12 = ((hh + 11) % 12) + 1
  return `${h12}:${String(mm).padStart(2, '0')} ${ap}`
}

export const fmtSlot = ([a, b]) => `${fmtTime(a)} – ${fmtTime(b)}`

/** Every 30 minutes across the day. */
export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => i * 30)

export const clone = (o) => JSON.parse(JSON.stringify(o))
export const sameJSON = (a, b) => JSON.stringify(a) === JSON.stringify(b)

export const iso = (y, m, d) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

export const parseISO = (s) => new Date(`${s}T00:00`)

/** { mon: 'OCT', days: '15–18' } for an unavailable range. */
export function fmtRange({ start, end }) {
  const a = parseISO(start)
  const b = parseISO(end)
  const mon = a.toLocaleString('en', { month: 'short' }).toUpperCase()
  return { mon, days: start === end ? `${a.getDate()}` : `${a.getDate()}–${b.getDate()}` }
}

export const firstName = (name) => name.split(' ')[0]

/** "Mon, Tue and Wed" */
export const joinWithAnd = (list) =>
  list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`
