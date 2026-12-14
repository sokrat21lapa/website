/** Decorative map illustration for the featured project. */
export function MapArt() {
  return (
    <div aria-hidden className="relative min-h-[420px] border-t border-line bg-[#0e1115] md:border-t-0 md:border-l">
      <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <g stroke="#1f252d" fill="none">
          <path d="M0 80C120 60 200 140 320 110S520 40 600 90M0 200C140 170 260 260 380 220S540 160 600 200M0 320C160 300 240 380 360 340S520 280 600 320" />
          <path d="M90 0C80 120 140 220 110 420M260 0C280 140 220 260 250 420M430 0C410 100 470 240 440 420" />
        </g>
        <path d="M-10 260C120 240 220 150 340 170S520 260 620 230" stroke="#2a3038" strokeWidth="10" strokeLinecap="round" fill="none" />
        <g fill="#9ee6b8">
          <circle cx="180" cy="150" r="6" /><circle cx="340" cy="250" r="6" /><circle cx="470" cy="120" r="6" /><circle cx="260" cy="330" r="6" />
        </g>
        <g fill="none" stroke="#9ee6b8" strokeOpacity=".35">
          <circle cx="340" cy="250" r="22" /><circle cx="340" cy="250" r="44" />
        </g>
      </svg>
    </div>
  );
}
