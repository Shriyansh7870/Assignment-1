import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { ROUTES } from '../../constants/routes.js'
import SitePreview from '../../features/website/SitePreview.jsx'
import CustomizePanel from '../../features/website/CustomizePanel.jsx'
import { ACCENT_COLORS, SITE_FONTS } from '../../features/website/themeOptions.js'

/** 3g — Your Website (Preview + Customize). */
export default function WebsitePage() {
  const { user } = useAuth()
  const [accent, setAccent] = useState(ACCENT_COLORS[0].value)
  const [font, setFont] = useState(SITE_FONTS[0])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const first = user?.firstName?.trim() ?? ''
  const last = user?.lastName?.trim() ?? ''
  const name = `${first} ${last}`.trim() || 'Maya Chen'
  const initials = (first[0] || 'M') + (last[0] || 'C')

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand/8 to-white to-60%">
    <div className="mx-auto max-w-[1280px] px-6 pt-10 pb-14">
      <div className="mb-7 text-center">
        <h1 className="mb-1.5 text-[34px] font-bold tracking-tight">Here&apos;s your website</h1>
        <p className="text-muted">Preview and customize the look — you can always change this later.</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_320px] items-start gap-5 max-[1000px]:grid-cols-1">
        <SitePreview
          accent={accent}
          font={font}
          name={name}
          username={user?.username || 'aanya'}
          avatarUrl={user?.avatarUrl}
          initials={initials}
        />
        <CustomizePanel accent={accent} onAccent={setAccent} font={font} onFont={setFont} />
      </div>

      <div className="mt-6 flex justify-center gap-3 max-sm:flex-col">
        <Link
          to={ROUTES.DASH_INTRO}
          className="inline-flex items-center justify-center rounded-field bg-brand px-[22px] py-3.5 font-medium text-white shadow-lg shadow-brand/25 hover:brightness-110"
        >
          Complete Building the Website
        </Link>
        <Link
          to={ROUTES.DASH_HOME}
          className="inline-flex items-center justify-center rounded-field border border-line bg-white hover:bg-surface px-[22px] py-3.5 font-medium text-ink"
        >
          Skip to Dashboard
        </Link>
      </div>
    </div>
    </div>
  )
}
