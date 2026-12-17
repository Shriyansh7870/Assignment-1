import { useAuth } from './useAuth.js'

/** Display details for the signed-in account (saved in localStorage by AuthContext). */
export function useProfile() {
  const { user } = useAuth()
  const first = user?.firstName?.trim() ?? ''
  const last = user?.lastName?.trim() ?? ''
  const name = `${first} ${last}`.trim() || 'Guest'

  return {
    firstName: first || 'Guest',
    name,
    userId: user?.userId || user?.email || user?.phone || 'Not signed in',
    username: user?.username || 'username',
    initials: first ? (first[0] + (last[0] ?? '')).toUpperCase() : 'G',
  }
}
