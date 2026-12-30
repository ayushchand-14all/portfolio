import { portfolio } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        01 · About
      </p>
      <h2
        id="about-heading"
        className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
      >
        About Me
      </h2>

      <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
        {portfolio.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
