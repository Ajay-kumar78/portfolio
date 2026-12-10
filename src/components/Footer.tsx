import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
] as const;

const FOOTER_SERVICES = [
  'Full Stack Development',
  'Custom Website Design',
  'Web Applications',
  'Automation Solutions',
] as const;

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.07a10.1 10.1 0 0 1 2.63-.35c.89 0 1.79.12 2.63.35 2.01-1.35 2.89-1.07 2.89-1.07.57 1.44.21 2.5.1 2.77.67.73 1.08 1.67 1.08 2.81 0 4.03-2.46 4.91-4.8 5.17.38.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const [linkedinNotice, setLinkedinNotice] = useState(false);
  const currentYear = new Date().getFullYear();
  const linkedinUrl = PORTFOLIO_PROFILE.socials.linkedin.url.trim();

  const socialButtonClass =
    'inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#64748B] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:h-10 sm:w-10 dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA] dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]';

  return (
    <footer className="border-t border-[#E5E7EB] bg-white pt-12 pb-8 sm:pt-16 sm:pb-10 dark:border-[#27272A] dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-center md:grid-cols-2 lg:grid-cols-12 sm:gap-10 lg:gap-8">
          <div className="col-span-2 flex flex-col items-center md:col-span-1 lg:col-span-4">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="font-display inline-block text-xl font-extrabold tracking-[-0.025em] text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:text-2xl dark:text-white"
            >
              {PORTFOLIO_PROFILE.brand}
              <span
                className="text-[#2563EB] dark:text-[#3B82F6]"
                aria-hidden="true"
              >
                .
              </span>
            </a>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#64748B] sm:mt-4 sm:text-sm dark:text-[#A1A1AA]">
              {PORTFOLIO_PROFILE.footerBio}
            </p>

            <div className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href={PORTFOLIO_PROFILE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ajay Kumar on GitHub"
                className={socialButtonClass}
              >
                <GitHubIcon />
              </a>

              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ajay Kumar on LinkedIn"
                  className={socialButtonClass}
                >
                  <LinkedInIcon />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setLinkedinNotice((prev) => !prev)}
                  aria-label="LinkedIn profile link (configurable)"
                  title="LinkedIn URL configurable in src/data/portfolio.ts"
                  className={socialButtonClass}
                >
                  <LinkedInIcon />
                </button>
              )}

              <a
                href={PORTFOLIO_PROFILE.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ajay Kumar on Instagram"
                className={socialButtonClass}
              >
                <InstagramIcon />
              </a>
            </div>

            {linkedinNotice && !linkedinUrl && (
              <p className="mt-3 text-xs text-[#64748B] dark:text-[#A1A1AA]">
                LinkedIn profile URL is configurable in{' '}
                <code className="font-mono text-[#111827] dark:text-white">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            )}
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-display text-xs font-semibold text-[#111827] sm:text-sm dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-2.5 sm:text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="inline-block py-0.5 text-[#64748B] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:text-[#A1A1AA] dark:hover:text-[#3B82F6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-display text-xs font-semibold text-[#111827] sm:text-sm dark:text-white">
              Services
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-2.5 sm:text-sm">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('services');
                    }}
                    className="inline-block py-0.5 text-[#64748B] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:text-[#A1A1AA] dark:hover:text-[#3B82F6]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h3 className="font-display text-xs font-semibold text-[#111827] sm:text-sm dark:text-white">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#64748B] sm:mt-4 sm:space-y-2.5 sm:text-sm dark:text-[#A1A1AA]">
              <li>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-block break-all py-0.5 transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:hover:text-[#3B82F6]"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_PROFILE.phoneHref}
                  className="inline-block py-0.5 tabular-nums transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:hover:text-[#3B82F6]"
                >
                  {PORTFOLIO_PROFILE.phone}
                </a>
              </li>
              <li className="py-0.5">{PORTFOLIO_PROFILE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E5E7EB] pt-6 text-center text-xs text-[#64748B] sm:mt-14 sm:pt-8 dark:border-[#27272A] dark:text-[#A1A1AA]">
          <p>© {currentYear} Ajay Kumar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
