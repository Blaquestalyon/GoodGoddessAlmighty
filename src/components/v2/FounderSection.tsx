import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { FOUNDER } from '@/data/site';

/**
 * /about founder section: portrait, bio, credentials, and an
 * in-the-field photo strip. All content comes from FOUNDER in site.ts.
 */
export function FounderSection() {
  const { photo } = FOUNDER;
  return (
    <section
      id="founder"
      className="pb-24 sm:pb-32 scroll-mt-28"
      aria-labelledby="founder-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] border border-champagne-500/20 bg-obsidian">
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal as="p" className="v2-eyebrow">
            Meet the {FOUNDER.role.toLowerCase()}
          </Reveal>
          <Reveal as="h2" delay={0.05}>
            <span id="founder-heading" className="v2-display text-v2-md mt-4 block text-ivory-50">
              {FOUNDER.name.split(' ')[0]}{' '}
              <em className="text-gold-hi">{FOUNDER.name.split(' ').slice(1).join(' ')}</em>
            </span>
          </Reveal>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ivory-50/85">
            {FOUNDER.bio.map((para, i) => (
              <Reveal as="p" key={i} delay={0.1 + i * 0.05}>
                {para}
              </Reveal>
            ))}
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {FOUNDER.credentials.map((c, i) => (
              <Reveal
                as="li"
                key={c}
                delay={i * 0.05}
                className="flex items-start gap-3 bg-elevated border border-champagne-500/15 rounded-[2px] px-5 py-4 text-sm text-ivory-50"
              >
                <span className="text-champagne-500" aria-hidden="true">
                  ✦
                </span>
                {c}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2} className="mt-10">
            <Link href="/contact" className="btn-cta">
              Work with Vernique&apos;s team
            </Link>
          </Reveal>
        </div>
      </div>

      {/* In the field */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-16">
        <Reveal as="p" className="v2-eyebrow">
          In the field
        </Reveal>
        <ul className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {FOUNDER.field.map((f, i) => (
            <Reveal as="li" key={f.src} delay={i * 0.05}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-champagne-500/15 bg-obsidian">
                  <SmartImage
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 48vw"
                  />
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                  {f.alt.replace(/^Vernique (\w)/, (_, c: string) => c.toUpperCase())}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
