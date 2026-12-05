import { cacheLife } from "next/cache";

export default async function Footer() {
  "use cache";
  cacheLife("max");

  const year = new Date().getFullYear();

  return (
    <footer className="pb-8">
      <div className="container-shell flex flex-col gap-5 border-t border-white/[0.06] pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Arun Yeldi</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <a className="hover:text-white" href="#about">About</a>
          <a className="hover:text-white" href="#experience">Experience</a>
          <a className="hover:text-white" href="#projects">Projects</a>
          <a className="hover:text-white" href="#skills">Skills</a>
          <a className="hover:text-white" href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
