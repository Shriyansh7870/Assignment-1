import { cn } from '../../utils/cn.js'

export const SectionHead = ({ className, children }) => (
  <div className={cn('mt-[18px] mb-2 flex items-center justify-between gap-3', className)}>
    {children}
  </div>
)

export const SectionTitle = ({ count, subtle = false, children }) => (
  <span
    className={cn(
      'flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase',
      subtle && 'text-dash-subtle',
    )}
  >
    {children}
    {count !== undefined && (
      <span className="rounded bg-dash-surface px-[5px] text-[10px]">{count}</span>
    )}
  </span>
)

export const EmptyState = ({ className, children }) => (
  <div
    className={cn(
      'rounded-dash border border-dashed border-dash-line-strong p-7 text-center text-dash-muted',
      className,
    )}
  >
    {children}
  </div>
)
