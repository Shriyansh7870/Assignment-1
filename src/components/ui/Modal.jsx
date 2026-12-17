import { useEscapeKey } from '../../hooks/useEscapeKey.js'

export default function Modal({ onClose, label, children }) {
  useEscapeKey(onClose)
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-10 grid place-items-center bg-white/55 p-4 backdrop-blur-[6px]"
    >
      {children}
    </div>
  )
}
