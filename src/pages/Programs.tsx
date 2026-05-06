import { Link } from 'react-router-dom'

const programs = [
  {
    name: 'Strength Training',
    schedule: '24 classes/week',
    idealFor: 'Lifters building muscle, athletes in the off-season, anyone running a structured program',
    description:
      'Squat racks, deadlift platforms, full dumbbell run (5-120 lbs), cable stations, and plate-loaded machines. Guided barbell classes 3x/week for form check-ins.',
    highlights: [
      '8 squat/power racks',
      'Olympic lifting platforms',
      'Guided Barbell class Mon/Wed/Fri 6 AM',
      'Progressive overload tracking available',
    ],
  },
  {
    name: 'Cardio & HIIT',
    schedule: '18 classes/week',
    idealFor: 'Anyone chasing conditioning, burning fat, or training for endurance events',
    description:
      'Instructor-led intervals mixing rowers, assault bikes, treadmills, and bodyweight stations. Sessions run 45 minutes with structured work-rest ratios.',
    highlights: [
      '45-minute structured sessions',
      'Heart rate zone coaching',
      'Rowers, assault bikes, ski ergs',
      'Beginner and advanced tracks every class',
    ],
  },
  {
    name: 'Group Fitness',
    schedule: '30+ classes/week',
    idealFor: 'People who train harder with others, social exercisers, anyone who needs accountability',
    description:
      'Spin, yoga, boxing, functional circuits, and dance cardio. Every class capped at 20 so instructors can coach, not just lead.',
    highlights: [
      'Capped at 20 per class',
      'Spin, yoga, boxing, circuits',
      'Dedicated studio with sound system',
      'Instructors certified in their discipline',
    ],
  },
  {
    name: 'Personal Training',
    schedule: 'By appointment',
    idealFor: 'New lifters, post-rehab clients, anyone with specific performance goals',
    description:
      'One-on-one sessions with NASM/CSCS-certified trainers. First session includes full movement screening, injury history review, and goal mapping. Programming delivered monthly.',
    highlights: [
      'Movement screening included',
      'Monthly programming updates',
      'In-app workout tracking',
      '30-min and 60-min session options',
    ],
  },
  {
    name: 'Open Gym',
    schedule: 'All operating hours',
    idealFor: 'Self-directed trainers who bring their own program and want quality equipment',
    description:
      'Full facility access during all operating hours. No class reservation required. Bring your own program or use our equipment guides posted at each station.',
    highlights: [
      '17 hours/day weekdays',
      'No reservation needed',
      'Equipment orientation available',
      'Towel service included',
    ],
  },
]

export default function Programs() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">Programs</span>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase mt-3 max-w-2xl leading-[0.95]">
            PICK YOUR PATH. SHOW UP. REPEAT.
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl">
            Five ways to train. All under one roof. Every program staffed by certified coaches who know your name.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          {programs.map((program, idx) => (
            <article
              key={program.name}
              className="neo-brutal-card bg-surface p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-ink/20">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-extrabold uppercase">{program.name}</h2>
                </div>
                <span className="font-mono text-xs bg-yellow px-3 py-1 border border-ink whitespace-nowrap self-start">
                  {program.schedule}
                </span>
              </div>

              <p className="text-muted leading-relaxed mb-4">{program.description}</p>

              <div className="mb-4">
                <span className="font-mono text-xs uppercase text-red font-bold">
                  Ideal for:
                </span>
                <p className="text-sm text-muted mt-1">{program.idealFor}</p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {program.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className="w-2 h-2 bg-red mt-1.5 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-red text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase mb-4">
            NOT SURE WHERE TO START?
          </h2>
          <p className="text-white/90 mb-6">
            Come in for a free class. Try any program. Talk to a trainer. No commitment.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-white text-ink font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            Book a Free Session
          </Link>
        </div>
      </section>
    </>
  )
}
