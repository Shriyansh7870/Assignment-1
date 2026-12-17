import { STEPS } from '../../constants/authSteps.js'

/** Preset flow data for `/?step=<id>` review links (mirrors the prototype). */
export function authDeepLink(step) {
  if (!Object.values(STEPS).includes(step) || step === STEPS.CROP) return null
  const email = step === STEPS.LOGIN ? 'aanya@example.com' : 'new.creator@example.com'
  return {
    step,
    data: {
      email,
      otpTarget: step === STEPS.OTP ? '+91 98765 43210' : email,
    },
  }
}
