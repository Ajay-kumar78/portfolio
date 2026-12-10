import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.01, y: 10 };
  const revealAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-14 relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between px-4 pt-10 pb-8 sm:scroll-mt-16 sm:min-h-[calc(100svh-4rem)] sm:px-6 sm:pt-24 sm:pb-12 lg:px-8"
    >

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center text-center">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.p
            initial={revealInitial}
            animate={revealAnimate}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mb-3 text-xs font-medium text-[#64748B] sm:mb-4 sm:text-base dark:text-[#A1A1AA]"
          >
            {PORTFOLIO_PROFILE.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={revealInitial}
            animate={revealAnimate}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              delay: prefersReducedMotion ? 0 : 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display text-[clamp(2rem,8.5vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827] [text-wrap:balance] sm:text-[clamp(2.65rem,6.2vw,4.75rem)] sm:leading-[1.06] dark:text-white"
          >
            Crafting{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">Digital</span>
            <br />
            Experiences That{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">Convert</span>
          </motion.h1>

          <motion.p
            initial={revealInitial}
            animate={revealAnimate}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:mt-6 sm:text-lg dark:text-[#A1A1AA]"
          >
            I build modern websites, powerful web applications, and smart
            automation solutions to help businesses grow in the digital world.
          </motion.p>

          <motion.div
            initial={revealInitial}
            animate={revealAnimate}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
          >
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-7 sm:py-3 sm:text-sm dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
            >
              <span>Start Your Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </a>

            <a
              href="#portfolio"
              onClick={(e) => handleAnchorClick(e, 'portfolio')}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold text-[#111827] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-7 sm:py-3 sm:text-sm dark:border-[#27272A] dark:bg-[#111111] dark:text-white dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
            >
              View My Work
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.22,
          delay: prefersReducedMotion ? 0 : 0.12,
        }}
        className="mt-6 flex justify-center sm:mt-10"
      >
        <a
          href="#about"
          onClick={(e) => handleAnchorClick(e, 'about')}
          className="group flex flex-col items-center gap-2 px-3 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#64748B] transition-colors duration-200 hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:gap-2.5 sm:text-[11px] dark:text-[#A1A1AA] dark:hover:text-white"
        >
          <span>Scroll to Explore</span>
          <span
            aria-hidden="true"
            className="flex h-7 w-4.5 items-start justify-center rounded-full border border-[#D4D4D8] p-1 transition-colors group-hover:border-[#2563EB] dark:border-[#3F3F46] dark:group-hover:border-[#3B82F6]"
          >
            <span
              className={`h-1.5 w-1 rounded-full bg-[#111827] dark:bg-white ${
                prefersReducedMotion ? '' : 'animate-bounce'
              }`}
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
