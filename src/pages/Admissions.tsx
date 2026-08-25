import { FormEvent, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PageTransition from '../components/PageTransition'
import ScrollReveal from '../components/ScrollReveal'
import { programs } from '../data/content'

const steps = [
  { number: '01', title: 'Choose Your Program', description: 'Review our offerings and select the program that fits your calling.' },
  { number: '02', title: 'Complete the Application Form', description: 'Fill out the online application with your personal and academic details.' },
  { number: '03', title: 'Submit Required Documents', description: 'Upload transcripts, references, and your personal statement as PDFs.' },
  { number: '04', title: 'Await Admission Decision', description: 'Receive a decision within 14 working days of a complete application.' },
]

const requirements = [
  {
    level: 'Certificate programs',
    detail: 'WASCE or equivalent, or pastoral/ministry referral letter',
  },
  {
    level: 'Diploma programs',
    detail: 'Baccalaureate / HND Level 1 or above',
  },
  {
    level: 'Bachelor programs',
    detail: 'GCE A-Levels / HND or equivalent; Interview required',
  },
  {
    level: 'All applicants',
    detail: '2 references (pastor + academic/professional), personal statement (500–800 words)',
  },
]

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <PageHeader
        title="Begin Your Journey with Theoslogos"
        breadcrumb={[{ label: 'Admissions' }]}
        subtitle="Applications for the 2025–2026 academic year are now open."
      />

      <section className="section-padding">
        <div className="page-container">
          <ScrollReveal>
            <h2 className="label-caps mb-10 text-center">Steps to Apply</h2>
          </ScrollReveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.1}>
                <div className="relative text-center">
                  <span className="font-display text-4xl text-accent-gold/30">{step.number}</span>
                  <h3 className="mt-2 font-display text-lg text-accent-cream">{step.title}</h3>
                  <p className="mt-3 font-body text-sm text-text-secondary">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-secondary">
        <div className="page-container max-w-3xl">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Admissions Requirements</h2>
            <div className="space-y-6">
              {requirements.map((req) => (
                <div key={req.level} className="border-l-2 border-accent-gold pl-6">
                  <h3 className="font-display text-lg text-accent-cream">{req.level}</h3>
                  <p className="mt-2 font-body text-text-secondary">{req.detail}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="page-container max-w-3xl">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Application Form</h2>
            {submitted ? (
              <div className="rounded-sm border border-accent-gold/30 bg-bg-card p-8 text-center">
                <p className="font-display text-2xl text-accent-cream">
                  Application Submitted
                </p>
                <p className="mt-4 font-body text-text-secondary">
                  Thank you for applying to Theoslogos Institute. Our admissions team will review
                  your application and respond within 14 working days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 rounded-sm border border-subtle bg-bg-card p-6 md:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="label-caps mb-2 block">Full Name</label>
                    <input id="fullName" name="fullName" required className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="dob" className="label-caps mb-2 block">Date of Birth</label>
                    <input id="dob" name="dob" type="date" required className="input-field" />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="gender" className="label-caps mb-2 block">Gender</label>
                    <select id="gender" name="gender" required className="input-field">
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="nationality" className="label-caps mb-2 block">Nationality</label>
                    <input id="nationality" name="nationality" required className="input-field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="programme" className="label-caps mb-2 block">Programme Applying For</label>
                  <select id="programme" name="programme" required className="input-field">
                    <option value="">Select a programme</option>
                    {programs.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="education" className="label-caps mb-2 block">Educational Background</label>
                  <textarea id="education" name="education" required rows={3} className="input-field resize-y" />
                </div>
                <div>
                  <label htmlFor="ministry" className="label-caps mb-2 block">Ministry Experience</label>
                  <textarea id="ministry" name="ministry" rows={3} className="input-field resize-y" />
                </div>
                <div>
                  <label htmlFor="statement" className="label-caps mb-2 block">Personal Statement (500–800 words)</label>
                  <textarea id="statement" name="statement" required rows={6} className="input-field resize-y" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ref1" className="label-caps mb-2 block">Reference 1 Details</label>
                    <textarea id="ref1" name="ref1" required rows={3} placeholder="Name, role, email, phone" className="input-field resize-y" />
                  </div>
                  <div>
                    <label htmlFor="ref2" className="label-caps mb-2 block">Reference 2 Details</label>
                    <textarea id="ref2" name="ref2" required rows={3} placeholder="Name, role, email, phone" className="input-field resize-y" />
                  </div>
                </div>
                <div>
                  <label htmlFor="documents" className="label-caps mb-2 block">Upload Documents (PDF)</label>
                  <input id="documents" name="documents" type="file" accept=".pdf" multiple className="input-field file:mr-4 file:rounded-sm file:border-0 file:bg-accent-gold file:px-4 file:py-2 file:font-label file:text-xs file:uppercase file:text-bg-primary" />
                </div>
                <button type="submit" className="btn-gold w-full sm:w-auto">
                  Submit Application
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-bg-secondary">
        <div className="page-container max-w-3xl">
          <ScrollReveal>
            <h2 className="label-caps mb-8">Fees and Financial Aid</h2>
            <ul className="space-y-4 font-body text-text-secondary">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                Merit Scholarships available for top applicants (up to 50% tuition reduction)
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                Ministry Grants available for serving pastors and missionaries
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                Installment payment plans accepted
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                Contact:{' '}
                <a href="mailto:finance@theoslogos.org" className="text-accent-gold hover:text-accent-cream">
                  finance@theoslogos.org
                </a>
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  )
}
