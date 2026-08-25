import { FormEvent, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'

const subjects = [
  'Admissions Enquiry',
  'Program Information',
  'Partnership',
  'General',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <PageHeader
        title="Get in Touch"
        breadcrumb={[{ label: 'Contact' }]}
        subtitle="We welcome your questions about programs, admissions, partnerships, and campus visits."
      />

      <section className="section-padding">
        <div className="page-container">
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <h2 className="label-caps mb-6">Send a Message</h2>
              {submitted ? (
                <div className="rounded-sm border border-accent-gold/30 bg-bg-card p-8">
                  <p className="font-display text-xl text-accent-cream">
                    Thank you for reaching out.
                  </p>
                  <p className="mt-3 font-body text-text-secondary">
                    A member of our admissions team will respond within two business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="label-caps mb-2 block">
                      Full Name
                    </label>
                    <input id="name" name="name" required className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="email" className="label-caps mb-2 block">
                      Email Address
                    </label>
                    <input id="email" name="email" type="email" required className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="label-caps mb-2 block">
                      Phone Number
                    </label>
                    <input id="phone" name="phone" type="tel" className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="label-caps mb-2 block">
                      Subject
                    </label>
                    <select id="subject" name="subject" required className="input-field">
                      {subjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="label-caps mb-2 block">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="input-field resize-y"
                    />
                  </div>
                  <button type="submit" className="btn-gold w-full sm:w-auto">
                    Submit
                  </button>
                </form>
              )}
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <h2 className="label-caps mb-6">Contact Details</h2>
              <div className="space-y-6 rounded-sm border border-subtle bg-bg-card p-8">
                <div>
                  <p className="label-caps mb-2">Address</p>
                  <p className="font-body text-text-secondary">
                    17 Seminary Road, Bastos, Yaoundé, Cameroon
                  </p>
                </div>
                <div>
                  <p className="label-caps mb-2">Phone</p>
                  <a
                    href="tel:+237650000000"
                    className="font-body text-text-secondary hover:text-accent-gold"
                  >
                    +237 650 000 000
                  </a>
                </div>
                <div>
                  <p className="label-caps mb-2">Email</p>
                  <a
                    href="mailto:admissions@theoslogos.org"
                    className="font-body text-text-secondary hover:text-accent-gold"
                  >
                    admissions@theoslogos.org
                  </a>
                </div>
                <div>
                  <p className="label-caps mb-2">Office Hours</p>
                  <p className="font-body text-text-secondary">Mon–Fri: 8:00 AM – 5:00 PM</p>
                </div>
                <div>
                  <p className="label-caps mb-2">Campus Locations</p>
                  <p className="font-body text-text-secondary">
                    Yaoundé (Main) · Douala · Buea
                  </p>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-sm border border-subtle">
                <iframe
                  title="Theoslogos Institute location map"
                  src="https://maps.google.com/maps?q=Yaound%C3%A9,+Cameroon&output=embed"
                  className="h-64 w-full border-0 grayscale contrast-125 invert"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
