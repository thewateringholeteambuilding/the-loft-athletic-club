import { Link } from 'react-router-dom'

const features = [
  { name: 'Open Floor Plan', detail: '4,000 sq ft of training space with natural light and high ceilings' },
  { name: 'Equipment', detail: 'Rogue racks, Concept2 rowers, Assault bikes, full dumbbell run to 120 lbs' },
  { name: 'Locker Rooms', detail: 'Private showers, day-use lockers, towel service included with membership' },
  { name: 'Recovery Zone', detail: 'Foam rolling area, stretch mats, and massage gun stations' },
  { name: 'Sound System', detail: 'Dedicated audio zones so the weight floor and yoga studio coexist' },
  { name: 'Parking', detail: 'Free lot parking directly outside the entrance' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">About</span>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase mt-3 max-w-2xl leading-[0.95]">
            BUILT FOR PEOPLE WHO ACTUALLY TRAIN.
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
            The Loft Athletic Club sits on Donald Lee Hollowell Pkwy in Atlanta's Westside. We opened because the neighborhood needed a gym that prioritizes floor space over franchise branding.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="kicker">Our Story</span>
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase mt-3 mb-6">
              NO FRANCHISE. NO FILLER.
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                We started with a simple observation: most gyms in this part of Atlanta were either warehouse boxes with no programming or franchise studios with more marketing than equipment.
              </p>
              <p>
                The Loft splits the difference. Open floor with serious equipment. Certified trainers who stay because we pay them right. Classes capped at 20 so coaching actually happens.
              </p>
              <p>
                Four years in, 244 reviews on Google, and a 5:30 AM crew that shows up rain or shine. That consistency is the only metric that matters.
              </p>
            </div>
          </div>
          <div className="border-[3px] border-ink shadow-card overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1570829460005-c840387bb1ca?w=700&h=500&fit=crop&q=80"
              alt="Open gym floor with squat racks and free weight area"
              width={700}
              height={500}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-yellow border-y-[3px] border-ink">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker bg-ink text-white">Values</span>
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase mt-3 mb-8">
            WHAT WE STAND ON.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface border-[3px] border-ink p-6 shadow-card">
              <h3 className="font-bold text-lg uppercase mb-2">Floor Space First</h3>
              <p className="text-muted text-sm leading-relaxed">
                We measure success by how much room you have to move, not how many machines we can fit. Every equipment purchase starts with "does this make the floor better?"
              </p>
            </div>
            <div className="bg-surface border-[3px] border-ink p-6 shadow-card">
              <h3 className="font-bold text-lg uppercase mb-2">Coach, Don't Count</h3>
              <p className="text-muted text-sm leading-relaxed">
                Our trainers correct form, modify movements, and push limits. They're certified (NASM, CSCS) and they stay because we invest in continuing education.
              </p>
            </div>
            <div className="bg-surface border-[3px] border-ink p-6 shadow-card">
              <h3 className="font-bold text-lg uppercase mb-2">Neighborhood Gym</h3>
              <p className="text-muted text-sm leading-relaxed">
                We sponsor local teams, host community workout events, and keep membership accessible. The Westside needs this space. We keep it running for the Westside.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <span className="kicker">The Space</span>
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase mt-3 mb-8">
            FACILITY FEATURES.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.name}
                className="border-[3px] border-ink p-5 bg-surface hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-card transition-all duration-150"
              >
                <h3 className="font-bold uppercase text-sm mb-1">{f.name}</h3>
                <p className="text-muted text-sm">{f.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-ink text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase mb-4">
            COME SEE THE FLOOR.
          </h2>
          <p className="text-white/70 mb-6">
            Walk-ins welcome. Tours take 10 minutes. No sales pitch.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-red text-white font-bold uppercase border-[3px] border-white shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            Schedule a Tour
          </Link>
        </div>
      </section>
    </>
  )
}
