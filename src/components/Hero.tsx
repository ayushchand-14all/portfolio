import { ArrowRight, FileText, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const { identity } = portfolio;
  const hasResume = identity.resumeUrl.trim().length > 0;
  const hasEmail = identity.email.trim().length > 0;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-20 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-emerald-400 sm:text-sm">
          {identity.role}
        </p>

        <h1
          id="hero-heading"
          className="mt-4 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
        >
          {identity.name}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {identity.pitch}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            <span>View BelieveFit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub profile (${identity.githubHandle})`}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={identity.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <LeetCodeIcon className="h-4 w-4" />
            <span>LeetCode</span>
          </a>

          {hasResume && (
            <a
              href={identity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          )}

          {hasEmail && (
            <a
              href={`mailto:${identity.email}`}
              aria-label={`Send email to ${identity.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
