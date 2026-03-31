export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-black text-green-400 flex items-center justify-center"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Developer Identity System
        </h1>

        <p className="text-lg text-green-300">
          Cybersecurity • Frontend • Problem Solver
        </p>

        <p className="text-sm text-green-500">
          System status: <span className="text-green-400">ONLINE</span>
        </p>
      </div>
    </section>
  )
}