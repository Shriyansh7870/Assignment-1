import { useCallback, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DashboardContext } from './dashboard-context.js'
import {
  DAYS, h, initialAvailability, initialRequests, initialUpcoming,
} from './data/mockData.js'
import { clone, firstName, rupee, sameJSON } from '../../utils/format.js'
import { ROUTES } from '../../constants/routes.js'

const TOAST_MS = 5000
const SAVE_DELAY_MS = 900

/**
 * Data shared across dashboard pages: requests, upcoming calls,
 * availability (with saved copy for dirty checks), call phase, toast,
 * and the "leave with unsaved changes" prompt.
 */
export function DashboardProvider({ children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const [callPhase, setCallPhaseState] = useState('scheduled') // scheduled | window | live
  const [notifDismissed, setNotifDismissed] = useState(false)
  const [requests, setRequests] = useState(initialRequests)
  const [upcoming, setUpcoming] = useState(initialUpcoming)
  const [av, setAv] = useState(initialAvailability)
  const [savedAv, setSavedAv] = useState(initialAvailability)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null) // { text, onUndo? }
  const [leavePrompt, setLeavePrompt] = useState(null) // { to }

  const toastTimer = useRef()
  const lastDeclined = useRef(null)

  const isDirty = !sameJSON(av, savedAv)

  const showToast = useCallback((text, onUndo) => {
    clearTimeout(toastTimer.current)
    setToast({ text, onUndo })
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS)
  }, [])
  const hideToast = useCallback(() => setToast(null), [])

  const setCallPhase = useCallback((phase) => {
    setCallPhaseState(phase)
    setNotifDismissed(false)
  }, [])

  /* ----- Requests & calls ----- */
  const undoDecline = useCallback(() => {
    const last = lastDeclined.current
    if (last) {
      setRequests((rs) => {
        const next = rs.filter((r) => r.id !== last.r.id)
        next.splice(last.idx, 0, last.r)
        return next
      })
      lastDeclined.current = null
    }
    setToast(null)
  }, [])

  const declineRequest = useCallback(
    (id) => {
      const idx = requests.findIndex((r) => r.id === id)
      if (idx < 0) return
      const r = requests[idx]
      lastDeclined.current = { r, idx }
      setRequests((rs) => rs.filter((x) => x.id !== id))
      showToast(`Request declined · ${firstName(r.name)} is refunded ${rupee(r.price)}`, undoDecline)
    },
    [requests, showToast, undoDecline],
  )

  const acceptRequest = useCallback(
    (id) => {
      const r = requests.find((x) => x.id === id)
      if (!r) return
      // Accepting takes the slot — other requests for the same time drop out.
      setRequests((rs) =>
        rs.filter((x) => x.id !== r.id && !(r.conflict && x.conflict && x.when === r.when)),
      )
      const [dow, rest] = r.when.split(', ')
      setUpcoming((us) => [
        ...us,
        {
          id: r.id, name: r.name, initial: r.initial, dow,
          day: parseInt(rest.split(' ')[1], 10), time: r.when.split(' · ')[1],
          type: r.type, dur: r.dur, price: r.price,
        },
      ])
      showToast(`Call confirmed with ${firstName(r.name)} · Added to Upcoming`)
    },
    [requests, showToast],
  )

  const cancelCall = useCallback(
    (id) => {
      const u = upcoming.find((x) => x.id === id)
      if (!u) return
      setUpcoming((us) => us.filter((x) => x.id !== id))
      showToast(`Call with ${firstName(u.name)} cancelled · ${rupee(u.price)} refunded`)
    },
    [upcoming, showToast],
  )

  /* ----- Availability ----- */
  const saveAvailability = useCallback(
    (after) => {
      const snapshot = clone(av)
      setSaving(true)
      // Replace with: await api.put('/availability', snapshot)
      setTimeout(() => {
        setSaving(false)
        setSavedAv(snapshot)
        showToast('Availability saved · Your booked calls stay as they are')
        after?.()
      }, SAVE_DELAY_MS)
    },
    [av, showToast],
  )

  const discardAvailability = useCallback(() => setAv(clone(savedAv)), [savedAv])

  /** Navigate, but ask first when leaving Availability with unsaved changes (C41). */
  const requestNavigate = useCallback(
    (to, onLeave) => {
      if (pathname === ROUTES.AVAILABILITY && to !== ROUTES.AVAILABILITY && isDirty) {
        setLeavePrompt({ to, onLeave })
        return
      }
      onLeave?.()
      navigate(to)
    },
    [pathname, isDirty, navigate],
  )

  /* ----- Review deep links (?call=, ?declined=1, ?preset=copied, …) ----- */
  const applyDeepLink = useCallback(
    (params) => {
      const call = params.get('call')
      if (call) setCallPhase(call)

      if (params.get('declined')) {
        const priya = initialRequests()[0]
        lastDeclined.current = { r: priya, idx: 0 }
        setRequests((rs) => rs.filter((r) => r.id !== priya.id))
        showToast('Request declined · Priya is refunded ₹1,500', undoDecline)
      }
      if (params.get('saved')) showToast('Availability saved · Your booked calls stay as they are')

      if (params.get('preset') === 'copied') {
        setAv((a) => {
          const next = clone(a)
          DAYS.slice(1, 5).forEach((d) => (next.days[d] = clone(a.days.Monday)))
          return next
        })
      }

      const modal = params.get('modal')
      const makeDirty = modal === 'leave' || modal === 'switch' || params.get('saving')
      if (makeDirty) {
        setAv((a) => {
          if (!sameJSON(a, savedAv)) return a
          const next = clone(a)
          next.days.Saturday.slots = [[h(11), h(14)], [h(16), h(18)]]
          return next
        })
      }
      if (modal === 'leave') setLeavePrompt({ to: ROUTES.BOOKINGS })
      if (params.get('saving')) setSaving(true)
    },
    [savedAv, setCallPhase, showToast, undoDecline],
  )

  const value = useMemo(
    () => ({
      callPhase, setCallPhase,
      notifDismissed, dismissNotif: () => setNotifDismissed(true),
      requests, declineRequest, acceptRequest,
      upcoming, cancelCall,
      av, setAv, isDirty, saving, saveAvailability, discardAvailability,
      toast, showToast, hideToast,
      leavePrompt, setLeavePrompt, requestNavigate,
      applyDeepLink,
    }),
    [
      callPhase, setCallPhase, notifDismissed, requests, declineRequest, acceptRequest,
      upcoming, cancelCall, av, isDirty, saving, saveAvailability, discardAvailability,
      toast, showToast, hideToast, leavePrompt, requestNavigate, applyDeepLink,
    ],
  )

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}
