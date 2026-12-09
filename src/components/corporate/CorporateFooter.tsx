// src/components/corporate/CorporateFooter.tsx
import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Printer,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import { businessPage, sectionPage, sectionUrl } from "../../config/navigation";

import { APEX_BUSINESSES } from "../../data/businesses";

import type { useThemeMode } from "../../hooks/useThemeMode";

import logoBlack from "../../assets/images/logo-black.png";
import logoWhite from "../../assets/images/logo-white.png";

/* =========================================================
   CONTACT INFORMATION
========================================================= */

const CONTACT = {
  address: [
    "Apex Group, G.S. Mall, 5th Floor,",
    "Somajiguda, Hyderabad - 500082,",
    "Telangana, India.",
  ],
  phones: [
    {
      label: "+91 40 6636 9999",
      href: "tel:+914066369999",
    },
    {
      label: "+91 93999 99999",
      href: "tel:+919399999999",
    },
  ],
  email: "info@apexgroup9.com",
  fax: "+91 40 6682 2222",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=GS+Mall+Somajiguda+Hyderabad",
};

/* =========================================================
   SOCIAL MEDIA
========================================================= */
const SOCIAL_LINKS = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "",
    className:
      "border-[#1877F2]/25 bg-[#1877F2]/10 text-[#1877F2] hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "",
    className:
      "border-[#E4405F]/25 bg-[#E4405F]/10 text-[#E4405F] hover:border-[#E4405F] hover:bg-gradient-to-tr hover:from-[#FEDA75] hover:via-[#D62976] hover:to-[#4F5BD5] hover:text-white",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "",
    className:
      "border-[#0A66C2]/25 bg-[#0A66C2]/10 text-[#0A66C2] hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "",
    className:
      "border-[#FF0000]/25 bg-[#FF0000]/10 text-[#FF0000] hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "",
    className:
      "border-[#25D366]/25 bg-[#25D366]/10 text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366] hover:text-white",
  },
];

/* =========================================================
   NAVIGATION
========================================================= */

const QUICK_LINKS = [
  { id: "about", title: "About Us" },
  { id: "businesses", title: "Our Businesses" },
  { id: "industries", title: "Industries" },
  { id: "contact", title: "Contact Us" },
];

const LEGAL_LINKS = [
  {
    title: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
  },
];

/* =========================================================
   SHARED STYLES
========================================================= */

const container =
  "mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20";

const footerLink =
  "group inline-flex min-w-0 items-start gap-2 text-sm leading-[1.8] text-[var(--apex-text-secondary)] transition-colors duration-300 hover:text-[#F28C28]";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]";

const socialClass =
  "group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md sm:h-11 sm:w-11";

const contactIconClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F28C28]/15 bg-[#F28C28]/10 text-[#F28C28]";

/* =========================================================
   TYPES
========================================================= */

interface CorporateFooterProps {
  theme: ReturnType<typeof useThemeMode>["theme"];
  onNavigateSection?: (id: string) => void;
}

/* =========================================================
   FOOTER HEADING
========================================================= */
function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[var(--apex-text-primary)] sm:mb-6 sm:text-sm">
      <span aria-hidden="true" className="h-[2px] w-6 shrink-0 bg-[#F28C28]" />

      {children}
    </h2>
  );
}

/* =========================================================
   SOCIAL ICONS
========================================================= */

