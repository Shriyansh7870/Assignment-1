import { cn } from '../../utils/cn.js'

export default function Card({ center = false, className, children }) {
  return (
    <section
      className={cn(
        'w-full max-w-[400px] rounded-card border border-line bg-white p-[22px] shadow-card sm:p-7',
        center && 'text-center',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function CardTitle({ large = false, children }) {
  return (
    <h2 className={cn('mb-1 font-bold', large ? 'text-[22px] leading-tight' : 'text-lg')}>
      {children}
    </h2>
  )
}

export function CardSubtitle({ className, children }) {
  return <p className={cn('mb-5 text-[13px] text-muted', className)}>{children}</p>
}
