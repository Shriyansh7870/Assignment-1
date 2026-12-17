import { Segmented } from '../../../components/dashboard/index.js'
import { useDashboard } from '../dashboard-context.js'

const PHASES = [
  { id: 'scheduled', label: '2h before' },
  { id: 'window', label: '10 min before' },
  { id: 'live', label: 'Started' },
]

/** Prototype-only control to simulate time until Kabir's call. */
export default function DemoSwitcher() {
  const { callPhase, setCallPhase } = useDashboard()
  return (
    <div
      title="Prototype only: simulate time until Kabir's call"
      className="fixed right-6 bottom-4 z-20 flex items-center gap-1.5 rounded-full border border-dashed border-dash-line-strong bg-white py-1 pr-1 pl-3 text-[11px] text-dash-muted max-[760px]:right-4"
    >
      Demo · next call
      <Segmented rounded options={PHASES} value={callPhase} onChange={setCallPhase} label="Call timing" />
    </div>
  )
}
