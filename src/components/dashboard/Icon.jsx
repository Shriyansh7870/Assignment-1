/** Lucide icon at the dashboard's default size (15px, 1.8 stroke). */
export default function Icon({ as: Component, size = 15, className, ...props }) {
  return (
    <Component
      size={size}
      strokeWidth={1.8}
      aria-hidden
      className={['shrink-0', className].filter(Boolean).join(' ')}
      {...props}
    />
  )
}
