import Image from "next/image";
import kaktuMap from "@/public/kaktu-map.png";

/** Screenshot of KaKtu's map search for the featured project. */
export function MapArt() {
  return (
    <div className="group relative min-h-[420px] overflow-hidden border-t border-line bg-surface md:border-t-0 md:border-l">
      <Image
        src={kaktuMap}
        alt="KaKtu map view with clustered property listings and price markers"
        fill
        placeholder="blur"
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover brightness-90 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {/* Blend the screenshot into the card: fade toward the text side, soften the outer edges. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface via-transparent via-25% to-transparent md:bg-gradient-to-r"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_24px_var(--color-surface)]" />
    </div>
  );
}
