export default function Footer() {
  return (
    <footer className="bg-black border-t border-green-500/30 text-green-400 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">

        <span>
          © {new Date().getFullYear()} Developer Identity System
        </span>

        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/joydip-banik-partha-36b528318"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-300 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:jbanikp184@gmail.com"
            className="hover:text-green-300 transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  )
}