export default function Projects() {
  return (
    <section 
    id="projects"
    className="py-20 bg-black text-green-300 border-t border-green-500/40">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-green-400 mb-10">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Project Card */}
          <div className="border border-green-500/30 p-6 rounded-lg space-y-4">
            <h3 className="text-xl font-semibold text-green-400">
              Secure Portfolio Website
            </h3>

            <p className="text-sm">
              A cybersecurity-focused developer portfolio demonstrating
              clean frontend architecture, security-aware practices,
              and modern UI design.
            </p>

            <ul className="list-disc list-inside text-sm space-y-1">
              <li>React + Vite + Tailwind CSS</li>
              <li>Modular component-based architecture</li>
              <li>Security-focused UI principles</li>
              <li>Performance and readability optimized</li>
            </ul>

            <div className="flex gap-4 text-sm pt-2">
              <span className="text-green-500">GitHub → Coming soon</span>
              <span className="text-green-500">Live Demo → Coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
