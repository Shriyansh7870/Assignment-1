import { ArrowLeftIcon } from '../icons/index.jsx'

export default function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back"
      className="mb-4 bg-transparent p-0 text-muted hover:text-ink"
    >
      <ArrowLeftIcon />
    </button>
  )
}
