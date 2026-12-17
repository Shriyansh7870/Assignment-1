import { STEPS } from '../../constants/authSteps.js'

export const INITIAL_FLOW = {
  email: '',
  phone: '',
  otpTarget: '',
  otpBackStep: STEPS.SIGNIN_PHONE,
  profile: { firstName: '', lastName: '', username: '' },
  avatarUrl: '',
  cropSrc: '',
}
