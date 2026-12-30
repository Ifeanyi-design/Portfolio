import { Trophy } from 'lucide-react';
import { recognitions } from '../data/recognition';
import SectionHeading from './SectionHeading';

export default function Recognition() {
  return (
    <section id="recognition" className="relative py-20" aria-labelledby="recognition-heading">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">

        <SectionHeading
          eyebrow="Recognition"
          titleId="recognition-heading"
          title={<>Competitions &amp; <span className="text-gradient">Awards</span></>}
          subtitle="Verified engineering competition results achieved with collaborative build teams."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {recognitions.map((entry) => (
            <article key={entry.id} className="card flex flex-col p-6 sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted text-accent-light">
                  <Trophy size={19} />
                </span>
                <span className="chip-accent shrink-0">{entry.year}</span>
              </div>

              <p className="text-lg font-black leading-snug text-gradient">{entry.award}</p>

              <h3 className="mt-3 text-sm font-bold leading-snug text-ink">{entry.event}</h3>
              <p className="mt-1 text-xs font-semibold text-ink/45">Project: {entry.project}</p>

              <p className="mt-4 text-sm leading-[1.8] text-ink/55">{entry.context}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
