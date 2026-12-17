import { useState } from 'react'
import {
  BackButton, Button, Card, CardSubtitle, CardTitle, EmailChip, FormField, LinkButton, PasswordInput,
} from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'
import { MOCK_AUTH } from '../../../constants/mockAuth.js'
import DemoLogin from './DemoLogin.jsx'

/** 3b — existing account: enter password. */
export default function LoginStep({ data, go }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== MOCK_AUTH.accounts[data.email]) {
      return setError('Incorrect password. Please try again.')
    }
    go(STEPS.PROFILE)
  }

  return (
    <Card>
      <BackButton onClick={() => go(STEPS.SIGNIN_EMAIL)} />
      <EmailChip email={data.email} onEdit={() => go(STEPS.SIGNIN_EMAIL)} />
      <CardTitle>Enter your password</CardTitle>
      <CardSubtitle>Welcome back! Enter your password to continue.</CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <FormField error={error}>
          <PasswordInput
            aria-label="Password"
            autoFocus
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            error={!!error}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
          />
        </FormField>
        <div className="-mt-1.5 mb-4 text-right">
          <LinkButton onClick={() => go(STEPS.RESET)}>Forgot password?</LinkButton>
        </div>
        <Button type="submit" block disabled={!password}>
          Log in
        </Button>
      </form>
      <DemoLogin />
    </Card>
  )
}
