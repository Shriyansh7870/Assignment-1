export const ROUTES = {
  HOME: '/',
  SCREENS: '/screens',
  WEBSITE: '/website',
  DASHBOARD: '/dashboard',
  DASH_HOME: '/dashboard/home',
  DASH_INTRO: '/dashboard/intro',
  BOOKINGS: '/dashboard/bookings',
  AVAILABILITY: '/dashboard/availability',
}

export const dashPath = (id) => `${ROUTES.DASHBOARD}/${id}`
