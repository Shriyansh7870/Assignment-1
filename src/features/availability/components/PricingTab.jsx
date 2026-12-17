import { Phone, Video } from 'lucide-react'
import { CardDesc, CardHeading, DashCard, Icon } from '../../../components/dashboard/index.js'

const ROWS = [
  { label: 'Video call', icon: Video, keys: ['video15', 'video30'] },
  { label: 'Voice call', icon: Phone, keys: ['voice15', 'voice30'] },
]

/** Pricing tab (not in Figma — minimal, same visual language). */
export default function PricingTab({ prices, onChange }) {
  return (
    <DashCard className="max-w-[640px]">
      <CardHeading>Call prices</CardHeading>
      <CardDesc>What fans pay per call. Brand calls are priced per deal.</CardDesc>
      {ROWS.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[1fr_120px_120px] items-center gap-2.5 border-b border-dash-line py-3 last:border-b-0 max-[560px]:grid-cols-2"
        >
          <span className="flex items-center gap-2 font-semibold max-[560px]:col-span-2">
            <Icon as={row.icon} />{row.label}
          </span>
          {row.keys.map((k, i) => (
            <label key={k} className="flex items-center rounded-md border border-dash-line-strong px-2 focus-within:border-dash-dark">
              ₹
              <input
                type="number"
                min="0"
                step="50"
                value={prices[k]}
                onChange={(e) => onChange(k, Math.max(0, Number(e.target.value) || 0))}
                aria-label={`${row.label} ${i ? 30 : 15} min price`}
                className="w-full border-0 px-1 py-1.5 outline-0"
              />
              <span className="text-dash-subtle">{i ? '30m' : '15m'}</span>
            </label>
          ))}
        </div>
      ))}
    </DashCard>
  )
}
