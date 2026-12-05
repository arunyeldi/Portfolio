import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const expertise = [
  "Retrieval-Augmented Generation",
  "Agentic AI",
  "LLM Applications",
  "Backend Engineering",
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[760px] items-center overflow-hidden pt-28 sm:min-h-[820px]">
      <div className="container-shell relative z-10 grid items-center gap-16 py-20 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium tracking-wide text-zinc-300">
              AI ENGINEER · HYDERABAD, INDIA
            </span>
          </div>

          <p className="mb-5 text-sm font-medium tracking-[0.18em] text-zinc-500">
            HELLO, I&apos;M
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
            Arun
            <br />
            <span className="text-[#8585f5]">Yeldi.</span>
          </h1>

          <h2 className="mt-8 max-w-2xl text-xl font-medium leading-relaxed tracking-tight text-zinc-200 sm:text-2xl">
            AI Engineer building production-ready AI systems across RAG,
            Agentic AI, LLM applications, and backend engineering.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
            Working on enterprise AI workflows and source-grounded applications,
            with a focus on retrieval, orchestration, evaluation, and reliable
            backend integration.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#8585f5] px-6 py-3.5 text-sm font-semibold text-[#0b0b0f] transition-all hover:bg-[#a5a5ff]"
            >
              Explore my work <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition-all hover:border-white/35 hover:bg-white/5"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href="https://github.com/arunyeldi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-sm text-zinc-500 transition-colors hover:text-white"
            >
              GitHub ↗
            </a>

            <span className="h-4 w-px bg-white/15" />
            <span className="text-xs text-zinc-500">
              Building with purpose, engineering with precision.
            </span>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative rounded-2xl border border-white/10 bg-[#121219]/80 p-7 shadow-2xl shadow-black/30">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500">
                WHAT I WORK ON
              </span>
              <span className="h-2 w-2 rounded-full bg-[#8585f5]" />
            </div>

            <div className="space-y-0">
              {expertise.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-white/[0.07] py-5 last:border-0"
                >
                  <span className="font-mono text-xs text-[#8585f5]">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-zinc-300">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-[#8585f5]/20 bg-[#8585f5]/[0.07] p-5">
              <p className="text-xs font-medium tracking-wider text-[#a5a5ff]">
                ENGINEERING PHILOSOPHY
              </p>
              <p className="mt-3 text-sm leading-7 text-zinc-300">
                Beyond demos. I care about evaluation, reliability,
                observability, and real-world impact.
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-zinc-600 transition-colors hover:text-white lg:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
