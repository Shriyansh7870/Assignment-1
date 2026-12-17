import { useState } from 'react'
import { CalendarX, ChevronLeft, ChevronRight, TriangleAlert, X } from 'lucide-react'
import {
  DashButton, DashModal, FieldLabel, Icon, IconButton, ModalFoot, ModalTitle,
} from '../../../components/dashboard/index.js'
import { cn } from '../../../utils/cn.js'
import { fmtRange, iso, parseISO } from '../../../utils/format.js'
import { BOOKED_CALLS, TODAY } from '../../dashboard/data/mockData.js'

const DOW = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const fmtDay = (d) => d.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })

/** C27 — add unavailable days (range picker). */
export default function UnavailableDaysModal({ existing, initial, onClose, onSave }) {
  const [state, setState] = useState(
    () => initial ?? { y: 2026, m: 9, start: null, end: null, note: '' },
  )
  const { y, m, start, end, note } = state

  const isBlocked = (s) => existing.some((u) => s >= u.start && s <= u.end)

  const pick = (s) => {
    setState((st) => {
      if (!st.start || st.end || s < st.start) return { ...st, start: s, end: null }
      // A range can't run across days that are already unavailable.
      const crosses = existing.some((x) => x.start > st.start && x.start <= s)
      return crosses ? { ...st, start: s, end: null } : { ...st, end: s }
    })
  }

  const shiftMonth = (delta) =>
    setState((st) => {
      const d = new Date(st.y, st.m + delta, 1)
      return { ...st, y: d.getFullYear(), m: d.getMonth() }
    })

  const first = new Date(y, m, 1)
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const offset = (first.getDay() + 6) % 7 // Monday first
  const monthKey = iso(y, m, 1).slice(0, 7)
  const inMonth = existing.filter((x) => x.start.startsWith(monthKey))

  let summary = null
  let clashes = []
  if (start) {
    const last = end || start
    const a = parseISO(start)
    const b = parseISO(last)
    const n = Math.round((b - a) / 864e5) + 1
    summary = `${fmtDay(a)}${n > 1 ? ` – ${fmtDay(b)}` : ''} · ${n} day${n > 1 ? 's' : ''} unavailable`
    clashes = BOOKED_CALLS.filter((c) => c.date >= start && c.date <= last)
  }

  return (
    <DashModal onClose={onClose} labelledBy="ua-t">
      <div className="mb-3.5 flex items-start justify-between">
        <div>
          <ModalTitle id="ua-t">Add unavailable days</ModalTitle>
          <div className="text-[11px] text-dash-muted">
            Pick the days you&apos;re not available. No one can book you on these days.
          </div>
        </div>
        <IconButton label="Close" onClick={onClose}><Icon as={X} /></IconButton>
      </div>

      <div className="rounded-dash border border-dash-line p-2.5">
        <div className="mb-1.5 flex items-center justify-between font-semibold">
          <IconButton label="Previous month" onClick={() => shiftMonth(-1)}><Icon as={ChevronLeft} /></IconButton>
          {first.toLocaleString('en', { month: 'long', year: 'numeric' })}
          <IconButton label="Next month" onClick={() => shiftMonth(1)}><Icon as={ChevronRight} /></IconButton>
        </div>
        <div className="grid grid-cols-7 gap-y-0.5 text-center">
          {DOW.map((d) => (
            <span key={d} className="py-1 text-[10px] text-dash-muted">{d}</span>
          ))}
          {Array.from({ length: offset }, (_, i) => <span key={`pad-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const d = i + 1
            const s = iso(y, m, d)
            const blocked = isBlocked(s)
            const edge = s === start || s === end
            const inRange = start && end && s > start && s < end
            return (
              <button
                key={s}
                type="button"
                disabled={blocked || s < TODAY}
                onClick={() => pick(s)}
                aria-pressed={edge || inRange || undefined}
                className={cn(
                  'h-8 rounded-md border-0 text-xs disabled:cursor-default disabled:text-[#c8c8cf]',
                  blocked && 'line-through',
                  edge
                    ? 'bg-dash-dark text-white'
                    : inRange
                      ? 'rounded-none bg-dash-hover'
                      : 'bg-transparent enabled:hover:bg-dash-surface',
                )}
              >
                {d}
              </button>
            )
          })}
        </div>
        {inMonth.length > 0 && (
          <div className="mt-1.5 text-[10px] text-dash-subtle">
            {inMonth
              .map((x) => {
                const r = fmtRange(x)
                return `${r.mon[0]}${r.mon.slice(1).toLowerCase()} ${r.days} is already unavailable (${x.note})`
              })
              .join(' · ')}
          </div>
        )}
      </div>

      {summary && (
        <div className="mt-3 flex items-center gap-2 rounded-dash-sm bg-dash-surface px-2.5 py-2 text-xs font-semibold">
          <Icon as={CalendarX} />{summary}
        </div>
      )}

      <FieldLabel htmlFor="ua-note">Note for yourself (optional)</FieldLabel>
      <input
        id="ua-note"
        value={note}
        onChange={(e) => setState((st) => ({ ...st, note: e.target.value }))}
        placeholder="e.g. Travelling"
        className="w-full rounded-dash-sm border border-dash-line-strong bg-white px-2.5 py-[9px] outline-none focus:border-dash-dark"
      />

      {clashes.length > 0 && (
        <div className="mt-3 rounded-dash-sm border border-dash-amber-border bg-dash-amber-bg px-3 py-2.5 text-xs">
          <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-dash-amber-text">
            <Icon as={TriangleAlert} />
            {clashes.length} booked call{clashes.length > 1 ? 's' : ''} fall{clashes.length > 1 ? '' : 's'} on these days
          </div>
          {clashes.map((c) => (
            <div key={c.date}>
              <b>{c.name}</b> <span className="text-dash-muted">{c.label}</span>
            </div>
          ))}
          <p className="mt-1.5 text-[11px] text-dash-amber-text">
            These calls stay booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get
            your booking link to pick another time.
          </p>
        </div>
      )}

      <ModalFoot>
        <DashButton onClick={onClose}>Cancel</DashButton>
        <DashButton
          variant="dark"
          disabled={!start}
          onClick={() => onSave({ start, end: end || start, note: note.trim() || 'Unavailable' })}
        >
          Add unavailable days
        </DashButton>
      </ModalFoot>
    </DashModal>
  )
}
