import { useState } from 'react'
import {
  BackButton, Button, Card, CardSubtitle, CardTitle, FormField, Input,
} from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'

/** 3b-recovery-1 — request a reset link. */
export default function ResetPasswordStep({ data, go }) {
  const [email, setEmail] = useState(data.email)

  const handleSubmit = (e) => {
    e.preventDefault()
    go(STEPS.INBOX)
  }

  return (
    <Card>
      <BackButton onClick={() => go(STEPS.LOGIN)} />
      <CardTitle>Reset your password</CardTitle>
      <CardSubtitle>We&apos;ll email you a link to reset your password.</CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <FormField label="Email" htmlFor="reset-email">
          <Input
            id="reset-email"
            type="email"
            autoFocus
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>
        <Button type="submit" block>
          Send reset link
        </Button>
      </form>
    </Card>
  )
}
