import { ArrowUpRight, ChevronRight, Link, Sparkles } from 'lucide-react'
import {
  CardDesc, CardHeading, DashButton, DashCard, Icon, TextButton,
} from '../../../components/dashboard/index.js'
import { BOOKING_LINK } from '../../dashboard/data/mockData.js'
import { useCopyBookingLink } from '../../dashboard/useCopyBookingLink.js'

export function AiAgentCard() {
  return (
    <DashCard className="flex items-center gap-2.5 text-xs">
      <Icon as={Sparkles} />
      <p className="m-0 flex-1">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
      <TextButton>View all <Icon as={ChevronRight} /></TextButton>
    </DashCard>
  )
}

export function BookingLinkCard() {
  const copy = useCopyBookingLink()
  return (
    <DashCard>
      <CardHeading>Your booking link</CardHeading>
      <CardDesc>
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same
        hours and tell us who they are when booking.
      </CardDesc>
      <div className="my-2 flex items-center gap-2 rounded-dash-sm bg-dash-surface py-1.5 pr-1.5 pl-2.5 text-xs">
        <Icon as={Link} />
        <span className="flex-1">{BOOKING_LINK}</span>
        <DashButton onClick={copy}>Copy</DashButton>
      </div>
      <TextButton muted><Icon as={ArrowUpRight} />Preview booking page</TextButton>
    </DashCard>
  )
}
