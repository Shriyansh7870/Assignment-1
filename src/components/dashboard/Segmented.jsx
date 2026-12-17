import { cn } from '../../utils/cn.js'

/** Segmented tabs. options: [{ id, label, icon? }] */
export default function Segmented({ options, value, onChange, rounded = false, className, label }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        'inline-flex gap-0.5 border border-dash-line bg-dash-surface p-0.5',
        rounded ? 'rounded-full' : 'rounded-dash-sm',
        className,
      )}
    >
      {options.map((o) => {
        const active = o.id === value
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={cn(
              'inline-flex items-center gap-1.5 border-0',
              rounded ? 'rounded-full px-2.5 py-[3px] text-[11px]' : 'rounded-[5px] px-3 py-[5px] text-xs',
              active ? 'bg-dash-dark text-white' : 'bg-transparent text-dash-muted',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
