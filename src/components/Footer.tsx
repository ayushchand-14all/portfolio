import { ArrowUp } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono">{portfolio.footer}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-zinc-400 transition-colors hover:text-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 rounded-sm"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
