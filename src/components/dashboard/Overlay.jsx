import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import { cn } from '../../utils/cn.js'

export const Scrim = ({ onClick }) => (
  <div
    aria-hidden
    onClick={onClick}
    className="fixed inset-0 z-40 animate-fade bg-[rgb(20_20_24/0.28)]"
  />
)

/** Centered dialog. `onClose` also runs on Escape and on the scrim (unless `dismissable` is false). */
export function DashModal({
  onClose, small = false, dismissable = true, role = 'dialog', labelledBy, className, children,
}) {
  useEscapeKey(onClose, dismissable)
  return (
    <>
      <Scrim onClick={dismissable ? onClose : undefined} />
      <div
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cn(
          'fixed top-1/2 left-1/2 z-50 max-h-[calc(100vh-32px)] -translate-1/2 animate-pop overflow-auto rounded-[14px] bg-white p-5 shadow-dash-lg',
          small ? 'w-[min(360px,calc(100vw-32px))]' : 'w-[min(420px,calc(100vw-32px))]',
          className,
        )}
      >
        {children}
      </div>
    </>
  )
}

export const ModalTitle = ({ id, children }) => (
  <h2 id={id} className="mb-0.5 text-base font-bold">
    {children}
  </h2>
)

export const ModalFoot = ({ children }) => (
  <div className="mt-4 flex justify-end gap-2">{children}</div>
)

export const FieldLabel = ({ htmlFor, className, children }) => {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <Tag htmlFor={htmlFor} className={cn('mt-3.5 mb-1.5 block text-xs font-semibold', className)}>
      {children}
    </Tag>
  )
}

/** Right-hand side panel. */
export function SidePanel({ onClose, label, footer, children }) {
  useEscapeKey(onClose)
  return (
    <>
      <Scrim onClick={onClose} />
      <aside
        role="dialog"
        aria-label={label}
        className="fixed top-0 right-0 bottom-0 z-50 flex w-[min(420px,100vw)] animate-slide flex-col bg-white shadow-dash-lg"
      >
        <div className="flex-1 overflow-auto p-5">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 border-t border-dash-line px-5 py-3.5">{footer}</div>
        )}
      </aside>
    </>
  )
}
