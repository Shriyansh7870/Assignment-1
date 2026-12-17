import { Check, X } from 'lucide-react'
import { Icon } from '../../../components/dashboard/index.js'
import { useEscapeKey } from '../../../hooks/useEscapeKey.js'
import { fmtTime, TIME_OPTIONS } from '../../../utils/format.js'

const selectCls =
  'rounded-md border border-dash-line-strong bg-white px-1.5 py-[5px] text-xs outline-none focus:border-dash-dark'

/** C25 — inline "+ Add hours" / edit-slot row. */
export default function SlotEditor({ edit, onChange, onSave, onCancel }) {
  useEscapeKey(onCancel)
  const options = TIME_OPTIONS.map((t) => (
    <option key={t} value={t}>{fmtTime(t)}</option>
  ))
  return (
    <>
      <div className="inline-flex basis-full items-center gap-1.5">
        <select
          aria-label="Start"
          value={edit.start}
          onChange={(e) => onChange({ start: Number(e.target.value) })}
          className={selectCls}
        >
          {options}
        </select>
        <span className="text-dash-subtle">–</span>
        <select
          aria-label="End"
          value={edit.end}
          onChange={(e) => onChange({ end: Number(e.target.value) })}
          className={selectCls}
        >
          {options}
        </select>
        <button
          type="button"
          aria-label="Save hours"
          onClick={onSave}
          className="grid size-[26px] place-items-center rounded-md border-0 bg-dash-dark text-white"
        >
          <Icon as={Check} />
        </button>
        <button
          type="button"
          aria-label="Cancel"
          onClick={onCancel}
          className="grid size-[26px] place-items-center rounded-md border-0 bg-transparent text-dash-muted"
        >
          <Icon as={X} />
        </button>
      </div>
      {edit.err && <div role="alert" className="basis-full text-[11px] text-dash-red">{edit.err}</div>}
    </>
  )
}
