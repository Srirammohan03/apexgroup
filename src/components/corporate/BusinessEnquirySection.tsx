// src/components/corporate/BusinessEnquirySection.tsx

import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Building2,
} from "lucide-react";

import { SectionHeading, SectionShell } from "./SectionShell";
import BusinessEnquiryForm from "../BusinessEnquiryForm";

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: "Email us",
    value: "info@apexgroup9.com",
    href: "mailto:info@apexgroup9.com",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+91 40 6636 9999",
    href: "tel:+914066369999",
  },
  {
    icon: MapPin,
    label: "Corporate office",
    value: "Somajiguda, Hyderabad, Telangana, India",
    href: "https://www.google.com/maps/search/?api=1&query=GS+Mall+Somajiguda+Hyderabad",
  },
];

export function BusinessEnquirySection() {
  return (
    <SectionShell id="contact">
      <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 xl:gap-20">
        {/* Left side — content and contact details */}
        <div className="min-w-0">
          <SectionHeading
            id="contact"
            eyebrow="Business enquiries"
            title="Discuss your next requirement with Apex Group."
            description="Connect with our team to explore products, services, business opportunities and specialist solutions across our business divisions."
          />

          {/* Business information */}
          <div
            data-corporate-reveal
            className="mt-6 flex items-start gap-4 rounded-xl border border-[#F28C28]/20 bg-[#F28C28]/5 p-4 sm:p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/10 text-[#F28C28]">
              <Building2 size={22} strokeWidth={1.6} />
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold text-[var(--apex-text-primary)]">
                Let's build something together.
              </h3>

              <p className="mt-2 text-sm leading-[1.8] text-[var(--apex-text-secondary)]">
                For quotations, product availability and technical
                specifications, include your preferred location, application and
                quantities wherever possible.
              </p>
            </div>
          </div>

          {/* Contact information */}
          <div data-corporate-reveal className="mt-8 space-y-3 sm:mt-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#F28C28]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F28C28]">
                Connect directly
              </span>
            </div>

            {CONTACT_DETAILS.map((contact) => {
              const Icon = contact.icon;
              const isExternal = contact.href.startsWith("https://");

              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-4 transition-colors duration-300 hover:border-[#F28C28]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] sm:gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#F28C28]/15 bg-[#F28C28]/10 text-[#F28C28] transition-colors duration-300 group-hover:bg-[#F28C28] group-hover:text-[#101820]">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-medium uppercase tracking-wider text-[var(--apex-text-secondary)]">
                      {contact.label}
                    </span>

                    <span className="mt-1 block break-words text-sm font-semibold leading-relaxed text-[var(--apex-text-primary)] transition-colors group-hover:text-[#F28C28] [overflow-wrap:anywhere]">
                      {contact.value}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--apex-text-secondary)] transition-colors group-hover:text-[#F28C28]"
                  />
                </a>
              );
            })}
          </div>

          {/* Privacy information */}
          <div
            data-corporate-reveal
            className="mt-6 flex items-start gap-3 border-l-2 border-[#F28C28] pl-4"
          >
            <ShieldCheck
              size={19}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#F28C28]"
              aria-hidden="true"
            />

            <p className="text-xs leading-[1.8] text-[var(--apex-text-secondary)]">
              Your information will be used to process your enquiry and connect
              you with the relevant Apex Group business division.
            </p>
          </div>
        </div>

        {/* Right side — reusable Google Sheets enquiry form */}
        <div data-corporate-reveal className="w-full min-w-0">
          <BusinessEnquiryForm />
        </div>
      </div>
    </SectionShell>
  );
}

export default BusinessEnquirySection;
