import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { newsCategories, newsPosts, type NewsCategory } from '../data/content'

export default function News() {
  const [activeFilter, setActiveFilter] = useState<'all' | NewsCategory>('all')

  const filtered =
    activeFilter === 'all'
      ? newsPosts
      : newsPosts.filter((post) => post.category === activeFilter)

  return (
    <PageTransition>
      <PageHeader
        title="News & Updates"
        breadcrumb={[{ label: 'News' }]}
        subtitle="Institute announcements, faculty highlights, campus news, and upcoming events from Theoslogos."
      />

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap justify-center gap-2 md:gap-4">
              {newsCategories.map((filter) => (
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

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 0.05}>
                <article className="card-hover flex h-full flex-col rounded-sm border border-subtle border-t-2 border-t-accent-gold bg-bg-card">
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label text-[0.65rem] uppercase tracking-[0.15em] text-accent-gold">
                        {post.categoryLabel}
                      </span>
                      <time className="font-body text-xs text-text-muted">{post.date}</time>
                    </div>
                    <h2 className="mt-4 font-display text-xl text-accent-cream">{post.title}</h2>
                    <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-text-secondary">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 font-label text-[0.65rem] uppercase tracking-[0.1em] text-text-muted">
                      {post.author}
                    </p>
                  </div>
                  <div className="border-t border-subtle p-6 pt-4">
                    <Link
                      to={`/news/${post.slug}`}
                      className="font-label text-xs uppercase tracking-[0.15em] text-accent-gold transition-colors hover:text-accent-cream"
                    >
                      Read Full Story →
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
