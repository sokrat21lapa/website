import { site } from "@/content/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3 font-display text-[17px] font-semibold">
          <span aria-hidden className="grid size-9 place-items-center rounded-[10px] border border-line-strong font-mono text-[13px] text-accent">SL</span>
          {site.name}
        </a>
        <div className="flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden hover:text-fg sm:inline">{l.label}</a>
          ))}
          <a href="#contact" className="rounded-full bg-accent px-[18px] py-2.5 font-medium text-bg hover:opacity-90">Get in touch</a>
        </div>
      </nav>
    </header>
  );
}
