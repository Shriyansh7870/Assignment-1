import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../constants/routes.js'
import { useDashboard } from '../dashboard-context.js'
import Sidebar from './Sidebar.jsx'
import Toast from './Toast.jsx'
import CallNotification from './CallNotification.jsx'
import DemoSwitcher from './DemoSwitcher.jsx'
import BookingFab from './BookingFab.jsx'
import UnsavedChangesModal from './UnsavedChangesModal.jsx'

export default function DashboardLayout() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const {
    applyDeepLink, leavePrompt, setLeavePrompt, discardAvailability, saveAvailability,
  } = useDashboard()

  // Review deep links (?call=…, ?declined=1, ?saved=1, …)
  useEffect(() => {
    applyDeepLink(new URLSearchParams(search))
    // Only when the URL changes, not when the callback identity does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, search])

  const page = pathname.split('/')[2]
  const onBookings = pathname === ROUTES.BOOKINGS

  const leave = ({ to, onLeave }) => {
    setLeavePrompt(null)
    onLeave?.()
    navigate(to)
  }

  return (
    <div className="grid min-h-screen grid-cols-[236px_1fr] text-[13px] text-dash-ink antialiased max-[760px]:grid-cols-1">
      <Sidebar />
      <main className="min-w-0 px-9 pt-7 pb-24 max-[760px]:px-4 max-[760px]:pt-5 max-[760px]:pb-[120px]">
        {/* Remount pages when the query changes so page-level deep links apply. */}
        <div key={pathname + search}>
          <Outlet />
        </div>
      </main>

      {page === 'availability' && <BookingFab />}
      {(page === 'bookings' || page === 'home') && <DemoSwitcher />}
      {!onBookings && <CallNotification />}

      {leavePrompt && (
        <UnsavedChangesModal
          kind="leave"
          onStay={() => setLeavePrompt(null)}
          onDiscard={() => {
            discardAvailability()
            leave(leavePrompt)
          }}
          onSave={() => {
            const prompt = leavePrompt
            setLeavePrompt(null)
            saveAvailability(() => leave(prompt))
          }}
        />
      )}
      <Toast />
    </div>
  )
}
