import { TECH_STACK } from '../data/portfolio';
import { duplicateForInfiniteTrack } from '../utils/portfolio';

function TechMark({ name }: { name: string }) {
  switch (name) {
    case 'JavaScript':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F7DF1E] font-mono text-[9px] font-bold text-[#111827] sm:h-6 sm:w-6 sm:text-[10px]">
          JS
        </span>
      );
    case 'TypeScript':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#3178C6] font-mono text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
          TS
        </span>
      );
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#06B6D4] sm:h-5 sm:w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111827] font-display text-[10px] font-bold text-white sm:h-6 sm:w-6 sm:text-[11px] dark:bg-white dark:text-[#0A0A0A]">
          N
        </span>
      );
    case 'Node.js':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#339933]/15 font-mono text-[9px] font-bold text-[#339933] sm:h-6 sm:w-6 sm:text-[10px]">
          Js
        </span>
      );
    case 'Express.js':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#111827]/10 font-mono text-[9px] font-bold text-[#111827] sm:h-6 sm:w-6 sm:text-[10px] dark:bg-white/10 dark:text-white">
          ex
        </span>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#10B981] sm:h-5 sm:w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 2C9.5 6 7 9.2 7 13.4c0 3.2 2 5.9 4.5 6.8V22h1v-1.8c2.5-.9 4.5-3.6 4.5-6.8C17 9.2 14.5 6 12 2Z" />
        </svg>
      );
    case 'MySQL':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#00758F]/15 font-mono text-[8px] font-bold text-[#00758F] sm:h-6 sm:w-6 sm:text-[9px] dark:text-[#38BDF8]">
          SQL
        </span>
      );
    case 'HTML5':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#E34F26] font-mono text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
          H5
        </span>
      );
    case 'CSS3':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#1572B6] font-mono text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
          C3
        </span>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#38BDF8] sm:h-5 sm:w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      );
    case 'Git':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F05032]/15 font-mono text-[9px] font-bold text-[#F05032] sm:h-6 sm:w-6 sm:text-[10px]">
          git
        </span>
      );
    default:
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111827] font-mono text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px] dark:bg-white dark:text-[#0A0A0A]">
          GH
        </span>
      );
  }
}

export function TechMarquee() {
  const repeatedTech = duplicateForInfiniteTrack(TECH_STACK);

  return (
    <section
      aria-label="Technologies and tools"
      className="marquee-wrapper relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent_0%,#000_8%,#000_92%,transparent_100%)] sm:py-7"
    >
      <div className="marquee-track flex items-center gap-2.5 px-2 sm:gap-4">
        {repeatedTech.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            aria-hidden={index >= TECH_STACK.length ? true : undefined}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[#2563EB]/50 sm:gap-3 sm:px-5 sm:py-3 dark:border-[#27272A] dark:bg-[#111111] dark:shadow-none dark:hover:border-[#3B82F6]/50"
          >
            <TechMark name={tech.name} />
            <span className="font-display text-xs font-semibold tracking-tight text-[#111827] whitespace-nowrap sm:text-sm dark:text-white">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
