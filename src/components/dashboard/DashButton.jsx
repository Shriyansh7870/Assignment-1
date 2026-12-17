import { cn } from '../../utils/cn.js'

const VARIANTS = {
  default: 'border-dash-line bg-white enabled:hover:bg-dash-surface',
  dark: 'border-dash-dark bg-dash-dark text-white enabled:hover:bg-black',
  red: 'border-dash-red bg-dash-red text-white enabled:hover:bg-[#c83537]',
  redOutline: 'border-[#f2b8b8] bg-white text-dash-red enabled:hover:bg-dash-surface',
  white: 'border-white bg-white text-dash-ink enabled:hover:bg-dash-surface',
  ghost: 'border-transparent bg-transparent enabled:hover:bg-dash-surface',
}

/** Dashboard button. `onDark` softens the disabled state on dark cards. */
export default function DashButton({
  as: Tag = 'button',
  variant = 'default',
  size = 'md',
  block = false,
  onDark = false,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      {...(Tag === 'button' ? { type: 'button' } : {})}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-dash-sm border font-medium whitespace-nowrap transition-colors duration-150',
        size === 'lg' ? 'px-4 py-2.5 text-[13px]' : 'px-3 py-[7px] text-xs',
        VARIANTS[variant],
        onDark
          ? 'disabled:border-[#34343a] disabled:bg-[#34343a] disabled:text-[#c8c8cf]'
          : 'disabled:border-dash-hover disabled:bg-dash-hover disabled:text-dash-subtle',
        'disabled:cursor-not-allowed',
        block && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
