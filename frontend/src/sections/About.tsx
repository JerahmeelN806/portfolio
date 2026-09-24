//

import { ArrowUpRight } from "lucide-react";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="w-full bg-[#111113] px-6 py-28 text-center">
      <div className="mx-auto max-w-3xl">
        <h2
          className="text-5xl text-white sm:text-6xl"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
        >
          About <span className="text-cyan-400">Me</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
          {about.bio}
        </p>

        <a
          href={about.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-cyan-400/60 px-7 py-3 text-sm font-bold text-cyan-400 transition-colors hover:bg-cyan-400/10"
        >
          View Resume
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
        {about.highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border-t-2 border-cyan-400 bg-white/[0.03] p-6 text-left"
          >
            <span className="text-3xl">{item.icon}</span>
            <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

