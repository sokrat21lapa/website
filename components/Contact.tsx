import { site } from "@/content/site";

type Channel = { label: string; value: string; href?: string; external?: boolean; download?: string };

const channels: Channel[] = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { label: "Based in", value: site.location },
  { label: "LinkedIn", value: "Sokrat Lapa ↗", href: site.linkedin, external: true },
  { label: "GitHub", value: "sokrat21lapa ↗", href: site.github, external: true },
  { label: "CV", value: "Download PDF ↓", href: site.cv, download: "Sokrat-Lapa-CV.pdf" },
];

export function Contact() {
  return (
    <footer id="contact" className="mt-12 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-24 pb-12 md:px-8 md:pt-30">
        <p className="label mb-6 text-[13px]! text-accent!">05 — Contact</p>
        <h2 className="max-w-4xl text-5xl leading-[1.02] tracking-[-0.035em] md:text-[80px]">
          Have a product that needs to <span className="accent-serif text-accent">feel effortless?</span>
        </h2>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {channels.map((c) => {
            const body = (
              <>
                <span className="label mb-2 block">{c.label}</span>
                <span className="font-display text-xl">{c.value}</span>
              </>
            );
            const box = "block rounded-[20px] border border-line-strong p-7";
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    download={c.download}
                    {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                    className={`${box} hover:border-accent`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={box}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-subtle">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="font-mono">Designed &amp; built with care</span>
        </div>
      </div>
    </footer>
  );
}
