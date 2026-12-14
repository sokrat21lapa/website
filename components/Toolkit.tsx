import { stack, education, languages } from "@/content/site";
import { Section } from "./Section";

export function Toolkit() {
  return (
    <Section id="stack" index="04" label="Toolkit" title={<>The <span className="accent-serif">stack</span></>}>
      <div className="grid gap-6 md:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group} className="card p-7">
            <h3 className="label mb-4">{g.group}</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {g.items.map((it) => (
                <li key={it} className="rounded-full bg-chip px-3.5 py-2">{it}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="rounded-[20px] border border-line p-7">
          <h3 className="label mb-3">Education</h3>
          <p className="font-display text-[22px] font-medium">{education.degree}</p>
          <p className="text-[15px] text-muted">{education.school} · {education.years}</p>
        </div>

        <div className="rounded-[20px] border border-line p-7">
          <h3 className="label mb-3">Languages</h3>
          <ul className="flex flex-wrap gap-8">
            {languages.map((l) => (
              <li key={l.name}>
                <p className="font-display text-[22px] font-medium">{l.name}</p>
                <p className="text-sm text-muted">{l.level}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
