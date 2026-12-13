import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { profile } from '@/data/profile';
import { PageIntro, PageTransition, Reveal } from '@/components/ui';

const WHATSAPP_TEXT = encodeURIComponent('Hi Robin, I came across your portfolio and would like to talk.');

export default function Contact() {

  const primary = [
    { href: `https://wa.me/${profile.phoneRaw}?text=${WHATSAPP_TEXT}`, icon: MessageCircle, title: 'Chat on WhatsApp', sub: profile.phone, note: 'Fastest reply', external: true },
    { href: `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`, icon: Mail, title: 'Write an email', sub: profile.email, note: 'Opens your mail app', external: false },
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
        </section>

        <aside>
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
