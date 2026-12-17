import LinkButton from './LinkButton.jsx'

export default function EmailChip({ email, onEdit }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3 rounded-field bg-chip px-3 py-2.5 text-[13px]">
      <span className="truncate">{email}</span>
      <LinkButton onClick={onEdit}>Edit</LinkButton>
    </div>
  )
}
