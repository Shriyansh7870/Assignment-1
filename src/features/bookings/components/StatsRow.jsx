import { CalendarCheck, Phone, Radio, TrendingUp, Video } from 'lucide-react'
import { Icon } from '../../../components/dashboard/index.js'

const STATS = [
  { icon: Radio, label: 'Total live streams' },
  { icon: Video, label: 'Total video calls' },
  { icon: Phone, label: 'Total audio calls' },
  { icon: CalendarCheck, label: 'Total bookings' },
]

export default function StatsRow() {
  return (
    <div className="mb-5 grid grid-cols-4 gap-3 border-b border-dash-line pb-5 max-[1100px]:grid-cols-2">
      {STATS.map((s) => (
        <div key={s.label} className="rounded-dash border border-dash-line p-2.5">
          <div className="mb-3.5 rounded-dash-sm bg-dash-surface px-2.5 py-2">
            <span className="flex items-center gap-1.5 text-xs text-dash-muted">
              <Icon as={s.icon} />
              {s.label}
            </span>
            <strong className="mt-0.5 block pl-[21px] text-[15px]">1,000</strong>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-dash-muted">
            <Icon as={TrendingUp} className="text-dash-green" />
            <b className="font-medium text-dash-green">+12</b> from last week
          </div>
        </div>
      ))}
    </div>
  )
}
