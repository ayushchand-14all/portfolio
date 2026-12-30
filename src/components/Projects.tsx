import { Fragment } from 'react';
import { ArrowRight, ArrowUpRight, Layers, Terminal } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';

export function Projects() {
  const { featuredProject: project } = portfolio;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        02 · Featured Project
      </p>
      <h2
        id="projects-heading"
        className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
      >
        Projects
      </h2>

      <article className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                {project.name}
              </h3>
              <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-400">
                {project.version}
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {project.tagline}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live app`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/80 sm:text-sm"
            >
              <span>Live App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:text-sm"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Stack Badges */}
        <ul
          aria-label="Technology stack"
          className="mt-6 flex flex-wrap gap-2"
        >
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Architecture Flow Strip */}
        <div className="mt-7 rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-4">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            <Layers className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Architecture Flow</span>
          </div>
          <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-2">
            {project.architectureFlow.map((stage, index) => (
              <Fragment key={stage}>
                <div className="flex flex-1 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-2.5 text-center font-mono text-[11px] leading-snug text-zinc-200">
                  {stage}
                </div>
                {index < project.architectureFlow.length - 1 && (
                  <div className="flex items-center justify-start pl-2 md:justify-center md:pl-0">
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 shrink-0 text-emerald-400/80 md:inline-block"
                    />
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-emerald-400/80 md:hidden"
                    >
                      ↓
                    </span>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {/*
          Optional demo media drop-in spot:
          When you have a recorded demo clip or GIF (e.g., public/believefit-demo.mp4 or .gif),
          render it right here inside a subtle rounded-lg border border-zinc-800 overflow-hidden container:
          <div className="mt-6 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
            <video src="/believefit-demo.mp4" controls muted playsInline className="w-full" />
          </div>
        */}

        {/* Key Highlights */}
        <div className="mt-7">
          <h4 className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
            <Terminal className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>Key Highlights</span>
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-400">
            {project.highlights.map((highlight) => (
              <li key={highlight.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70"
                />
                <span>
                  <strong className="font-medium text-zinc-200">
                    {highlight.title}:
                  </strong>{' '}
                  {highlight.segments.map((segment, idx) =>
                    segment.code ? (
                      <code
                        key={idx}
                        className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[0.8125rem] text-zinc-200 ring-1 ring-zinc-800"
                      >
                        {segment.text}
                      </code>
                    ) : (
                      <Fragment key={idx}>{segment.text}</Fragment>
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Engineering Note */}
        <blockquote className="mt-7 border-l-2 border-emerald-500/60 bg-zinc-950/40 py-3 pl-4 pr-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
            What I learned
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
            {project.engineeringNote}
          </p>
        </blockquote>

        {/* Next Milestone */}
        <div className="mt-6 flex flex-col gap-1 border-t border-zinc-800/80 pt-5 text-sm sm:flex-row sm:items-baseline sm:gap-2">
          <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-500">
            Next milestone:
          </span>
          <span className="text-zinc-300">{project.nextMilestone}</span>
        </div>
      </article>
    </section>
  );
}
