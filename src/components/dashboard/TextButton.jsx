import { cn } from '../../utils/cn.js'

/** Borderless link-style button. */
export default function TextButton({ muted = false, className, children, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center gap-1 border-0 bg-transparent p-0',
        muted ? 'font-normal text-dash-muted' : 'font-medium text-dash-ink',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
