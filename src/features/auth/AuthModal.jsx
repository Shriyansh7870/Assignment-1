import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '../../components/ui/index.js'
import { STEPS } from '../../constants/authSteps.js'
import { ROUTES } from '../../constants/routes.js'
import { useAuth } from '../../hooks/useAuth.js'
import { INITIAL_FLOW } from './initialFlow.js'
import SignInEmailStep from './steps/SignInEmailStep.jsx'
import SignInPhoneStep from './steps/SignInPhoneStep.jsx'
import LoginStep from './steps/LoginStep.jsx'
import RegisterStep from './steps/RegisterStep.jsx'
import ResetPasswordStep from './steps/ResetPasswordStep.jsx'
import CheckInboxStep from './steps/CheckInboxStep.jsx'
import OtpStep from './steps/OtpStep.jsx'
import ProfileStep from './steps/ProfileStep.jsx'
import CropPhotoStep from './steps/CropPhotoStep.jsx'

const STEP_COMPONENTS = {
  [STEPS.SIGNIN_EMAIL]: SignInEmailStep,
  [STEPS.SIGNIN_PHONE]: SignInPhoneStep,
  [STEPS.LOGIN]: LoginStep,
  [STEPS.REGISTER]: RegisterStep,
  [STEPS.RESET]: ResetPasswordStep,
  [STEPS.INBOX]: CheckInboxStep,
  [STEPS.OTP]: OtpStep,
  [STEPS.PROFILE]: ProfileStep,
  [STEPS.CROP]: CropPhotoStep,
}

/**
 * Sign in / sign up modal. Holds the data shared between steps
 * and which step is showing. Ends on the website preview page (3g).
 */
export default function AuthModal({ initialStep = STEPS.SIGNIN_EMAIL, initialData, onClose }) {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(initialStep)
  const [data, setData] = useState(() => ({ ...INITIAL_FLOW, ...initialData }))

  const update = (patch) => setData((d) => ({ ...d, ...patch }))

  const finish = () => {
    login({
      userId: data.email || data.phone,
      email: data.email,
      phone: data.phone,
      ...data.profile,
      avatarUrl: data.avatarUrl,
    })
    onClose()
    navigate(ROUTES.WEBSITE)
  }

  const Step = STEP_COMPONENTS[step] ?? SignInEmailStep
  return (
    <Modal onClose={onClose} label="Sign in to Creators.app">
      <Step key={step} data={data} update={update} go={setStep} onFinish={finish} />
    </Modal>
  )
}
