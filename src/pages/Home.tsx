import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import ChiRho from '../components/ChiRho'
import { featuredPrograms, events, testimonials, newsPosts } from '../data/content'

const stats = [
  { value: '12+', label: 'Years of Training' },
  { value: '800+', label: 'Graduates' },
  { value: '3', label: 'Campuses' },
]

const features = [
  {
    icon: '📖',
    title: 'Biblically Grounded',
    description: 'All teaching is anchored in the authority of Scripture.',
  },
  {
    icon: '🎓',
    title: 'Academically Rigorous',
    description: 'Curricula developed to international seminary standards.',
  },
  {
    icon: '⛪',
    title: 'Church-Centered',
    description: 'We train ministers for the local church, not just the classroom.',
  },
  {
    icon: '🌍',
    title: 'Accessible Education',
    description: 'Flexible online and in-person learning for all believers.',
  },
]

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary" />
        <div
          className="absolute inset-0 animate-slow-pan opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 10 L50 90 M30 30 L70 30 M30 50 L70 50 M30 70 L70 70' stroke='%23C9A84C' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
            backgroundSize: '120px 120px',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
          <ChiRho size={400} className="text-accent-gold" />
        </div>

        <div className="relative z-10 px-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="gold-divider mb-8" />
            <h1>
              <span className="block font-label text-2xl font-semibold tracking-[0.25em] text-accent-gold md:text-3xl lg:text-4xl">
                THEOSLOGOS
              </span>
              <span className="mt-2 block font-label text-sm tracking-[0.35em] text-accent-cream md:text-base">
                INSTITUTE
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-lg font-display text-xl italic text-accent-cream md:text-2xl">
              Where the Word Meets the Mind
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/programs" className="btn-gold">
                Explore Programs
              </Link>
              <Link to="/about" className="btn-ghost">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Statement */}
      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-16">
              <div className="flex justify-center border-subtle lg:border-r lg:pr-16">
                <ChiRho size={120} className="text-accent-gold opacity-80" />
              </div>
              <div>
                <p className="drop-cap font-body text-lg leading-relaxed text-text-secondary md:text-xl">
                  Theoslogos Institute exists at the intersection of faith and scholarship.
                  Founded on the conviction that loving God includes loving Him with the mind,
                  we provide theological education that is both academically rigorous and
                  spiritually transforming.
                </p>
                <div className="mt-12 grid grid-cols-3 gap-6 border-t border-subtle pt-10">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="font-display text-3xl font-semibold text-accent-gold md:text-4xl">
                        {stat.value}
                      </p>
                      <p className="mt-2 font-label text-[0.65rem] uppercase tracking-[0.15em] text-text-muted md:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="gold-divider-wide mx-auto max-w-7xl opacity-40" />

      {/* Featured Programs */}
      <section className="section-padding bg-bg-secondary">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="label-caps mb-4">Academic Offerings</p>
              <h2 className="font-display text-3xl font-light text-accent-cream md:text-4xl">
                Featured Programs
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.1}>
                <article className="card-hover flex h-full flex-col rounded-sm border border-subtle border-t-2 border-t-accent-gold bg-bg-card p-6">
                  <h3 className="font-display text-xl text-accent-cream">{program.name}</h3>
                  <p className="mt-2 font-label text-[0.65rem] uppercase tracking-[0.1em] text-text-muted">
                    {program.duration} · {program.mode}
                  </p>
                  <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-text-secondary">
                    {program.description}
                  </p>
                  <Link
                    to="/programs"
                    className="mt-6 font-label text-xs uppercase tracking-[0.15em] text-accent-gold transition-colors hover:text-accent-cream"
                  >
                    View Program →
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scripture Quote */}
      <section className="section-padding bg-bg-primary">
        <ScrollReveal>
          <div className="page-container text-center">
            <div className="gold-divider mb-10" />
            <blockquote className="pull-quote mx-auto max-w-3xl">
              &ldquo;My people are destroyed for lack of knowledge.&rdquo;
            </blockquote>
            <cite className="mt-6 block font-label text-sm uppercase tracking-[0.2em] text-text-muted not-italic">
              — Hosea 4:6
            </cite>
            <div className="gold-divider mt-10" />
          </div>
        </ScrollReveal>
      </section>

      {/* Why Theoslogos */}
      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="label-caps mb-4">Our Distinctives</p>
              <h2 className="font-display text-3xl font-light text-accent-cream md:text-4xl">
                Why Theoslogos
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-8 sm:grid-cols-2">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.08}>
                <div className="card-hover rounded-sm border border-subtle bg-bg-card p-8">
                  <span className="text-2xl" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-accent-cream">{feature.title}</h3>
                  <p className="mt-3 font-body text-text-secondary">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="border-y border-subtle bg-bg-secondary section-padding">
        <div className="page-container">
          <ScrollReveal>
            <p className="label-caps mb-8 text-center">Upcoming Events</p>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {events.map((event, i) => (
              <ScrollReveal key={event.title} delay={i * 0.1}>
                <div className="border-l-2 border-accent-gold pl-6">
                  <h3 className="font-display text-lg italic text-accent-cream">{event.title}</h3>
                  <p className="mt-2 font-body text-sm text-text-secondary">
                    {event.date} · {event.location}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <p className="label-caps mb-4">Graduate Voices</p>
              <h2 className="font-display text-3xl font-light text-accent-cream md:text-4xl">
                What Our Students Say
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.author} delay={i * 0.1}>
                <blockquote className="card-hover flex h-full flex-col rounded-sm border border-subtle bg-bg-card p-8">
                  <p className="flex-1 font-display text-lg italic leading-relaxed text-text-secondary">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-subtle pt-6">
                    <cite className="block font-label text-xs uppercase tracking-[0.1em] text-accent-gold not-italic">
                      {t.author}
                    </cite>
                    <p className="mt-1 font-body text-sm text-text-muted">{t.role}</p>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="border-y border-subtle bg-bg-secondary section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="label-caps mb-4">Institute News</p>
                <h2 className="font-display text-3xl font-light text-accent-cream md:text-4xl">
                  Latest Updates
                </h2>
              </div>
              <Link
                to="/news"
                className="font-label text-xs uppercase tracking-[0.15em] text-accent-gold transition-colors hover:text-accent-cream"
              >
                View All News →
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {newsPosts.slice(0, 3).map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 0.08}>
                <Link
                  to={`/news/${post.slug}`}
                  className="card-hover block rounded-sm border border-subtle bg-bg-card p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-[0.65rem] uppercase tracking-[0.15em] text-accent-gold">
                      {post.categoryLabel}
                    </span>
                    <time className="font-body text-xs text-text-muted">{post.date}</time>
                  </div>
                  <h3 className="mt-3 font-display text-lg text-accent-cream">{post.title}</h3>
                  <p className="mt-2 font-body text-sm text-text-secondary">{post.excerpt}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden section-padding">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-gold-muted/10 via-accent-gold/5 to-accent-gold-muted/10" />
        <ScrollReveal>
          <div className="page-container relative text-center">
            <h2 className="font-display text-3xl font-light italic text-accent-cream md:text-4xl">
              Begin Your Theological Journey
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-body text-lg text-text-secondary">
              Applications for the 2025–2026 academic year are now open.
            </p>
            <Link to="/admissions" className="btn-gold mt-8 inline-flex px-10 py-4 text-sm">
              Apply Now
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  )
}
