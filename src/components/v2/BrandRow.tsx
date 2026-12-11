import { Reveal } from '@/components/Reveal';
import { BRANDS } from '@/data/site';

interface Props {
  /** Eyebrow above the row. */
  eyebrow?: string;
  className?: string;
}

/**
 * Text-wordmark row of brands GGA has represented. Names only, no logos,
 * so it needs no logo-usage permissions. Wraps naturally at every width.
 */
export function BrandRow({ eyebrow = 'Brands GGA has represented', className = '' }: Props) {
  return (
    <div className={className}>
      <Reveal as="p" className="v2-eyebrow text-center">
        {eyebrow}
      </Reveal>
      <Reveal delay={0.05}>
        <ul className="mt-8 flex flex-wrap justify-center items-baseline gap-x-6 gap-y-3 sm:gap-x-8 max-w-5xl mx-auto">
          {BRANDS.map((b, i) => (
            <li key={b} className="flex items-baseline gap-6 sm:gap-8">
              <span className="v2-display v2-italic text-xl sm:text-2xl text-ivory-50/90 whitespace-nowrap">
                {b}
              </span>
              {i < BRANDS.length - 1 && (
                <span aria-hidden="true" className="text-champagne-500 text-sm">
                  ✦
                </span>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
