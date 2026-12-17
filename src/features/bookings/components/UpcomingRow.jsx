import { useRef } from 'react'
import {
  CalendarClock, CircleX, Clock3, Ellipsis, FileText, MessageCircle, Video,
} from 'lucide-react'
import {
  Avatar, DashButton, Dot, Icon, IconButton, Menu, MenuDivider, MenuItem, Pill,
} from '../../../components/dashboard/index.js'
import { cn } from '../../../utils/cn.js'
import { firstName, rupee } from '../../../utils/format.js'
import { callIcon } from '../callType.js'

function RightSide({ call, phase, onJoin, onDetails }) {
  if (call.isNext && phase === 'window') {
    return (
      <>
        <Pill variant="green"><Icon as={Clock3} />Starts in 8 min</Pill>
        <DashButton variant="dark" onClick={onJoin}><Icon as={Video} />Join</DashButton>
      </>
    )
  }
  if (call.isNext && phase === 'live') {
    return (
      <>
        <Pill variant="red"><Dot />Live</Pill>
        <DashButton variant="red" onClick={onJoin}><Icon as={Video} />Join now</DashButton>
      </>
    )
  }
  if (call.isNext) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px]">
        <Icon as={Clock3} />Starts in 2h 15m
      </span>
    )
  }
  return <DashButton onClick={onDetails}>Details</DashButton>
}

export default function UpcomingRow({
  call, phase, menuOpen, onToggleMenu, onCloseMenu, onJoin, onCancel,
}) {
  const anchorRef = useRef(null)
  const isToday = call.dow === 'Today'

  return (
    <div className="relative flex items-center gap-3.5 border-b border-dash-line px-3.5 py-3 last:border-b-0">
      <div
        className={cn(
          'w-10 shrink-0 rounded-dash-sm py-1 text-center',
          isToday ? 'bg-dash-dark text-white' : 'bg-dash-surface',
        )}
      >
        <small
          className={cn(
            'block text-[8px] tracking-[0.06em] uppercase',
            isToday ? 'text-[#c8c8cf]' : 'text-dash-muted',
          )}
        >
          {call.dow}
        </small>
        <b className="text-base">{call.day}</b>
      </div>
      <Avatar light>{call.initial}</Avatar>
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{call.name}</div>
        <div className="flex items-center gap-1.5 text-[11px] text-dash-muted">
          <Icon as={callIcon(call.type)} />
          {call.time} · {call.type} · {call.dur} min · {rupee(call.price)}
        </div>
      </div>

      <div ref={anchorRef} className="flex items-center gap-2.5">
        <RightSide call={call} phase={phase} onJoin={onJoin} onDetails={onCloseMenu} />
        <IconButton label="More" aria-expanded={menuOpen} onClick={onToggleMenu}>
          <Icon as={Ellipsis} />
        </IconButton>
        {menuOpen && (
          <Menu anchorRef={anchorRef} onClose={onCloseMenu} className="top-11 right-3">
            <MenuItem icon={<Icon as={FileText} />} onClick={onCloseMenu}>View details</MenuItem>
            <MenuItem icon={<Icon as={MessageCircle} />} onClick={onCloseMenu}>
              Message {firstName(call.name)}
            </MenuItem>
            <MenuItem icon={<Icon as={CalendarClock} />} onClick={onCloseMenu}>Suggest a new time</MenuItem>
            <MenuDivider />
            <MenuItem danger icon={<Icon as={CircleX} />} onClick={onCancel}>
              Cancel call &amp; refund
            </MenuItem>
          </Menu>
        )}
      </div>
    </div>
  )
}
