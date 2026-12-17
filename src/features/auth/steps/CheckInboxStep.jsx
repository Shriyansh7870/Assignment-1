import {
  Button, Card, CardSubtitle, CardTitle, IconCircle, LinkButton,
} from '../../../components/ui/index.js'
import { MailIcon } from '../../../components/icons/index.jsx'
import { STEPS } from '../../../constants/authSteps.js'

/** 3b-recovery-2 — reset link sent. */
export default function CheckInboxStep({ data, go }) {
  return (
    <Card center>
      <IconCircle>
        <MailIcon width={24} height={24} />
      </IconCircle>
      <CardTitle>Check your inbox</CardTitle>
      <CardSubtitle>
        We sent a password reset link to <strong className="text-ink">{data.email}</strong>.
      </CardSubtitle>
      <Button block onClick={() => go(STEPS.SIGNIN_EMAIL)}>
        Back to sign in
      </Button>
      <p className="mt-3.5 text-xs text-muted">
        Didn&apos;t get it? <LinkButton onClick={() => go(STEPS.RESET)}>Resend link</LinkButton>
      </p>
    </Card>
  )
}
