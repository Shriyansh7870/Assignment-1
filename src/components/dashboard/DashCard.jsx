import { cn } from '../../utils/cn.js'

export default function DashCard({ dark = false, className, children }) {
  return (
    <div
      className={cn(
        'rounded-dash border p-4',
        dark ? 'border-dash-dark bg-dash-dark text-white' : 'border-dash-line bg-white',
        className,
      )}
    >
      {children}
    </div>
  )
}

export const CardHeading = ({ children }) => (
  <h3 className="mb-1 text-sm font-bold">{children}</h3>
)

export const CardDesc = ({ className, children }) => (
  <p className={cn('mb-3 text-xs text-dash-muted', className)}>{children}</p>
)
