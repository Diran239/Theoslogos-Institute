import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { faculty } from '../data/content'

function facultyInitials(fullName: string) {
  const tokens = fullName.split(/\s+/).filter((t) => !/^(dr|rev|prof)\.?$/i.test(t))
  if (tokens.length === 0) return '?'
  const first = tokens[0]?.[0] ?? ''
  const last = tokens[tokens.length - 1]?.[0] ?? ''
  return `${first}${last}`.toUpperCase()
}

const values = [
  {
    icon: '📜',
    title: 'Scripture',
    description: 'The Bible is our supreme authority in all matters of faith and practice.',
  },
  {
    icon: '✝️',
    title: 'Orthodoxy',
    description: 'We stand in the stream of historic, creedal Christianity.',
  },
  {
    icon: '🔍',
    title: 'Inquiry',
    description: 'We believe honest questions lead to deeper faith.',
  },
  {
    icon: '🤝',
    title: 'Community',
    description: 'Theology is learned together, in the body of Christ.',
  },
]

export default function About() {
  return (
    <PageTransition>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-bg-secondary section-padding pb-16">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(139,111,52,0.15) 0%, transparent 60%)',
          }}
        />
        <div className="page-container relative">
          <p className="label-caps mb-4">About Us</p>
          <h1 className="font-display text-4xl font-light text-accent-cream md:text-5xl lg:text-6xl">
            About Theoslogos
          </h1>
          <div className="gold-divider mt-8" />
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container max-w-4xl">
          <ScrollReveal>
            <h2 className="label-caps mb-6">Our Story</h2>
            <p className="drop-cap font-body text-lg leading-relaxed text-text-secondary md:text-xl">
              Theoslogos Institute was founded in 2013 by a coalition of pastors and Christian
              scholars who recognized a critical gap: the African church was growing rapidly in
              numbers but not always in depth. We set out to change that — establishing a place
              where intellectual rigor and spiritual formation could coexist, producing graduates
              who are both theologically competent and deeply devoted to Christ.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="gold-divider-wide mx-auto max-w-7xl opacity-40" />

      <section className="section-padding bg-bg-secondary">
        <div className="page-container">
          <ScrollReveal>
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="label-caps mb-4">Mission</h2>
                <p className="font-body text-lg leading-relaxed text-text-secondary">
                  To provide transformational theological education that equips the whole person —
                  mind, heart, and hands — for faithful Christian living and ministry.
                </p>
              </div>
              <div>
                <h2 className="label-caps mb-4">Vision</h2>
                <p className="font-body text-lg leading-relaxed text-text-secondary">
                  A church in Africa and beyond that is theologically mature, culturally engaged,
                  and missionally effective.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <h2 className="mb-12 text-center font-display text-3xl font-light text-accent-cream">
              Core Values
            </h2>
          </ScrollReveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.08}>
                <div className="text-center">
                  <span className="text-3xl" aria-hidden="true">
                    {value.icon}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-accent-cream">{value.title}</h3>
                  <p className="mt-3 font-body text-sm text-text-secondary">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-secondary">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="label-caps mb-4">Teaching Faculty</p>
              <h2 className="font-display text-3xl font-light text-accent-cream md:text-4xl">
                Our Faculty
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.08}>
                <article className="card-hover rounded-sm border border-subtle bg-bg-card p-6 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-accent-gold/30 bg-bg-secondary">
                    <span className="font-display text-2xl text-accent-gold">
                      {facultyInitials(member.name)}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-accent-cream">{member.name}</h3>
                  <p className="mt-2 font-body text-sm text-text-secondary">{member.title}</p>
                  <p className="mt-2 font-body text-xs text-text-muted">{member.credential}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container max-w-3xl">
          <ScrollReveal>
            <h2 className="label-caps mb-6">Accreditation and Partnerships</h2>
            <ul className="space-y-4">
              <li className="border-l-2 border-accent-gold pl-4 font-body text-text-secondary">
                Affiliated with: African Theological Network (ATN)
              </li>
              <li className="border-l-2 border-accent-gold pl-4 font-body text-text-secondary">
                Credit transfer agreement: Pan-African Christian University (PACU)
              </li>
              <li className="border-l-2 border-accent-gold pl-4 font-body text-text-secondary">
                Member: Association for Christian Theological Education in Africa (ACTEA)
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  )
}
