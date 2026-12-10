import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolio';

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-14 border-t border-[#E5E7EB] bg-[#F8FAFC] py-14 sm:scroll-mt-16 sm:py-28 dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E5E7EB] bg-white px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
            OUR PROCESS
          </span>
          <h2
            id="process-heading"
            className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl dark:text-white"
          >
            How I{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">
              Deliver Excellence
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:mt-4 sm:text-base dark:text-[#A1A1AA]">
            From the initial idea to the final launch, every project follows a
            structured development process.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 sm:mt-16 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {PROCESS_STEPS.map((step, index) => (
            <motion.li
              key={step.number}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group text-center"
            >
              <span className="font-display block text-3xl font-extrabold tabular-nums text-[#E5E7EB] transition-colors duration-200 group-hover:text-[#2563EB]/40 sm:text-4xl dark:text-[#27272A] dark:group-hover:text-[#3B82F6]/50">
                {step.number}
              </span>

              <h3 className="font-display mt-2 text-sm font-bold tracking-tight text-[#111827] sm:mt-3 sm:text-base dark:text-white">
                {step.title}
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] sm:mt-2 sm:text-sm dark:text-[#A1A1AA]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
