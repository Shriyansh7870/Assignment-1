# Creators.app — Login & Booking flows

React + Tailwind CSS implementation of the Figma "Assignment" file:
**01 — Creator Registration & Login** and **Bookings** (calls, availability & pricing).

## Tech
- React 19 + Vite
- Tailwind CSS v4 (design tokens in `src/index.css` → `@theme`)
- React Router
- lucide-react icons

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Open **`/screens`** for a list of links to every Figma screen and state.

## Demo data
| What | Value |
|---|---|
| Existing account email → password screen | `aanya@example.com` |
| Correct password | `Password@1` |
| Test account | `Test@gmail.com` / `Welcome@123` |
| Any other email | goes to "Create a password" |
| OTP code | `123456` |
| Taken usernames | `admin`, `creator` |

Dashboard data lives in `src/features/dashboard/data/mockData.js`; saving availability is
`saveAvailability()` in `DashboardProvider.jsx` (replace the timeout with an API call).

## Screens
**Registration & Login:** landing · sign in (email / phone) · enter password · create password ·
reset password · check inbox · OTP · complete profile · crop photo · website preview + customize

**Bookings / Calls:** first-time intro (C0) · bookings landing (C1) · request details panel (C23) ·
decline modal (C36) · after decline with undo (C32) · join window / live call (C48, C50) ·
upcoming call menu (C49) · call notifications on any page (C51, C51b)

**Availability & pricing:** weekly hours (C5) · add/edit hours inline (C25) · copy hours
popover (C26, C26b) · unavailable days calendar (C27) · saving / saved (C40, C40b) ·
unsaved changes on leave / tab switch (C41, C42) · pricing tab

## Folder structure
```
src/
├── components/
│   ├── ui/              # Auth UI kit: Button, Input, PasswordInput, OtpInput, Card, Modal…
│   ├── dashboard/       # Dashboard UI kit: DashButton, Pill, Avatar, Segmented, DashModal, SidePanel, Menu…
│   ├── icons/           # SVG icons for the auth flow
│   └── layout/          # Landing navbar
├── features/
│   ├── auth/            # AuthModal (step machine) + one component per step
│   ├── website/         # Website preview (browser mock) + customize panel
│   ├── dashboard/       # DashboardProvider (shared state), layout, sidebar, toast, notification
│   ├── bookings/        # Intro + Bookings pages, request/upcoming/next-call cards, panel, decline modal
│   └── availability/    # Availability page, day rows, slot editor, copy popover, calendar modal
├── pages/               # Route-level pages: landing, website, dashboard home/placeholder, screens index
├── routes/              # AppRoutes
├── context/             # AuthContext (user persisted in localStorage)
├── hooks/               # useAuth, useCountdown, useEscapeKey, useClickOutside
├── constants/           # routes, auth steps, mock auth data
└── utils/               # validators, formatters, cn
```

## Routes
| Path | Screen |
|---|---|
| `/` | Landing + sign-in modal (`?step=signin|signin-phone|login|register|reset|inbox|otp|profile`) |
| `/website` | 3g — website preview |
| `/dashboard/intro` | Bookings first-time intro |
| `/dashboard/bookings` | Bookings / calls |
| `/dashboard/availability` | Availability & pricing |
| `/dashboard/home` | Dashboard home |
| `/screens` | Index of every screen / state |

## Deploy (Vercel)
Import the repo in Vercel with the **Vite** framework preset. `vercel.json` rewrites all
routes to `index.html` for client-side routing.
