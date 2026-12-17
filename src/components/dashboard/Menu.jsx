import { useRef } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside.js'
import { useEscapeKey } from '../../hooks/useEscapeKey.js'
import { cn } from '../../utils/cn.js'

/** Pass `anchorRef` (wrapping the trigger too) so clicking the trigger toggles instead of reopening. */
export function Menu({ onClose, anchorRef, className, children }) {
  const ref = useRef(null)
  useClickOutside(anchorRef ?? ref, onClose)
  useEscapeKey(onClose)
  return (
    <div
      ref={ref}
      role="menu"
      className={cn(
        'absolute z-30 min-w-[190px] animate-fade rounded-dash border border-dash-line bg-white p-1 shadow-dash',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function MenuItem({ danger = false, icon, children, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        'flex w-full items-center gap-2 rounded-md border-0 bg-transparent px-2.5 py-2 text-left text-xs hover:bg-dash-surface',
        danger && 'text-dash-red',
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}

export const MenuDivider = () => <hr className="my-1 border-0 border-t border-dash-line" />
