import { jobs } from "@/content/site";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" title={<>Where I&apos;ve <span className="accent-serif">built</span></>}>
      {jobs.map((j) => (
        <article key={j.company} className="grid gap-8 border-t border-line py-10 md:grid-cols-3">
          <header>
            <p className="font-mono text-[13px] text-subtle">{j.dates}</p>
            <h3 className="mt-2.5 mb-1 text-[28px]">{j.company}</h3>
            <p className="text-[15px] text-accent">{j.role}</p>
          </header>
          <ul className="grid gap-3.5 text-[#c4cad1] md:col-span-2">
            {j.points.map((pt) => (
              <li key={pt} className="flex gap-3.5">
                <span aria-hidden className="text-line-strong">—</span>
                {pt}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  );
}
