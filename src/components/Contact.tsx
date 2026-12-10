import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { ContactForm } from './ContactForm';

interface ContactProps {
  selectedService?: string;
}

export function Contact({ selectedService }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-14 border-t border-[#E5E7EB] bg-[#F8FAFC] py-14 sm:scroll-mt-16 sm:py-28 dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="text-left lg:col-span-5 lg:pt-2">
            <span className="inline-block rounded-full border border-[#E5E7EB] bg-white px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
              GET IN TOUCH
            </span>
            <h2
              id="contact-heading"
              className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl dark:text-white"
            >
              Let&apos;s{' '}
              <span className="text-[#2563EB] dark:text-[#3B82F6]">
                Collaborate
              </span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#64748B] sm:mt-4 sm:text-base dark:text-[#A1A1AA]">
              Have a project idea or need a modern digital solution? Let&apos;s
              discuss your requirements and turn your vision into reality.
            </p>

            <dl className="mt-7 space-y-3 sm:mt-10 sm:space-y-4">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs sm:gap-x-5 sm:text-sm">
                <dt className="w-18 shrink-0 text-[#64748B] sm:w-20 dark:text-[#A1A1AA]">
                  Email
                </dt>
                <dd className="font-medium text-[#111827] dark:text-white">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="break-all transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:hover:text-[#3B82F6]"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs sm:gap-x-5 sm:text-sm">
                <dt className="w-18 shrink-0 text-[#64748B] sm:w-20 dark:text-[#A1A1AA]">
                  Phone
                </dt>
                <dd className="font-medium tabular-nums text-[#111827] dark:text-white">
                  <a
                    href={PORTFOLIO_PROFILE.phoneHref}
                    className="transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:hover:text-[#3B82F6]"
                  >
                    {PORTFOLIO_PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs sm:gap-x-5 sm:text-sm">
                <dt className="w-18 shrink-0 text-[#64748B] sm:w-20 dark:text-[#A1A1AA]">
                  Location
                </dt>
                <dd className="font-medium text-[#111827] dark:text-white">
                  {PORTFOLIO_PROFILE.location}
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs sm:gap-x-5 sm:text-sm">
                <dt className="w-18 shrink-0 text-[#64748B] sm:w-20 dark:text-[#A1A1AA]">
                  WhatsApp
                </dt>
                <dd className="font-medium">
                  <a
                    href={PORTFOLIO_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:text-[#3B82F6] dark:hover:text-[#60A5FA]"
                  >
                    Chat on WhatsApp →
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <ContactForm selectedService={selectedService} />
          </div>
        </div>
      </div>
    </section>
  );
}
