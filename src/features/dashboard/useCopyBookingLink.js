import { useDashboard } from './dashboard-context.js'
import { BOOKING_LINK } from './data/mockData.js'

export function useCopyBookingLink() {
  const { showToast } = useDashboard()
  return () => {
    navigator.clipboard?.writeText(`https://${BOOKING_LINK}`).catch(() => {})
    showToast('Booking link copied')
  }
}
