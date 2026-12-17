import { cn } from '../../utils/cn.js'

/** Label + optional header action, the control, then an error or a hint. */
export default function FormField({
  label,
  htmlFor,
  action,
  hint,
  error,
  hintClassName,
  className,
  children,
}) {
  const labelEl = label && (
    <label htmlFor={htmlFor} className="block text-[13px] font-semibold">
      {label}
    </label>
  )

  return (
    <div className={cn('mb-3.5 text-left', className)}>
      {action ? (
        <div className="mb-1.5 flex items-center justify-between">
          {labelEl}
          {action}
        </div>
      ) : (
        labelEl && <div className="mb-1.5">{labelEl}</div>
      )}
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p className={cn('mt-1.5 text-[11px] text-muted', hintClassName)}>
            {hint}
          </p>
        )
      )}
    </div>
  )
}
