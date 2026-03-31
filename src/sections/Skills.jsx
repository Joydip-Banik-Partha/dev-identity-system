export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-black text-green-300 border-t border-green-500/40"
    >
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <h2 className="text-3xl font-bold text-green-400">
          Skills
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 leading-relaxed">
          <li>HTML, CSS, JavaScript (ES6+)</li>
          <li>React, Vite</li>
          <li>Tailwind CSS</li>
          <li>Git & GitHub</li>
          <li>Web Security Basics (XSS, input validation)</li>
          <li>Performance & accessibility awareness</li>
        </ul>
      </div>
    </section>
  )
}