function SocialLinks() {
  return (
    <div className="mt-6 sm:mt-8">
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--apex-text-secondary)]">
        Follow us
      </h3>

      <div className="flex flex-wrap items-center gap-2.5">
        {SOCIAL_LINKS.map((social) => {
          const Icon = social.icon;

          const hasLink = social.href.trim().length > 0;

          const classes = `${socialClass} ${social.className}`;

          const icon = (
            <Icon
              size={19}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 motion-safe:group-hover:scale-110"
            />
          );

          if (!hasLink) {
            return (
              <span
                key={social.name}
                role="img"
                aria-label={`${social.name} — link unavailable`}
                title={`${social.name} — coming soon`}
                className={`${classes} cursor-default`}
              >
                {icon}
              </span>
            );
          }

          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Apex Group on ${social.name}`}
              title={`Follow us on ${social.name}`}
              className={`${classes} ${focus}`}
            >
              {icon}
            </a>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   CONTACT DETAILS
========================================================= */

function FooterContact() {
  return (
    <div className="min-w-0">
      <FooterHeading>Corporate Office</FooterHeading>

      <address className="space-y-5 not-italic">
        {/* Address */}
        <div className="flex min-w-0 items-start gap-3">
          <div className={contactIconClass}>
            <MapPin size={19} strokeWidth={1.7} />
          </div>

          <div className="min-w-0">
            <h3 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--apex-text-secondary)]">
              Office Address
            </h3>

            <p className="text-sm leading-[1.85] text-[var(--apex-text-primary)]">
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>

            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline hover:underline-offset-4 ${focus}`}
            >
              Get Directions
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Telephone */}
        <div className="flex min-w-0 items-start gap-3">
          <div className={contactIconClass}>
            <Phone size={18} strokeWidth={1.7} />
          </div>

          <div className="min-w-0">
            <h3 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--apex-text-secondary)]">
              Telephone
            </h3>

            <div className="flex flex-col gap-1">
              {CONTACT.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className={`text-sm leading-relaxed text-[var(--apex-text-primary)] transition-colors hover:text-[#F28C28] ${focus}`}
                >
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="flex min-w-0 items-start gap-3">
          <div className={contactIconClass}>
            <Mail size={18} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--apex-text-secondary)]">
              Email Address
            </h3>

            <a
              href={`mailto:${CONTACT.email}`}
              className={`block text-sm leading-relaxed text-[var(--apex-text-primary)] transition-colors hover:text-[#F28C28] [overflow-wrap:anywhere] ${focus}`}
            >
              {CONTACT.email}
            </a>
          </div>
        </div>

        {/* Fax */}
        <div className="flex min-w-0 items-start gap-3">
          <div className={contactIconClass}>
            <Printer size={18} strokeWidth={1.7} />
          </div>

          <div className="min-w-0">
            <h3 className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--apex-text-secondary)]">
              Fax
            </h3>

            <p className="text-sm leading-relaxed text-[var(--apex-text-primary)]">
              {CONTACT.fax}
            </p>
          </div>
        </div>
      </address>
    </div>
  );
}

/* =========================================================
   MAIN FOOTER
========================================================= */

