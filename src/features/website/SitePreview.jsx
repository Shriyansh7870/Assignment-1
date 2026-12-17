import { cn } from '../../utils/cn.js'

/* Small building blocks of the creator's public site (inside the browser mock). */
function SiteButton({ variant = 'accent', block = false, children }) {
  return (
    <span
      className={cn(
        'items-center justify-center rounded-md px-2.5 py-[7px] font-semibold transition-colors duration-200',
        block ? 'mt-2.5 flex' : 'inline-flex',
        variant === 'accent' && 'bg-(--accent) text-white',
        variant === 'ghost' && 'border border-[#e5e5e5] bg-white text-[#111]',
        variant === 'white' && 'bg-white text-[#111]',
      )}
    >
      {children}
    </span>
  )
}

const Meta = ({ children }) => (
  <div className="mt-2.5 mb-1.5 text-[10px] text-[#888]">{children}</div>
)

const img = (name) => `/images/site/${name}.jpg`

/* A photo in a post grid; `more` darkens it and shows how many are hidden. */
const Tile = ({ src, alt, more, className }) => (
  <div className={cn('relative min-h-[96px] overflow-hidden', className)}>
    <img src={img(src)} alt={alt} className="absolute inset-0 size-full object-cover" />
    {more && (
      <span className="absolute inset-0 grid place-items-center bg-black/50 text-lg font-semibold text-white">
        +{more}
      </span>
    )}
  </div>
)

const HIGHLIGHTS = [
  ['Yoga', 'seated'],
  ['Recipes', 'salad'],
  ['Studio', 'studio'],
  ['Q&A', 'class'],
  ['Travel', 'beach'],
]

