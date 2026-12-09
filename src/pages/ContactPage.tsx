// src\pages\ContactPage.tsx
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Printer,
  Building2,
  Navigation,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";
import { APEX_BUSINESSES } from "../data/businesses";
import BusinessEnquiryForm from "../components/BusinessEnquiryForm";
import apexContactImage from "../assets/images/contact.png";
const CONTACT = {
  company: "Apex Group",
  address: [
    "6-3-1109/5 & 6, 5th Floor,",
    "G.S. Mall, Somajiguda,",
    "Hyderabad – 500082,",
    "Telangana, India.",
  ],
  telephone: "+91 40 6636 9999",
  telephoneHref: "+914066369999",
  mobile: "+91 93999 99999",
  mobileHref: "+919399999999",
  fax: "+91 40 6682 2222",
  email: "info@apexgroup9.com",
};

const mapQuery = encodeURIComponent(
  "G.S. Mall, Somajiguda, Hyderabad, Telangana 500082, India",
);

const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const containerClass =
  "mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10 xl:px-12";

const paragraphClass =
  "text-sm leading-[1.8] text-[var(--apex-text-secondary)] sm:text-[15px]";

const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--apex-border)] bg-[var(--apex-bg)] px-4 py-2.5 text-[13px] font-medium text-[var(--apex-text-primary)] transition-colors duration-200 hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]";

function CorporateOfficeDetails() {
  const iconClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#F28C28]/20 bg-[#F28C28]/10 text-[#F28C28]";

  const contactLinkClass =
    "block break-words text-sm font-medium leading-[1.9] text-[var(--apex-text-primary)] transition-colors hover:text-[#F28C28] focus-visible:outline-2 focus-visible:outline-[#F28C28]";

  return (
    <div className="min-w-0">
      <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F28C28]">
        <span className="h-px w-6 bg-[#F28C28]" />
        Get in Touch
      </div>

      <h2 className="mt-3 max-w-md font-display text-2xl font-semibold leading-[1.25] tracking-tight sm:text-3xl">
        Connect with Apex Group.
      </h2>

      <p className={`${paragraphClass} mt-4 max-w-md`}>
        For business enquiries, product information, quotations and potential
        partnerships, reach out to our corporate office or select the relevant
        business division.
      </p>

      <div className="mt-7 overflow-hidden rounded-lg border border-[var(--apex-border)] bg-[var(--apex-surface)]">
        <div className="flex items-center gap-3 border-b border-[var(--apex-border)] px-5 py-4">
          <Building2
            size={20}
            strokeWidth={1.6}
            className="text-[#F28C28]"
            aria-hidden="true"
          />

          <h3 className="font-display text-base font-semibold">
            Corporate Office
          </h3>
        </div>

        <div className="divide-y divide-[var(--apex-border)] px-5">
          <div className="flex items-start gap-3.5 py-5">
            <div className={iconClass}>
              <MapPin size={19} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--apex-text-secondary)]">
                Office Address
              </h4>

              <address className="mt-2 text-sm not-italic leading-[1.8] text-[var(--apex-text-primary)]">
                <span className="font-semibold">{CONTACT.company}</span>

                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline"
              >
                Get Directions
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5">
            <div className={iconClass}>
              <Phone size={18} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--apex-text-secondary)]">
                Telephone
              </h4>

              <div className="mt-2">
                <a
                  href={`tel:${CONTACT.telephoneHref}`}
                  className={contactLinkClass}
                >
                  {CONTACT.telephone}
                </a>

                <a
                  href={`tel:${CONTACT.mobileHref}`}
                  className={contactLinkClass}
                >
                  {CONTACT.mobile}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5">
            <div className={iconClass}>
              <Mail size={19} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--apex-text-secondary)]">
                Email Address
              </h4>

              <a
                href={`mailto:${CONTACT.email}`}
                className={`${contactLinkClass} mt-2 [overflow-wrap:anywhere]`}
              >
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5">
            <div className={iconClass}>
              <Printer size={19} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--apex-text-secondary)]">
                Fax
              </h4>

              <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--apex-text-primary)]">
                {CONTACT.fax}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-md border border-[#F28C28]/20 bg-[#F28C28]/5 p-4">
        <Info
          size={18}
          strokeWidth={1.7}
          className="mt-0.5 shrink-0 text-[#F28C28]"
        />

        <div>
          <h3 className="text-sm font-semibold">
            Planning a business enquiry?
          </h3>

          <p className="mt-1.5 text-xs leading-[1.8] text-[var(--apex-text-secondary)]">
            Include your preferred location, application, quantities and
            expected supply requirements wherever possible.
          </p>
        </div>
      </div>
    </div>
  );
}

