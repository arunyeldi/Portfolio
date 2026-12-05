import SectionHeading from "@/components/SectionHeading";

const focusAreas = [
  {
    title: "Retrieval systems",
    text: "Document preprocessing, chunking, hybrid search, vector retrieval, and source-grounded responses.",
  },
  {
    title: "Agentic workflows",
    text: "Multi-agent orchestration, tool calling, service integration, workflow automation, and guardrails.",
  },
  {
    title: "Production engineering",
    text: "FastAPI services, evaluation, structured logging, observability, API testing, and configuration reliability.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-spacing border-t border-white/[0.06]">
      <div className="container-shell">
        <SectionHeading
          number="01"
          title="About"
          description="I work across the AI engineering stack, from data preparation and retrieval to orchestration, backend services, evaluation, observability, and deployment."
        />

        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <p className="max-w-md text-base leading-8 text-zinc-400">
            My approach is to build systems that are specific, reliable, and
            useful beyond a demonstration. I care about grounding model
            outputs, measuring quality, and making complex workflows maintainable.
          </p>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.09] sm:grid-cols-3">
            {focusAreas.map((area, index) => (
              <article key={area.title} className="bg-[#121219] p-6 sm:min-h-64">
                <p className="mb-8 font-mono text-xs text-[#8585f5]">
                  0{index + 1}
                </p>
                <h3 className="text-base font-semibold text-zinc-100">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
