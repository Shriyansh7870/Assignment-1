import { CircleCheck } from 'lucide-react'
import { Icon } from '../../../components/dashboard/index.js'
import { useDashboard } from '../dashboard-context.js'

export default function Toast() {
  const { toast } = useDashboard()
  if (!toast) return null
  return (
    <div
      role="status"
      className="fixed bottom-7 left-1/2 z-60 flex -translate-x-1/2 animate-rise items-center gap-2.5 rounded-dash-sm bg-dash-green px-3.5 py-[9px] text-xs text-white shadow-dash"
    >
      <Icon as={CircleCheck} />
      {toast.text}
      {toast.onUndo && (
        <button type="button" onClick={toast.onUndo} className="border-0 bg-transparent p-0 font-medium text-white underline">
          Undo
        </button>
      )}
    </div>
  )
}
