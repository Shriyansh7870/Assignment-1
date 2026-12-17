import { useState } from 'react'
import {
  BackButton, Button, Card, CardSubtitle, CardTitle, EmailChip, FormField, PasswordInput,
} from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'
import { isStrongPassword } from '../../../utils/validators.js'

/** 3c — new account: create a password. */
export default function RegisterStep({ data, update, go }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isStrongPassword(password)) {
      return setError('Password is too weak. Use 8+ characters with letters, numbers & symbols.')
    }
    update({ otpTarget: data.email, otpBackStep: STEPS.REGISTER })
    go(STEPS.OTP)
  }

  return (
    <Card>
      <BackButton onClick={() => go(STEPS.SIGNIN_EMAIL)} />
      <EmailChip email={data.email} onEdit={() => go(STEPS.SIGNIN_EMAIL)} />
      <CardTitle>Create a password</CardTitle>
      <CardSubtitle>You&apos;re creating a new Creators.app account.</CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <FormField
          error={error}
          hint="Use 8+ characters with a mix of letters, numbers & symbols."
        >
          <PasswordInput
            aria-label="New password"
            autoFocus
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            error={!!error}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
          />
        </FormField>
        <Button type="submit" block disabled={!password}>
          Create Account
        </Button>
      </form>
    </Card>
  )
}
