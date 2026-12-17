import { useState } from 'react'
import { CalendarCog, ChevronRight, Gem } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import {
  DashButton, EmptyState, Icon, PageHead, SectionHead, SectionTitle, Segmented, TextButton,
} from '../../components/dashboard/index.js'
import { ROUTES } from '../../constants/routes.js'
import { useDashboard } from '../dashboard/dashboard-context.js'
import StatsRow from './components/StatsRow.jsx'
import RequestCard from './components/RequestCard.jsx'
import UpcomingRow from './components/UpcomingRow.jsx'
import NextCallCard from './components/NextCallCard.jsx'
import { AiAgentCard, BookingLinkCard } from './components/SideCards.jsx'
import RequestDetailsPanel from './components/RequestDetailsPanel.jsx'
import DeclineModal from './components/DeclineModal.jsx'

const AUDIENCE_TABS = [
  { id: 'brands', label: 'Brands' },
  { id: 'fans', label: 'Fans' },
]

/** C1 (+ C23, C32, C36, C48, C49, C50) — Bookings / Calls landing. */
export default function BookingsPage() {
  const [params] = useSearchParams()
  const {
    requests, upcoming, callPhase, acceptRequest, declineRequest, cancelCall,
    showToast, requestNavigate,
  } = useDashboard()

  const [tab, setTab] = useState('fans')
  const [panelId, setPanelId] = useState(params.get('panel'))
  const [declineId, setDeclineId] = useState(
    params.get('modal') === 'decline' ? params.get('req') || 'priya' : null,
  )
  const [menuId, setMenuId] = useState(params.get('menu'))

  const visible = tab === 'fans' ? requests : []
  const panelRequest = requests.find((r) => r.id === panelId)
  const declineRequestItem = requests.find((r) => r.id === declineId)
  const nextCall = upcoming.find((u) => u.isNext)

  const join = () => showToast('Opening the call lobby…')
  const openDecline = (id) => {
    setPanelId(null)
    setDeclineId(id)
  }
  const accept = (id) => {
    setPanelId(null)
    acceptRequest(id)
  }

  return (
    <>
      <PageHead
        title="Bookings"
        subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
        actions={
          <>
            <DashButton onClick={() => requestNavigate(ROUTES.AVAILABILITY)}>
              <Icon as={CalendarCog} />Manage availability &amp; Pricing
            </DashButton>
            <DashButton variant="dark"><Icon as={Gem} />Schedule a brand call</DashButton>
          </>
        }
      />
      <StatsRow />

      <div className="grid grid-cols-[minmax(0,1fr)_300px] items-start gap-4 max-[1100px]:grid-cols-1">
        <div>
          <SectionHead>
            <Segmented options={AUDIENCE_TABS} value={tab} onChange={setTab} label="Audience" />
            <TextButton muted>Past calls <Icon as={ChevronRight} /></TextButton>
          </SectionHead>

          <SectionHead>
            <SectionTitle count={visible.length}>Needs your response</SectionTitle>
            <span className="text-right text-[11px] text-dash-subtle">
              Unanswered requests expire after 48h, or 2h before the call
            </span>
          </SectionHead>
          {visible.length ? (
            visible.map((r) => (
              <RequestCard
                key={r.id}
                request={r}
                selected={panelId === r.id}
                onDetails={() => setPanelId(r.id)}
                onDecline={() => openDecline(r.id)}
                onAccept={() => accept(r.id)}
              />
            ))
          ) : (
            <EmptyState>
              {tab === 'brands'
                ? 'No brand requests right now. Your AI agent will add them here.'
                : "You're all caught up."}
            </EmptyState>
          )}

          <SectionHead>
            <SectionTitle count={upcoming.length}>Upcoming</SectionTitle>
          </SectionHead>
          <div className="rounded-dash border border-dash-line">
            {upcoming.length ? (
              upcoming.map((u) => (
                <UpcomingRow
                  key={u.id}
                  call={u}
                  phase={callPhase}
                  menuOpen={menuId === u.id}
                  onToggleMenu={() => setMenuId((m) => (m === u.id ? null : u.id))}
                  onCloseMenu={() => setMenuId(null)}
                  onJoin={join}
                  onCancel={() => {
                    setMenuId(null)
                    cancelCall(u.id)
                  }}
                />
              ))
            ) : (
              <EmptyState className="border-0">No upcoming calls.</EmptyState>
            )}
          </div>
        </div>

        <div className="grid gap-3">
          <NextCallCard call={nextCall} phase={callPhase} onJoin={join} />
          <AiAgentCard />
          <BookingLinkCard />
        </div>
      </div>

      {panelRequest && (
        <RequestDetailsPanel
          request={panelRequest}
          onClose={() => setPanelId(null)}
          onDecline={() => openDecline(panelRequest.id)}
          onAccept={() => accept(panelRequest.id)}
        />
      )}
      {declineRequestItem && (
        <DeclineModal
          request={declineRequestItem}
          onClose={() => setDeclineId(null)}
          onConfirm={() => {
            setDeclineId(null)
            declineRequest(declineRequestItem.id)
          }}
        />
      )}
    </>
  )
}
