import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { ironman, profile, storyChapters } from '@/data/profile';
import { PageTransition, Reveal, SectionMark } from '@/components/ui';

export default function Story() {
  const facts = [
    ironman.race && { k: 'Race', v: ironman.race },
    ironman.date && { k: 'Date', v: ironman.date },
    ironman.venue && { k: 'Venue', v: ironman.venue },
    ironman.finishTime && { k: 'Finish', v: ironman.finishTime },
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <PageTransition>
      <section className="bg-ink pb-20 pt-16 text-paper sm:pt-24" data-ai-section="ironman">
        <div className="page">
          <div className={ironman.photo ? 'grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]' : ''}>
            <Reveal>
              <p className="label !text-paper/60">The story · Soldier to Ironman</p>
              <h1 className="display mt-6 max-w-5xl text-6xl sm:text-7xl xl:text-8xl">
                The finish line was <em className="text-marigold">never</em> the point.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
                I recently finished <strong className="font-medium text-paper">IRONMAN 70.3 Goa</strong> on {ironman.date}: a 1.9 km swim, 90 km bike and a half marathon, back to back, in one day. 113 km in all. It is the most honest test I know: no shortcuts, no one to hand the work to, and every hour of preparation shows up on race day. Product work is the same.
              </p>
              <a href={profile.instagram} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm transition-colors hover:border-paper hover:bg-paper hover:text-ink">
                <Instagram className="h-4 w-4" /> Follow the training on Instagram · {profile.instagramHandle} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            {ironman.photo && (
              <Reveal delay={0.1} className="block">
                <figure className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-paper/15 bg-paper/5 lg:max-w-none">
                  <img src={ironman.photo} alt={ironman.photoAlt} width={720} height={1280} className="aspect-[9/14] w-full object-cover object-top" />
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm text-paper/65">
                    <span>Finisher · {ironman.date}{ironman.venue ? ` · ${ironman.venue}` : ''}</span>
                    <a href={profile.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-paper">More on Instagram <ArrowUpRight className="h-3.5 w-3.5" /></a>
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {ironman.legs.map((l, i) => (
              <Reveal key={l.sport} delay={i * 0.1} className="rounded-2xl border border-paper/15 p-6">
                <div className="flex items-baseline justify-between">
                  <p className="label !text-paper/60">{String(i + 1).padStart(2, '0')} · {l.sport}</p>
                </div>
                <p className="mt-6 font-serif text-6xl">{l.distance}</p>
                <p className="mt-4 text-sm leading-relaxed text-paper/65">{l.note}</p>
              </Reveal>
            ))}
          </div>

          {facts.length > 0 && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper/15 pt-6">
              {facts.map((f) => (
                <div key={f.k}><dt className="label !text-paper/60">{f.k}</dt><dd className="mt-1 font-serif text-2xl">{f.v}</dd></div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="page mt-20" data-ai-section="chapters">
        <SectionMark n="01">How I got here</SectionMark>
        <div className="mt-10 space-y-16">
          {storyChapters.map((c, i) => (
            <Reveal key={c.year}>
              <article className="grid gap-4 sm:grid-cols-[160px_1fr] sm:gap-10">
                <p className="font-serif text-6xl text-olive/80 sm:text-7xl">{c.year}</p>
                <div className="max-w-2xl">
                  <p className="label">Chapter {i + 1}</p>
                  <h2 className="mt-2 font-serif text-4xl">{c.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{c.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article className="grid gap-4 sm:grid-cols-[160px_1fr] sm:gap-10">
              <p className="font-serif text-6xl text-marigold sm:text-7xl">Now</p>
              <div className="max-w-2xl">
                <p className="label">Chapter {storyChapters.length + 1}</p>
                <h2 className="mt-2 font-serif text-4xl">What the race taught me about product</h2>
                <ul className="mt-5 space-y-3 text-lg leading-relaxed text-muted">
                  <li><strong className="text-ink">Pace beats panic.</strong> The plan you make in training is the one that carries you at kilometre 80.</li>
                  <li><strong className="text-ink">Transitions matter.</strong> Races are lost between the legs, like products are lost between teams.</li>
                  <li><strong className="text-ink">Finish, then improve.</strong> Shipping and learning beats a perfect plan that never starts.</li>
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="page mt-24">
        <Link to="/contact" className="group flex items-center justify-between gap-6 border-y border-line py-10">
          <p className="font-serif text-3xl transition-colors group-hover:text-olive sm:text-5xl">Training for the next one. Is it your product?</p>
          <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
        </Link>
      </section>
    </PageTransition>
  );
}
