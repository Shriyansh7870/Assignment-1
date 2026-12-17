import { TrendingUp } from 'lucide-react'
import { DashButton, DashCard, PageHead } from '../../components/dashboard/index.js'
import { ROUTES } from '../../constants/routes.js'
import { useDashboard } from '../../features/dashboard/dashboard-context.js'
import { useProfile } from '../../hooks/useProfile.js'
import { HOME_STATS, RECENT_ACTIVITY, WEEKLY_EARNINGS } from '../../features/dashboard/data/mockData.js'

const MAX = Math.max(...WEEKLY_EARNINGS.map(([, v]) => v))
const TOTAL = WEEKLY_EARNINGS.reduce((sum, [, v]) => sum + v, 0)
const rupees = (v) => `₹${v.toLocaleString('en-IN')}`

const Title = ({ children }) => <h2 className="mb-3 text-sm font-semibold">{children}</h2>

const Row = ({ title, detail, aside }) => (
  <li className="flex items-center justify-between gap-3 border-t border-dash-line py-2.5 first:border-t-0">
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-xs text-dash-muted">{detail}</p>
    </div>
    <span className="shrink-0 text-xs text-dash-muted">{aside}</span>
  </li>
)

/** Dashboard home (background for C51 / C51b notifications). */
export default function HomePage() {
  const { upcoming, requests, requestNavigate } = useDashboard()
  const { firstName } = useProfile()

  return (
    <>
      <PageHead title={`Good afternoon, ${firstName}`} subtitle="Here's what's happening with your page today." />

      <div className="grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        {HOME_STATS.map((s) => (
          <DashCard key={s.label}>
            <p className="text-xs text-dash-muted">{s.label}</p>
            <p className="my-1 text-2xl font-bold">{s.value}</p>
            <p className="flex items-center gap-1 text-xs text-dash-muted">
              <TrendingUp size={13} className="text-dash-green" aria-hidden />
              <b className="text-dash-green">{s.change}</b> from last month
            </p>
          </DashCard>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
        <DashCard>
          <Title>Earnings this week · {rupees(TOTAL)}</Title>
          <div className="flex h-[180px] items-end gap-3">
            {WEEKLY_EARNINGS.map(([day, value]) => (
              <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[10px] text-dash-muted">{rupees(value)}</span>
                <div
                  className="w-full rounded-t-md bg-brand"
                  style={{ height: `${(value / MAX) * 75}%` }}
                />
                <span className="text-xs text-dash-muted">{day}</span>
              </div>
            ))}
          </div>
        </DashCard>

        <DashCard>
          <Title>Recent activity</Title>
          <ul>
            {RECENT_ACTIVITY.map((a) => (
              <li key={a.text} className="flex justify-between gap-3 border-t border-dash-line py-2 first:border-t-0">
                <span>{a.text}</span>
                <span className="shrink-0 text-xs text-dash-muted">{a.time}</span>
              </li>
            ))}
          </ul>
        </DashCard>

        <DashCard>
          <Title>Upcoming calls</Title>
          <ul>
            {upcoming.map((u) => (
              <Row
                key={u.id}
                title={u.name}
                detail={`${u.type} · ${u.dur} min · ${rupees(u.price)}`}
                aside={`${u.dow} ${u.day} · ${u.time}`}
              />
            ))}
          </ul>
        </DashCard>

        <DashCard>
          <Title>Waiting for your response ({requests.length})</Title>
          <ul>
            {requests.map((r) => (
              <Row
                key={r.id}
                title={r.name}
                detail={`${r.short} · ${rupees(r.price)}`}
                aside={r.respond}
              />
            ))}
          </ul>
          {!requests.length && <p className="text-dash-muted">You&apos;re all caught up.</p>}
          <DashButton className="mt-3" onClick={() => requestNavigate(ROUTES.BOOKINGS)}>
            Review in Bookings
          </DashButton>
        </DashCard>
      </div>
    </>
  )
}
