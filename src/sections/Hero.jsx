export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-black text-green-400 flex items-center justify-center"
    >
      <div className="text-center space-y-6 max-w-2xl px-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Developer Identity System
        </h1>

        <p className="text-lg text-green-300">
          Cybersecurity • Frontend • Problem Solver
        </p>

        <p className="text-sm text-green-500">
          Subtle by design. Intelligent by behavior.
        </p>

        <a
          href="#dashboard"
          className="inline-block mt-4 px-6 py-3 text-sm font-medium
                     border border-green-500/40 rounded-md
                     text-green-400 hover:bg-green-900/30
                     transition-colors"
        >
          View System
        </a>
      </div>
    </section>
  )
}