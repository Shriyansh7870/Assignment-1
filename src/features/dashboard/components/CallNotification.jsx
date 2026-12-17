import { Video, X } from 'lucide-react'
import { Avatar, DashButton, Dot, Icon, IconButton } from '../../../components/dashboard/index.js'
import { cn } from '../../../utils/cn.js'
import { useDashboard } from '../dashboard-context.js'

/** C51 / C51b — call notification shown on any page except Bookings. */
export default function CallNotification() {
  const { callPhase, notifDismissed, dismissNotif, showToast } = useDashboard()
  if (notifDismissed || callPhase === 'scheduled') return null
  const live = callPhase === 'live'

  const join = () => showToast('Opening the call lobby…')
  const snooze = () => {
    dismissNotif()
    showToast("We'll remind you in 5 minutes")
  }

  return (
    <div
      role="status"
      className="fixed top-5 right-6 z-45 w-[330px] max-w-[calc(100vw-32px)] animate-drop rounded-xl border border-dash-line bg-white p-3 shadow-dash-lg max-[760px]:right-4"
    >
      <div className="flex gap-2.5">
        <Avatar light>K</Avatar>
        <div className="flex-1">
          <div
            className={cn(
              'flex items-center gap-[5px] text-[9px] font-semibold tracking-[0.06em] uppercase',
              live ? 'text-dash-red' : 'text-dash-muted',
            )}
          >
            {live ? (<><Dot />Live now</>) : 'Starts in 10 min'}
          </div>
          <b className="my-0.5 block text-[13px]">
            {live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}
          </b>
          <small className="text-[11px] text-dash-muted">Kabir Singh · Video · 30 min</small>
        </div>
        <IconButton label="Dismiss" onClick={dismissNotif}>
          <Icon as={X} />
        </IconButton>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {live ? (
          <>
            <DashButton onClick={dismissNotif}>Dismiss</DashButton>
            <DashButton variant="red" onClick={join}><Icon as={Video} />Join now</DashButton>
          </>
        ) : (
          <>
            <DashButton onClick={snooze}>Remind me in 5 min</DashButton>
            <DashButton variant="dark" onClick={join}><Icon as={Video} />Open lobby</DashButton>
          </>
        )}
      </div>
    </div>
  )
}
