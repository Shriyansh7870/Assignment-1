/* Demo data from the Figma "Bookings" section. Replace with API calls. */
import {
  BarChart3, BookOpen, CalendarDays, Gem, House, Layers, MessageCircle, Wallet, Zap,
} from 'lucide-react'

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** Minutes since midnight. */
export const h = (hh, mm = 0) => hh * 60 + mm

export const TODAY = '2026-10-06'

export const initialRequests = () => [
  {
    id: 'priya', name: 'Priya Sharma', initial: 'P', handle: '@priya.wellness',
    tag: 'First-time booking', fanSince: 'Fan since Aug 2026',
    type: 'Video', dur: 30, price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM', whenLong: 'Thu, Oct 8 · 4:00 – 4:30 PM IST',
    respond: 'Respond in 22h', conflict: true, short: 'Thu, Oct 8 · 4:00 PM',
    excerpt: 'Excited to chat about my wellness routine — first time booking!',
    message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 'rohan', name: 'Rohan Mehta', initial: 'R', handle: '@rohan.lifts',
    tag: 'Booked 2 calls before', fanSince: 'Fan since Mar 2026',
    type: 'Voice', dur: 15, price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM', whenLong: 'Fri, Oct 9 · 11:00 – 11:15 AM IST',
    respond: 'Respond in 40h', conflict: false, short: 'Fri, Oct 9 · 11:00 AM',
    excerpt: 'Quick fitness Q&A, following up on your last reel.',
    message: 'Quick fitness Q&A, following up on your last reel.',
  },
]

export const initialUpcoming = () => [
  { id: 'kabir', name: 'Kabir Singh', initial: 'K', dow: 'Today', day: 5, time: '4:00 – 4:30 PM', type: 'Video', dur: 30, price: 1500, isNext: true },
  { id: 'ananya', name: 'Ananya Rao', initial: 'A', dow: 'Wed', day: 7, time: '6:00 – 6:15 PM', type: 'Voice', dur: 15, price: 800 },
  { id: 'meera', name: 'Meera Iyer', initial: 'M', dow: 'Sat', day: 10, time: '12:00 – 12:30 PM', type: 'Video', dur: 30, price: 1500 },
]

/** Calls already booked in Oct 2026 — used to warn when blocking days (C27). */
export const BOOKED_CALLS = [
  { date: '2026-10-21', name: 'Ananya Rao', label: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { date: '2026-10-22', name: 'Mamaearth', label: 'Thu, Oct 22 · 2:00 PM · Video' },
]

export const RECOMMENDED_RULES = { brk: 15, notice: 24, ahead: 30 }

export const RULE_OPTIONS = {
  brk: { label: 'Break between calls', options: [0, 5, 10, 15, 30], unit: 'min' },
  notice: { label: 'Notice before a booking', options: [2, 6, 12, 24, 48], unit: 'hours' },
  ahead: { label: 'Book up to', options: [7, 14, 30, 60, 90], unit: 'days ahead' },
}

export const TIMEZONES = [
  'Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Europe/London (GMT)', 'America/New_York (EST)',
]

export const initialAvailability = () => ({
  tz: 'Asia/Kolkata (IST)',
  days: {
    Monday: { on: true, slots: [[h(10), h(13)], [h(15), h(18)]] },
    Tuesday: { on: true, slots: [[h(10), h(13)], [h(14), h(18)]] },
    Wednesday: { on: true, slots: [[h(10), h(18)]] },
    Thursday: { on: true, slots: [[h(11), h(13)], [h(14), h(18)]] },
    Friday: { on: true, slots: [[h(10), h(16)]] },
    Saturday: { on: true, slots: [[h(11), h(14)]] },
    Sunday: { on: false, slots: [] },
  },
  unavailable: [{ start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
  rules: { ...RECOMMENDED_RULES },
  prices: { video15: 800, video30: 1500, voice15: 800, voice30: 1200 },
})

export const DECLINE_REASONS = [
  "I'm not available then", 'Not something I offer', 'Fully booked this week', 'Other',
]


export const NAV = [
  {
    label: 'Overview',
    items: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'bookings', label: 'Bookings', icon: CalendarDays },
      { id: 'messages', label: 'Messages', icon: MessageCircle },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Main',
    items: [
      { id: 'brands', label: 'Brands & Work', icon: Gem, badge: 3 },
      { id: 'dm', label: 'DM Automation', icon: Zap },
      { id: 'scheduling', label: 'Scheduling Posts', icon: Layers },
    ],
  },
  {
    label: 'More',
    items: [
      { id: 'wallet', label: 'Wallet & Earnings', icon: Wallet },
      { id: 'learn', label: 'Learn & Earn', icon: BookOpen },
    ],
  },
]

export const PAGE_TITLES = Object.fromEntries(
  NAV.flatMap((g) => g.items.map((i) => [i.id, i.label])),
)

export const BOOKING_LINK = 'creator.link/aisha'

/* Home page demo data. */
export const HOME_STATS = [
  { label: 'Earnings this month', value: '₹86,400', change: '+18%' },
  { label: 'Page views', value: '8,420', change: '+9%' },
  { label: 'Subscribers', value: '312', change: '+24' },
  { label: 'Calls completed', value: '19', change: '+5' },
]

export const WEEKLY_EARNINGS = [
  ['Mon', 2300], ['Tue', 3800], ['Wed', 1600], ['Thu', 4500], ['Fri', 5400], ['Sat', 4700], ['Sun', 2300],
]

export const RECENT_ACTIVITY = [
  { text: 'Sneha Kapoor subscribed to Inner Circle', time: '12 min ago' },
  { text: 'Payment of ₹1,500 received from Kabir Singh', time: '1h ago' },
  { text: 'Arjun Nair left a 5-star review', time: '3h ago' },
  { text: 'Zomato sent a brand enquiry', time: 'Yesterday' },
  { text: 'Your post “Studio shoot” got 248 likes', time: 'Yesterday' },
]
