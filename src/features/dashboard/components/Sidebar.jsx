import { ChevronRight, LogOut } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Avatar, Icon } from '../../../components/dashboard/index.js'
import { ROUTES, dashPath } from '../../../constants/routes.js'
import { useAuth } from '../../../hooks/useAuth.js'
import { useProfile } from '../../../hooks/useProfile.js'
import { cn } from '../../../utils/cn.js'
import { useDashboard } from '../dashboard-context.js'
import { NAV } from '../data/mockData.js'

const BOOKING_SECTION = ['bookings', 'availability', 'intro']

const NavLabel = ({ children }) => (
  <div className="mx-0 mt-4 mb-1.5 px-2 text-[11px] tracking-[0.06em] text-dash-subtle uppercase max-[760px]:hidden">
    {children}
  </div>
)

export default function Sidebar() {
  const { pathname } = useLocation()
  const { requestNavigate } = useDashboard()
  const { logout } = useAuth()
  const { name, userId, username, initials } = useProfile()
  const current = pathname.split('/')[2] ?? ''
  const activeId = BOOKING_SECTION.includes(current) ? 'bookings' : current

  return (
    <aside className="sticky top-0 flex h-screen flex-col text-[15px] border-r border-dash-line bg-dash-sidebar px-3 py-[18px] max-[760px]:static max-[760px]:h-auto max-[760px]:flex-row max-[760px]:flex-wrap max-[760px]:items-center max-[760px]:gap-1">
      <div className="mb-[18px] flex items-center gap-2 px-2 text-base font-bold max-[760px]:mb-0">
        <span className="size-5 rounded-[5px] bg-dash-dark" />
        Creators.app
      </div>

      <NavLabel>Your website</NavLabel>
      <Link
        to={ROUTES.WEBSITE}
        className="flex items-center gap-2 rounded-dash-sm border border-dash-line bg-white p-2 text-sm max-[760px]:hidden"
      >
        <Avatar>{initials}</Avatar>
        <span className="min-w-0 flex-1 truncate">creators.app/{username}</span>
        <Icon as={ChevronRight} />
      </Link>

      {NAV.map((group) => (
        <div key={group.label} className="contents">
          <NavLabel>{group.label}</NavLabel>
          {group.items.map((item) => {
            const to = dashPath(item.id)
            const active = activeId === item.id
            return (
              <a
                key={item.id}
                href={to}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  requestNavigate(to)
                }}
                className={cn(
                  'flex items-center gap-2.5 rounded-dash-sm border px-2 py-[7px]',
                  active
                    ? 'border-dash-line bg-white font-medium text-dash-ink'
                    : 'border-transparent text-dash-body hover:bg-dash-hover',
                )}
              >
                <Icon as={item.icon} />
                {item.label}
                {item.badge && (
                  <span className="ml-auto inline-grid h-4 min-w-4 place-items-center rounded-lg bg-dash-red px-1 text-[10px] text-white">
                    {item.badge}
                  </span>
                )}
              </a>
            )
          })}
        </div>
      ))}

      <div className="mt-auto flex items-center gap-2 rounded-dash-sm border border-dash-line bg-white p-2 text-sm max-[760px]:hidden">
        <Avatar>{initials}</Avatar>
        <div className="min-w-0 flex-1">
          <span className="block truncate">{name}</span>
          <small className="block max-w-[130px] truncate text-xs text-dash-muted">
            {userId}
          </small>
        </div>
      </div>
      <button
        type="button"
        onClick={() => requestNavigate(ROUTES.HOME, logout)}
        className="mt-2 flex items-center justify-center gap-2 rounded-dash-sm border border-dash-line bg-white p-2 text-sm font-medium text-dash-red hover:bg-dash-red-bg max-[760px]:mt-0 max-[760px]:ml-auto"
      >
        <Icon as={LogOut} />
        Log out
      </button>
    </aside>
  )
}
