import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '../constants/routes.js'
import LandingPage from '../pages/landing/LandingPage.jsx'
import WebsitePage from '../pages/website/WebsitePage.jsx'
import ScreensPage from '../pages/screens/ScreensPage.jsx'
import DashboardShell from '../pages/dashboard/DashboardShell.jsx'
import HomePage from '../pages/dashboard/HomePage.jsx'
import SectionPage from '../pages/dashboard/SectionPage.jsx'
import IntroPage from '../features/bookings/IntroPage.jsx'
import BookingsPage from '../features/bookings/BookingsPage.jsx'
import AvailabilityPage from '../features/availability/AvailabilityPage.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={ROUTES.WEBSITE} element={<WebsitePage />} />
      <Route path={ROUTES.SCREENS} element={<ScreensPage />} />

      <Route path={ROUTES.DASHBOARD} element={<DashboardShell />}>
        <Route index element={<Navigate to="bookings" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="intro" element={<IntroPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="availability" element={<AvailabilityPage />} />
        <Route path=":section" element={<SectionPage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  )
}
