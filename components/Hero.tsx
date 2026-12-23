import { site, stats } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-20 pb-20 md:px-8 md:pt-30 md:pb-24">
      <p className="label mb-8 flex items-center gap-3 text-[13px]!">
        <span aria-hidden className="size-2 rounded-full bg-accent" />
        {site.role} · {site.location.replace(" · ", " / ")}
      </p>
      <h1 className="max-w-5xl text-5xl leading-[1.02] tracking-[-0.035em] md:text-[88px]">
        Products that stay fast, <span className="accent-serif text-accent">clear and calm</span> as products grow.
      </h1>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-12">
        <div className="max-w-xl space-y-4 text-lg text-muted md:text-[19px]">
          <p className="text-fg">
            I&apos;m Sokrat, a software engineer who turns complex problems into web and mobile apps that feel simple.
          </p>
          <p>
            For 7+ years I&apos;ve built trading platforms, property search and healthcare apps for enterprise teams and
            startups, working across React, Next.js, Angular, Vue and React Native.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-[15px] font-medium">
          <a href="#work" className="rounded-full bg-fg px-6 py-3.5 text-bg hover:bg-accent">See selected work</a>
          <a href={site.cv} download="Sokrat-Lapa-CV.pdf" className="rounded-full border border-line-strong px-6 py-3.5 hover:border-fg">Download CV</a>
          <a href="#contact" className="rounded-full border border-line-strong px-6 py-3.5 hover:border-fg">Contact</a>
        </div>
      </div>
      <ul className="mt-24 grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="pt-8 pr-6">
            <p className="font-display text-4xl leading-none font-medium tracking-tight md:text-5xl">{s.value}</p>
            <p className="mt-3 max-w-56 text-sm text-subtle">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
