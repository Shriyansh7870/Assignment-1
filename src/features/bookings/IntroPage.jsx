import { ArrowUpRight, CalendarDays, Heart } from 'lucide-react'
import {
  Avatar, DashButton, Icon, PageHead, Pill, SectionTitle,
} from '../../components/dashboard/index.js'
import { ROUTES } from '../../constants/routes.js'
import { useDashboard } from '../dashboard/dashboard-context.js'

function HeroMock() {
  return (
    <div aria-hidden className="relative z-1 w-[260px] self-center justify-self-end max-[1100px]:justify-self-start">
      <div className="rounded-xl bg-white p-3 text-dash-ink shadow-dash-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar light>P</Avatar>
            <div>
              <b className="text-xs">Priya Sharma</b>
              <div className="text-[11px] text-dash-muted">Video · 30 min · Thu 4:00 PM</div>
            </div>
          </div>
          <b>₹1,500</b>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <DashButton as="span">Decline</DashButton>
          <DashButton as="span" variant="dark">Accept</DashButton>
        </div>
      </div>
      <div className="mt-2.5 ml-auto flex w-max items-center gap-1.5 rounded-full bg-white px-2.5 py-[5px] text-[11px] text-dash-ink">
        <Icon as={Heart} /> Nike wants a collab call
      </div>
    </div>
  )
}

/** C0 (alt) — Bookings first-time intro. */
export default function IntroPage() {
  const { requestNavigate } = useDashboard()
  const setUp = () => requestNavigate(ROUTES.AVAILABILITY)

  return (
    <>
      <PageHead title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." />

      <section className="relative grid grid-cols-[1.2fr_1fr] gap-6 overflow-hidden rounded-2xl bg-dash-dark p-10 text-white max-[1100px]:grid-cols-1 max-[760px]:p-6">
        <div
          aria-hidden
          className="absolute -top-[60px] -right-[120px] size-[460px] rounded-full border border-[#2f2f35] shadow-[0_0_0_60px_rgb(255_255_255/0.015),0_0_0_120px_rgb(255_255_255/0.01)]"
        />
        <div className="relative z-1">
          <div className="text-[10px] tracking-[0.12em] text-[#a1a1aa]">BOOKINGS · 1:1 CALLS</div>
          <h2 className="mt-3.5 mb-3 text-[30px] leading-[1.2] font-bold tracking-[-0.01em]">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="mb-[22px] max-w-[460px] text-[#c8c8cf]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices — and approve every request.
          </p>
          <DashButton variant="white" size="lg" onClick={setUp}>
            Set up bookings <Icon as={ArrowUpRight} />
          </DashButton>
          <small className="mt-[22px] block text-[11px] text-[#8b8b93]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </small>
        </div>
        <HeroMock />
      </section>

      <section className="mt-5 rounded-[14px] border border-dash-line">
        <div className="flex items-center justify-between border-b border-dash-line px-[18px] py-3.5">
          <SectionTitle subtle>Get started · 2 steps + 1 optional</SectionTitle>
          <span className="flex items-center gap-2 text-[11px] text-dash-muted">
            <i className="block h-1 w-[60px] overflow-hidden rounded-sm bg-dash-surface">
              <span className="block h-full w-0 bg-dash-dark" />
            </i>
            0 of 2 done
          </span>
        </div>
        <div className="grid grid-cols-2 max-[760px]:grid-cols-1">
          <div className="p-[18px]">
            <div className="mb-2.5 grid size-[22px] place-items-center rounded-full bg-dash-surface text-[11px]">1</div>
            <h3 className="mb-1 flex items-center gap-1.5 text-sm font-bold">Set your hours &amp; prices</h3>
            <p className="mb-3.5 text-xs text-dash-muted">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <DashButton variant="dark" onClick={setUp}>
              <Icon as={CalendarDays} />Set hours &amp; prices
            </DashButton>
          </div>
          <div className="border-l border-dash-line p-[18px] max-[760px]:border-t max-[760px]:border-l-0">
            <div className="mb-2.5 grid size-[22px] place-items-center rounded-full bg-dash-surface text-[11px]">2</div>
            <h3 className="mb-1 flex items-center gap-1.5 text-sm font-bold">
              Let AI take brand calls <Pill>Optional</Pill>
            </h3>
            <p className="mb-3.5 text-xs text-dash-muted">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
