import { site } from "@/content/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 whitespace-nowrap sm:gap-6 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3 font-display text-[17px] font-semibold">
          <span aria-hidden className="grid size-9 place-items-center rounded-[10px] border border-line-strong font-mono text-[13px] text-accent">SL</span>
          <span className="max-[350px]:sr-only">{site.name}</span>
        </a>
        <div className="flex items-center gap-3 text-sm text-muted sm:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden hover:text-fg sm:inline">{l.label}</a>
          ))}
          <a href={site.cv} download="Sokrat-Lapa-CV.pdf" aria-label="Download CV (PDF)" className="hover:text-fg">CV <span aria-hidden>↓</span></a>
          <a href="#contact" className="rounded-full bg-accent px-3.5 sm:px-[18px] py-2.5 font-medium text-bg hover:opacity-90">Get in touch</a>
        </div>
      </nav>
    </header>
  );
}
