import { dailyDrivers, stack, education, languages, type Ecosystem } from "@/content/site";
import { Section } from "./Section";

const ecosystems: Record<Ecosystem, { label: string; dot: string }> = {
  react: { label: "React ecosystem", dot: "bg-eco-react" },
  angular: { label: "Angular ecosystem", dot: "bg-eco-angular" },
  vue: { label: "Vue ecosystem", dot: "bg-eco-vue" },
};

function Dot({ eco }: { eco?: Ecosystem }) {
  return <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${eco ? ecosystems[eco].dot : "bg-subtle/50"}`} />;
}

export function Toolkit() {
  return (
    <Section id="stack" index="04" label="Toolkit" title={<>The <span className="accent-serif">stack</span></>}>
      <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-4">
        <h3 className="label">Daily drivers</h3>
        <ul className="flex flex-wrap gap-3">
          {dailyDrivers.map((d) => (
            <li key={d} className="rounded-full border border-accent/70 bg-accent/10 px-5 py-2.5 font-display text-[17px] font-medium tracking-tight">{d}</li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group} className="card p-7">
            <h3 className="label mb-4">{g.group}</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {g.items.map((it) => (
                <li key={it.name} className="flex items-center gap-2.5 rounded-full bg-chip px-3.5 py-2">
                  <Dot eco={it.eco} />
                  {it.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ul aria-label="Dot colour key" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-subtle">
        {(Object.keys(ecosystems) as Ecosystem[]).map((eco) => (
          <li key={eco} className="flex items-center gap-2.5">
            <Dot eco={eco} />
            {ecosystems[eco].label}
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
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
