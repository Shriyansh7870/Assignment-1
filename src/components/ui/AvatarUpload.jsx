import { useRef } from 'react'
import { UserIcon } from '../icons/index.jsx'

/** Round avatar picker. Shows `src` when set; reports the picked file via `onSelect`. */
export default function AvatarUpload({ src, onSelect }) {
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (file) onSelect?.(file)
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      title="Upload photo"
      aria-label="Upload profile photo"
      className="relative mx-auto mb-5 grid size-[72px] place-items-center rounded-full bg-placeholder bg-cover bg-center"
      style={src ? { backgroundImage: `url(${src})` } : undefined}
    >
      {!src && <UserIcon className="text-[#888]" />}
      <span className="absolute right-[-2px] bottom-0.5 grid size-5 place-items-center rounded-full border-2 border-white bg-primary text-sm leading-none text-white">
        +
      </span>
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
    </button>
  )
}
