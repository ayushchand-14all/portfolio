import { Code2 } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        03 · Toolkit
      </p>
      <div className="mt-2 flex items-center gap-2.5">
        <Code2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
        <h2
          id="skills-heading"
          className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
        >
          Skills &amp; Current Focus
        </h2>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]">
        {/* Desktop table */}
        <table className="hidden w-full border-collapse text-left md:table">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/50">
              <th
                scope="col"
                className="w-44 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500"
              >
                Focus Area
              </th>
              <th
                scope="col"
                className="px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500"
              >
                Technologies
              </th>
              <th
                scope="col"
                className="w-72 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500"
              >
                Current Context
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80">
            {portfolio.skills.map((row) => (
              <tr key={row.category} className="align-top transition-colors hover:bg-zinc-900/80">
                <th
                  scope="row"
                  className="px-6 py-5 text-sm font-medium text-zinc-100"
                >
                  {row.category}
                </th>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-1.5">
                    {row.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-800 bg-zinc-950/70 px-2 py-0.5 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-5 text-sm leading-relaxed text-zinc-400">
                  {row.context}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile stacked rows */}
        <div className="divide-y divide-zinc-800/80 md:hidden">
          {portfolio.skills.map((row) => (
            <div key={row.category} className="p-5">
              <h3 className="text-sm font-medium text-zinc-100">{row.category}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {row.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zinc-800 bg-zinc-950/70 px-2 py-0.5 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {row.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
