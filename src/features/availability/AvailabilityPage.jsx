import { useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays, IndianRupee, Shield } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import {
  CardDesc, CardHeading, DashButton, DashCard, Icon, PageHead, Segmented, TextButton,
} from '../../components/dashboard/index.js'
import { ROUTES } from '../../constants/routes.js'
import { clone } from '../../utils/format.js'
import { useDashboard } from '../dashboard/dashboard-context.js'
import { DAYS, RECOMMENDED_RULES, TIMEZONES, h } from '../dashboard/data/mockData.js'
import DayRow from './components/DayRow.jsx'
import PricingTab from './components/PricingTab.jsx'
import UnavailableDaysModal from './components/UnavailableDaysModal.jsx'
import { BarterCard, BookingRulesCard, UnavailableDaysCard } from './components/SideCards.jsx'
import UnsavedChangesModal from '../dashboard/components/UnsavedChangesModal.jsx'

const TABS = [
  { id: 'availability', label: 'Availability', icon: <Icon as={CalendarDays} /> },
  { id: 'pricing', label: 'Pricing', icon: <Icon as={IndianRupee} /> },
]

const UNAV_DEMO = { y: 2026, m: 9, start: '2026-10-20', end: '2026-10-22', note: 'Goa shoot' }

/** Initial page UI from review deep links (?edit=, ?copy=, ?modal=…). */
function initialUi(params) {
  const editDay = params.get('edit')
  const copyDay = params.get('copy')
  let copy = null
  if (copyDay) {
    let targets = []
    if (copyDay === 'Monday') targets = ['Tuesday', 'Wednesday', 'Thursday', 'Friday']
    else if (params.get('preset')) targets = ['Saturday']
    copy = { from: copyDay, targets }
  }
  return {
    edit: editDay ? { day: editDay, index: -1, start: h(19), end: h(21), err: '' } : null,
    copy,
    unav: params.get('modal') === 'unavailable' ? UNAV_DEMO : null,
    switchTo: params.get('modal') === 'switch' ? 'pricing' : null,
  }
}

