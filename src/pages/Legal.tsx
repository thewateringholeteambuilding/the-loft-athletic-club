import { Link } from 'react-router-dom'

export default function Legal() {
  return (
    <div className="min-h-screen bg-bone pt-12 pb-20">
      <div className="max-w-3xl mx-auto px-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase text-red hover:underline mb-8"
        >
          &larr; Back to Home
        </Link>

        <h1 className="text-3xl font-extrabold uppercase mb-8">Privacy & Terms</h1>

        <section className="mb-12">
          <h2 className="text-xl font-bold uppercase mb-4 border-b-[3px] border-ink pb-2">
            Privacy Policy
          </h2>
          <div className="space-y-4 text-muted leading-relaxed text-sm">
            <p>
              The Loft Athletic Club ("we," "us") respects your privacy. This policy explains how we collect, use, and protect your personal information when you visit our website or submit inquiries.
            </p>
            <h3 className="font-bold text-ink text-base">Information We Collect</h3>
            <p>
              When you fill out our contact form, we collect your name, email address, phone number (if provided), and message content. We also collect anonymized analytics data through Google Analytics 4 with your consent.
            </p>
            <h3 className="font-bold text-ink text-base">How We Use Your Information</h3>
            <p>
              We use your contact information solely to respond to your inquiry. Analytics data helps us understand which pages are visited and improve the website experience. We do not sell, rent, or share your personal information with third parties for marketing purposes.
            </p>
            <h3 className="font-bold text-ink text-base">Cookies</h3>
            <p>
              This site uses cookies for analytics (Google Analytics 4) only with your explicit consent. You may decline cookies and still use the site fully. Your preference is stored locally and can be changed by clearing your browser data.
            </p>
            <h3 className="font-bold text-ink text-base">Your Rights</h3>
            <p>
              You may request access to, correction of, or deletion of your personal data at any time by contacting us at (404) 732-3975 or via the contact form.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold uppercase mb-4 border-b-[3px] border-ink pb-2">
            Terms of Use
          </h2>
          <div className="space-y-4 text-muted leading-relaxed text-sm">
            <p>
              By using this website, you agree to these terms. This site is provided by The Loft Athletic Club for informational purposes about our facility, programs, and services.
            </p>
            <h3 className="font-bold text-ink text-base">Accuracy</h3>
            <p>
              We make reasonable efforts to keep information on this site current, including class schedules, hours, and program descriptions. However, schedules and availability may change. Contact us directly to confirm current offerings.
            </p>
            <h3 className="font-bold text-ink text-base">Liability</h3>
            <p>
              This website does not constitute medical advice. Consult your physician before beginning any exercise program. The Loft Athletic Club is not liable for injuries sustained during use of our facilities.
            </p>
            <h3 className="font-bold text-ink text-base">Contact</h3>
            <p>
              For questions about these terms, contact The Loft Athletic Club at 1130 Donald Lee Hollowell Pkwy NW, Atlanta, GA 30318, or call (404) 732-3975.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
