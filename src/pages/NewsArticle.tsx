import { Link, Navigate, useParams } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { getNewsPost } from '../data/content'

export default function NewsArticle() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getNewsPost(slug) : undefined

  if (!post) {
    return <Navigate to="/news" replace />
  }

  return (
    <PageTransition>
      <article>
        <section className="relative overflow-hidden bg-bg-secondary section-padding">
          <div className="page-container relative max-w-4xl">
            <nav className="mb-6 flex items-center gap-2 font-label text-xs uppercase tracking-[0.15em] text-text-muted">
              <Link to="/" className="transition-colors hover:text-accent-gold">
                Home
              </Link>
              <span className="text-accent-gold-muted">/</span>
              <Link to="/news" className="transition-colors hover:text-accent-gold">
                News
              </Link>
              <span className="text-accent-gold-muted">/</span>
              <span className="text-text-secondary">{post.categoryLabel}</span>
            </nav>

            <span className="label-caps">{post.categoryLabel}</span>
            <h1 className="mt-4 font-display text-3xl font-light text-accent-cream md:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-sm text-text-muted">
              <time>{post.date}</time>
              <span>·</span>
              <span>{post.author}</span>
            </div>
            <div className="gold-divider mt-8" />
          </div>
        </section>

        <section className="section-padding">
          <div className="page-container max-w-3xl">
            <ScrollReveal>
              <p className="font-display text-xl italic leading-relaxed text-accent-cream md:text-2xl">
                {post.excerpt}
              </p>
            </ScrollReveal>

            <div className="mt-10 space-y-6">
              {post.body.map((paragraph, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <p
                    className={`font-body text-lg leading-relaxed text-text-secondary ${
                      i === 0 ? 'drop-cap' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.2}>
              <div className="gold-divider-wide mt-12 opacity-40" />
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  to="/news"
                  className="font-label text-xs uppercase tracking-[0.15em] text-accent-gold transition-colors hover:text-accent-cream"
                >
                  ← Back to News
                </Link>
                <Link to="/admissions" className="btn-gold">
                  Apply Now
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </article>
    </PageTransition>
  )
}
