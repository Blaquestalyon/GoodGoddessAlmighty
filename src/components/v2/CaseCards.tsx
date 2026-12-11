import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { CASES } from '@/data/site';
import { PORTFOLIO } from '@/data/portfolio';

/**
 * Short case cards for /work. Each card leads with a gallery frame when one
 * exists; otherwise the headline stat becomes the visual.
 */
export function CaseCards() {
  return (
    <ul className="grid gap-3 sm:gap-4 md:grid-cols-2">
      {CASES.map((c, i) => {
        const img = c.image ? PORTFOLIO.find((p) => p.src === c.image) : undefined;
        return (
          <Reveal
            as="li"
            key={c.slug}
            delay={(i % 2) * 0.05}
            className="bg-elevated border border-champagne-500/15 rounded-[2px] overflow-hidden grid sm:grid-cols-5"
          >
            <div className="relative sm:col-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[18rem] bg-obsidian">
              {img ? (
                <SmartImage
                  src={img.src}
                  alt={img.alt.split(' — ').slice(1).join(' — ') || `${c.brand} activation`}
                  fill
                  sizes="(min-width: 768px) 20vw, 100vw"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-plum-700/40 p-6 text-center">
                  <span className="v2-display text-6xl sm:text-7xl text-gold-hi">{c.stat}</span>
                  <span className="mt-3 v2-eyebrow !text-[0.65rem]">{c.setting}</span>
                </div>
              )}
            </div>
            <div className="sm:col-span-3 p-7 flex flex-col">
              <p className="v2-eyebrow !text-[0.65rem]">{c.brand}</p>
              <p className="mt-1 text-xs tracking-widest uppercase text-muted">{c.setting}</p>
              <h3 className="v2-display text-2xl mt-4 text-ivory-50 leading-snug">{c.headline}</h3>
              <p className="mt-3 text-muted text-sm leading-relaxed">{c.body}</p>
              <p className="mt-auto pt-6 text-sm text-ivory-50">
                <span className="text-champagne-500 mr-2" aria-hidden="true">
                  ✦
                </span>
                <span className="sr-only">Result: </span>
                {c.result}
              </p>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
