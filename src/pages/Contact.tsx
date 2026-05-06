import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    // Honeypot check
    if (formData.get('company_website')) {
      setSubmitted(true)
      return
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      if (response.ok) {
        setSubmitted(true)
        form.reset()
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">Contact</span>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase mt-3 max-w-2xl leading-[0.95]">
            WALK IN. OR REACH OUT FIRST.
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl">
            Questions about membership, class schedule, or personal training? Drop a message or call. We respond within one business day.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="neo-brutal-card bg-surface p-6 md:p-8">
            <h2 className="text-xl font-extrabold uppercase mb-6">SEND US A MESSAGE</h2>

            <div role="status" aria-live="polite">
              {submitted && (
                <div className="mb-6 p-4 bg-green-100 border-[3px] border-green-700 text-green-800 font-bold">
                  Message sent. We will get back to you within one business day.
                </div>
              )}
              {error && (
                <div className="mb-6 p-4 bg-red/10 border-[3px] border-red text-red font-bold">
                  Something went wrong. Call us at (404) 732-3975 instead.
                </div>
              )}
            </div>

            {!submitted && (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* DEPLOY STEP: replace YOUR_ACCESS_KEY with real Web3Forms key */}
                <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY" />
                <input type="hidden" name="subject" value="New inquiry from The Loft website" />

                {/* Honeypot */}
                <input
                  type="text"
                  name="company_website"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label htmlFor="name" className="block font-bold text-sm uppercase mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border-[3px] border-ink bg-bone focus:outline-none focus:border-red transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-bold text-sm uppercase mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border-[3px] border-ink bg-bone focus:outline-none focus:border-red transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-bold text-sm uppercase mb-1">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border-[3px] border-ink bg-bone focus:outline-none focus:border-red transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block font-bold text-sm uppercase mb-1">
                    I'm interested in
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    required
                    className="w-full px-4 py-3 border-[3px] border-ink bg-bone focus:outline-none focus:border-red transition-colors duration-150"
                  >
                    <option value="">Select one</option>
                    <option value="membership">Membership info</option>
                    <option value="free-class">Free trial class</option>
                    <option value="personal-training">Personal training</option>
                    <option value="group-fitness">Group fitness</option>
                    <option value="tour">Facility tour</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-bold text-sm uppercase mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 border-[3px] border-ink bg-bone focus:outline-none focus:border-red transition-colors duration-150 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-red text-white font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="space-y-8">
            <div>
              <h3 className="font-bold uppercase text-lg mb-3">Visit</h3>
              <address className="not-italic text-muted leading-relaxed">
                1130 Donald Lee Hollowell Pkwy NW
                <br />
                Atlanta, GA 30318
              </address>
              <p className="mt-3">
                <a
                  href="tel:+14047323975"
                  className="text-red font-bold text-lg hover:underline"
                >
                  (404) 732-3975
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-bold uppercase text-lg mb-3">Hours</h3>
              <div className="space-y-1 text-sm text-muted">
                <p className="flex justify-between max-w-xs">
                  <span className="font-bold text-ink">Mon-Fri</span>
                  <span>5:00 AM - 10:00 PM</span>
                </p>
                <p className="flex justify-between max-w-xs">
                  <span className="font-bold text-ink">Saturday</span>
                  <span>7:00 AM - 8:00 PM</span>
                </p>
                <p className="flex justify-between max-w-xs">
                  <span className="font-bold text-ink">Sunday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </p>
              </div>
            </div>

            <div className="border-[3px] border-ink shadow-card overflow-hidden">
              <iframe
                title="The Loft Athletic Club location on Google Maps"
                src="https://maps.google.com/maps?q=1130+Donald+Lee+Hollowell+Pkwy+NW+Atlanta+GA+30318&output=embed&z=15"
                width="100%"
                height="250"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-yellow border-[3px] border-ink p-5">
              <h3 className="font-bold uppercase text-sm mb-2">First time?</h3>
              <p className="text-sm text-muted">
                Walk in anytime during operating hours. No appointment needed for your first visit. We will show you the floor, introduce the trainers on duty, and get you into a class if one's running.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
