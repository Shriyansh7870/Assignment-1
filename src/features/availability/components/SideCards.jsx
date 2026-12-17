import { X } from 'lucide-react'
import {
  CardDesc, CardHeading, DashButton, DashCard, Dot, Icon, IconButton, TextButton,
} from '../../../components/dashboard/index.js'
import { fmtRange } from '../../../utils/format.js'
import { RULE_OPTIONS } from '../../dashboard/data/mockData.js'

export function UnavailableDaysCard({ items, onRemove, onAdd }) {
  return (
    <DashCard>
      <CardHeading>Unavailable days</CardHeading>
      <CardDesc>No one can book you on these days. If your AI agent is on, it still takes brand calls.</CardDesc>
      {items.map((u, i) => {
        const r = fmtRange(u)
        return (
          <div key={u.start} className="mb-2 flex items-center gap-2.5 rounded-dash-sm bg-dash-surface px-2.5 py-2">
            <div className="text-center leading-[1.1]">
              <small className="block text-[8px] tracking-[0.06em] text-dash-muted">{r.mon}</small>
              <b className="text-[13px]">{r.days}</b>
            </div>
            <div className="flex-1 text-xs font-semibold">
              {u.note || 'Unavailable'}
              <small className="block text-[11px] font-normal text-dash-muted">Unavailable all day</small>
            </div>
            <IconButton label="Remove" onClick={() => onRemove(i)}><Icon as={X} /></IconButton>
          </div>
        )
      })}
      <DashButton block onClick={onAdd}>Add unavailable days</DashButton>
    </DashCard>
  )
}

export function BookingRulesCard({ rules, onChange, onReset }) {
  return (
    <DashCard>
      <CardHeading>Booking rules</CardHeading>
      <CardDesc>Recommended settings — most creators keep these.</CardDesc>
      {Object.entries(RULE_OPTIONS).map(([key, rule]) => (
        <label key={key} className="flex items-center justify-between py-1.5 text-xs">
          {rule.label}
          <select
            value={rules[key]}
            onChange={(e) => onChange(key, Number(e.target.value))}
            className="rounded-md border border-dash-line bg-white px-1.5 py-1 text-[11px] outline-none focus:border-dash-dark"
          >
            {rule.options.map((o) => (
              <option key={o} value={o}>{o} {rule.unit}</option>
            ))}
          </select>
        </label>
      ))}
      <TextButton className="mt-1.5" onClick={onReset}>Reset to recommended</TextButton>
    </DashCard>
  )
}

export function BarterCard() {
  return (
    <DashCard>
      <CardHeading>Barter collaborations</CardHeading>
      <CardDesc>
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your
        Instagram follower count.
      </CardDesc>
      <div className="flex items-center gap-1.5 text-xs font-semibold">
        <Dot />Available to you — under 10,000 Instagram followers
      </div>
      <CardDesc className="mt-2 mb-0">
        AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.
      </CardDesc>
    </DashCard>
  )
}
