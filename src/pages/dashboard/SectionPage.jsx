import { useParams } from 'react-router-dom'
import { DashCard, EmptyState, PageHead, Pill } from '../../components/dashboard/index.js'
import { PAGE_TITLES } from '../../features/dashboard/data/mockData.js'
import { SECTIONS } from '../../features/dashboard/data/sectionData.js'

const PILLS = {
  Unread: 'orange', New: 'orange', Pending: 'orange', 'In progress': 'orange',
  Active: 'green', Paid: 'green', Replied: 'green', Completed: 'green', Scheduled: 'green',
}

function BarChart({ title, data }) {
  const max = Math.max(...data.map(([, v]) => v))
  return (
    <DashCard className="mb-3">
      <h2 className="mb-3 text-sm font-semibold">{title}</h2>
      <div className="flex h-[180px] items-end gap-3">
        {data.map(([label, value]) => (
          <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[10px] text-dash-muted">{value.toLocaleString('en-IN')}</span>
            <div className="w-full rounded-t-md bg-brand" style={{ height: `${(value / max) * 75}%` }} />
            <span className="text-xs text-dash-muted">{label}</span>
          </div>
        ))}
      </div>
    </DashCard>
  )
}

/** Sidebar sections that aren't part of the design file, filled with demo data. */
export default function SectionPage() {
  const { section } = useParams()
  const page = SECTIONS[section]

  if (!page) {
    return (
      <>
        <PageHead title="Not found" />
        <EmptyState>This page doesn&apos;t exist.</EmptyState>
      </>
    )
  }

  return (
    <>
      <PageHead title={PAGE_TITLES[section]} subtitle={page.subtitle} />

      <div className="mb-3 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        {page.stats.map(([label, value]) => (
          <DashCard key={label}>
            <p className="text-xs text-dash-muted">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </DashCard>
        ))}
      </div>

      {page.chart && <BarChart {...page.chart} />}

      <DashCard>
        <h2 className="mb-2 text-sm font-semibold">{page.title}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="text-xs text-dash-muted">
                {page.columns.map((c) => (
                  <th key={c} className="py-2 pr-4 font-medium">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {page.rows.map((row) => (
                <tr key={row[0]} className="border-t border-dash-line">
                  {row.map((cell, i) => (
                    <td key={page.columns[i]} className={i === 0 ? 'py-3 pr-4 font-medium' : 'py-3 pr-4'}>
                      {page.columns[i] === 'Status' ? <Pill variant={PILLS[cell]}>{cell}</Pill> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </>
  )
}
