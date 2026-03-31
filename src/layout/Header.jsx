export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black border-b border-green-500/30 z-50">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between text-green-400">
        <span className="font-semibold tracking-wide">
          Dev Identity System
        </span>

<nav className="flex gap-6 text-sm">
  <a
    href="#about"
    className="hover:text-green-300 transition-colors"
  >
    About
  </a>
  <a
    href="#skills"
    className="hover:text-green-300 transition-colors"
  >
    Skills
  </a>
  <a
    href="#projects"
    className="hover:text-green-300 transition-colors"
  >
    Projects
  </a>
</nav>
      </div>
    </header>
  );
}