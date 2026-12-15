import Image from "next/image";
import { featured, projects } from "@/content/site";
import { Section } from "./Section";
import { MapArt } from "./MapArt";

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title={<>Products I&apos;ve helped <span className="accent-serif">ship</span></>}
      aside="Trading platforms, real estate, healthcare and events: different domains, the same care for speed and detail."
    >
      <article className="card grid overflow-hidden rounded-3xl md:grid-cols-2">
        <div className="flex flex-col gap-5 p-8 md:p-12">
          <p className="label">{featured.meta}</p>
          <h3 className="text-4xl">{featured.name}</h3>
          <p className="text-[17px] text-muted">{featured.description}</p>
          <div className="mt-2 flex flex-wrap gap-10">
            {featured.results.map((r, i) => (
              <div key={r.label}>
                <p className={`font-display text-4xl font-medium ${i === 0 ? "text-accent" : ""}`}>{r.value}</p>
                <p className="text-[13px] text-subtle">{r.label}</p>
              </div>
            ))}
          </div>
          <ul className="mt-auto flex flex-wrap gap-2 font-mono text-xs text-muted">
            {featured.tech.map((t) => (
              <li key={t} className="rounded-full border border-line-strong px-3 py-1.5">{t}</li>
            ))}
          </ul>
        </div>
        <MapArt />
      </article>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.name} className="card group flex min-h-56 flex-col overflow-hidden">
            {p.image && (
              <div className="relative isolate aspect-video overflow-hidden">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-90 group-hover:saturate-100 ${p.image.light ? "brightness-[0.8] saturate-[0.55]" : "brightness-90 saturate-[0.65]"}`}
                />
                {/* Navy tint pulls every screenshot into the site palette; hovering the card brings the colour back. */}
                <div aria-hidden className={`pointer-events-none absolute inset-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 ${p.image.light ? "bg-tint-strong" : "bg-tint"}`} />
                {/* Fade the edges into the card, like the featured map. */}
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface to-transparent to-50%" />
                <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_14px_var(--color-surface)]" />
              </div>
            )}
            <div className="flex flex-1 flex-col gap-3.5 p-8">
              <p className="label">{p.domain}</p>
              <h3 className="text-[26px]">{p.name}</h3>
              <p className="text-[15px] text-muted">{p.description}</p>
              <p className="mt-auto font-mono text-xs text-accent">{p.tech}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
