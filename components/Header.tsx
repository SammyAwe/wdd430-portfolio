
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/about#skills" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-400/20 bg-[#030907]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="text-3xl font-bold text-emerald-400 transition group-hover:scale-110">
            {"</>"}
          </span>

          <span>
            <span className="block text-lg font-bold tracking-wide text-white">
              Samuel Awe
            </span>
            <span className="block text-xs tracking-widest text-emerald-400">
              SOFTWARE ENGINEER
            </span>
          </span>
        </Link>

        {/* Navigation */}
        <ul className="flex flex-wrap items-center justify-end gap-3 sm:gap-6">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="relative text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-emerald-400 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Availability indicator */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-2 lg:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-medium text-emerald-300">
            Building & Learning
          </span>
        </div>
      </nav>
    </header>
  );
}
