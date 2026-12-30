import { MessageCircle, FileCheck2, Hammer, Rocket, Check } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    title: '15-min scope call',
    desc: 'We walk through your product goals, timeline, and technical constraints during UK/EU business hours — plain English, zero sales pressure.',
  },
  {
    icon: FileCheck2,
    title: 'Fixed scope & IP terms',
    desc: 'You receive a clear written specification, milestone schedule, fixed price (or weekly rate), and written IP assignment before code starts.',
  },
  {
    icon: Hammer,
    title: 'Weekly staging builds',
    desc: 'You inspect working software on a private preview link every week with clean PRs, automated tests, and async updates.',
  },
  {
    icon: Rocket,
    title: 'Launch & clean handover',
    desc: 'I deploy to your infrastructure, transfer full source code and docs, and stay available for post-launch support or Phase 2 sprints.',
  },
] as const;

const included = [
  'Written scope & timeline upfront',
  'Full IP & source code transfer',
  'B2B invoicing (GBP / EUR / USD)',
  'GDPR-safe test-data workflow',
  'Production deploy & documentation',
  'Post-launch bug-fix window',
] as const;

export default function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">

        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-accent-light">
            How We Work Together
          </p>
          <h2 className="text-4xl font-black leading-tight sm:text-5xl">
            Zero-Friction <span className="text-gradient">B2B Delivery</span>
          </h2>
          <p className="mt-4 text-sm leading-[1.85] text-ink/55">
            Hiring an independent remote engineer should feel simpler than managing an agency.
            Here is exactly how every sprint runs from first conversation to launch.
          </p>
        </div>

        {/* Steps */}
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <li key={title} className="card relative flex flex-col p-6 hover:border-accent/35 transition-all">
              <span
                aria-hidden
                className="absolute right-5 top-4 text-4xl font-black leading-none text-white/[0.055] select-none"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-muted text-accent-light border border-accent/20">
                <Icon size={19} />
              </span>

              <h3 className="text-sm font-bold text-ink">{title}</h3>
              <p className="mt-2 text-xs leading-[1.75] text-ink/50">{desc}</p>
            </li>
          ))}
        </ol>

        {/* Included checklist */}
        <div className="card mt-8 flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/35">
              Standard on every UK &amp; EU engagement
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-ink/65">
                  <Check size={14} className="mt-0.5 shrink-0 text-ok" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <a href="#contact" className="btn-primary shrink-0 justify-center text-sm py-3 px-6">
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}
