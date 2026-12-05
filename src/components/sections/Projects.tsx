import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { additionalProjects, featuredProjects, type Project } from "@/data/portfolio";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.repositoryUrl && !project.liveUrl) {
    return (
      <span className="text-xs text-zinc-500">Repository / demo links pending verification</span>
    );
  }

  return (
    <div className="flex flex-wrap gap-5">
      {project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#b1b1ff] hover:text-white"
        >
          Repository <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only"> for {project.title}</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#b1b1ff] hover:text-white"
        >
          Live demo <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only"> for {project.title}</span>
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-spacing border-t border-white/[0.06]">
      <div className="container-shell">
        <SectionHeading number="03" title="Projects" />

        <div className="grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="flex min-h-[480px] flex-col rounded-2xl border border-white/[0.09] bg-[#121219] p-6 transition-colors hover:border-white/[0.16] sm:p-8"
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <h3 className="max-w-md text-2xl font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#8585f5]" aria-hidden="true" />
              </div>

              <p className="text-sm leading-7 text-zinc-300 sm:text-base">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {project.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-6 text-zinc-400">
                    <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                    {detail}
                  </li>
                ))}
              </ul>

              {project.metrics && (
                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08]">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="bg-[#0f0f15] px-4 py-3">
                      <dt className="text-xs text-zinc-500">{metric.label}</dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#b1b1ff]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-auto pt-7">
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-white/[0.08] px-2.5 py-1 text-xs text-zinc-400">
                      {technology}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Additional projects
          </h3>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.09] md:grid-cols-2">
            {additionalProjects.map((project) => (
              <article key={project.title} className="bg-[#121219] p-6 sm:p-8">
                <h4 className="text-xl font-semibold text-white">{project.title}</h4>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="text-xs text-zinc-500">{technology}</span>
                  ))}
                </div>
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#b1b1ff]"
                  >
                    Repository <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-5 text-xs text-zinc-600">Repository link pending verification</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
