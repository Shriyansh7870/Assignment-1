import { DashButton } from '../../../components/dashboard/index.js'
import { useEscapeKey } from '../../../hooks/useEscapeKey.js'
import { cn } from '../../../utils/cn.js'
import { fmtSlot, joinWithAnd, sameJSON } from '../../../utils/format.js'
import { DAYS } from '../../dashboard/data/mockData.js'

/** C26 / C26b — copy one day's hours to other days. */
export default function CopyHoursPopover({ from, days, targets, onToggle, onCancel, onApply }) {
  useEscapeKey(onCancel)
  const src = days[from]
  const others = DAYS.filter((d) => d !== from)
  const same = others.filter((d) => days[d].on && sameJSON(days[d].slots, src.slots))
  const n = targets.length
  const applyLabel = n === 0 ? 'Copy' : n === 1 ? `Copy to ${targets[0]}` : `Copy to ${n} days`

  return (
    <div
      role="dialog"
      aria-label="Copy hours"
      className="absolute top-[34px] right-0 z-30 w-[250px] animate-fade rounded-dash border border-dash-line bg-white p-3 shadow-dash"
    >
      <h4 className="m-0 text-xs font-bold">Copy {from}&apos;s hours to</h4>
      <div className="mt-0.5 mb-2 text-[11px] text-dash-muted">{src.slots.map(fmtSlot).join(', ')}</div>

      {same.length > 0 && (
        <div className="mb-1.5 rounded-md bg-dash-surface px-2 py-1.5 text-[11px]">
          {joinWithAnd(same.map((d) => d.slice(0, 3)))} already {same.length > 1 ? 'have' : 'has'} these
          hours — nothing to copy there.
        </div>
      )}

      {others.map((d) => {
        const isSame = same.includes(d)
        const off = !days[d].on
        return (
          <label key={d} className={cn('flex items-center gap-2 py-[5px] text-xs', isSame && 'text-dash-subtle')}>
            <input
              type="checkbox"
              className="accent-dash-dark"
              checked={isSame || targets.includes(d)}
              disabled={isSame}
              onChange={() => onToggle(d)}
            />
            {d}
            <small className="ml-auto text-[10px] text-dash-subtle">
              {isSame ? 'Same hours' : off ? 'Turns it on' : ''}
            </small>
          </label>
        )
      })}

      <div className="mt-1.5 mb-2 text-[10px] text-dash-subtle">Replaces the hours on the days you pick.</div>
      <div className="flex justify-end gap-1.5">
        <DashButton onClick={onCancel}>Cancel</DashButton>
        <DashButton variant="dark" disabled={!n} onClick={onApply}>{applyLabel}</DashButton>
      </div>
    </div>
  )
}
