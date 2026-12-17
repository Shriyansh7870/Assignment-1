import { useState } from 'react'
import { Wallet, X } from 'lucide-react'
import {
  DashButton, DashModal, FieldLabel, Icon, IconButton, ModalFoot, ModalTitle,
} from '../../../components/dashboard/index.js'
import { cn } from '../../../utils/cn.js'
import { firstName, rupee } from '../../../utils/format.js'
import { DECLINE_REASONS } from '../../dashboard/data/mockData.js'

const MAX_MESSAGE = 300

/** C36 — decline a fan request. */
export default function DeclineModal({ request: r, onClose, onConfirm }) {
  const [reason, setReason] = useState(0)
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const first = firstName(r.name)

  return (
    <DashModal onClose={onClose} labelledBy="dlg-t">
      <div className="mb-3.5 flex items-start justify-between">
        <div>
          <ModalTitle id="dlg-t">Decline {first}&apos;s request?</ModalTitle>
          <div className="text-[11px] text-dash-muted">
            {r.short} · {r.type} · {r.dur} min · {rupee(r.price)}
          </div>
        </div>
        <IconButton label="Close" onClick={onClose}><Icon as={X} /></IconButton>
      </div>

      <FieldLabel className="mt-0">Reason</FieldLabel>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Reason">
        {DECLINE_REASONS.map((t, i) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={reason === i}
            onClick={() => setReason(i)}
            className={cn(
              'rounded-full border px-[11px] py-[5px] text-xs',
              reason === i ? 'border-dash-dark bg-dash-dark text-white' : 'border-dash-line bg-white',
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <FieldLabel htmlFor="dmsg">
        Message for {first} <span className="font-normal text-dash-subtle">(optional)</span>
      </FieldLabel>
      <div className="-mt-1 mb-1.5 text-[11px] text-dash-muted">
        {first} will see this. A short note on why helps.
      </div>
      <textarea
        id="dmsg"
        maxLength={MAX_MESSAGE}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time!"`}
        className="min-h-[76px] w-full resize-y rounded-dash-sm border border-dash-line-strong bg-white px-2.5 py-[9px] outline-none focus:border-dash-dark"
      />
      <div className="pointer-events-none relative -mt-[22px] mr-2 text-right text-[10px] text-dash-subtle">
        {message.length} / {MAX_MESSAGE}
      </div>

      <label className="mt-[18px] flex items-start gap-2 text-xs">
        <input
          type="checkbox"
          checked={sendLink}
          onChange={(e) => setSendLink(e.target.checked)}
          className="mt-0.5 accent-dash-dark"
        />
        <span>
          Send my booking link so {first} can pick another time
          <small className="block text-dash-muted">They&apos;ll see your open times for the next 30 days.</small>
        </span>
      </label>

      <div className="mt-3 flex items-center gap-2 rounded-dash-sm bg-dash-surface px-2.5 py-2 text-[11px] text-dash-body">
        <Icon as={Wallet} />
        {first} gets her {rupee(r.price)} back automatically. The slot opens up for others.
      </div>

      <ModalFoot>
        <DashButton onClick={onClose}>Cancel</DashButton>
        <DashButton variant="red" onClick={() => onConfirm({ reason: DECLINE_REASONS[reason], message, sendLink })}>
          Decline request
        </DashButton>
      </ModalFoot>
    </DashModal>
  )
}
