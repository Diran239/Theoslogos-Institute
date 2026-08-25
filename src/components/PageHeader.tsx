import { Link } from 'react-router-dom'

interface PageHeaderProps {
  title: string
  breadcrumb?: { label: string; to?: string }[]
  subtitle?: string
}

export default function PageHeader({ title, breadcrumb, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-bg-secondary section-padding">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="page-container relative">
          {breadcrumb && (
            <nav className="mb-6 flex items-center gap-2 font-label text-xs uppercase tracking-[0.15em] text-text-muted">
              <Link to="/" className="transition-colors hover:text-accent-gold">
                Home
              </Link>
              {breadcrumb.map((item) => (
                <span key={item.label} className="flex items-center gap-2">
                  <span className="text-accent-gold-muted">/</span>
                  {item.to ? (
                    <Link to={item.to} className="transition-colors hover:text-accent-gold">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-text-secondary">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="font-display text-4xl font-light text-accent-cream md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl font-body text-lg text-text-secondary">{subtitle}</p>
          )}
          <div className="gold-divider mt-8" />
        </div>
      </section>
  )
}
