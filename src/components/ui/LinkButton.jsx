import { cn } from '../../utils/cn.js'

export default function LinkButton({ className, children, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center gap-1 bg-transparent p-0 font-semibold text-ink hover:underline',
        'disabled:cursor-default disabled:font-normal disabled:text-disabled-ink disabled:no-underline',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
