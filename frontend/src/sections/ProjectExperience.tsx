import { useEffect, useRef } from "react";
import "./ProjectExperience.css";

type ProjectExperience = {
  label: string;
  role: string;
  project: string;
  bullets: string[];
};

const projectExperiences: ProjectExperience[] = [
  {
    label: "Project-Based Experience",
    role: "Full-Stack Developer",
    project: "Butta Health",
    bullets: [
      "Contributed to the development of a full-stack health-journaling web application.",
      "Built responsive React interfaces for authentication, dashboards, and health-record workflows.",
      "Worked with REST API integration within a Node.js/Express, Prisma, and PostgreSQL architecture.",
      "Collaborated with other developers to turn the product concept and UI/UX direction into a working web application.",
    ],
  },
  {
    label: "Project-Based Experience",
    role: "Full-Stack Developer",
    project: "SKCare",
    bullets: [
      "Developed a full-stack web application with a responsive React frontend and backend integration.",
      "Built user-facing features and data-driven interfaces using modern web development practices.",
      "Worked with API integration and backend services to connect frontend functionality with application data.",
      "Deployed the completed application for live use and demonstration.",
    ],
  },
  {
    label: "Project-Based Experience",
    role: "Frontend Developer",
    project: "Estatein",
    bullets: [
      "Developed a responsive real-estate web application using React, Vite, Tailwind CSS, and React Router.",
      "Translated UI/UX designs into functional, responsive web interfaces.",
      "Created reusable React components and interactive page features.",
      "Focused on responsive layouts, clean user interfaces, and maintainable frontend code.",
    ],
  },
];

function ExperienceCard({ experience }: { experience: ProjectExperience }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left sm:p-5">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-400">
        {experience.label}
      </p>
      <h3
        className="mt-1 text-xl leading-tight text-white sm:text-2xl"
        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
      >
        {experience.role}
      </h3>
      <p className="mt-1 text-[15px] text-gray-400">{experience.project}</p>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-[1.5] text-gray-400 marker:text-cyan-400 sm:text-[15px]">
        {experience.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

export default function ProjectExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            const card = entry.target as HTMLElement;
            card.classList.add("is-visible");
            card.parentElement
              ?.querySelector<HTMLElement>("[data-experience-dot]")
              ?.classList.add("is-visible");
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.2 },
    );

    const cards = section.querySelectorAll<HTMLElement>("[data-experience-card]");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="w-full overflow-x-clip bg-[#111113] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2
            className="text-5xl text-white sm:text-6xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
          >
            Project <span className="text-cyan-400">Experience</span>
          </h2>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div
            aria-hidden="true"
            data-experience-line
            className="absolute bottom-0 left-2.5 top-0 w-px bg-cyan-400/50 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-[30px] md:space-y-10">
            {projectExperiences.map((experience, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={experience.project}
                  className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-5 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:gap-0"
                >
                  <div
                    aria-hidden="true"
                    className="relative z-10 flex justify-center pt-8 md:col-start-2 md:pt-9"
                  >
                    <span
                      data-experience-dot
                      className="experience-dot h-5 w-5 rounded-full border-4 border-[#111113] bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.45)]"
                    />
                  </div>

                  <div
                    className={`experience-card min-w-0 md:row-start-1 ${
                      isLeft
                        ? "experience-card-left md:col-start-1 md:pr-5"
                        : "experience-card-right md:col-start-3 md:pl-5"
                    }`}
                    data-experience-card
                  >
                    <ExperienceCard experience={experience} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
