export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-black text-green-300 border-t border-green-500/40"
    >
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        <h2 className="text-3xl font-bold text-green-400">
          About Me
        </h2>

        <p className="leading-relaxed">
          I am a cybersecurity-focused frontend developer who builds secure,
          performant, and user-focused web systems. My work combines clean
          interface engineering with a strong security mindset.
        </p>

        <p className="leading-relaxed">
          I focus on real-world problem solving, modern tooling, and building
          systems that are scalable, maintainable, and resilient by design.
        </p>
      </div>
    </section>
  )
}