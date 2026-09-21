import { useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      {/* Desktop / tablet pill nav */}
      <nav className="hidden items-center gap-8 rounded-full border border-white/10 bg-black/40 px-8 py-3 backdrop-blur-md sm:flex">
        <a href="#home" className="font-bold tracking-wide text-cyan-400">
          WEBSY
        </a>
        {NAV_LINKS.map((link) => (
          <a //  Fixed here
            key={link.href}
            href={link.href}
            className="text-sm text-gray-300 transition-colors hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile nav */}
      <div className="flex w-full items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-md sm:hidden">
        <a href="#home" className="font-bold tracking-wide text-cyan-400">
          WEBSY
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-8 w-8 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`h-0.5 w-5 bg-gray-200 transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-gray-200 transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-gray-200 transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="absolute left-4 right-4 top-[calc(100%+0.5rem)] flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/80 p-3 backdrop-blur-md sm:hidden">
          {NAV_LINKS.map((link) => (
            <a //  Fixed here too
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
