import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-spacing border-t border-white/[0.06]"
    >
      <div className="container-shell">
        <SectionHeading number="05" title="Contact" />

        <div className="flex flex-col gap-10 border-y border-white/[0.09] py-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Let&apos;s build useful AI systems.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
              Open to conversations with engineering leaders, recruiters,
              founders, and teams working on practical AI products.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <a
              href="https://github.com/arunyeldi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-base font-medium text-[#b1b1ff] hover:text-white"
            >
              GitHub <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">profile</span>
            </a>
            <p className="text-sm text-zinc-600">
              http://linkedin.com/in/arunyeldi
            </p>
            <p className="text-sm text-zinc-600">arunyeldi@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
