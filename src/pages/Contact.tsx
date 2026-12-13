import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Instagram, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import { PageIntro, PageTransition, Reveal, SectionMark } from '@/components/ui';

const WHATSAPP_TEXT = encodeURIComponent('Hi Robin, I came across your portfolio and would like to talk.');

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked: the mailto link still works */ }
  };

  const primary = [
    { href: `https://wa.me/${profile.phoneRaw}?text=${WHATSAPP_TEXT}`, icon: MessageCircle, title: 'Chat on WhatsApp', sub: profile.phone, note: 'Fastest reply', external: true },
    { href: `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`, icon: Mail, title: 'Write an email', sub: profile.email, note: 'Opens your mail app', external: false },
  ];
  const secondary = [
    { href: `tel:+${profile.phoneRaw}`, icon: Phone, label: `Call · ${profile.phone}`, external: false },
    { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn', external: true },
    { href: profile.instagram, icon: Instagram, label: `Instagram · ${profile.instagramHandle}`, external: true },
  ];

  return (
    <PageTransition>
      <PageIntro kicker="Contact" title={<>Let’s talk about your <em className="text-olive">next</em> product.</>}>
        Hiring a PM, looking for a founder’s view on a product, or just curious about the Ironman. Pick whatever is easiest for you.
      </PageIntro>

      <div className="page grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-4" data-ai-section="direct">
          {primary.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="card press group flex items-center gap-5 p-6 transition-all hover:-translate-y-0.5 hover:border-ink sm:p-8">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${i === 0 ? 'bg-olive text-paper' : 'bg-ink text-paper'}`}><c.icon className="h-6 w-6" /></span>
                <span className="min-w-0 flex-1">
                  <span className="label block">{c.note}</span>
                  <span className="mt-1 block font-serif text-3xl leading-tight sm:text-4xl">{c.title}</span>
                  <span className="mt-1 block truncate text-sm text-muted">{c.sub}</span>
                </span>
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.12}>
            <button onClick={copy} className="flex w-full items-center justify-between rounded-xl border border-line px-4 py-3.5 text-left text-sm transition-colors hover:border-ink">
              <span className="flex items-center gap-3"><Mail className="h-4 w-4 text-muted" />{copied ? 'Email copied' : `Copy email · ${profile.email}`}</span>
              {copied ? <Check className="h-4 w-4 text-olive" /> : <Copy className="h-4 w-4 text-muted" />}
            </button>
          </Reveal>
        </section>

        <aside className="space-y-8">
          <div>
            <SectionMark>Elsewhere</SectionMark>
            <div className="mt-5 space-y-2">
              {secondary.map((s) => (
                <a key={s.label} href={s.href} {...(s.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition-colors hover:border-ink">
                  <s.icon className="h-4 w-4 text-muted" />{s.label}
                </a>
              ))}
              <a href={profile.resume} data-resume target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm transition-colors hover:border-ink"><FileText className="h-4 w-4 text-muted" />Resume (PDF)</a>
            </div>
          </div>
          <div className="card p-6">
            <p className="label">Looking for</p>
            <p className="mt-3 font-serif text-2xl leading-snug">{profile.lookingFor}</p>
            <p className="label mt-5">Based in {profile.location}</p>
          </div>
        </aside>
      </div>
    </PageTransition>
  );
}
