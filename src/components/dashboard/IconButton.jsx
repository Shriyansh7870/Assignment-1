import { cn } from '../../utils/cn.js'

export default function IconButton({ label, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'inline-grid size-7 shrink-0 place-items-center rounded-dash-sm border-0 bg-transparent text-dash-muted hover:bg-dash-surface',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
