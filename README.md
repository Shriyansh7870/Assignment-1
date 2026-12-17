# Creators.app — Login & Booking flows

React + Tailwind CSS implementation of the Figma "Assignment" file:
**01 — Creator Registration & Login** and **Bookings** (calls, availability & pricing).

## Features
- **Landing page** with a sticky header, mobile menu, features, how it works, creator categories and a brands section
- **Sign in / sign up** by email or phone: password, reset, OTP, profile and photo crop
- **Website preview** with a choice of accent colour and font
- **Dashboard** home with stats, weekly earnings, recent activity, upcoming calls and pending requests
- **Bookings** to view, accept or decline call requests
- **Availability & pricing** with weekly hours, unavailable days and call prices
- **Other sections:** Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet & Earnings, Learn & Earn

This is a front-end demo. There is no backend: all data is sample data and login is checked in the browser.

## Tech
- React 19 + Vite
- Tailwind CSS v4 (design tokens in `src/index.css` → `@theme`)
- React Router
- lucide-react icons

## Run
Needs Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/Shriyansh7870/Assignment-1.git
cd Assignment-1
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

Open **`/screens`** for a list of links to every Figma screen and state.

## Demo login
| Email | Password |
|---|---|
| `Test@gmail.com` | `Welcome@123` |
| `aanya@example.com` | `Password@1` |

Click **Sign In**, enter the email, then the password. Any other email goes to "Create a password".

| Also useful | Value |
|---|---|
| OTP code | `123456` |
| Taken usernames | `admin`, `creator` |

## Demo data
| What | File (in `src/`) |
|---|---|
| Accounts and OTP | `constants/mockAuth.js` |
| Bookings, availability and dashboard home | `features/dashboard/data/mockData.js` |
| Other sidebar pages | `features/dashboard/data/sectionData.js` |

Saving availability is `saveAvailability()` in `features/dashboard/DashboardProvider.jsx` (replace the timeout with an API call).

Photos are from [Unsplash](https://unsplash.com/license) and stored in `public/images/`.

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
├── pages/               # Route-level pages: landing, website, dashboard home/sections, screens index
├── routes/              # AppRoutes
├── context/             # AuthContext (user persisted in localStorage)
├── hooks/               # useAuth, useCountdown, useEscapeKey, useClickOutside
├── constants/           # routes, auth steps, mock auth data
└── utils/               # validators, formatters, cn
```

## Routes
| Path | Screen |
|---|---|
| `/` | Landing + sign-in modal (`?step=signin\|signin-phone\|login\|register\|reset\|inbox\|otp\|profile`) |
| `/website` | 3g — website preview |
| `/dashboard/intro` | Bookings first-time intro |
| `/dashboard/bookings` | Bookings / calls |
| `/dashboard/availability` | Availability & pricing |
| `/dashboard/home` | Dashboard home |
| `/dashboard/:section` | `messages`, `analytics`, `brands`, `dm`, `scheduling`, `wallet`, `learn` |
| `/screens` | Index of every screen / state |

## Deploy (Vercel)
Import the repo in Vercel with the **Vite** framework preset. `vercel.json` rewrites all
routes to `index.html` for client-side routing.