export function CorporateFooter({
  theme,
  onNavigateSection,
}: CorporateFooterProps) {
  const { pathname } = useLocation();

  const isHome = pathname === "/";
  const isDay = theme === "day";

  const isPlainClick = (event: MouseEvent<HTMLAnchorElement>) =>
    event.button === 0 &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    !event.altKey;

  /* Back to top */
  const handleBackToTop = () => {
    if (isHome && onNavigateSection) {
      onNavigateSection("top");
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  /* Preserve existing homepage section navigation */
  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (
      !sectionPage(id) &&
      isHome &&
      onNavigateSection &&
      isPlainClick(event)
    ) {
      event.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <footer className="relative z-10 w-full overflow-hidden border-t border-[var(--apex-border)] apex-theme-bg text-[var(--apex-text-primary)]">
      {/* Top accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F28C28] to-transparent"
      />

      {/* =================================================
          MAIN FOOTER GRID
      ================================================= */}

      <div className={`${container} py-10 sm:py-14 lg:py-16`}>
        <div className="grid min-w-0 grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-12 lg:gap-x-8 xl:gap-x-12">
          {/* COLUMN 01 — BRAND */}
          <div className="col-span-2 min-w-0 lg:col-span-3">
            <Link
              to="/"
              aria-label="Apex Group Home"
              onClick={(event) => {
                if (isHome && isPlainClick(event)) {
                  event.preventDefault();
                  handleBackToTop();
                }
              }}
              className={`inline-block max-w-full ${focus}`}
            >
              <img
                src={isDay ? logoBlack : logoWhite}
                alt="Apex Group"
                loading="lazy"
                decoding="async"
                className="block h-12 w-auto max-w-full object-contain object-left sm:h-14 lg:max-w-[240px]"
              />
            </Link>

            <p className="mt-4 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.15em] text-[#F28C28] sm:text-xs">
              Powering a world in motion.
            </p>

            <p className="mt-4 max-w-md text-sm leading-[1.9] text-[var(--apex-text-secondary)]">
              Bringing together energy, transportation, industrial oils,
              lubricants and fuel solutions to support the evolving needs of
              industries and everyday mobility.
            </p>

            <SocialLinks />
          </div>

          {/* COLUMN 02 — BUSINESSES */}
          <div className="col-span-1 min-w-0 lg:col-span-3">
            <FooterHeading>Our Businesses</FooterHeading>

            <ul className="space-y-3.5 sm:space-y-4">
              {APEX_BUSINESSES.map((business) => {
                const path = businessPage(business.id);

                const content = (
                  <>
                    <span className="min-w-0 break-words">{business.name}</span>

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-[#F28C28] opacity-60 transition-all duration-300 group-hover:opacity-100 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </>
                );

                return (
                  <li key={business.id}>
                    {path ? (
                      <Link
                        to={path}
                        aria-current={pathname === path ? "page" : undefined}
                        className={`${footerLink} ${focus} ${
                          pathname === path ? "!text-[#F28C28]" : ""
                        }`}
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={business.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${footerLink} ${focus}`}
                      >
                        {content}
                        <span className="sr-only">Opens in a new tab</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* COLUMN 03 — QUICK LINKS */}
          <div className="col-span-1 min-w-0 lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>

            <ul className="space-y-3.5 sm:space-y-4">
              <li>
                <Link
                  to="/"
                  onClick={(event) => {
                    if (isHome && isPlainClick(event)) {
                      event.preventDefault();
                      handleBackToTop();
                    }
                  }}
                  aria-current={isHome ? "page" : undefined}
                  className={`${footerLink} ${focus}`}
                >
                  Home
                </Link>
              </li>

              {QUICK_LINKS.map(({ id, title }) => {
                const active = pathname === sectionPage(id);

                return (
                  <li key={id}>
                    <Link
                      to={sectionUrl(id)}
                      onClick={(event) => handleSectionClick(event, id)}
                      aria-current={active ? "page" : undefined}
                      className={`${footerLink} ${focus} ${
                        active ? "!text-[#F28C28]" : ""
                      }`}
                    >
                      {title}
                    </Link>
                  </li>
                );
              })}

              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`${footerLink} ${focus} ${
                      pathname === link.href ? "!text-[#F28C28]" : ""
                    }`}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 04 — CONTACT */}
          <div className="col-span-2 min-w-0 border-t border-[var(--apex-border)] pt-8 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <FooterContact />
          </div>
        </div>
      </div>

      {/* =================================================
          BOTTOM FOOTER
      ================================================= */}

      <div className="border-t border-[var(--apex-border)] bg-[var(--apex-surface)]">
        <div
          className={`${container} flex flex-col items-center justify-between gap-5 py-6 sm:py-7 lg:flex-row lg:gap-8`}
        >
          {/* Copyright */}
          <p className="text-center text-xs leading-relaxed text-[var(--apex-text-secondary)] sm:text-sm lg:text-left">
            © {new Date().getFullYear()} Apex Group. All rights reserved.
          </p>

          {/* Developer credit */}
          <p className="text-center text-xs leading-relaxed text-[var(--apex-text-secondary)] sm:text-sm">
            Powered by{" "}
            <a
              href="https://www.outrightcreators.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-1.5 font-semibold text-[#F28C28] hover:underline hover:underline-offset-4 ${focus}`}
            >
              Outright Creators
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </a>
          </p>

          {/* Back to top */}
          <button
            type="button"
            onClick={handleBackToTop}
            className={`group inline-flex min-h-11 shrink-0 items-center justify-center gap-3 rounded-lg border border-[var(--apex-border)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--apex-text-secondary)] transition-all duration-300 hover:border-[#F28C28] hover:text-[#F28C28] ${focus}`}
          >
            Back to Top
            <ArrowUp
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default CorporateFooter;
