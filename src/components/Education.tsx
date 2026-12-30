import { GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Education() {
  const { education } = portfolio;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        04 · Background
      </p>
      <h2
        id="education-heading"
        className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
      >
        Education &amp; Recent Milestones
      </h2>

      {/* Institution Card */}
      <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/80 text-emerald-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-zinc-100 sm:text-lg">
              {education.institution} — {education.degree}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Relevant Coursework:
              </span>
              {education.coursework.map((course) => (
                <span
                  key={course.name}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-xs text-zinc-300"
                >
                  <span>{course.name}</span>
                  {course.code && (
                    <code className="font-mono text-[11px] text-emerald-400">
                      {course.code}
                    </code>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Milestones Timeline */}
      <ol className="relative mt-10 space-y-8 border-l border-zinc-800 pl-6">
        {education.timeline.map((item) => (
          <li key={`${item.date}-${item.title}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-emerald-400/80 bg-zinc-950"
            />
            <p className="font-mono text-xs text-emerald-400">{item.date}</p>
            <h3 className="mt-1 text-base font-medium text-zinc-100">
              {item.title}
              {item.titleCode && (
                <>
                  {' '}
                  <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200 ring-1 ring-zinc-800">
                    {item.titleCode}
                  </code>
                </>
              )}
              {item.titleSuffix ? ` ${item.titleSuffix}` : ''}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
