import { cn } from '../../utils/cn.js'

export default function Input({ error = false, className, ref, ...props }) {
  return (
    <input
      ref={ref}
      aria-invalid={error || undefined}
      className={cn(
        'w-full rounded-field border bg-white px-3 py-2.5 text-ink outline-none placeholder:text-disabled-ink',
        error
          ? 'border-danger'
          : 'border-line focus:border-primary focus:shadow-focus',
        className,
      )}
      {...props}
    />
  )
}
