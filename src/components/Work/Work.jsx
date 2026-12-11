import { useEffect, useRef, useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (selectedProject && !dialog.current.open) dialog.current.showModal();
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="py-14 md:py-20 lg:py-24 px-[7vw] lg:px-portfolio font-sans relative"
    >
      {/* Section Title */}
      <div data-reveal className="text-center mb-16">
        <h2 className="section-title text-3xl sm:text-4xl font-bold text-[#f0f5ff]">PROJECTS</h2>
        <p className="text-[#a9b9d0] mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 min-[640px]:grid-cols-2 xl:grid-cols-3 xl:gap-8">
        {projects.map((project, index) => (
          <article
            key={project.id}
            data-reveal
            style={{ "--motion-delay": (index % 3) * 65 + "ms" }}
            className="project-glass relative min-w-0 rounded-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-2"
          >
            <div className="p-4">
              <img
                src={project.image}
                loading="lazy"
                decoding="async"
                alt={project.title}
                className="aspect-[16/10] w-full rounded-xl object-cover object-top"
              />
            </div>
            <div className="px-4 pb-4 sm:px-6 sm:pb-6">
              <h3 className="mb-2 break-words text-xl font-bold text-[#f0f5ff] sm:text-2xl">
                {project.title}
              </h3>
              <p className="text-[#a9b9d0] mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[var(--portfolio-raised)] text-xs font-semibold text-[#7dd3fc] rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="absolute inset-0 rounded-2xl"
              aria-label={`View ${project.title} details`}
              onClick={() => setSelectedProject(project)}
            />
          </article>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <dialog
          ref={dialog}
          aria-labelledby="project-dialog-title"
          onClose={() => setSelectedProject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="project-dialog motion-modal m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-xl bg-[var(--portfolio-surface)] text-[#f0f5ff] shadow-2xl backdrop:bg-black/90 sm:max-h-[calc(100dvh-2rem)]"
        >
            <div className="sticky top-0 z-10 flex justify-end bg-[var(--portfolio-surface)] px-3 py-1">
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => dialog.current.close()}
                className="grid h-11 w-11 place-items-center rounded-md text-3xl font-bold hover:text-[#7dd3fc]"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-[var(--portfolio-surface)] px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[50dvh] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="p-4 sm:p-6 lg:p-8">
                <h3 id="project-dialog-title" className="mb-4 break-words text-xl font-bold lg:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mb-6 text-sm text-[#a9b9d0] lg:text-base">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[var(--portfolio-raised)] text-xs font-semibold text-[#7dd3fc] rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid min-h-11 place-items-center rounded-xl bg-[var(--portfolio-raised)] px-2 text-center text-sm font-semibold text-[#a9b9d0] hover:bg-[#355873] lg:text-xl"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-primary grid min-h-11 place-items-center rounded-xl px-2 text-center text-sm font-semibold lg:text-xl"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
        </dialog>
      )}
    </section>
  );
};

export default Work;
