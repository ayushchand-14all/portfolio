import { ArrowUpRight, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const { identity, connect } = portfolio;
  const hasEmail = identity.email.trim().length > 0;

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        05 · Connect
      </p>
      <h2
        id="connect-heading"
        className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
      >
        Connect &amp; What I&apos;m Open To
      </h2>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
        {connect.description}
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={identity.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub (${identity.githubHandle})`}
          className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        >
          <span className="flex items-center gap-3">
            <GitHubIcon className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-zinc-50" />
            <span className="flex flex-col">
              <span className="text-sm font-medium text-zinc-100">GitHub</span>
              <span className="font-mono text-xs text-zinc-500">
                {identity.githubHandle}
              </span>
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-emerald-400"
            aria-hidden="true"
          />
        </a>

        <a
          href={identity.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        >
          <span className="flex items-center gap-3">
            <LinkedInIcon className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-zinc-50" />
            <span className="flex flex-col">
              <span className="text-sm font-medium text-zinc-100">LinkedIn</span>
              <span className="font-mono text-xs text-zinc-500">ayush-chand-</span>
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-emerald-400"
            aria-hidden="true"
          />
        </a>

        <a
          href={identity.leetcodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode profile"
          className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
        >
          <span className="flex items-center gap-3">
            <LeetCodeIcon className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-zinc-50" />
            <span className="flex flex-col">
              <span className="text-sm font-medium text-zinc-100">LeetCode</span>
              <span className="font-mono text-xs text-zinc-500">ayush_chand_775</span>
            </span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-emerald-400"
            aria-hidden="true"
          />
        </a>

        {hasEmail && (
          <a
            href={`mailto:${identity.email}`}
            aria-label={`Email ${identity.email}`}
            className="group flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3.5 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:col-span-2 lg:col-span-3"
          >
            <span className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-sm font-medium text-zinc-100">Email</span>
                <span className="font-mono text-xs text-zinc-400">{identity.email}</span>
              </span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-emerald-400"
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </section>
  );
}
