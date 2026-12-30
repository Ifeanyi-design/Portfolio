import { Bot, Code2, Users, Check, ArrowUpRight, Clock } from 'lucide-react';
import { services } from '../data/services';
import { site } from '../data/site';

const serviceIcons: Record<string, React.ReactNode> = {
  'ai-mvp-sprint':   <Bot size={20} />,
  'fullstack-mvp':   <Code2 size={20} />,
  'agency-overflow': <Users size={20} />,
};

export default function Services() {
  const ctaHref = site.calUrl || '#contact';
  const isExternal = Boolean(site.calUrl);

  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">

        {/* Section header */}
        <div className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-accent-light">
              Packages &amp; Engagement Models
            </p>
            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Clear Scope, <span className="text-gradient">Fixed Delivery</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-[1.8] text-ink/55">
              Structured engagements built for UK and European startups, founders, and digital
              agencies. Paid 3–5 day trial sprints are available if you want to validate code
              quality before a larger build.
            </p>
          </div>
          <a
            href={ctaHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="btn-ghost shrink-0 text-xs py-2.5 px-5"
          >
            {isExternal ? 'Book a Scope Call' : 'Discuss Custom Scope'} <ArrowUpRight size={14} />
          </a>
        </div>

        {/* 3-Column Productized Offer Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((pkg) => (
            <article
              key={pkg.id}
              className={`card flex flex-col overflow-hidden p-6 sm:p-7 ${
                pkg.featured
                  ? 'border-accent/45 shadow-[0_0_32px_rgba(99,102,241,0.14)]'
                  : ''
              }`}
            >
              {/* Top row: icon + badge */}
              <div className="mb-5 flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-muted text-accent-light border border-accent/20">
                  {serviceIcons[pkg.id] ?? <Code2 size={20} />}
                </span>
                <div className="flex flex-col items-end gap-1.5">
                  {pkg.featured && (
                    <span className="chip-accent">Most Requested</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink/45">
                    <Clock size={11} className="text-accent-light" />
                    {pkg.timeline}
                  </span>
                </div>
              </div>

              {/* Title + Audience */}
              <h3 className="text-lg font-bold leading-snug text-ink">{pkg.title}</h3>
              <p className="mt-1.5 text-xs font-medium text-accent-light/90">{pkg.audience}</p>

              {/* Indicative Pricing */}
              <div className="mt-5 rounded-xl border border-white/8 bg-surface-elevated px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/35">
                  Indicative Investment
                </p>
                <p className="mt-1 text-xl font-black text-ink">{pkg.pricing}</p>
              </div>

              {/* Pitch */}
              <p className="mt-5 text-sm leading-[1.75] text-ink/60">{pkg.pitch}</p>

              {/* Deliverables */}
              <ul className="mt-5 space-y-2.5 text-xs leading-[1.65] text-ink/70">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={14} className="mt-0.5 shrink-0 text-ok" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Stack pills */}
              <div className="mt-6 flex flex-wrap gap-1.5 pt-5 border-t border-white/8">
                {pkg.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-6 pt-2">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Project Enquiry: ${pkg.title}`)}`}
                  className={
                    pkg.featured
                      ? 'btn-primary w-full justify-center py-2.5 text-xs'
                      : 'btn-ghost w-full justify-center py-2.5 text-xs'
                  }
                >
                  Enquire About This Package <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
