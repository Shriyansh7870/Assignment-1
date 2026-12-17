import { useState } from 'react'
import {
  BackButton, Button, Card, CardSubtitle, CardTitle, LinkButton, OtpInput,
} from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'
import { MOCK_AUTH } from '../../../constants/mockAuth.js'
import { useCountdown } from '../../../hooks/useCountdown.js'

const OTP_LENGTH = 6
const RESEND_SECONDS = 30
const emptyCode = () => Array(OTP_LENGTH).fill('')

/** 3e — enter the 6-digit verification code. */
export default function OtpStep({ data, go }) {
  const [code, setCode] = useState(emptyCode)
  const [error, setError] = useState(false)
  const { remaining, restart, done } = useCountdown(RESEND_SECONDS)

  const value = code.join('')

  const handleChange = (next) => {
    setCode(next)
    setError(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value === MOCK_AUTH.correctOtp) return go(STEPS.PROFILE)
    setError(true)
  }

  return (
    <Card>
      <BackButton onClick={() => go(data.otpBackStep)} />
      <CardTitle>Enter verification code</CardTitle>
      <CardSubtitle>
        We sent a {OTP_LENGTH}-digit code to {data.otpTarget}.
      </CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <OtpInput value={code} onChange={handleChange} error={error} length={OTP_LENGTH} />
        {error && (
          <p role="alert" className="-mt-1.5 mb-2.5 text-center text-xs text-danger">
            Incorrect code. Please try again.
          </p>
        )}
        <p className="mb-4 text-center text-xs text-muted">
          Didn&apos;t get a code?{' '}
          <LinkButton disabled={!done} onClick={restart}>
            {done ? 'Resend code' : `Resend in 00:${String(remaining).padStart(2, '0')}`}
          </LinkButton>
        </p>
        <Button type="submit" block disabled={value.length !== OTP_LENGTH}>
          Verify
        </Button>
      </form>
    </Card>
  )
}
