import { useState } from 'react'
import {
  BrandMark, Button, Card, CardSubtitle, CardTitle, Divider, FormField, Input, LinkButton,
} from '../../../components/ui/index.js'
import { MailIcon } from '../../../components/icons/index.jsx'
import { STEPS } from '../../../constants/authSteps.js'
import { digitsOnly, formatPhone, isValidPhone } from '../../../utils/validators.js'
import SocialSignIn from './SocialSignIn.jsx'

export default function SignInPhoneStep({ data, update, go }) {
  const [countryCode, setCountryCode] = useState('+91')
  const [phone, setPhone] = useState(data.phone)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValidPhone(phone)) return setError('Please enter a valid 10-digit mobile number.')
    update({
      phone,
      otpTarget: formatPhone(countryCode, phone),
      otpBackStep: STEPS.SIGNIN_PHONE,
    })
    go(STEPS.OTP)
  }

  return (
    <Card center>
      <BrandMark />
      <CardTitle>Welcome to Creators.app</CardTitle>
      <CardSubtitle>Please sign in or sign up below.</CardSubtitle>

      <form noValidate onSubmit={handleSubmit}>
        <FormField
          label="Mobile Number"
          htmlFor="phone"
          error={error}
          action={
            <LinkButton onClick={() => go(STEPS.SIGNIN_EMAIL)}>
              <MailIcon /> Use Email
            </LinkButton>
          }
        >
          <div className="grid grid-cols-[84px_1fr] gap-2">
            <Input
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            />
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoFocus
              autoComplete="tel-national"
              placeholder="98765 43210"
              value={phone}
              error={!!error}
              onChange={(e) => {
                setPhone(digitsOnly(e.target.value, 10))
                setError('')
              }}
            />
          </div>
        </FormField>
        <Button type="submit" block disabled={!phone}>
          Send OTP
        </Button>
      </form>

      <Divider />
      <SocialSignIn />
    </Card>
  )
}
