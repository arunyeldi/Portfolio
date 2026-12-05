import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section-spacing border-t border-white/[0.06]">
      <div className="container-shell">
        <SectionHeading number="04" title="Skills" />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.09] md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="min-h-52 bg-[#121219] p-6 sm:p-7">
              <h3 className="text-sm font-semibold text-zinc-100">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-white/[0.08] px-3 py-1.5 text-xs text-zinc-400">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
