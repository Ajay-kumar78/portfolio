import { MessageSquareQuote, Star } from 'lucide-react';
import { testimonials, type TestimonialItem } from '../data/testimonials';
import { duplicateForInfiniteTrack } from '../utils/portfolio';

function TestimonialCard({
  item,
  ariaHidden,
}: {
  item: TestimonialItem;
  ariaHidden?: boolean;
}) {
  return (
    <article
      aria-hidden={ariaHidden}
      className="flex w-[265px] shrink-0 flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 md:items-center md:text-center sm:w-[390px] sm:p-7 dark:border-[#27272A] dark:bg-[#111111]"
    >
      <div>
        <header>
          <p className="font-display text-xs font-bold text-[#111827] sm:text-sm dark:text-white">
            {item.clientName}
          </p>
          <p className="mt-0.5 text-[11px] text-[#64748B] sm:text-xs dark:text-[#A1A1AA]">
            {item.designation}
          </p>
        </header>

        <blockquote className="mt-3.5 text-xs italic leading-relaxed text-[#64748B] sm:mt-5 sm:text-base dark:text-[#A1A1AA]">
          “{item.review}”
        </blockquote>
      </div>

      <div
        className="mt-4 flex items-center gap-1 text-[#FBBF24] sm:mt-6 md:justify-center"
        aria-label={`${item.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, starIdx) => (
          <Star
            key={starIdx}
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
              starIdx < item.rating
                ? 'fill-current'
                : 'text-[#E5E7EB] dark:text-[#27272A]'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
    </article>
  );
}

export function Testimonials() {
  const hasTestimonials = testimonials.length > 0;
  const repeatedTestimonials = duplicateForInfiniteTrack(testimonials);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-14 relative overflow-hidden border-t border-[#E5E7EB] bg-white py-14 sm:scroll-mt-16 sm:py-28 dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 hero-grid-pattern [mask-image:radial-gradient(ellipse_85%_80%_at_50%_50%,#000_35%,transparent_100%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
            CLIENT FEEDBACK
          </span>
          <h2
            id="testimonials-heading"
            className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl dark:text-white"
          >
            What{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">
              Clients Say
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:mt-4 sm:text-base dark:text-[#A1A1AA]">
            Real experiences and feedback from people I&apos;ve worked with.
          </p>
        </div>

        {!hasTestimonials && (
          <div
            data-testid="testimonials-empty-state"
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center sm:px-12 sm:py-14 dark:border-[#27272A] dark:bg-[#111111]"
          >
            <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#2563EB] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#3B82F6]">
              <MessageSquareQuote className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-[#111827] dark:text-white">
              Verified Client Reviews Coming Soon
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              Only authentic feedback from real client collaborations is
              published here. Testimonials will appear automatically once added.
            </p>
          </div>
        )}
      </div>

      {hasTestimonials && (
        <div className="testimonial-wrapper relative mt-8 overflow-hidden sm:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-24 dark:from-[#0A0A0A]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-24 dark:from-[#0A0A0A]"
          />

          <div className="testimonial-track flex gap-4 px-4 sm:gap-6">
            {repeatedTestimonials.map((item, idx) => (
              <TestimonialCard
                key={`${item.id}-${idx}`}
                item={item}
                ariaHidden={idx >= testimonials.length ? true : undefined}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
