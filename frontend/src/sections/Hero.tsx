import { useEffect, type ComponentProps } from "react";
import { Braces, ArrowRight } from "lucide-react";
import { profile } from "../data/portfolio";

function GitHubLogo(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.258.82-.577 0-.285-.011-1.04-.017-2.04-3.338.726-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.76-1.605-2.665-.304-5.466-1.335-5.466-5.93 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23A11.49 11.49 0 0112 5.4c1.018.005 2.044.138 3.003.404 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.242 2.873.118 3.176.77.84 1.234 1.91 1.234 3.221 0 4.61-2.804 5.625-5.476 5.921.43.372.814 1.102.814 2.222 0 1.606-.015 2.899-.015 3.293 0 .321.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInLogo(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5C4.98 2.12 6.1 1 7.48 1s2.5 1.12 2.5 2.5S8.86 6 7.48 6 4.98 4.88 4.98 3.5zM2 8h5.5v12H2V8zm7.2 0h5.66v1.71h.08c.79-1.49 2.72-3.06 5.59-3.06 5.97 0 7.07 3.94 7.07 9.06V20h-5.52v-7.43c0-1.77-.03-4.05-2.47-4.05-2.47 0-2.85 1.93-2.85 3.92V20H9.2V8z" />
    </svg>
  );
}

function useGoogleFont() {
  useEffect(() => {
    const id = "font-playfair";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap";
    document.head.appendChild(link);
  }, []);
}

const STAR_COUNT = 70;
const STARS = Array.from({ length: STAR_COUNT }).map((_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() * 2 + 1,
  opacity: Math.random() * 0.5 + 0.15,
  delay: Math.random() * 4,
}));

export default function Hero() {
  useGoogleFont();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {STARS.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-cyan-200 motion-reduce:animate-none"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animation: `twinkle 4s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.7; }
        }
      `}</style>

      <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-cyan-400/50">
        <Braces className="h-5 w-5 text-cyan-400" strokeWidth={1.75} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-40 text-center">
        <p className="mb-4 text-lg text-gray-400">Hello, I'm</p>

        <h1
          className="px-4 text-5xl leading-[0.95] text-white sm:px-0 sm:text-7xl md:text-8xl"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
        >
          {profile.firstName}
          <br />
          {profile.lastName}
        </h1>

        <p className="mt-8 text-2xl font-medium text-cyan-400 sm:text-3xl">
          {profile.title}
        </p>

        <div className="mt-10 flex items-center gap-4">
          {/* FIXED: Added <a on the next line */}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-gray-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <GitHubLogo className="h-4 w-4" />
            GitHub
          </a>
          
          {/* FIXED: Added <a on the next line */}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-gray-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <LinkedInLogo className="h-4 w-4" />
            LinkedIn
          </a>
        </div>

        {/* FIXED: Added <a on the next line */}
        <a
          href="#portfolio"
          className="mt-8 flex items-center gap-2 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-bold text-black transition-transform hover:scale-105"
        >
          View My Work
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
