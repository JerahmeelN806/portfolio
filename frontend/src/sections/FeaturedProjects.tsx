import { useEffect, useRef, useState } from "react";
import "./FeaturedProjects.css";

type Project = {
  title: string;
  description?: string;
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  size: "narrow" | "wide";
};

const projectImages = import.meta.glob("../assets/projects/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const projects: Project[] = [
  {
    title: "Butta Health",
    description: "Health-journaling web application",
    image: "butta-health.png",
    liveUrl: "https://butta-health.vercel.app/",
    repoUrl: "",
    size: "narrow",
  },
  {
    title: "SKCare",
    description: "Natural-skincare e-commerce web application",
    image: "skcare.png",
    liveUrl: "https://skincare-system-vhbu.vercel.app/",
    repoUrl: "",
    size: "wide",
  },
  {
    title: "Estatein",
    description: "Responsive real-estate web application",
    image: "estatein.png",
    liveUrl: "https://estatein-real-estate-9neq.vercel.app/",
    repoUrl: "",
    size: "narrow",
  },
  {
    title: "More on GitHub",
    liveUrl: "https://github.com/JerahmeelN806",
    size: "wide",
  },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="featured-project-github-icon">
      <path
        fill="currentColor"
        d="M12 0C5.373 0 0 5.372 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.258.82-.577 0-.285-.011-1.04-.017-2.04-3.338.726-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.76-1.605-2.665-.304-5.466-1.335-5.466-5.93 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23A11.49 11.49 0 0112 5.4c1.018.005 2.044.138 3.003.404 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.242 2.873.118 3.176.77.84 1.234 1.91 1.234 3.221 0 4.61-2.804 5.625-5.476 5.921.43.372.814 1.102.814 2.222 0 1.606-.015 2.899-.015 3.293 0 .321.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.628-5.373-12-12-12z"
      />
    </svg>
  );
}

function ProjectTile({ project, index }: { project: Project; index: number }) {
  const imageUrl = project.image ? projectImages[`../assets/projects/${project.image}`] : undefined;
  const [hasImage, setHasImage] = useState(Boolean(imageUrl));
  const isGitHubTile = project.title === "More on GitHub";

  return (
    <article
      data-project-tile
      className={`featured-project-card featured-project-${project.size} featured-project-delay-${index}`}
    >
      {hasImage ? (
        <img
          src={imageUrl}
          alt={`Screenshot of the ${project.title} app`}
          width="1918"
          height="952"
          loading="lazy"
          decoding="async"
          className="featured-project-image"
          onError={() => setHasImage(false)}
        />
      ) : (
        <div className="featured-project-placeholder" aria-hidden="true">
          {isGitHubTile && <GitHubIcon />}
        </div>
      )}
      <div className="featured-project-overlay" aria-hidden="true" />

      <div className="featured-project-content">
        <h3>{project.title}</h3>
        {project.description && <p>{project.description}</p>}
        {isGitHubTile ? (
          <a
            className="featured-project-stretched-link"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">View more projects on GitHub</span>
          </a>
        ) : (
          <div className="featured-project-actions">
            {project.liveUrl && (
              <a
                className="featured-project-button"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live site
              </a>
            )}
            {project.repoUrl && (
              <a
                className="featured-project-button"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    const tiles = section.querySelectorAll<HTMLElement>("[data-project-tile]");
    tiles.forEach((tile) => observer.observe(tile));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="featured-projects-section">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2
            className="text-5xl text-white sm:text-6xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
          >
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="mt-4 text-gray-400">A selection of work I'm proud of</p>
        </div>

        <div className="featured-project-grid mt-16">
          {projects.map((project, index) => (
            <ProjectTile key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
