import { Calendar, Check, ChevronRight, Clock3, Info } from 'lucide-react'
import {
  Avatar, DashButton, Icon, Pill, TextButton,
} from '../../../components/dashboard/index.js'
import { cn } from '../../../utils/cn.js'
import { rupee } from '../../../utils/format.js'
import { callIcon } from '../callType.js'

export default function RequestCard({ request: r, selected, onDetails, onDecline, onAccept }) {
  return (
    <article
      className={cn(
        'mb-2.5 rounded-dash border px-4 py-3.5 transition-colors',
        selected ? 'border-dash-dark shadow-[0_0_0_1px_var(--color-dash-dark)]' : 'border-dash-line',
      )}
    >
      <div className="flex justify-between gap-3">
        <div className="flex gap-2.5">
          <Avatar light>{r.initial}</Avatar>
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 font-semibold">
              {r.name}
              <span className="inline-flex items-center gap-1 text-[11px] font-normal text-dash-muted">
                <Icon as={callIcon(r.type)} />
                {r.type} · {r.dur} min
              </span>
            </div>
            <div className="text-[11px] text-dash-muted">
              {r.handle} · {r.tag}
            </div>
          </div>
        </div>
        <div className="text-right">
          <strong className="mb-1 block text-[15px]">{rupee(r.price)}</strong>
          <Pill variant="orange"><Icon as={Clock3} />{r.respond}</Pill>
        </div>
      </div>

      <div className="mt-2.5 mb-1.5 flex items-center gap-1.5 text-xs">
        <Icon as={Calendar} />
        {r.when}
      </div>
      {r.conflict && (
        <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-dash-surface px-2 py-[3px] text-[11px] text-dash-body">
          <Icon as={Info} />1 other request for this time · the first one you accept gets the slot
        </span>
      )}
      <p className="mt-1.5 text-xs text-dash-body">"{r.excerpt}"</p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <TextButton onClick={onDetails}>
          View details <Icon as={ChevronRight} />
        </TextButton>
        <div className="flex gap-2">
          <DashButton onClick={onDecline}>Decline</DashButton>
          <DashButton variant="dark" onClick={onAccept}><Icon as={Check} />Accept</DashButton>
        </div>
      </div>
    </article>
  )
}
