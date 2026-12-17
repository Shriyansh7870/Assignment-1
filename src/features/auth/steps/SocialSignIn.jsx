import { Button } from '../../../components/ui/index.js'
import { AppleIcon, GoogleIcon } from '../../../components/icons/index.jsx'

export default function SocialSignIn() {
  return (
    <div className="grid gap-2.5">
      <Button variant="outline" block>
        <GoogleIcon /> Sign in with Google
      </Button>
      <Button variant="outline" block>
        <AppleIcon /> Sign in with Apple
      </Button>
    </div>
  )
}
