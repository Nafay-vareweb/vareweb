import { GENRES } from './data';

function Row({ reverse = false, speed }: { reverse?: boolean; speed: string }) {
  const items = [...GENRES, ...GENRES];
  return (
    <div className="gx-marquee" data-reverse={reverse} style={{ ['--gx-marquee-speed' as string]: speed }}>
      {items.map((g, i) => (
        <span key={i} className="flex items-center gap-8 pr-8">
          <span
            className={`gx-display whitespace-nowrap text-2xl uppercase sm:text-4xl ${
              i % 3 === 1 ? 'gx-text-neon' : 'text-transparent [-webkit-text-stroke:1px_var(--gx-stroke)]'
            }`}
          >
            {g}
          </span>
          <span className="h-2.5 w-2.5 rotate-45 bg-[#a020f0] shadow-[0_0_12px_rgba(192,0,255,0.7)]" />
        </span>
      ))}
    </div>
  );
}

export default function GenreMarquee() {
  return (
    <div className="gx-marquee-wrap gx-section-alt relative overflow-hidden border-y border-(--gx-line) py-6" aria-hidden>
      <div className="space-y-4">
        <Row speed="46s" />
        <Row reverse speed="58s" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-(--gx-bg-alt) to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-(--gx-bg-alt) to-transparent" />
    </div>
  );
}
