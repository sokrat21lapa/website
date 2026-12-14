type Props = {
  id?: string;
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

/** Page section with the numbered label + heading used across the site. */
export function Section({ id, index, label, title, aside, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id ?? index}-title`} className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-4 text-accent!">{index} — {label}</p>
          <h2 id={`${id ?? index}-title`} className="max-w-3xl text-4xl leading-[1.1] md:text-5xl">{title}</h2>
        </div>
        {aside && <p className="max-w-sm text-[15px] text-subtle">{aside}</p>}
      </div>
      {children}
    </section>
  );
}
