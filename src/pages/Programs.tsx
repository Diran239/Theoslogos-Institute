import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { programs } from '../data/content'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'certificate', label: 'Certificate' },
  { id: 'diploma', label: 'Diploma' },
  { id: 'degree', label: 'Degree' },
  { id: 'online', label: 'Online' },
]

export default function Programs() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all'
      ? programs
      : programs.filter((p) => p.filterTags.includes(activeFilter))

  return (
    <PageTransition>
      <PageHeader
        title="Our Programs"
        breadcrumb={[{ label: 'Programs' }]}
        subtitle="Rigorous theological education for pastors, scholars, and lay believers — from certificate to degree level."
      />

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap justify-center gap-2 md:gap-4">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-sm px-4 py-2 font-label text-xs uppercase tracking-[0.15em] transition-all ${
                    activeFilter === filter.id
                      ? 'bg-accent-gold text-bg-primary'
                      : 'border border-subtle text-text-secondary hover:border-accent-gold/45 hover:text-accent-gold'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-2">
            {filtered.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.05}>
                <article className="card-hover flex h-full flex-col rounded-sm border border-subtle border-t-2 border-t-accent-gold bg-bg-card">
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <span className="inline-block w-fit rounded-sm bg-accent-gold/10 px-3 py-1 font-label text-[0.65rem] uppercase tracking-[0.15em] text-accent-gold">
                      {program.badge}
                    </span>
                    <h2 className="mt-4 font-display text-2xl text-accent-cream">{program.name}</h2>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-body text-sm text-text-muted">
                      <span>Duration: {program.duration}</span>
                      <span>·</span>
                      <span>Mode: {program.mode}</span>
                      <span>·</span>
                      <span>Level: {program.level}</span>
                    </div>
                    <p className="mt-4 font-body text-text-secondary">{program.description}</p>
                    <div className="mt-6">
                      <p className="label-caps mb-3">Core Modules</p>
                      <ul className="space-y-1">
                        {program.modules.map((mod) => (
                          <li
                            key={mod}
                            className="flex items-start gap-2 font-body text-sm text-text-secondary"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-gold" />
                            {mod}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {program.entry && (
                      <p className="mt-4 font-body text-sm text-text-muted">
                        <span className="text-text-secondary">Entry: </span>
                        {program.entry}
                      </p>
                    )}
                    <p className="mt-4 font-display text-lg text-accent-gold">{program.fee}</p>
                  </div>
                  <div className="flex gap-3 border-t border-subtle p-6 md:p-8">
                    <Link to="/admissions" className="btn-ghost flex-1 text-center">
                      Learn More
                    </Link>
                    <Link to="/admissions" className="btn-gold flex-1 text-center">
                      Apply
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
