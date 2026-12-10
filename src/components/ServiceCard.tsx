import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Code2,
  Layers,
  Layout,
  Server,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../data/services';

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  code: Code2,
  layout: Layout,
  layers: Layers,
  workflow: Workflow,
  server: Server,
  smartphone: Smartphone,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onLearnMore: (serviceContactOption: string) => void;
}

export function ServiceCard({
  service,
  index,
  onLearnMore,
}: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[service.icon];

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.35,
        delay: prefersReducedMotion ? 0 : index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-sm sm:p-8 md:items-center md:text-center dark:border-[#27272A] dark:bg-[#111111] dark:hover:border-[#3B82F6]"
    >
      <div className="flex flex-col md:items-center">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] transition-colors duration-200 group-hover:border-[#2563EB]/40 group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB] sm:h-12 sm:w-12 dark:border-[#27272A] dark:bg-[#18181B] dark:text-white dark:group-hover:border-[#3B82F6]/40 dark:group-hover:bg-[#3B82F6]/15 dark:group-hover:text-[#3B82F6]">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>

        <h3 className="font-display mt-4 text-lg font-bold tracking-tight text-[#111827] sm:mt-6 sm:text-xl dark:text-white">
          {service.title}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:mt-3 sm:text-sm dark:text-[#A1A1AA]">
          {service.description}
        </p>
      </div>

      <div className="mt-4 flex sm:mt-6 md:justify-center">
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            onLearnMore(service.contactOption);
          }}
          className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-semibold text-[#111827] transition-colors duration-200 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:min-h-[36px] sm:gap-2 sm:text-sm dark:text-white dark:hover:text-[#3B82F6]"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.article>
  );
}
