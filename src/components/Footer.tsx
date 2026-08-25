import { Link } from 'react-router-dom'

const footerLinks = {
  Programs: [
    { label: 'Certificate Programs', to: '/programs' },
    { label: 'Diploma Programs', to: '/programs' },
    { label: 'Bachelor of Theology', to: '/programs' },
    { label: 'Short Courses', to: '/programs' },
  ],
  About: [
    { label: 'Our Story', to: '/about' },
    { label: 'Faculty', to: '/about' },
    { label: 'Accreditation', to: '/about' },
    { label: 'Admissions', to: '/admissions' },
  ],
  Resources: [
    { label: 'Articles', to: '/resources' },
    { label: 'News & Updates', to: '/news' },
    { label: 'Lecture Series', to: '/resources' },
    { label: 'The Logos Letter', to: '/resources' },
  ],
  Contact: [
    { label: 'Get in Touch', to: '/contact' },
    { label: 'Campus Locations', to: '/contact' },
    { label: 'Admissions Enquiry', to: '/admissions' },
    { label: 'finance@theoslogos.org', to: 'mailto:finance@theoslogos.org' },
  ],
}

function SocialIcon({ type }: { type: 'facebook' | 'youtube' | 'twitter' }) {
  const common = 'h-5 w-5 text-current'
  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden="true">
        <path d="M22 12a10 10 0 1 0-11.5 9.87v-6.99H7.9V12h2.6V9.8c0-2.56 1.54-3.97 3.9-3.97 1.13 0 2.31.2 2.31.2v2.54h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.88h-2.4v6.99A10 10 0 0 0 22 12z" />
      </svg>
    )
  }
  if (type === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 0 0 2.1-2.1 31.5 31.5 0 0 0 .5-5.8 31.5 31.5 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-subtle bg-bg-secondary">
      <div className="section-padding page-container">
        <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-label text-sm font-semibold tracking-[0.25em] text-accent-gold">
              THEOSLOGOS
            </p>
            <p className="font-label text-[0.55em] tracking-[0.35em] text-accent-cream">
              INSTITUTE
            </p>
            <p className="mt-3 font-display text-lg italic text-text-secondary">
              Where the Word Meets the Mind
            </p>
          </div>
          <div className="flex gap-4">
            {(['facebook', 'youtube', 'twitter'] as const).map((social) => (
              <a
                key={social}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-subtle text-text-secondary transition-all hover:border-accent-gold/45 hover:text-accent-gold"
                aria-label={social}
              >
                <SocialIcon type={social} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="label-caps mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.to.startsWith('mailto:') ? (
                      <a
                        href={link.to}
                        className="font-body text-sm text-text-secondary transition-colors hover:text-accent-gold"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="font-body text-sm text-text-secondary transition-colors hover:text-accent-gold"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gold-divider-wide my-10" />

        <div className="flex flex-col gap-4 text-sm text-text-secondary md:flex-row md:justify-between">
          <div className="space-y-1">
            <p>17 Seminary Road, Yaoundé, Cameroon</p>
            <p>
              <a href="mailto:admissions@theoslogos.org" className="hover:text-accent-gold">
                admissions@theoslogos.org
              </a>
              {' · '}
              <a href="tel:+237650000000" className="hover:text-accent-gold">
                +237 650 000 000
              </a>
            </p>
          </div>
          <p className="text-text-muted">
            © 2025 Theoslogos Institute. All Rights Reserved.
          </p>
        </div>
      </div>
      <div className="h-px w-full bg-accent-gold opacity-40" />
    </footer>
  )
}
