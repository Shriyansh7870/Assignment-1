import { ArrowUpRight, Globe } from 'lucide-react'
import { DashButton, Icon } from '../../../components/dashboard/index.js'
import { useCopyBookingLink } from '../useCopyBookingLink.js'
import { BOOKING_LINK } from '../data/mockData.js'

/** Floating "Your booking page" bar on Availability. */
export default function BookingFab() {
  const copy = useCopyBookingLink()
  return (
    <div className="fixed right-6 bottom-6 z-20 flex items-center gap-2.5 rounded-full border border-dash-line bg-white py-1.5 pr-1.5 pl-3.5 text-[11px] shadow-dash max-[760px]:right-4">
      <Icon as={Globe} />
      <div>
        <small className="block text-[10px] text-dash-muted">Your booking page</small>
        <b>{BOOKING_LINK}</b>
      </div>
      <DashButton className="rounded-full" onClick={copy}>Copy</DashButton>
      <DashButton variant="dark" className="rounded-full"><Icon as={ArrowUpRight} />Open</DashButton>
    </div>
  )
}
