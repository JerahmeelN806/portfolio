import { skills } from "../data/portfolio";

type MarqueeRowProps = {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
};

function MarqueeRow({ items, direction = "left", speed = 30 }: MarqueeRowProps) {
  // Duplicate the list so the loop is seamless — as the first copy
  // scrolls fully offscreen, the second copy is right behind it.
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <div
        className="flex shrink-0 items-center gap-6 pr-6"
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
        }}
      >
        {doubled.map((skill, i) => (
          <span
            key={i}
            className="flex items-center gap-6 text-4xl font-extrabold uppercase text-white sm:text-5xl"
          >
            {skill}
            <span className="text-cyan-400">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="w-full overflow-hidden bg-black py-28">
      <div className="px-6 text-center">
        <h2
          className="text-5xl text-white sm:text-6xl"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
        >
          My <span className="text-cyan-400">Skills</span>
        </h2>
        <p className="mt-4 text-gray-400">
          Technologies and tools I work with every day
        </p>
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="marquee-"] { animation: none !important; }
        }
      `}</style>

      <div className="mt-16 flex flex-col gap-6">
        <MarqueeRow items={skills} direction="left" speed={28} />
        <MarqueeRow items={skills} direction="right" speed={28} />
      </div>
    </section>
  );
}
