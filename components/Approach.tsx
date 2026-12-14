import { principles } from "@/content/site";
import { Section } from "./Section";

export function Approach() {
  return (
    <Section index="02" label="How I work" title={<>Any framework, one standard: <span className="accent-serif">fast, scalable, humane.</span></>}>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <li key={p.title} className="border-t border-line-strong pt-6">
            <p className="font-mono text-[13px] text-subtle">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 mb-2.5 text-[22px]">{p.title}</h3>
            <p className="text-[15px] text-muted">{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
