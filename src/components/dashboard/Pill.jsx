import { cn } from '../../utils/cn.js'

const VARIANTS = {
  default: 'bg-dash-surface text-dash-muted',
  dark: 'bg-[#2c2c32] text-[#d4d4d8]',
  orange: 'bg-dash-orange-bg text-dash-orange',
  green: 'bg-dash-green-bg text-dash-green',
  red: 'bg-dash-red-bg text-dash-red',
}

export default function Pill({ variant = 'default', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

export const Dot = ({ className }) => (
  <span className={cn('inline-block size-1.5 rounded-full bg-current', className)} />
)
