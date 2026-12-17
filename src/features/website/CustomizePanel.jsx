import { Link2, Lock, Ticket } from 'lucide-react'
import { cn } from '../../utils/cn.js'
import { ACCENT_COLORS, SITE_FONTS } from './themeOptions.js'

const Panel = ({ className, children }) => (
  <div
    className={cn(
      'mb-3.5 rounded-card border border-line bg-white p-5 shadow-[0_4px_20px_rgb(0_0_0/0.04)]',
      className,
    )}
  >
    {children}
  </div>
)

const Label = ({ children }) => (
  <span className="mb-1.5 block text-[13px] font-semibold">{children}</span>
)

export default function CustomizePanel({ accent, onAccent, font, onFont }) {
  return (
    <div className="sticky top-4 max-[1000px]:static">
      <Panel>
        <h3 className="mb-1.5 text-base font-bold">Make it yours</h3>
        <p className="mb-5 text-[13px] text-muted">
          Pick a look for your site. You can change this anytime.
        </p>

        <Label>Color</Label>
        <div role="radiogroup" aria-label="Accent color" className="mb-[18px] flex gap-3.5">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={accent === c.value}
              aria-label={c.name}
              onClick={() => onAccent(c.value)}
              className="grid justify-items-center gap-1 bg-transparent p-0 text-[10px] text-muted"
            >
              <i
                className={cn(
                  'block size-[30px] rounded-full',
                  accent === c.value && 'shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--color-ink)]',
                )}
                style={{ background: c.value }}
              />
              {c.name}
            </button>
          ))}
        </div>

        <Label>Font</Label>
        <div role="radiogroup" aria-label="Font" className="grid gap-2">
          {SITE_FONTS.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={font === f}
              onClick={() => onFont(f)}
              style={{ fontFamily: `'${f}'` }}
              className={cn(
                'rounded-lg border px-3 py-2.5 text-left text-sm',
                font === f ? 'border-ink bg-white' : 'border-transparent bg-[#f1f0ee]',
              )}
            >
              Aa&nbsp; {f}
            </button>
          ))}
        </div>
      </Panel>

      <Panel className="grid gap-3 text-[13px] text-[#444]">
        <div className="flex items-center gap-2"><Lock size={15} aria-hidden /> Post exclusive content for your subscribers</div>
        <div className="flex items-center gap-2"><Ticket size={15} aria-hidden /> Sell memberships &amp; one-off unlocks</div>
        <div className="flex items-center gap-2"><Link2 size={15} aria-hidden /> Replace every other bio link with this one</div>
      </Panel>
    </div>
  )
}
