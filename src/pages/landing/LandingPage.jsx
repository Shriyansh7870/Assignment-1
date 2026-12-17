import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { CalendarDays, Link2, Video } from 'lucide-react'
import Navbar from '../../components/layout/Navbar.jsx'
import { Button } from '../../components/ui/index.js'
import AuthModal from '../../features/auth/AuthModal.jsx'
import { authDeepLink } from '../../features/auth/deepLinks.js'
import { WEBSITE_STEP } from '../../constants/authSteps.js'
import { ROUTES } from '../../constants/routes.js'

const YEAR = new Date().getFullYear()

const FEATURES = [
  { icon: CalendarDays, title: 'Your hours, your rules', text: 'Set weekly availability and block the days you are away.' },
  { icon: Video, title: 'Video and voice calls', text: 'Offer 1:1 sessions and set a price for each.' },
  { icon: Link2, title: 'One booking link', text: 'Put it in your bio, stories, emails and media kit.' },
]

const STEPS = [
  ['Create your page', 'Sign up, add your photo and pick a username.'],
  ['Set availability', 'Choose when you take calls and what they cost.'],
  ['Accept requests', 'Review each request and accept or decline it.'],
]

const CATEGORIES = [
  ['Fitness', 'creator-fitness'],
  ['Beauty', 'creator-beauty'],
  ['Travel', 'creator-travel'],
  ['Gaming', 'creator-gaming'],
]

export default function LandingPage() {
  const [params] = useSearchParams()
  const stepParam = params.get('step')
  const [auth, setAuth] = useState(() => authDeepLink(stepParam))

  if (stepParam === WEBSITE_STEP) return <Navigate to={ROUTES.WEBSITE} replace />

  const openAuth = () => setAuth({ step: undefined, data: undefined })

  return (
    <>
      <Navbar onSignIn={openAuth} />

      <main id="top">
        <section className="mx-auto grid max-w-[1160px] items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-brand uppercase">
              Built for creators
            </p>
            <h1 className="my-4 text-[clamp(34px,5vw,56px)] leading-[1.08] font-bold">
              Turn your audience into booked calls
            </h1>
            <p className="mb-7 max-w-[480px] text-lg text-muted">
              Share one link. Fans and brands pick a time, you accept the requests you want, and
              your calendar stays in your control.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={openAuth}>Create your page</Button>
              <a
                href="#features"
                className="rounded-field border border-line px-[18px] py-2.5 font-medium hover:bg-surface"
              >
                See features
              </a>
            </div>
          </div>
          <img
            src="/images/creator-hero.jpg"
            alt="Smiling creator in a red top"
            className="h-[320px] w-full rounded-2xl object-cover object-top shadow-card md:h-[500px]"
          />
        </section>

        <section id="features" className="scroll-mt-20 bg-surface py-16">
          <div className="mx-auto max-w-[1160px] px-5">
            <h2 className="text-center text-3xl font-bold">Everything you need to take bookings</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-card border border-line bg-white p-6">
                  <Icon size={22} className="text-brand" />
                  <h3 className="mt-4 mb-1 text-base font-semibold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 py-16">
          <h2 className="text-center text-3xl font-bold">How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="text-center">
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-dash-ink font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 mb-1 text-base font-semibold">{title}</h3>
                <p className="mx-auto max-w-[280px] text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="creators" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-16">
          <h2 className="text-center text-3xl font-bold">Made for every kind of creator</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {CATEGORIES.map(([label, file]) => (
              <figure key={label} className="relative overflow-hidden rounded-card">
                <img
                  src={`/images/${file}.jpg`}
                  alt={`${label} creator`}
                  loading="lazy"
                  className="h-[260px] w-full object-cover md:h-[340px]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-base font-semibold text-white">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="brands" className="scroll-mt-20 bg-dash-dark py-16 text-white">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-5 md:grid-cols-2">
            <img
              src="/images/brand-meeting.jpg"
              alt="Team meeting around a table with laptops"
              loading="lazy"
              className="h-[280px] w-full rounded-2xl object-cover md:h-[360px]"
            />
            <div>
              <h2 className="text-3xl font-bold">Work with brands, on your terms</h2>
              <p className="my-4 text-lg text-white/70">
                Brands book from the same hours as your fans and tell you who they are, so you can
                decide before you accept.
              </p>
              <Button variant="outline" onClick={openAuth}>
                Get Started
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-2 px-5 py-8 text-muted">
          <span className="font-semibold text-ink">Creators.app</span>
          <span>© {YEAR} Creators.app. All rights reserved.</span>
        </div>
      </footer>

      {auth && (
        <AuthModal
          initialStep={auth.step}
          initialData={auth.data}
          onClose={() => setAuth(null)}
        />
      )}
    </>
  )
}
