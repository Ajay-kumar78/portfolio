import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  PORTFOLIO_PROFILE,
  PROCESS_STEPS,
  TECH_STACK,
} from '../data/portfolio';
import { projects } from '../data/projects';

const ABOUT_CREDENTIALS = [
  {
    value: `${projects.length}+`,
    label: 'Featured Builds',
  },
  {
    value: `${TECH_STACK.length}+`,
    label: 'Core Technologies',
  },
  {
    value: `0${PROCESS_STEPS.length}`,
    label: 'Step Delivery Process',
  },
  {
    value: '100%',
    label: 'Responsive Craft',
  },
] as const;

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-14 relative py-14 sm:scroll-mt-16 sm:py-28"
    >

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-left lg:col-span-6"
          >
            <span className="inline-block rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
              ABOUT ME
            </span>

            <h2
              id="about-heading"
              className="font-display mt-3 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl sm:leading-[1.12] dark:text-white"
            >
              Building{' '}
              <span className="text-[#2563EB] dark:text-[#3B82F6]">
                Future-Ready
              </span>{' '}
              Digital Solutions
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#64748B] sm:mt-6 sm:space-y-4 sm:text-base dark:text-[#A1A1AA]">
              {PORTFOLIO_PROFILE.introduction.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-y-4">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="flex items-start gap-2 sm:gap-2.5">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] sm:h-4 sm:w-4 dark:text-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-[#111827] sm:text-sm dark:text-white">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col justify-center text-left lg:col-span-5 lg:col-start-8"
          >
            <ul className="space-y-2 text-sm font-medium text-[#111827] sm:space-y-2.5 sm:text-lg dark:text-white">
              {ABOUT_CREDENTIALS.map((stat) => (
                <li key={stat.label} className="tabular-nums">
                  {stat.value} {stat.label}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
