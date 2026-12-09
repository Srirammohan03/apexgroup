import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Scale,
  Printer,
  Mail,
  Phone,
  MapPin,
  List,
  type LucideIcon,
} from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
}

interface LegalPageLayoutProps {
  title: string;
  description: string;
  type: "terms" | "privacy";
  sections: LegalSection[];
}

const container =
  "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]";

const CONTACT = {
  email: "info@apexgroup9.com",
  phone: "+91 40 6636 9999",
  phoneHref: "tel:+914066369999",
  address:
    "Apex Group, G.S. Mall, 5th Floor, Somajiguda, Hyderabad - 500082, Telangana, India.",
};

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/10 text-[#F28C28]">
        <Icon size={19} strokeWidth={1.7} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--apex-text-secondary)]">
          {label}
        </p>

        {href ? (
          <a
            href={href}
            className={`mt-1 block break-words text-sm leading-relaxed transition-colors hover:text-[#F28C28] ${focus}`}
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-relaxed">{value}</p>
        )}
      </div>
    </div>
  );
}

export function LegalPageLayout({
  title,
  description,
  type,
  sections,
}: LegalPageLayoutProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");

  const mobileNavRef = useRef<HTMLDivElement>(null);

  const mobileButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const HeroIcon = type === "terms" ? Scale : ShieldCheck;

  const relatedPage =
    type === "terms"
      ? {
          title: "Privacy Policy",
          href: "/privacy-policy",
        }
      : {
          title: "Terms & Conditions",
          href: "/terms-and-conditions",
        };

  // Highlight the current section while scrolling.
  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const offset = window.innerWidth >= 1024 ? 150 : 180;

      let current = sections[0]?.id ?? "";

      for (const section of sections) {
        const element = document.getElementById(section.id);

        if (element && element.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sections]);

  // Keep the active mobile tab visible without scrolling the page.
  useEffect(() => {
    const nav = mobileNavRef.current;
    const button = mobileButtonsRef.current[activeSection];

    if (!nav || !button || nav.clientWidth === 0) return;

    const navRect = nav.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const left =
      nav.scrollLeft +
      buttonRect.left -
      navRect.left -
      (nav.clientWidth - button.clientWidth) / 2;

    nav.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    element.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <main className="min-w-0 bg-[var(--apex-bg)] pt-16 text-[var(--apex-text-primary)] lg:pt-20 print:pt-0">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#101820] text-white print:bg-white print:text-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden print:hidden"
        >
          <div className="absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-[#F28C28]/10 blur-[100px]" />

          <div className="absolute bottom-0 right-0 h-full w-1/2 bg-gradient-to-l from-[#F28C28]/5 to-transparent" />

          <HeroIcon
            size={320}
            strokeWidth={0.4}
            className="absolute right-[8%] top-1/2 hidden -translate-y-1/2 text-[#F28C28]/15 md:block"
          />
        </div>

        <div className={`${container} relative py-12 sm:py-16 lg:py-24`}>
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-white/60 print:hidden"
          >
            <Link to="/" className="transition-colors hover:text-[#F28C28]">
              Home
            </Link>

            <ChevronRight size={13} className="text-[#F28C28]" />

            <span aria-current="page" className="text-white">
              {title}
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#F28C28]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F28C28]">
                Legal Information
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight">
              {title}
              <span className="text-[#F28C28]">.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-[1.9] text-white/70 sm:text-base print:text-black">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 text-xs text-white/70 print:text-black">
                <ShieldCheck size={17} className="text-[#F28C28]" />
                Apex Group · Legal Information
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE TABLE OF CONTENTS */}
      <nav
        aria-label="Legal page sections"
        className="sticky top-16 z-30 border-b border-[var(--apex-border)] bg-[var(--apex-surface)] shadow-sm lg:hidden print:hidden"
      >
        <div
          ref={mobileNavRef}
          className="flex min-w-0 items-center gap-2 overflow-x-auto overscroll-x-contain px-5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section, index) => {
            const active = activeSection === section.id;

            return (
              <button
                key={section.id}
                ref={(element) => {
                  mobileButtonsRef.current[section.id] = element;
                }}
                type="button"
                aria-current={active ? "location" : undefined}
                onClick={() => scrollToSection(section.id)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#F28C28] bg-[#F28C28] text-[#101820]"
                    : "border-[var(--apex-border)] text-[var(--apex-text-secondary)]"
                } ${focus}`}
              >
                <span className="text-[10px] opacity-70">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {section.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className={`${container} py-8 sm:py-12 lg:py-16`}>
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-12 print:block">
          {/* DESKTOP SIDEBAR */}
          <aside className="sticky top-28 hidden min-w-0 lg:block print:hidden">
            <div className="overflow-hidden rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)]">
              <div className="flex items-center gap-3 border-b border-[var(--apex-border)] p-5">
                <List size={19} className="text-[#F28C28]" />

                <h2 className="text-sm font-bold">On this page</h2>
              </div>

              <nav
                aria-label="Table of contents"
                className="max-h-[calc(100dvh-280px)] space-y-1 overflow-y-auto p-3"
              >
                {sections.map((section, index) => {
                  const active = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      aria-current={active ? "location" : undefined}
                      className={`flex w-full items-start gap-3 rounded-md border-l-2 px-3 py-3 text-left text-[13px] leading-relaxed transition-colors ${
                        active
                          ? "border-[#F28C28] bg-[#F28C28]/10 font-semibold text-[#F28C28]"
                          : "border-transparent text-[var(--apex-text-secondary)] hover:bg-[#F28C28]/5 hover:text-[#F28C28]"
                      } ${focus}`}
                    >
                      <span className="mt-0.5 shrink-0 text-[10px] opacity-70">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <Link
              to={relatedPage.href}
              className={`group mt-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-5 transition-colors hover:border-[#F28C28] ${focus}`}
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[var(--apex-text-secondary)]">
                  Related information
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {relatedPage.title}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-[#F28C28] transition-transform motion-safe:group-hover:-translate-y-1"
              />
            </Link>
          </aside>

          {/* LEGAL SECTIONS */}
          <div className="min-w-0 space-y-5 sm:space-y-6">
            {sections.map((section, index) => (
              <article
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-[150px] rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-5 sm:p-7 lg:scroll-mt-28 lg:p-8 print:break-inside-avoid print:border-0 print:bg-white print:p-0 print:text-black"
              >
                <div className="mb-5 flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F28C28]/20 bg-[#F28C28]/10 font-display text-sm font-bold text-[#F28C28] sm:h-12 sm:w-12 sm:text-lg">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h2
                    id={`${section.id}-heading`}
                    className="pt-1.5 font-display text-xl font-bold leading-tight tracking-tight sm:pt-2 sm:text-2xl"
                  >
                    {section.title}
                  </h2>
                </div>

                {section.paragraphs && (
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-sm leading-[1.9] text-[var(--apex-text-secondary)] sm:text-[15px] print:text-black"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {section.points && (
                  <ul className="mt-5 space-y-3">
                    {section.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-[1.85] text-[var(--apex-text-secondary)] sm:text-[15px] print:text-black"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
                        />

                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {/* CONTACT INFORMATION */}
            <section className="rounded-xl border border-[#F28C28]/25 bg-[#F28C28]/5 p-5 sm:p-8">
              <div className="mb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F28C28]">
                  We're here to help
                </p>

                <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  Have a question?
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[var(--apex-text-secondary)]">
                  For questions regarding this {title.toLowerCase()}, please
                  contact our corporate office.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <ContactItem
                  icon={Mail}
                  label="Email address"
                  value={CONTACT.email}
                  href={`mailto:${CONTACT.email}`}
                />

                <ContactItem
                  icon={Phone}
                  label="Telephone"
                  value={CONTACT.phone}
                  href={CONTACT.phoneHref}
                />

                <div className="sm:col-span-2">
                  <ContactItem
                    icon={MapPin}
                    label="Corporate office"
                    value={CONTACT.address}
                  />
                </div>
              </div>

              <Link
                to="/contact"
                className={`group mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#101820] transition-colors hover:bg-[#FF9F43] sm:w-auto print:hidden ${focus}`}
              >
                Contact Apex Group
                <ArrowUpRight
                  size={17}
                  className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </section>

            {/* MOBILE RELATED PAGE */}
            <Link
              to={relatedPage.href}
              className={`flex items-center justify-between gap-3 rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-5 lg:hidden print:hidden ${focus}`}
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[var(--apex-text-secondary)]">
                  Related information
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {relatedPage.title}
                </p>
              </div>

              <ArrowUpRight size={18} className="text-[#F28C28]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LegalPageLayout;
