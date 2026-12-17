import { cn } from '../../utils/cn.js'

export default function Avatar({ light = false, large = false, className, children }) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-full font-semibold',
        large ? 'size-10 text-sm' : 'size-[26px] text-[10px]',
        light ? 'bg-dash-hover text-dash-ink' : 'bg-dash-dark-2 text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}
