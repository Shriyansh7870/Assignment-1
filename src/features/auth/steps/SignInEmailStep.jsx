import { useState } from 'react'
import {
  BrandMark, Button, Card, CardSubtitle, CardTitle, Divider, FormField, Input, LinkButton,
} from '../../../components/ui/index.js'
import { PhoneIcon } from '../../../components/icons/index.jsx'
import { STEPS } from '../../../constants/authSteps.js'
import { MOCK_AUTH } from '../../../constants/mockAuth.js'
import { isValidEmail } from '../../../utils/validators.js'
import DemoLogin from './DemoLogin.jsx'
import SocialSignIn from './SocialSignIn.jsx'

export default function SignInEmailStep({ data, update, go }) {
  const [email, setEmail] = useState(data.email)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = email.trim().toLowerCase()
    if (!isValidEmail(value)) return setError('Please enter a valid email address.')
    update({ email: value })
    go(value in MOCK_AUTH.accounts ? STEPS.LOGIN : STEPS.REGISTER)
  }

  return (
    <Card center>
      <BrandMark />
      <CardTitle>Welcome to Creators.app</CardTitle>
      <CardSubtitle>Please sign in or sign up below.</CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <FormField
          label="Email"
          htmlFor="email"
          error={error}
          action={
            <LinkButton onClick={() => go(STEPS.SIGNIN_PHONE)}>
              <PhoneIcon /> Use Mobile Number
            </LinkButton>
          }
        >
          <Input
            id="email"
            type="email"
            autoFocus
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            error={!!error}
            onChange={(e) => {
              setEmail(e.target.value)
              setError('')
            }}
          />
        </FormField>
        <Button type="submit" block disabled={!email.trim()}>
          Continue with Email
        </Button>
      </form>

      <Divider />
      <SocialSignIn />
      <DemoLogin />
    </Card>
  )
}
