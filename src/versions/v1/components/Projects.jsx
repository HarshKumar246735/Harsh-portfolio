import ProjectPreview from "@/shared/components/ProjectPreview";
import SectionHeading from "@/versions/v1/components/SectionHeading";
import { PROJECTS } from "@/shared/data/portfolio";

const BUTTON =
  "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm leading-none font-semibold transition duration-300 hover:-translate-y-0.5";

const LABEL = "text-xs leading-normal font-bold tracking-[1.2px] text-[#4f7523] uppercase";

/* Details come first in the HTML, so phones and screen readers get them before
   the preview. On wide screens every second project is mirrored. */
function Project({ project, number, mirrored }) {
  const { title, subtitle, type, text, problem, features, architecture, role, tech, demo, source } =
    project;
  return (
    <article
      className={`grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-9 text-left lg:gap-x-10 xl:gap-x-16 ${
        mirrored ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1fr_1.35fr]"
      }`}
    >
      <div data-build className="min-w-0">
        <p className={LABEL}>
          0{number} <span className="mx-1.5 opacity-40">/</span> {type}
        </p>
        <h3 className="mt-3 text-[30px] leading-[1.1] tracking-[-1.2px] sm:text-[36px]">{title}</h3>
        <p className="mt-1.5 text-[17px] leading-normal text-muted">{subtitle}</p>

        <p className="mt-5 text-[15px] leading-[1.7] text-[#444]">{text}</p>
        <p className="mt-4 border-l-2 border-leaf pl-4 text-[15px] leading-[1.7] text-[#444]">
          <strong className="text-ink">The problem: </strong>
          {problem}
        </p>

        <h4 className={`mt-6 ${LABEL}`}>Key features</h4>
        <ul className="mt-2.5 grid gap-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="relative pl-5 text-[15px] leading-normal text-[#333] before:absolute before:top-[8px] before:left-0 before:size-[7px] before:rounded-full before:bg-leaf"
            >
              {feature}
            </li>
          ))}
        </ul>

        <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-1.5">
          {tech.map((name) => (
            <li
              key={name}
              className="rounded-full border border-black/8 bg-white/65 px-3 py-1.5 text-xs leading-none font-semibold text-[#4f7523]"
            >
              {name}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} border border-transparent bg-lime hover:shadow-[0_12px_28px_rgba(100,140,40,0.25)]`}
            >
              Live Project <span aria-hidden="true">↗</span>
            </a>
          )}
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} border border-black/30 bg-white/15 hover:bg-white/60`}
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div data-build className={`min-w-0 ${mirrored ? "lg:order-first" : ""}`}>
        <ProjectPreview project={project} />
        <div className="mt-6 grid gap-x-8 gap-y-5 sm:px-1 md:grid-cols-[1.7fr_1fr]">
          <div>
            <h4 className={LABEL}>Architecture</h4>
            <ul className="mt-2 grid gap-1.5 text-[13px] leading-normal text-[#555]">
              {architecture.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={LABEL}>My role</h4>
            <p className="mt-2 text-[13px] leading-normal text-[#555]">{role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-[90px] sm:px-[7%] md:min-h-screen md:py-[130px]"
    >
      <SectionHeading number="05">Featured Projects</SectionHeading>

      <p
        data-build
        className="mb-[45px] max-w-[650px] text-left text-base leading-[1.7] text-muted sm:text-lg md:-mt-[45px] md:mb-[70px]"
      >
        A selection of projects where I have applied my frontend, full stack and
        problem-solving skills.
      </p>

      <div className="mx-auto grid w-full max-w-[1360px] gap-[90px] lg:gap-[120px]">
        {PROJECTS.map((project, index) => (
          <Project
            key={project.id}
            project={project}
            number={index + 1}
            mirrored={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
