import { useRef } from 'react'
import { cn } from '../../utils/cn.js'

/** `value` is an array of single digits, `length` long. */
export default function OtpInput({ value, onChange, error = false, length = 6 }) {
  const refs = useRef([])

  const setDigit = (idx, digit) => {
    const next = [...value]
    next[idx] = digit
    onChange(next)
  }

  const handleChange = (idx, raw) => {
    const digit = raw.replace(/\D/g, '').slice(-1)
    setDigit(idx, digit)
    if (digit && idx < length - 1) refs.current[idx + 1]?.focus()
  }

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !value[idx] && idx > 0) refs.current[idx - 1]?.focus()
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const digits = (e.clipboardData.getData('text').match(/\d/g) || []).slice(0, length)
    const next = Array.from({ length }, (_, i) => digits[i] ?? '')
    onChange(next)
    refs.current[Math.min(digits.length, length - 1)]?.focus()
  }

  return (
    <div className="mb-3.5 grid grid-cols-6 gap-2.5">
      {value.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => (refs.current[idx] = el)}
          value={digit}
          autoFocus={idx === 0}
          inputMode="numeric"
          autoComplete={idx === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          aria-label={`Digit ${idx + 1}`}
          aria-invalid={error || undefined}
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          onPaste={handlePaste}
          className={cn(
            'w-full rounded-field border bg-white py-2.5 text-center text-lg outline-none',
            error ? 'border-danger' : 'border-line focus:border-primary focus:shadow-focus',
          )}
        />
      ))}
    </div>
  )
}
