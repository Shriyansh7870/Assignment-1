import { useRef } from 'react'
import { Plus, X } from 'lucide-react'
import { Icon } from '../../../components/dashboard/index.js'
import { useClickOutside } from '../../../hooks/useClickOutside.js'
import { cn } from '../../../utils/cn.js'
import { fmtSlot } from '../../../utils/format.js'
import SlotEditor from './SlotEditor.jsx'
import CopyHoursPopover from './CopyHoursPopover.jsx'

/** One weekday row in "Weekly hours" (C5). */
export default function DayRow({
  name, day, days, edit, copy,
  onToggleDay, onAddSlot, onEditSlot, onRemoveSlot,
  onEditChange, onSaveSlot, onCancelEdit,
  onToggleCopy, onCopyTarget, onCloseCopy, onApplyCopy,
}) {
  const copyRef = useRef(null)
  const copyOpen = copy?.from === name
  useClickOutside(copyRef, onCloseCopy, copyOpen)

  return (
    <div className="grid min-h-[52px] grid-cols-[20px_92px_1fr_auto] items-center gap-2.5 border-b border-dash-line py-2.5 last:border-b-0 max-[760px]:grid-cols-[20px_1fr_auto]">
      <input
        type="checkbox"
        checked={day.on}
        onChange={(e) => onToggleDay(name, e.target.checked)}
        aria-label={`${name} available`}
        className="m-0 size-4 accent-dash-dark"
      />
      <span className={cn('text-xs', day.on ? 'font-semibold' : 'text-dash-subtle')}>{name}</span>

      <div className="flex flex-wrap items-center gap-1.5 max-[760px]:col-[2/-1]">
        {day.on ? (
          <>
            {day.slots.map((s, i) =>
              edit && edit.index === i ? null : (
                <span
                  key={`${s[0]}-${s[1]}`}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-dash-line-strong bg-white text-xs hover:border-dash-dark"
                >
                  <button
                    type="button"
                    onClick={() => onEditSlot(name, i)}
                    className="border-0 bg-transparent py-[5px] pl-2.5 group-hover:pr-0 pr-2.5"
                  >
                    {fmtSlot(s)}
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${fmtSlot(s)}`}
                    onClick={() => onRemoveSlot(name, i)}
                    className="hidden border-0 bg-transparent py-[5px] pr-2.5 text-dash-subtle group-hover:inline-flex focus:inline-flex"
                  >
                    <Icon as={X} />
                  </button>
                </span>
              ),
            )}
            {!edit && (
              <button
                type="button"
                aria-label="Add hours"
                onClick={() => onAddSlot(name)}
                className="grid size-[26px] place-items-center rounded-md border border-dash-line-strong bg-white"
              >
                <Icon as={Plus} />
              </button>
            )}
          </>
        ) : (
          <span className="text-dash-subtle">Unavailable</span>
        )}
        {edit && (
          <SlotEditor edit={edit} onChange={onEditChange} onSave={onSaveSlot} onCancel={onCancelEdit} />
        )}
      </div>

      <div ref={copyRef} className="relative max-[760px]:col-start-3 max-[760px]:row-start-1">
        <button
          type="button"
          onClick={() => onToggleCopy(name)}
          disabled={!day.on}
          aria-expanded={copyOpen}
          className={cn(
            'border-0 bg-transparent text-[11px] enabled:hover:font-medium enabled:hover:text-dash-ink disabled:cursor-default',
            copyOpen ? 'font-medium text-dash-ink' : 'text-dash-subtle',
          )}
        >
          Copy
        </button>
        {copyOpen && (
          <CopyHoursPopover
            from={name}
            days={days}
            targets={copy.targets}
            onToggle={onCopyTarget}
            onCancel={onCloseCopy}
            onApply={onApplyCopy}
          />
        )}
      </div>
    </div>
  )
}