/** C5, C25–C27, C40–C42 — Availability & pricing. */
export default function AvailabilityPage() {
  const [params] = useSearchParams()
  const {
    av, setAv, isDirty, saving, saveAvailability, discardAvailability, showToast, requestNavigate,
  } = useDashboard()

  const [ui] = useState(() => initialUi(params))
  const [tab, setTab] = useState('availability')
  const [edit, setEdit] = useState(ui.edit)
  const [copy, setCopy] = useState(ui.copy)
  const [unav, setUnav] = useState(ui.unav) // null | false (closed) | initial state
  const [switchTo, setSwitchTo] = useState(ui.switchTo)

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!isDirty) return
    const onUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onUnload)
    return () => window.removeEventListener('beforeunload', onUnload)
  }, [isDirty])

  const mutate = (fn) =>
    setAv((a) => {
      const next = clone(a)
      fn(next)
      return next
    })

  /* ----- Weekly hours ----- */
  const toggleDay = (name, on) => {
    mutate((a) => {
      const d = a.days[name]
      d.on = on
      if (on && !d.slots.length) d.slots = [[h(10), h(18)]]
    })
    setCopy(null)
  }
  const addSlot = (name) => {
    const last = av.days[name].slots.at(-1)
    const start = last ? Math.min(last[1] + 60, h(22)) : h(10)
    setEdit({ day: name, index: -1, start, end: Math.min(start + 120, h(23, 30)), err: '' })
  }
  const editSlot = (name, i) => {
    const [start, end] = av.days[name].slots[i]
    setEdit({ day: name, index: i, start, end, err: '' })
  }
  const removeSlot = (name, i) =>
    mutate((a) => {
      const d = a.days[name]
      d.slots.splice(i, 1)
      if (!d.slots.length) d.on = false
    })
  const saveSlot = () => {
    const d = av.days[edit.day]
    if (edit.end <= edit.start) return setEdit({ ...edit, err: 'End time must be after start time.' })
    const others = d.slots.filter((_, i) => i !== edit.index)
    if (others.some(([a, b]) => edit.start < b && edit.end > a)) {
      return setEdit({ ...edit, err: 'These hours overlap with another slot.' })
    }
    mutate((a) => {
      a.days[edit.day].slots = [...others, [edit.start, edit.end]].sort((x, y) => x[0] - y[0])
    })
    setEdit(null)
  }

  /* ----- Copy hours ----- */
  const toggleCopy = (name) => setCopy((c) => (c?.from === name ? null : { from: name, targets: [] }))
  const toggleCopyTarget = (d) =>
    setCopy((c) => ({
      ...c,
      targets: c.targets.includes(d) ? c.targets.filter((t) => t !== d) : [...c.targets, d],
    }))
  const applyCopy = () => {
    const { from, targets } = copy
    mutate((a) => targets.forEach((d) => (a.days[d] = clone(a.days[from]))))
    setCopy(null)
    showToast(`Copied ${from}'s hours to ${targets.length} day${targets.length > 1 ? 's' : ''}`)
  }

  /* ----- Tabs & save ----- */
  const changeTab = (id) => {
    if (id === tab) return
    if (isDirty) return setSwitchTo(id)
    setTab(id)
  }

  return (
    <>
      <TextButton muted className="mb-3 text-xs" onClick={() => requestNavigate(ROUTES.BOOKINGS)}>
        <Icon as={ArrowLeft} />Bookings
      </TextButton>

      <PageHead
        title="Availability & pricing"
        subtitle="Set when people can book you, and what your calls cost."
        actions={
          <>
            <select
              aria-label="Time zone"
              value={av.tz}
              onChange={(e) => mutate((a) => (a.tz = e.target.value))}
              className="rounded-dash-sm border border-dash-line-strong bg-white px-2 py-1.5 text-xs outline-none focus:border-dash-dark"
            >
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <DashButton variant="dark" disabled={!isDirty || saving} onClick={() => saveAvailability()}>
              {saving ? 'Saving…' : 'Save availability'}
            </DashButton>
          </>
        }
      />

      <Segmented className="mb-4" options={TABS} value={tab} onChange={changeTab} label="Settings" />

      {tab === 'pricing' ? (
        <PricingTab prices={av.prices} onChange={(k, v) => mutate((a) => (a.prices[k] = v))} />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)_300px] items-start gap-4 max-[1100px]:grid-cols-1">
          <DashCard>
            <CardHeading>Weekly hours</CardHeading>
            <CardDesc>
              Set when you&apos;re free. Fans and brands book from these hours — you approve every
              request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
            </CardDesc>
            <div className="mt-1.5">
              {DAYS.map((name) => (
                <DayRow
                  key={name}
                  name={name}
                  day={av.days[name]}
                  days={av.days}
                  edit={edit?.day === name ? edit : null}
                  copy={copy}
                  onToggleDay={toggleDay}
                  onAddSlot={addSlot}
                  onEditSlot={editSlot}
                  onRemoveSlot={removeSlot}
                  onEditChange={(patch) => setEdit((e) => ({ ...e, ...patch, err: '' }))}
                  onSaveSlot={saveSlot}
                  onCancelEdit={() => setEdit(null)}
                  onToggleCopy={toggleCopy}
                  onCopyTarget={toggleCopyTarget}
                  onCloseCopy={() => setCopy(null)}
                  onApplyCopy={applyCopy}
                />
              ))}
            </div>
            <div className="mt-3.5 flex gap-2 rounded-dash-sm bg-dash-surface px-3 py-2.5 text-[11px] text-dash-body">
              <Icon as={Shield} />
              <span>
                Changes to your hours only apply to new bookings — calls already booked won&apos;t
                change. Every request needs your approval, and unanswered requests expire after 48h
                or 2h before the call.
              </span>
            </div>
          </DashCard>

          <div className="grid gap-3">
            <UnavailableDaysCard
              items={av.unavailable}
              onRemove={(i) => mutate((a) => a.unavailable.splice(i, 1))}
              onAdd={() => setUnav(false)}
            />
            <BookingRulesCard
              rules={av.rules}
              onChange={(k, v) => mutate((a) => (a.rules[k] = v))}
              onReset={() => mutate((a) => (a.rules = { ...RECOMMENDED_RULES }))}
            />
            <BarterCard />
          </div>
        </div>
      )}

      {unav !== null && (
        <UnavailableDaysModal
          existing={av.unavailable}
          initial={unav || undefined}
          onClose={() => setUnav(null)}
          onSave={(range) => {
            mutate((a) => {
              a.unavailable.push(range)
              a.unavailable.sort((x, y) => x.start.localeCompare(y.start))
            })
            setUnav(null)
          }}
        />
      )}

      {switchTo && (
        <UnsavedChangesModal
          kind="switch"
          onStay={() => setSwitchTo(null)}
          onDiscard={() => {
            discardAvailability()
            setTab(switchTo)
            setSwitchTo(null)
          }}
          onSave={() => {
            const next = switchTo
            setSwitchTo(null)
            saveAvailability(() => setTab(next))
          }}
        />
      )}
    </>
  )
}
