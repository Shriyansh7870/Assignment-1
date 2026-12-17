export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const USERNAME_RE = /^[a-z0-9_.]{3,30}$/

export const isValidEmail = (v) => EMAIL_RE.test(v)
export const isValidPhone = (v) => /^\d{10}$/.test(v)
export const isStrongPassword = (p) =>
  p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p)
export const isValidUsername = (v) => USERNAME_RE.test(v)

export const digitsOnly = (v, max) => v.replace(/\D/g, '').slice(0, max)
export const sanitizeUsername = (v) => v.toLowerCase().replace(/[^a-z0-9_.]/g, '')
export const formatPhone = (cc, p) => `${cc} ${p.slice(0, 5)} ${p.slice(5)}`
