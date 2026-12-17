import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes.js'

const B = ROUTES.BOOKINGS
const A = ROUTES.AVAILABILITY

const GROUPS = [
  {
    title: '01 — Creator Registration & Login',
    items: [
      ['Landing', '/'],
      ['3a — Sign In or Sign Up (Email) · ACC-001', '/?step=signin'],
      ['3a — Sign In or Sign Up via Phone', '/?step=signin-phone'],
      ['3b — Continue with Email (Existing Account)', '/?step=login'],
      ['3b-recovery-1 — Reset Password (Request) · ACC-006', '/?step=reset'],
      ['3b-recovery-2 — Check Your Inbox · ACC-006', '/?step=inbox'],
      ['3c — Continue with Email (New Account)', '/?step=register'],
      ['3e — OTP Verification · ACC-004', '/?step=otp'],
      ['3f — Profile Completion · PRO-001 (upload a photo for Crop)', '/?step=profile'],
      ['3g — Your Website (Preview + Customize)', ROUTES.WEBSITE],
    ],
  },
  {
    title: 'Bookings / Calls',
    items: [
      ['C0 (alt) — Bookings: First-time intro', ROUTES.DASH_INTRO],
      ['C1 — Calls: Landing (Fans)', B],
      ['C23 — View details · Fan request (Side panel)', `${B}?panel=priya`],
      ['C36 — Decline · Fan (Modal)', `${B}?modal=decline`],
      ['C32 — After Decline (Priya refunded)', `${B}?declined=1`],
      ['C48 — Join window open (10 min before)', `${B}?call=window`],
      ['C49 — Upcoming call · More menu (⋯)', `${B}?menu=kabir`],
      ['C50 — Call has started (Join now)', `${B}?call=live`],
      ['C51 — Any page: Upcoming call notification', `${ROUTES.DASH_HOME}?call=window`],
      ['C51b — Any page: Call started notification', `${ROUTES.DASH_HOME}?call=live`],
    ],
  },
  {
    title: 'Availability & pricing',
    items: [
      ['C5 — Availability tab', A],
      ['C25 — + Add hours (inline edit)', `${A}?edit=Monday`],
      ['C26 — Copy hours (Popover)', `${A}?copy=Monday`],
      ['C26b — Copy again (days already match)', `${A}?preset=copied&copy=Tuesday`],
      ['C27 — Add unavailable days (Modal)', `${A}?modal=unavailable`],
      ['C40 — Save · Saving…', `${A}?saving=1`],
      ['C40b — Save · Changes saved (Toast)', `${A}?saved=1`],
      ['C41 — Unsaved changes (Modal)', `${A}?modal=leave`],
      ['C42 — Switching tab with unsaved changes (Modal)', `${A}?modal=switch`],
    ],
  },
]

/** Index of every Figma screen / state, for reviewers. */
export default function ScreensPage() {
  return (
    <div className="mx-auto my-10 max-w-[760px] px-5 leading-normal text-[#111]">
      <h1 className="mb-1 text-2xl font-bold">Creators.app — All screens</h1>
      <p className="text-[#666]">
        Each link opens the working app at that Figma state. Error states (invalid email, wrong
        password, weak password, wrong OTP, username taken) appear when you trigger them in the flow.
      </p>
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2 className="mt-7 mb-2 text-[13px] font-semibold tracking-[0.06em] text-[#666] uppercase">
            {g.title}
          </h2>
          <ul className="overflow-hidden rounded-[10px] border border-[#e7e7e9]">
            {g.items.map(([label, to]) => (
              <li key={to} className="border-b border-[#e7e7e9] last:border-b-0">
                <Link to={to} className="block px-3.5 py-2.5 hover:bg-[#f6f6f7]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