/** 3g — browser mock of the creator's website, themed by `accent` and `font`. */
export default function SitePreview({ accent, font, name, username, avatarUrl, initials }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-line bg-white text-xs shadow-card"
      style={{ '--accent': accent, fontFamily: `'${font}', var(--font-sans)` }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 bg-[#efedea] px-3.5 py-2.5">
        <i className="size-[9px] rounded-full bg-[#cfcac3]" />
        <i className="size-[9px] rounded-full bg-[#cfcac3]" />
        <i className="size-[9px] rounded-full bg-[#cfcac3]" />
        <span className="ml-2.5 rounded-full bg-white px-3 py-[3px] text-[#555]">
          creators.app/{username}
        </span>
      </div>

      {/* Site nav */}
      <div className="flex items-center justify-between border-b border-[#f0f0f0] px-[22px] py-3">
        <div className="flex items-center gap-[18px]">
          <b className="border-b-2 border-[#111] pb-0.5 text-[#111]">Home</b>
          <span className="text-[#555]">Exclusive</span>
        </div>
        <div className="flex items-center gap-[18px]">
          <span>Log In</span>
          <SiteButton>Join</SiteButton>
        </div>
      </div>

      <div className="grid grid-cols-[230px_minmax(0,1fr)_190px] gap-5 px-[22px] pt-5 pb-6 max-[1000px]:grid-cols-1">
        {/* Left: profile */}
        <aside>
          <div className="overflow-hidden rounded-xl bg-[#f3f2ef] pb-3.5 text-center">
            <img src={img('cover')} alt="Yoga pose at sunset" className="h-[140px] w-full object-cover" />
            <div
              className="relative mx-auto -mt-8 mb-1.5 grid size-16 place-items-center rounded-full border-[3px] border-(--accent) bg-[#ddd] bg-cover bg-center font-bold text-[#555]"
              style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : undefined}
            >
              {!avatarUrl && initials}
            </div>
            <h3 className="m-0 text-[15px] font-bold">
              {name} <span className="text-[11px] font-normal text-[#888]">✓</span>
            </h3>
            <p className="mx-0 mt-1.5 mb-2.5 px-3 text-[11px] text-[#555]">
              Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s helping
              me build a life that feels good, one mindful step at a time{' '}
              <b className="text-(--accent)">see more</b>
            </p>
            <div className="grid grid-cols-[1.4fr_1fr] gap-1.5 px-2.5 whitespace-nowrap">
              <SiteButton>Send Enquiry</SiteButton>
              <SiteButton variant="ghost">Connect ▾</SiteButton>
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-[#f3f2ef] p-3">
            <b>Highlights</b>
            <div className="mt-2.5 flex justify-between gap-1">
              {HIGHLIGHTS.map(([label, photo]) => (
                <span key={label} className="grid justify-items-center gap-1 text-[9px] text-[#666]">
                  <span className="rounded-full border-2 border-(--accent) p-0.5">
                    <img src={img(photo)} alt="" className="size-[30px] rounded-full object-cover" />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* Middle: feed */}
        <section>
          <div className="mb-3 flex gap-1.5">
            {['All', 'Members Only', 'Public'].map((f, i) => (
              <span
                key={f}
                className={cn(
                  'rounded-full border px-2.5 py-1 text-[11px]',
                  i === 0 ? 'border-[#222] bg-[#222] text-white' : 'border-[#e5e5e5]',
                )}
              >
                {f}
              </span>
            ))}
          </div>
          <b className="mb-1.5 block">Recent</b>
          <Meta>📌 Pinned · 1h ago</Meta>
          <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-[105px_105px] gap-0.5 overflow-hidden rounded-xl">
            <Tile src="market" alt="Fruit and vegetable market stall" className="row-span-2" />
            <Tile src="bowl" alt="Bowl of vegetables and eggs" />
            <Tile src="salad" alt="Salad bowl" />
            <Tile src="seated" alt="Seated yoga twist" />
            <Tile src="studio" alt="Stretching in a studio" more={3} />
          </div>
          <p className="my-2 font-medium">
            Sunday market haul + what&apos;s in my studio bag this week
          </p>
          <Meta>2h ago</Meta>
          <p className="m-0 text-[#333]">
            Three things I wish someone told me before my first year of teaching yoga: your body
            will not look like your students&apos; bodies, rest is a practice not a reward, and
            the… <b>see more</b>
          </p>
          <Meta>5h ago</Meta>
          <div className="grid grid-cols-[2fr_1fr] grid-rows-[105px_105px] gap-0.5 overflow-hidden rounded-xl">
            <Tile src="group" alt="Group yoga on a beach" className="row-span-2" />
            <Tile src="meditate" alt="Meditating at sunrise" />
            <Tile src="stretch" alt="Downward dog pose" />
          </div>
          <p className="my-2 font-medium">Studio shoot</p>
        </section>

        {/* Right: event + subscriptions */}
        <aside>
          <div
            className="flex min-h-[150px] flex-col items-start justify-between gap-2.5 rounded-xl p-3 text-white"
            style={{
              background:
                'radial-gradient(circle at 90% 10%, rgba(255,255,255,.18) 0 30%, transparent 31%), linear-gradient(140deg, color-mix(in srgb, var(--accent) 60%, #000) 0%, var(--accent) 100%)',
            }}
          >
            <span className="rounded-full bg-white/18 px-2 py-[3px] text-[8px]">● UPCOMING EVENT</span>
            <b className="text-[13px]">Live Q&amp;A: Building a Slow Morning Routine</b>
            <SiteButton variant="white">Set Reminder</SiteButton>
          </div>
          <div className="mt-3.5 mb-2 flex items-center justify-between">
            <b>Subscriptions</b>
            <small className="text-[10px]">View all ›</small>
          </div>
          {[
            ['Community', '₹199', 'Community posts & Lives'],
            ['Inner Circle', '₹599', 'Everything + 1:1 access'],
          ].map(([title, price, desc]) => (
            <div key={title} className="mb-2 rounded-[10px] bg-[#f3f2ef] p-2.5">
              <b>{title}</b>
              <div className="mt-1 mb-0.5 text-base font-bold">
                {price} <small className="text-[10px] font-normal text-[#777]">/mo</small>
              </div>
              <small className="text-[10px] text-[#777]">{desc}</small>
              <SiteButton block>Subscribe</SiteButton>
            </div>
          ))}
        </aside>
      </div>
    </div>
  )
}
