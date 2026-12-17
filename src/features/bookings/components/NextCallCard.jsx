import { Avatar, DashButton, DashCard, Pill } from '../../../components/dashboard/index.js'

const PHASES = {
  scheduled: {
    pill: 'Next call', when: 'in 2h 15m', hint: 'You can join 10 minutes before the call.',
  },
  window: {
    pill: 'Next call', when: 'in 8 min', hint: 'Check your camera and mic in the lobby before Kabir joins.',
  },
  live: { pill: 'Live now', when: 'Started 2 min ago', hint: 'Kabir is waiting for you.' },
}

export default function NextCallCard({ call, phase, onJoin }) {
  if (!call) return null
  const p = PHASES[phase] ?? PHASES.scheduled

  return (
    <DashCard dark className="p-3.5">
      <div className="flex items-center justify-between text-[11px] text-[#c8c8cf]">
        <Pill variant="dark">{p.pill}</Pill>
        <span>{p.when}</span>
      </div>
      <div className="my-3.5 flex items-center gap-2.5">
        <Avatar className="bg-[#34343a]">{call.initial}</Avatar>
        <div>
          <b>{call.name}</b>
          <small className="block text-[11px] text-[#c8c8cf]">Today · 4:00 PM · Video · 30 min</small>
        </div>
      </div>
      {phase === 'live' && <DashButton variant="red" block onClick={onJoin}>Join now</DashButton>}
      {phase === 'window' && <DashButton variant="white" block onClick={onJoin}>Join call</DashButton>}
      {phase === 'scheduled' && (
        <DashButton variant="dark" onDark block disabled>Opens at 3:50 PM</DashButton>
      )}
      <div className="mt-2.5 text-[11px] text-[#a1a1aa]">{p.hint}</div>
    </DashCard>
  )
}
