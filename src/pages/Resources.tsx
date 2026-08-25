import { FormEvent, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { articles, lectureSeries, recommendedBooks } from '../data/content'

export default function Resources() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <PageTransition>
      <PageHeader
        title="Theological Resources"
        breadcrumb={[{ label: 'Resources' }]}
        subtitle="Articles, lectures, and reading recommendations from Theoslogos faculty and scholars."
      />

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Featured Articles</h2>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {articles.map((article, i) => (
              <ScrollReveal key={article.title} delay={i * 0.1}>
                <article className="card-hover flex h-full flex-col rounded-sm border border-subtle border-t-2 border-t-accent-gold bg-bg-card p-6">
                  <h3 className="font-display text-xl italic text-accent-cream">{article.title}</h3>
                  <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-text-secondary">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 font-label text-xs uppercase tracking-[0.1em] text-accent-gold">
                    {article.author}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-secondary">
        <div className="page-container">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Lecture Series</h2>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {lectureSeries.map((series, i) => (
              <ScrollReveal key={series.title} delay={i * 0.08}>
                <div className="card-hover rounded-sm border border-subtle bg-bg-card p-6">
                  <span className="font-label text-[0.65rem] uppercase tracking-[0.15em] text-accent-gold">
                    {series.parts}-Part Series
                  </span>
                  <h3 className="mt-3 font-display text-xl text-accent-cream">{series.title}</h3>
                  <p className="mt-3 font-body text-sm text-text-secondary">{series.description}</p>
                  <button
                    type="button"
                    className="mt-4 font-label text-xs uppercase tracking-[0.15em] text-accent-gold transition-colors hover:text-accent-cream"
                  >
                    Access Series
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Recommended Reading</h2>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedBooks.map((book, i) => (
              <ScrollReveal key={book.title} delay={i * 0.05}>
                <div className="flex items-start gap-4 rounded-sm border border-subtle bg-bg-card p-5">
                  <div className="flex h-12 w-10 shrink-0 items-center justify-center border border-accent-gold/30 bg-bg-secondary">
                    <span className="font-display text-lg text-accent-gold">&#10003;</span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg italic text-accent-cream">{book.title}</h3>
                    <p className="mt-1 font-body text-sm text-text-muted">{book.author}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-secondary">
        <div className="page-container max-w-xl">
          <ScrollReveal>
            <div className="rounded-sm border border-subtle bg-bg-card p-8 text-center md:p-12">
              <h2 className="font-display text-2xl italic text-accent-cream md:text-3xl">
                The Logos Letter
              </h2>
              <p className="mt-4 font-body text-text-secondary">
                Monthly theological reflections, faculty essays, and institute news.
              </p>
              {subscribed ? (
                <p className="mt-6 font-body text-accent-gold">
                  Thank you for subscribing. Watch your inbox for the next issue.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field flex-1"
                  />
                  <button type="submit" className="btn-gold shrink-0">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  )
}