function OfficeLocation() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      aria-labelledby="office-location-heading"
      className="border-y border-[var(--apex-border)] bg-[var(--apex-surface)]"
    >
      <div className={`${containerClass} py-8 sm:py-10`}>
        <div className="mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F28C28]">
              <span className="h-px w-6 bg-[#F28C28]" />
              Visit Us
            </div>

            <h2
              id="office-location-heading"
              className="mt-2.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Find Our Office.
            </h2>

            <p className={`${paragraphClass} mt-2`}>
              Somajiguda, Hyderabad, Telangana, India.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${secondaryButtonClass} w-full sm:w-auto`}
          >
            <Navigation
              size={16}
              strokeWidth={1.7}
              className="text-[#F28C28]"
            />
            Open in Google Maps
            <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="relative isolate h-[240px] w-full overflow-hidden rounded-lg border border-[var(--apex-border)] bg-[var(--apex-bg)] sm:h-[300px] lg:h-[340px]">
          {!mapLoaded && (
            <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center gap-3">
              <MapPin size={30} strokeWidth={1.4} className="text-[#F28C28]" />

              <span className="text-xs text-[var(--apex-text-secondary)]">
                Loading office location...
              </span>
            </div>
          )}

          <iframe
            src={mapEmbedUrl}
            title="Apex Group corporate office location"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setMapLoaded(true)}
            className="block h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}

function BusinessDirectory() {
  return (
    <section
      aria-labelledby="business-directory-heading"
      className={`${containerClass} py-8 sm:py-10 lg:py-12`}
    >
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-10">
        <div>
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F28C28]">
            <span className="h-px w-6 bg-[#F28C28]" />
            Business Divisions
          </div>

          <h2
            id="business-directory-heading"
            className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
          >
            Connect With Our Businesses.
          </h2>
        </div>

        <p className={`${paragraphClass} max-w-md`}>
          Visit the respective business websites for more information about
          their products, services and specialised capabilities.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--apex-border)] bg-[var(--apex-surface)]">
        <div className="divide-y divide-[var(--apex-border)]">
          {APEX_BUSINESSES.map((business, index) => (
            <a
              key={business.id}
              href={business.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${business.name} website (opens in a new tab)`}
              className="group grid min-w-0 grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-4 transition-colors duration-200 hover:bg-[var(--apex-bg)] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F28C28] sm:gap-5 sm:px-6 sm:py-5"
            >
              <div className="relative h-[52px] w-[64px] shrink-0 overflow-hidden rounded-md border border-[var(--apex-border)] bg-[var(--apex-bg)] sm:h-[60px] sm:w-[84px]">
                {business.imageUrl ? (
                  <img
                    src={business.imageUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#F28C28]">
                    <Building2 size={22} strokeWidth={1.5} />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[10px] font-semibold tabular-nums text-[#F28C28]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="break-words text-[10px] leading-relaxed text-[var(--apex-text-secondary)] sm:text-xs">
                    {business.sector}
                  </span>
                </div>

                <h3 className="break-words font-display text-sm font-semibold leading-snug text-[var(--apex-text-primary)] transition-colors group-hover:text-[#F28C28] sm:text-base">
                  {business.name}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden text-xs font-medium text-[var(--apex-text-secondary)] transition-colors group-hover:text-[#F28C28] md:inline">
                  Visit Website
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--apex-border)] text-[#F28C28] transition-colors duration-200 group-hover:border-[#F28C28] group-hover:bg-[#F28C28] group-hover:text-[#111418]">
                  <ArrowUpRight size={17} strokeWidth={1.7} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  return (
    <main className="relative w-full overflow-x-clip apex-theme-bg pt-16 text-[var(--apex-text-primary)] lg:pt-20">
      <section
        aria-labelledby="contact-hero-heading"
        className="relative isolate flex min-h-[40svh] w-full items-center overflow-hidden bg-[#08121C] text-white"
      >
        {/* Background image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <img
            src={apexContactImage}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_center] sm:object-center"
          />

          {/* Horizontal gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08121C]/95 via-[#08121C]/65 to-[#08121C]/15" />

          {/* Bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08121C]/70 via-transparent to-black/10" />

          {/* Additional mobile contrast */}
          <div className="absolute inset-0 bg-[#08121C]/30 sm:bg-transparent" />
        </div>

        {/* Hero content */}
        <div
          className={`${containerClass} relative w-full py-10 sm:py-12 lg:py-16`}
        >
          <div className="max-w-3xl">
            {/* Section label */}
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-[#F28C28] sm:w-12"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F28C28] sm:text-xs">
                Let's Connect
              </span>
            </div>

            {/* Main heading */}
            <h1
              id="contact-hero-heading"
              className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight"
            >
              Great partnerships.
              <span className="mt-1 block text-[#F28C28]">Start here.</span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-[1.85] text-white/75 sm:mt-6 sm:text-base lg:text-lg">
              Connect with the right people, explore our business capabilities
              and discuss your next requirement with Apex Group.
            </p>
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#F28C28] via-[#F28C28]/30 to-transparent"
        />
      </section>

      <section
        id="contact"
        className={`${containerClass} scroll-mt-24 py-12 sm:py-16 lg:py-20`}
      >
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="w-full min-w-0 lg:col-span-5">
            <CorporateOfficeDetails />
          </div>
          <div className="w-full min-w-0 lg:col-span-7">
            <BusinessEnquiryForm />
          </div>
        </div>
      </section>

      <OfficeLocation />

      <BusinessDirectory />
    </main>
  );
}

export default ContactPage;
