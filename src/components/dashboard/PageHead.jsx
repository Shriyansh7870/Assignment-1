export default function PageHead({ title, subtitle, actions }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4 max-[760px]:flex-col">
      <div>
        <h1 className="mb-1 text-[22px] font-bold tracking-[-0.01em]">{title}</h1>
        {subtitle && <p className="text-dash-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
