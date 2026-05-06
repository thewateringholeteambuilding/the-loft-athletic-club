import { Link } from 'react-router-dom'

interface ClassSlot {
  time: string
  name: string
  instructor: string
  type: 'strength' | 'cardio' | 'group' | 'open'
}

const typeColors: Record<string, string> = {
  strength: 'bg-blue text-white',
  cardio: 'bg-red text-white',
  group: 'bg-yellow text-ink',
  open: 'bg-ink/10 text-ink',
}

const schedule: Record<string, ClassSlot[]> = {
  Monday: [
    { time: '5:30 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '6:00 AM', name: 'Guided Barbell', instructor: 'Coach Davis', type: 'strength' },
    { time: '7:00 AM', name: 'HIIT Circuit', instructor: 'Coach Nia', type: 'cardio' },
    { time: '9:00 AM', name: 'Yoga Flow', instructor: 'Maya', type: 'group' },
    { time: '12:00 PM', name: 'Lunch Lift', instructor: 'Coach Davis', type: 'strength' },
    { time: '5:30 PM', name: 'Spin', instructor: 'DJ', type: 'group' },
    { time: '6:30 PM', name: 'Boxing Basics', instructor: 'Coach Marcus', type: 'group' },
    { time: '7:30 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Tuesday: [
    { time: '5:30 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '6:00 AM', name: 'Cardio Intervals', instructor: 'Coach Nia', type: 'cardio' },
    { time: '7:00 AM', name: 'Functional Circuits', instructor: 'Coach Davis', type: 'group' },
    { time: '9:00 AM', name: 'Strength Foundations', instructor: 'Coach Tre', type: 'strength' },
    { time: '12:00 PM', name: 'Express HIIT', instructor: 'Coach Nia', type: 'cardio' },
    { time: '5:30 PM', name: 'Power Lift', instructor: 'Coach Davis', type: 'strength' },
    { time: '6:30 PM', name: 'Yoga Restore', instructor: 'Maya', type: 'group' },
    { time: '7:30 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Wednesday: [
    { time: '5:30 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '6:00 AM', name: 'Guided Barbell', instructor: 'Coach Davis', type: 'strength' },
    { time: '7:00 AM', name: 'HIIT Circuit', instructor: 'Coach Nia', type: 'cardio' },
    { time: '9:00 AM', name: 'Dance Cardio', instructor: 'Keisha', type: 'group' },
    { time: '12:00 PM', name: 'Lunch Lift', instructor: 'Coach Tre', type: 'strength' },
    { time: '5:30 PM', name: 'Boxing', instructor: 'Coach Marcus', type: 'group' },
    { time: '6:30 PM', name: 'Spin', instructor: 'DJ', type: 'group' },
    { time: '7:30 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Thursday: [
    { time: '5:30 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '6:00 AM', name: 'Cardio Intervals', instructor: 'Coach Nia', type: 'cardio' },
    { time: '7:00 AM', name: 'Functional Circuits', instructor: 'Coach Davis', type: 'group' },
    { time: '9:00 AM', name: 'Yoga Flow', instructor: 'Maya', type: 'group' },
    { time: '12:00 PM', name: 'Express HIIT', instructor: 'Coach Nia', type: 'cardio' },
    { time: '5:30 PM', name: 'Power Lift', instructor: 'Coach Tre', type: 'strength' },
    { time: '6:30 PM', name: 'Stretch & Recover', instructor: 'Maya', type: 'group' },
    { time: '7:30 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Friday: [
    { time: '5:30 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '6:00 AM', name: 'Guided Barbell', instructor: 'Coach Davis', type: 'strength' },
    { time: '7:00 AM', name: 'HIIT Finale', instructor: 'Coach Nia', type: 'cardio' },
    { time: '9:00 AM', name: 'Functional Circuits', instructor: 'Coach Tre', type: 'group' },
    { time: '12:00 PM', name: 'Lunch Lift', instructor: 'Coach Davis', type: 'strength' },
    { time: '5:00 PM', name: 'Community WOD', instructor: 'All Coaches', type: 'group' },
    { time: '6:30 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Saturday: [
    { time: '7:00 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '8:00 AM', name: 'Saturday Sweat', instructor: 'Coach Nia', type: 'cardio' },
    { time: '9:30 AM', name: 'Yoga Deep Stretch', instructor: 'Maya', type: 'group' },
    { time: '11:00 AM', name: 'Strength Lab', instructor: 'Coach Davis', type: 'strength' },
    { time: '1:00 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
  Sunday: [
    { time: '8:00 AM', name: 'Open Gym', instructor: '', type: 'open' },
    { time: '9:00 AM', name: 'Yoga Flow', instructor: 'Maya', type: 'group' },
    { time: '10:30 AM', name: 'Recovery Circuit', instructor: 'Coach Tre', type: 'group' },
    { time: '12:00 PM', name: 'Open Gym', instructor: '', type: 'open' },
  ],
}

export default function Schedule() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">Schedule</span>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase mt-3 max-w-2xl leading-[0.95]">
            PLAN YOUR WEEK.
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl">
            30+ classes across 7 days. Open gym hours every morning and evening. Walk-ins welcome for all classes with available spots.
          </p>
          <div className="flex gap-4 mt-6 flex-wrap">
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 bg-blue" /> Strength
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 bg-red" /> Cardio
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 bg-yellow border border-ink" /> Group
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 bg-ink/20" /> Open Gym
            </span>
          </div>
        </div>
      </section>

      {/* Schedule Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          {Object.entries(schedule).map(([day, slots]) => (
            <div key={day}>
              <h2 className="text-xl font-extrabold uppercase mb-4 border-b-[3px] border-ink pb-2">
                {day}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {slots.map((slot, idx) => (
                  <div
                    key={`${day}-${idx}`}
                    className={`p-3 border-[2px] border-ink ${typeColors[slot.type]}`}
                  >
                    <div className="font-mono text-xs font-bold mb-1">
                      {slot.time}
                    </div>
                    <div className="font-bold text-sm uppercase">{slot.name}</div>
                    {slot.instructor && (
                      <div className="text-xs mt-1 opacity-80">{slot.instructor}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-yellow border-y-[3px] border-ink text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase mb-4">
            SPOT AVAILABLE? WALK IN.
          </h2>
          <p className="text-muted mb-6">
            All classes accept walk-ins until capacity. First class free for new visitors.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-ink text-white font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            Reserve a Spot
          </Link>
        </div>
      </section>
    </>
  )
}
