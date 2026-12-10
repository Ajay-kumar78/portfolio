import { SERVICES } from '../data/services';
import { ServiceCard } from './ServiceCard';

interface ServicesProps {
  onSelectService: (serviceOption: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-14 border-t border-[#E5E7EB] bg-[#F8FAFC] py-14 sm:scroll-mt-16 sm:py-28 dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E5E7EB] bg-white px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
            OUR SERVICES
          </span>
          <h2
            id="services-heading"
            className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl dark:text-white"
          >
            Comprehensive{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">
              Digital Solutions
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:mt-4 sm:text-base dark:text-[#A1A1AA]">
            I provide modern digital solutions to transform ideas into powerful
            online experiences.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:mt-14 sm:gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onLearnMore={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
