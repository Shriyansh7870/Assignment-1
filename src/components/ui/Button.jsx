import { cn } from '../../utils/cn.js'

const VARIANTS = {
  primary:
    'border-transparent bg-primary text-white enabled:hover:bg-primary-hover',
  outline: 'border-line bg-white text-ink enabled:hover:bg-surface',
  ghost: 'border-transparent bg-transparent text-ink enabled:hover:bg-surface',
}

export default function Button({
  variant = 'primary',
  block = false,
  type = 'button',
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-field border px-[18px] py-2.5 font-medium transition-colors duration-150',
        'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-disabled-ink',
        VARIANTS[variant],
        block && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
