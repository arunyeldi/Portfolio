import SectionHeading from "@/components/SectionHeading";

const bullets = [
  "Contribute to an enterprise healthcare AI platform.",
  "Work on an eight-agent orchestration system for user-story generation, test generation, ambiguity analysis, and Jira-related automation.",
  "Use Python, AutoGen, and FastAPI in agentic workflows and service integration.",
  "Implement SHA-256-based deduplication in an automation workflow.",
  "Work with Azure telemetry and observability, including OpenTelemetry and Azure Service Bus, plus monitoring workflows involving Power BI.",
  "Contribute to RAG document preprocessing, chunking, retrieval, and context grounding.",
];

export default function Experience() {
  return (
    <section id="experience" className="section-spacing border-t border-white/[0.06]">
      <div className="container-shell">
        <SectionHeading number="02" title="Experience" />

        <article className="grid gap-8 border-t border-white/[0.09] pt-8 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#8585f5]">
              July 2025 — Present
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              AI Engineer
            </h3>
            <p className="mt-2 text-base text-zinc-400">
              Capgemini · Hyderabad, India
            </p>
          </div>

          <ul className="space-y-4">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-sm leading-7 text-zinc-300 sm:text-base">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8585f5]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
