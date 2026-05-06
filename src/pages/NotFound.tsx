import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-bone">
      <div className="text-center px-4">
        <span className="kicker mb-4 inline-block">404</span>
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase mt-3 mb-4">
          WRONG ROOM.
        </h1>
        <p className="text-muted text-lg mb-8 max-w-md mx-auto">
          This page does not exist. Maybe you were looking for the schedule or a specific program.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-ink text-white font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            Back to Home
          </Link>
          <Link
            to="/schedule"
            className="inline-block px-6 py-3 bg-yellow text-ink font-bold uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
          >
            View Schedule
          </Link>
        </div>
      </div>
    </div>
  )
}
