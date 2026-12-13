import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { caseHref, caseStudies, isProject, projectCases, workCases, type CaseStudy } from '@/data/profile';
import { ArrowLink, PageIntro, PageTransition, Reveal, SectionMark } from '@/components/ui';
import NotFound from './NotFound';

function CaseList({ list }: { list: CaseStudy[] }) {
  return (
    <ul className="border-t border-line">
      {list.map((c, i) => (
        <Reveal key={c.slug} delay={i * 0.05}>
          <li className="border-b border-line">
            <Link to={caseHref(c)} className="group grid items-center gap-4 py-8 sm:grid-cols-[60px_1fr_auto] sm:gap-8">
              <span className="font-mono text-sm text-marigold">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="label">{c.org.split(' (')[0]} · {c.period}</p>
                <h2 className="mt-2 font-serif text-3xl leading-tight transition-colors group-hover:text-olive sm:text-[2.6rem]">{c.title}</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">{c.oneLiner}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{c.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
              <div className="flex items-center gap-6 sm:flex-col sm:items-end">
                <div className="max-w-[12rem] sm:text-right">
                  <p className="font-serif text-3xl">{c.metrics[0].value}</p>
                  <p className="text-xs text-muted">{c.metrics[0].label}</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export function Work() {
  return (
    <PageTransition>
      <PageIntro kicker="Work · Case studies" title={<>Products I’ve <em className="text-olive">owned</em>, end to end.</>}>
        Each one is written like a product review: the problem, who it was for, the calls I made and what happened.
      </PageIntro>
      <section className="page" data-ai-section="cases">
        <CaseList list={workCases} />
        <div className="mt-8"><ArrowLink to="/projects">See my projects: PRDs, prototypes and a pre-launch startup</ArrowLink></div>
      </section>
    </PageTransition>
  );
}

export function Projects() {
  return (
    <PageTransition>
      <PageIntro kicker="Projects · 2026" title={<>Problems I’ve <em className="text-olive">taken apart</em>.</>}>
        Product case studies and prototypes: user research, PRDs, prioritisation and working prototypes, plus MockMate, a startup I co-founded that is still pre-launch.
      </PageIntro>
      <section className="page" data-ai-section="projects">
        <CaseList list={projectCases} />
      </section>
    </PageTransition>
  );
}

/** Click-to-play YouTube: a light thumbnail until the visitor presses play. */
function VideoCard({ video, site }: { video: NonNullable<CaseStudy['video']>; site?: string }) {
  const [playing, setPlaying] = useState(false);
  const watch = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${video.title}`}>
            <img src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-lg transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
            <span className="absolute bottom-4 left-4 text-left text-sm font-medium text-white">{video.title}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span>{video.caption}</span>
        <span className="flex flex-wrap gap-4">
          {site && <a href={site} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-olive hover:underline">Visit {new URL(site).hostname.replace(/^www\./, '')} <ArrowUpRight className="h-3.5 w-3.5" /></a>}
          <a href={watch} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-olive hover:underline">Watch on YouTube <ArrowUpRight className="h-3.5 w-3.5" /></a>
        </span>
      </figcaption>
    </figure>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  if (!pathname.startsWith(caseHref(c))) return <Navigate to={caseHref(c)} replace />;
  const concept = isProject(c);
  const group = concept ? projectCases : workCases;
  const next = group[(group.indexOf(c) + 1) % group.length];
  const links = [
    ...(c.link ? [{ label: `Visit ${new URL(c.link).hostname.replace(/^www\./, '')}`, href: c.link }] : []),
    ...(c.video ? [{ label: 'Watch the video', href: `https://www.youtube.com/watch?v=${c.video.youtubeId}` }] : []),
    ...(c.links ?? []),
  ];

  return (
    <PageTransition>
      <article>
        <header className="page pt-10 sm:pt-14">
          <Link to={concept ? '/projects' : '/work'} className="label inline-flex items-center gap-2 hover:text-ink"><ArrowLeft className="h-3.5 w-3.5" />{concept ? 'All projects' : 'All work'}</Link>
          <Reveal>
            <h1 className="display mt-8 max-w-4xl text-5xl sm:text-7xl">{c.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{c.oneLiner}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 text-sm md:grid-cols-4">
              <div><dt className="label">{concept ? 'Project' : 'Company'}</dt><dd className="mt-1.5">{c.org}</dd></div>
              <div><dt className="label">My role</dt><dd className="mt-1.5">{c.role}</dd></div>
              <div><dt className="label">Timeline</dt><dd className="mt-1.5">{c.period}</dd></div>
              <div>
                <dt className="label">Focus</dt>
                <dd className="mt-1.5">{c.tags.slice(0, 2).join(' · ')}</dd>
              </div>
            </dl>
            {links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {links.map((l, i) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={i === 0 ? 'btn-ink' : 'btn-ghost'}>
                    {l.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </header>

        <section className="page mt-10" data-ai-section="metrics">
          <div className={`grid gap-3 sm:grid-cols-2 ${c.metrics.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {c.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.05} className="card p-6">
                <p className={`font-serif text-5xl ${i === 0 ? (c.accent === 'olive' ? 'text-olive' : 'text-marigold') : ''}`}>{m.value}</p>
                <p className="mt-2 text-sm text-muted">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {c.video && (
          <section className="page mt-16" data-ai-section="video">
            <SectionMark n="▶">See it in action</SectionMark>
            <Reveal className="mt-6 block"><VideoCard video={c.video} site={c.link} /></Reveal>
          </section>
        )}

        <div className="page mt-20 grid gap-16 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-2 text-sm" aria-label="On this page">
              {['Problem', 'Discovery', 'Decisions', 'Outcomes'].map((s) => (
                <a key={s} href={`#${s.toLowerCase()}`} className="block text-muted hover:text-ink">{s}</a>
              ))}
            </nav>
          </aside>

          <div className="space-y-20">
            <section id="problem" data-ai-section="problem" className="scroll-mt-24">
              <SectionMark n="01">The problem</SectionMark>
              <Reveal><p className="mt-6 font-serif text-3xl leading-snug sm:text-[2.2rem]">{c.problem}</p></Reveal>
              <div className="mt-8">
                <p className="label">Who it was for</p>
                <div className="mt-3 flex flex-wrap gap-2">{c.users.map((u) => <span key={u} className="chip !text-ink">{u}</span>)}</div>
              </div>
            </section>

            <section id="discovery" data-ai-section="discovery" className="scroll-mt-24">
              <SectionMark n="02">Discovery</SectionMark>
              <ul className="mt-6 space-y-4">
                {c.discovery.map((d) => (
                  <Reveal key={d}><li className="flex gap-4 text-lg leading-relaxed"><span className="mt-3 h-px w-6 shrink-0 bg-marigold" />{d}</li></Reveal>
                ))}
              </ul>
            </section>

            <section id="decisions" data-ai-section="decisions" className="scroll-mt-24">
              <SectionMark n="03">Decision log</SectionMark>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                {c.decisions.map((d, i) => (
                  <Reveal key={d.call} delay={i * 0.05}>
                    <div className={`grid gap-2 bg-card p-5 sm:grid-cols-[40px_1fr_1.2fr] sm:gap-6 ${i ? 'border-t border-line' : ''}`}>
                      <span className="font-mono text-xs text-marigold">D{i + 1}</span>
                      <p className="font-medium">{d.call}</p>
                      <p className="text-sm leading-relaxed text-muted">{d.why}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <p className="label">{concept ? 'What I produced' : 'What we shipped'}</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {c.shipped.map((s) => <li key={s} className="rounded-xl border border-line px-4 py-3 text-sm">{s}</li>)}
                </ul>
              </div>
            </section>

            <section id="outcomes" data-ai-section="outcomes" className="scroll-mt-24">
              <SectionMark n="04">{concept ? 'How success is measured' : 'Outcomes'}</SectionMark>
              <ul className="mt-6 space-y-3">
                {c.outcomes.map((o) => (
                  <Reveal key={o}><li className="flex gap-3 text-lg"><span className={concept ? 'text-marigold' : 'text-olive'}>{concept ? '→' : '✓'}</span>{o}</li></Reveal>
                ))}
              </ul>
              {c.risks && (
                <div className="mt-10">
                  <p className="label">Risks & how the design handles them</p>
                  <div className="mt-3 overflow-hidden rounded-2xl border border-line">
                    {c.risks.map((r, i) => (
                      <div key={r.risk} className={`grid gap-1 bg-card p-4 text-sm sm:grid-cols-2 sm:gap-6 ${i ? 'border-t border-line' : ''}`}>
                        <p className="font-medium">{r.risk}</p>
                        <p className="text-muted">{r.mitigation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <Reveal>
                <blockquote className="mt-12 border-l-2 border-marigold pl-6">
                  <p className="label">What I took away</p>
                  <p className="mt-3 font-serif text-3xl italic leading-snug">“{c.learned}”</p>
                </blockquote>
              </Reveal>
            </section>
          </div>
        </div>

        <section className="page mt-24">
          <Link to={caseHref(next)} className="group flex items-center justify-between gap-6 border-y border-line py-10">
            <div>
              <p className="label">{concept ? 'Next project' : 'Next case'}</p>
              <p className="mt-2 font-serif text-3xl transition-colors group-hover:text-olive sm:text-5xl">{next.title}</p>
            </div>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
          </Link>
        </section>
      </article>
    </PageTransition>
  );
}
