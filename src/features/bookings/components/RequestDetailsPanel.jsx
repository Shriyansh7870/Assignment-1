import { Calendar, Clock3, CreditCard, X } from 'lucide-react'
import {
  Avatar, DashButton, Icon, IconButton, Pill, SidePanel,
} from '../../../components/dashboard/index.js'
import { firstName, rupee } from '../../../utils/format.js'
import { callIcon } from '../callType.js'

function Detail({ icon, label, children }) {
  return (
    <div className="flex gap-3 py-2.5">
      <span className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-dash-surface">
        <Icon as={icon} />
      </span>
      <div>
        <small className="block text-[11px] text-dash-muted">{label}</small>
        {children}
      </div>
    </div>
  )
}

const Sub = ({ children }) => <div className="text-[11px] text-dash-muted">{children}</div>

/** C23 — fan request details (side panel). */
export default function RequestDetailsPanel({ request: r, onClose, onDecline, onAccept }) {
  const first = firstName(r.name)
  return (
    <SidePanel
      label="Request details"
      onClose={onClose}
      footer={
        <>
          <DashButton variant="redOutline" onClick={onDecline}>Decline</DashButton>
          <DashButton variant="dark" onClick={onAccept}>Accept</DashButton>
        </>
      }
    >
      <div className="flex items-start justify-between border-b border-dash-line pb-4">
        <div className="flex gap-3">
          <Avatar light large>{r.initial}</Avatar>
          <div>
            <b className="text-[15px]">{r.name}</b>
            <div className="text-[11px] text-dash-muted">{r.handle} · {r.fanSince}</div>
            <div className="mt-1.5 flex gap-1.5">
              <Pill>{r.tag}</Pill>
              <Pill variant="orange"><Icon as={Clock3} />{r.respond}</Pill>
            </div>
          </div>
        </div>
        <IconButton label="Close" onClick={onClose}><Icon as={X} /></IconButton>
      </div>

      <Detail icon={callIcon(r.type)} label="Call">
        <b>{r.type} call · {r.dur} min</b>
      </Detail>
      <Detail icon={Calendar} label="When">
        <b>{r.whenLong}</b>
        {r.conflict && <Sub>1 other request for this time — the first one you accept gets the slot</Sub>}
      </Detail>
      <Detail icon={CreditCard} label="Payment">
        <b>{rupee(r.price)} paid</b>
        <Sub>Held safely until you accept. Refunded to {first} automatically if you decline.</Sub>
      </Detail>

      <div className="mt-3.5 rounded-dash bg-dash-surface p-3 text-xs">
        <small className="text-dash-muted">Message from {first}</small>
        <p className="mt-1.5">"{r.message}"</p>
      </div>
    </SidePanel>
  )
}
