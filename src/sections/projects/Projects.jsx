import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Project Title One",
    description:
      "Short description of what this project does, the core problem it solves, and what you built.",
    link: "https://example.com",
  },
  {
    id: 2,
    title: "Project Title Two",
    description:
      "Short description of the second project, its key features, and your implementation.",
    link: "https://example.com",
  },
  {
    id: 3,
    title: "Project Title Three",
    description:
      "Short description of the third project and the main outcome or functionality.",
    link: "https://example.com",
  },
];

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const orderedProjects = projects.map((_, idx) => {
    const offset = (idx - activeIndex + projects.length) % projects.length;
    return { project: projects[idx], offset };
  });

  return (
    <>
      <section
        id="projects"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Projects Carousel"
        className="py-16 focus:outline-none"
      >
        <h2 className="text-center text-4xl font-bold sm:text-5xl">Projects</h2>

        <div className="relative mx-auto mt-12 flex max-w-4xl items-center justify-center">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="z-30 mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white bg-neutral-900/80 text-xl transition hover:bg-neutral-900/80 hover:text-white sm:mr-6"
          >
            &lt;
          </button>

          {/* Depth Stack Wrapper */}
          <div className="relative h-110 w-full max-w-md sm:h-120">
            {orderedProjects
              .slice()
              .reverse()
              .map(({ project, offset }) => {
                const isFront = offset === 0;
                const translateX = offset * 28;
                const scale = Math.max(0.84, 1 - offset * 0.06);
                const opacity = offset > 3 ? 0 : Math.max(0.25, 1 - offset * 0.25);
                const zIndex = 20 - offset;

                return (
                  <article
                    key={project.id}
                    onClick={() => !isFront && setActiveIndex((activeIndex + offset) % projects.length)}
                    style={{
                      transform: `translateX(${translateX}px) scale(${scale})`,
                      opacity,
                      zIndex,
                    }}
                    className={`absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-neutral-900/80 transition-all duration-300 ${
                      isFront ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    {/* Project Image Placeholder */}
                    <div className="h-52 w-full shrink-0 bg-neutral-800 sm:h-56" />

                    {/* Title, Description & Link */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block w-fit border-b border-white pb-0.5 text-sm font-medium hover:opacity-70"
                      >
                        View Project &rarr;
                      </a>
                    </div>
                  </article>
                );
              })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="z-30 ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white bg-neutral-900/80 text-xl transition hover:bg-neutral-900/80 hover:text-white sm:ml-6"
          >
            &gt;
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${project.title}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-neutral-900/80" : "w-2.5 bg-neutral-900/80/25"
              }`}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;