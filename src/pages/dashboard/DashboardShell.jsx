import { DashboardProvider } from '../../features/dashboard/DashboardProvider.jsx'
import DashboardLayout from '../../features/dashboard/components/DashboardLayout.jsx'

export default function DashboardShell() {
  return (
    <DashboardProvider>
      <DashboardLayout />
    </DashboardProvider>
  )
}
