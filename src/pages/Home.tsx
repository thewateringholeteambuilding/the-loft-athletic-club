import { Link } from 'react-router-dom'

const programs = [
  {
    name: 'Strength Training',
    description:
      'Free weights, machines, and cable systems across 4,000 sq ft of open floor. Squat racks never have a line at 6 AM.',
    time: '24 classes/week',
  },
  {
    name: 'Cardio & HIIT',
    description:
      'Treadmills, rowers, assault bikes, and instructor-led intervals. 45 minutes. No filler.',
    time: '18 classes/week',
  },
  {
    name: 'Group Fitness',
    description:
      'Spin, yoga, boxing, and functional circuits. Capped at 20 per class so you get coached, not ignored.',
    time: '30+ classes/week',
  },
  {
    name: 'Personal Training',
    description:
      'One-on-one programming from certified trainers. First session includes movement screening and goal mapping.',
    time: 'By appointment',
  },
]

const stats = [
  { value: '244', label: 'Google Reviews' },
  { value: '4.6', label: 'Star Rating' },
  { value: '30+', label: 'Classes Weekly' },
  { value: '6', label: 'Certified Trainers' },
]

const testimonials = [
  {
    text: 'Signed up for a month to try it out. That was two years ago. The 5:30 AM crew holds you accountable better than any app.',
    name: 'Marcus T.',
    detail: 'Member since 2024',
  },
  {
    text: 'Clean facility, good equipment, and trainers who actually correct your form instead of just counting reps.',
    name: 'Aisha R.',
    detail: 'Personal training client',
  },
  {
    text: 'The group classes are intense. Capped class size means the instructor knows your name by week two.',
    name: 'Jordan K.',
    detail: 'Group fitness member',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&h=800&fit=crop&q=80"
            alt="Gym floor with weight racks and training equipment"
            width={1400}
            height={800}
            className="w-full h-full object-cover opacity-40"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-36">
          <span className="kicker mb-4">Atlanta, GA</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] mt-4 max-w-3xl">
            YOUR BODY
            <br />
            DOES THE WORK.
            <br />
            <span className="text-red">WE BUILD THE FLOOR.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
            Strength, cardio, and group fitness on Donald Lee Hollowell Pkwy.
            4.6 stars from 244 reviews. Open since 5 AM.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-block px-6 py-3 bg-red text-white font-bold uppercase border-[3px] border-white shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
            >
              Try a Class Free
            </Link>
            <Link
              to="/programs"
              className="inline-block px-6 py-3 bg-transparent text-white font-bold uppercase border-[3px] border-white hover:bg-white/10 transition-all duration-150"
            >
              View Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-yellow border-y-[3px] border-ink">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-ink">
                {stat.value}
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-ink/70 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-3 mb-10">
            PROGRAMS THAT MOVE YOU.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program) => (
              <div
                key={program.name}
                className="neo-brutal-card bg-surface p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-xl uppercase">{program.name}</h3>
                  <span className="font-mono text-xs bg-yellow px-2 py-1 border border-ink whitespace-nowrap">
                    {program.time}
                  </span>
                </div>
                <p className="text-muted leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/programs"
              className="inline-block px-6 py-3 bg-ink text-white font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
            >
              Full Program Details
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 md:py-20 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">Why The Loft</span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-3 mb-10">
            THE GYM THAT RESPECTS YOUR TIME.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-[3px] border-white/30 p-6 hover:border-yellow transition-colors duration-150">
              <h3 className="font-bold text-lg uppercase text-yellow mb-2">
                Capped Classes
              </h3>
              <p className="text-white/70 leading-relaxed">
                20 people max per group class. Instructors learn your name, correct your form, and push your limits.
              </p>
            </div>
            <div className="border-[3px] border-white/30 p-6 hover:border-yellow transition-colors duration-150">
              <h3 className="font-bold text-lg uppercase text-yellow mb-2">
                Open Floor, Always
              </h3>
              <p className="text-white/70 leading-relaxed">
                No waiting for racks at peak hours. The floor plan was designed for traffic flow, not max equipment density.
              </p>
            </div>
            <div className="border-[3px] border-white/30 p-6 hover:border-yellow transition-colors duration-150">
              <h3 className="font-bold text-lg uppercase text-yellow mb-2">
                5 AM to 10 PM
              </h3>
              <p className="text-white/70 leading-relaxed">
                Early risers and night owls both covered. 17 hours a day, Monday through Friday. No short weekday windows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">Members Say</span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-3 mb-10">
            244 REVIEWS. 4.6 STARS.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="neo-brutal-card bg-surface p-6"
              >
                <p className="text-ink leading-relaxed mb-4">"{t.text}"</p>
                <footer className="border-t-[2px] border-ink/20 pt-3 mt-3">
                  <cite className="not-italic font-bold text-sm">{t.name}</cite>
                  <span className="block font-mono text-xs text-muted mt-1">
                    {t.detail}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-16 md:py-20 bg-surface border-y-[3px] border-ink">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <span className="kicker">Find Us</span>
            <h2 className="text-3xl font-extrabold uppercase mt-3 mb-6">
              DONALD LEE HOLLOWELL PKWY.
            </h2>
            <address className="not-italic text-lg leading-relaxed text-muted mb-6">
              1130 Donald Lee Hollowell Pkwy NW
              <br />
              Atlanta, GA 30318
              <br />
              <a href="tel:+14047323975" className="text-red font-bold hover:underline">
                (404) 732-3975
              </a>
            </address>
            <div className="space-y-1 text-sm">
              <p className="flex justify-between max-w-xs">
                <span className="font-bold">Mon-Fri</span>
                <span className="text-muted">5:00 AM - 10:00 PM</span>
              </p>
              <p className="flex justify-between max-w-xs">
                <span className="font-bold">Saturday</span>
                <span className="text-muted">7:00 AM - 8:00 PM</span>
              </p>
              <p className="flex justify-between max-w-xs">
                <span className="font-bold">Sunday</span>
                <span className="text-muted">8:00 AM - 6:00 PM</span>
              </p>
            </div>
          </div>
          <div className="border-[3px] border-ink shadow-card overflow-hidden">
            <iframe
              title="The Loft Athletic Club location on Google Maps"
              src="https://maps.google.com/maps?q=1130+Donald+Lee+Hollowell+Pkwy+NW+Atlanta+GA+30318&output=embed&z=15"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 md:py-20 bg-red text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase mb-4">
            FIRST CLASS IS ON US.
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
            Walk in, try a class, meet the trainers. No contract required. No sales pitch. Just sweat.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-ink font-bold uppercase text-lg border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            Book Your Free Class
          </Link>
        </div>
      </section>
    </>
  )
}
