import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  ChevronRight,
  Truck,
  Factory,
  CarFront,
  Leaf,
  Check,
  Layers3,
  Building2,
  Network,
  Handshake,
} from "lucide-react";
import apexIndustriesImage from "../assets/images/apex-industry.png";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { APEX_BUSINESSES } from "../data/businesses";

interface Industry {
  id: string;
  number: string;
  category: string;
  shortName: string;
  title: string;
  headline: string;
  description: string;
  imageBusinessId: string;
  businessIds: string[];
  applications: string[];
  icon: LucideIcon;
}

const INDUSTRIES: Industry[] = [
  {
    id: "transport",
    number: "01",
    category: "Transportation & Logistics",
    shortName: "Transport",
    title: "Transport & Commercial Fleets",
    headline: "Keeping businesses moving.",
    description:
      "Supporting transportation businesses through specialised bulk liquid logistics, commercial vehicle lubricants and fuel solutions that address everyday fleet requirements.",
    imageBusinessId: "apex-road-lines",
    businessIds: ["apex-road-lines", "apex-natural-lubes", "js-fuels"],
    applications: [
      "Bulk liquid and petroleum transportation",
      "Commercial fleet lubrication",
      "Engine and transmission oil requirements",
      "Fuel solutions for transport businesses",
    ],
    icon: Truck,
  },
  {
    id: "manufacturing",
    number: "02",
    category: "Industrial & Manufacturing",
    shortName: "Manufacturing",
    title: "Manufacturing & Industrial Processing",
    headline: "Supporting industrial performance.",
    description:
      "Addressing production and processing requirements through industrial oils, chemical products, hydraulic fluids and alternative energy solutions for industrial operations.",
    imageBusinessId: "pranar-oils",
    businessIds: ["pranar-oils", "apex-bio-fuel", "apex-natural-lubes"],
    applications: [
      "Industrial oils and chemical products",
      "Hydraulic systems and machinery",
      "Manufacturing and processing applications",
      "Industrial process heating",
    ],
    icon: Factory,
  },
  {
    id: "automotive",
    number: "03",
    category: "Automotive & Mobility",
    shortName: "Automotive",
    title: "Automotive & Mobility",
    headline: "Driving everyday mobility.",
    description:
      "Meeting diverse mobility requirements through automotive lubricant categories and fuel solutions for passenger vehicles, commercial vehicles and maintenance applications.",
    imageBusinessId: "apex-natural-lubes",
    businessIds: ["js-fuels", "apex-natural-lubes"],
    applications: [
      "Passenger vehicle fuel requirements",
      "Commercial vehicle lubrication",
      "Engine, gear and transmission oils",
      "Automotive servicing and maintenance",
    ],
    icon: CarFront,
  },
  {
    id: "renewable-energy",
    number: "04",
    category: "Alternative Energy",
    shortName: "Renewable Energy",
    title: "Renewable Energy & Industrial Heat",
    headline: "Exploring better energy solutions.",
    description:
      "Supporting businesses exploring biomass-based fuel alternatives for compatible industrial heating systems, thermal energy requirements and production processes.",
    imageBusinessId: "apex-bio-fuel",
    businessIds: ["apex-bio-fuel"],
    applications: [
      "Compatible industrial boiler systems",
      "Industrial process heating",
      "Biomass-based thermal energy",
      "Alternative industrial fuel requirements",
    ],
    icon: Leaf,
  },
];

const CAPABILITIES = [
  {
    icon: Building2,
    title: "Specialist Expertise",
    description:
      "Dedicated business divisions addressing specific industrial and commercial requirements.",
  },
  {
    icon: Network,
    title: "Connected Capabilities",
    description:
      "Complementary expertise across logistics, industrial products, lubricants and energy.",
  },
  {
    icon: Handshake,
    title: "Long-term Relationships",
    description:
      "A shared commitment to customer requirements, professionalism and dependable business relationships.",
  },
];

const container =
  "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-20";

const sectionSpacing = "py-10";

const paragraph =
  "text-sm leading-[1.9] text-[var(--apex-text-secondary)] sm:text-base";

const heading =
  "font-display text-[30px] font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[46px]";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]";

const getBusiness = (id: string) =>
  APEX_BUSINESSES.find((business) => business.id === id);

const innerPageModules = import.meta.glob([
  "./ContactPage.tsx",
  "./businesses/*.tsx",
]);

const businessPageFiles: Record<string, string> = {
  "apex-road-lines": "./businesses/ApexRoadLines.tsx",
  "apex-bio-fuel": "./businesses/ApexBioFuel.tsx",
  "pranar-oils": "./businesses/PranarOils.tsx",
  "apex-natural-lubes": "./businesses/ApexNaturalLubes.tsx",
  "js-fuels": "./businesses/JSFuels.tsx",
};

function getBusinessUrl(businessId: string, introSceneIndex: number) {
  const pageFile = businessPageFiles[businessId];

  if (pageFile && innerPageModules[pageFile]) {
    return `/businesses/${businessId}`;
  }

  return `/?scene=${introSceneIndex}`;
}

function getContactUrl() {
  return innerPageModules["./ContactPage.tsx"]
    ? "/contact"
    : "/?section=contact";
}

function scrollToSection(id: string) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs ${
        light ? "text-white/75" : "text-[var(--apex-text-secondary)]"
      }`}
    >
      <span aria-hidden="true" className="h-[2px] w-7 shrink-0 bg-[#F28C28]" />

      {children}
    </div>
  );
}

function IndustriesHero({ imageUrl }: { imageUrl?: string }) {
  return (
    <header className="relative isolate flex min-h-[calc(100svh-64px)] flex-col overflow-hidden bg-[#101820] text-white lg:min-h-[calc(100svh-80px)]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center"
          />
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08121C]/95 via-[#08121C]/65 to-[#08121C]/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08121C] via-transparent to-black/20" />

        <div className="absolute inset-0 bg-black/25 sm:bg-transparent" />
      </div>

      <div className={`${container} flex flex-1 flex-col`}>
        {/* Hero content — vertically centred */}
        <div className="flex flex-1 items-center py-10">
          <div className="w-full max-w-5xl">
            <SectionLabel light>Our industrial expertise</SectionLabel>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.045em]">
              Powering Industries.
              <span className="mt-1 block text-[#F28C28]">
                Enabling Progress.
              </span>
            </h1>

            <p className="mt-3 max-w-[640px] text-sm leading-[1.85] text-white/80 sm:text-lg">
              Connecting specialist expertise across transportation,
              manufacturing, automotive mobility and alternative energy to
              support the evolving needs of businesses and industries.
            </p>

            {/* Hero actions */}
            <div className="mt-3 flex flex-wrap items-center gap-5 ">
              <button
                type="button"
                onClick={() => scrollToSection("industry-overview")}
                className={`group inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-md bg-[#F28C28] px-6 py-3.5 text-sm font-semibold text-[#101820] transition-colors duration-300 hover:bg-[#ffa34b] sm:w-auto ${focus}`}
              >
                Explore our industries
                <ArrowDown
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-y-1"
                />
              </button>

              <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-white/70 sm:text-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F28C28]" />
                Expertise across sectors
              </span>
            </div>
          </div>
        </div>

        {/* Industry navigation — bottom of hero */}
        <div className="mt-auto grid shrink-0 grid-cols-2 border-t border-white/15 sm:grid-cols-4">
          {INDUSTRIES.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => scrollToSection(industry.id)}
                className={`group flex min-w-0 items-center gap-3 border-white/15 px-3 py-4 text-left transition-colors duration-300 hover:bg-white/10 sm:px-5 sm:py-6 lg:gap-4 lg:px-7 lg:py-8 ${
                  index % 2 !== 0 ? "border-l" : ""
                } ${index >= 2 ? "border-t sm:border-t-0" : ""} ${
                  index > 0 ? "sm:border-l" : ""
                } ${focus}`}
              >
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  className="h-6 w-6 shrink-0 text-[#F28C28] sm:h-8 sm:w-8"
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  <span className="block text-[10px] text-white/50">
                    {industry.number}
                  </span>

                  <span className="mt-1 block text-xs font-semibold leading-snug text-white transition-colors group-hover:text-[#F28C28] sm:text-sm">
                    {industry.shortName}
                  </span>
                </div>

                <ArrowUpRight
                  size={16}
                  className="ml-auto hidden shrink-0 text-white/40 transition-colors group-hover:text-[#F28C28] xl:block"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
function IndustryIntroduction() {
  return (
    <section
      id="industry-overview"
      aria-labelledby="industry-overview-heading"
      className={`${container} scroll-mt-28 py-10`}
    >
      <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionLabel>Connected industrial capabilities</SectionLabel>

          <h2 id="industry-overview-heading" className={`${heading} mt-5`}>
            Diverse industries.
            <span className="block">Specialist expertise.</span>
            <span className="block text-[#F28C28]">Shared purpose.</span>
          </h2>
        </div>

        <div>
          <p className={paragraph}>
            Apex Group brings together complementary business capabilities to
            address diverse industrial and commercial requirements. Our
            specialist companies serve different sectors through expertise in
            logistics, industrial oils, chemicals, lubricants, fuels and
            alternative energy.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--apex-border)] pt-6">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-[#F28C28]">
                {String(INDUSTRIES.length).padStart(2, "0")}
              </span>

              <span className="max-w-[80px] text-xs leading-relaxed text-[var(--apex-text-secondary)]">
                Key industry sectors
              </span>
            </div>

            <div className="h-9 w-px bg-[var(--apex-border)]" />

            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-[#F28C28]">
                {String(APEX_BUSINESSES.length).padStart(2, "0")}
              </span>

              <span className="max-w-[85px] text-xs leading-relaxed text-[var(--apex-text-secondary)]">
                Specialist businesses
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function SectorNavigation({ activeSector }: { activeSector: string }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeButtonRef = useRef<HTMLButtonElement>(null);

  // Automatically bring the active sector into view.
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const activeButton = activeButtonRef.current;

    if (!scrollContainer || !activeButton) return;

    // No scrolling required when all tabs are visible.
    if (scrollContainer.scrollWidth <= scrollContainer.clientWidth) {
      return;
    }

    const containerRect = scrollContainer.getBoundingClientRect();

    const buttonRect = activeButton.getBoundingClientRect();

    // Calculate the position required to centre the active tab.
    const targetScrollLeft =
      scrollContainer.scrollLeft +
      buttonRect.left -
      containerRect.left -
      (scrollContainer.clientWidth - buttonRect.width) / 2;

    const maxScrollLeft =
      scrollContainer.scrollWidth - scrollContainer.clientWidth;

    const scrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScrollLeft));

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    scrollContainer.scrollTo({
      left: scrollLeft,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }, [activeSector]);

  return (
    <nav
      aria-label="Explore industry sectors"
      className="sticky top-16 z-30 w-full min-w-0 border-y border-[var(--apex-border)] bg-[var(--apex-bg)] shadow-sm lg:top-20"
    >
      <div className={container}>
        <div className="flex min-w-0 items-center gap-5">
          {/* Desktop label */}
          <div className="hidden shrink-0 items-center gap-2 text-xs font-semibold text-[var(--apex-text-secondary)] xl:flex">
            <Layers3
              size={18}
              strokeWidth={1.6}
              className="text-[#F28C28]"
              aria-hidden="true"
            />
            Explore Sectors
          </div>

          {/* Single-row scrollable navigation */}
          <div
            ref={scrollContainerRef}
            className="flex w-full min-w-0 flex-1 items-center gap-2 overflow-x-auto overscroll-x-contain py-2.5 [scrollbar-width:none] sm:gap-3 sm:py-3 [&::-webkit-scrollbar]:hidden"
          >
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;

              const isActive = activeSector === industry.id;

              return (
                <button
                  key={industry.id}
                  ref={isActive ? activeButtonRef : null}
                  type="button"
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => scrollToSection(industry.id)}
                  className={`group inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2.5 text-xs font-semibold leading-tight transition-colors duration-300 sm:min-h-11 sm:px-5 sm:text-sm ${
                    isActive
                      ? "border-[#F28C28] bg-[#F28C28] text-[#101820]"
                      : "border-[var(--apex-border)] bg-[var(--apex-surface)] text-[var(--apex-text-secondary)] hover:border-[#F28C28] hover:text-[#F28C28]"
                  } ${focus}`}
                >
                  <Icon
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] ${
                      isActive ? "text-[#101820]" : "text-[#F28C28]"
                    }`}
                  />

                  <span>{industry.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

function IndustryShowcase({
  industry,
  index,
}: {
  industry: Industry;
  index: number;
}) {
  const Icon = industry.icon;

  const imageBusiness = getBusiness(industry.imageBusinessId);

  const relatedBusinesses = industry.businessIds.flatMap((id) => {
    const business = getBusiness(id);

    return business ? [business] : [];
  });

  const reverse = index % 2 !== 0;

  return (
    <article
      id={industry.id}
      aria-labelledby={`${industry.id}-heading`}
      className="scroll-mt-[150px] border-b border-[var(--apex-border)] py-10 last:border-b-0 lg:scroll-mt-[170px]"
    >
      <div className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        {/* Industry image */}
        <div
          className={`relative min-w-0 pb-4 pr-4 sm:pb-6 sm:pr-6 ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-[75%] w-[75%] rounded-2xl border border-[#F28C28]/50"
          />

          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#101820] sm:aspect-[5/4] lg:aspect-[4/4.3]">
            {imageBusiness?.imageUrl ? (
              <img
                src={imageBusiness.imageUrl}
                alt={industry.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Icon
                  size={100}
                  strokeWidth={0.8}
                  className="text-[#F28C28]/40"
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Image overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08121C]/95 via-[#08121C]/10 to-black/20" />

            {/* Industry number */}
            <span
              aria-hidden="true"
              className="absolute right-5 top-5 font-display text-5xl font-bold leading-none tracking-tight text-white/80 sm:right-7 sm:top-7 sm:text-7xl"
            >
              {industry.number}
              <span className="text-[#F28C28]">.</span>
            </span>

            {/* Bottom image caption */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#F28C28] backdrop-blur-md sm:h-14 sm:w-14">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F28C28] sm:text-xs">
                Industry {industry.number}
              </p>

              <p className="mt-2 max-w-sm font-display text-xl font-semibold leading-tight text-white sm:text-3xl">
                {industry.category}
              </p>
            </div>
          </div>

          {/* Decorative floating icon */}
          <div className="absolute bottom-0 right-0 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F28C28] text-[#101820] shadow-lg sm:h-[70px] sm:w-[70px]">
            <ArrowUpRight size={30} strokeWidth={1.6} aria-hidden="true" />
          </div>
        </div>

        {/* Industry content */}
        <div className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}>
          <SectionLabel>
            {industry.number} / {industry.category}
          </SectionLabel>

          <h2
            id={`${industry.id}-heading`}
            className="mt-5 font-display text-[28px] font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[42px]"
          >
            {industry.headline}
          </h2>

          <p className="mt-3 text-sm font-semibold text-[#F28C28] sm:text-base">
            {industry.title}
          </p>

          <p className={`${paragraph} mt-5`}>{industry.description}</p>

          {/* Applications */}
          <div className="mt-7 border-t border-[var(--apex-border)] pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--apex-text-primary)]">
              Key Applications
            </h3>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {industry.applications.map((application) => (
                <li
                  key={application}
                  className="flex min-w-0 items-start gap-3 rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-3.5 sm:p-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F28C28]/10 text-[#F28C28]">
                    <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  </span>

                  <span className="text-xs leading-relaxed text-[var(--apex-text-secondary)] sm:text-[13px]">
                    {application}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related businesses */}
          {relatedBusinesses.length > 0 && (
            <div className="mt-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--apex-text-primary)]">
                Related Group Businesses
              </h3>

              <div className="mt-4 space-y-2.5">
                {relatedBusinesses.map((business) => (
                  <Link
                    key={business.id}
                    to={getBusinessUrl(business.id, business.introSceneIndex)}
                    className={`group flex min-h-[54px] min-w-0 items-center justify-between gap-3 rounded-lg border border-[var(--apex-border)] bg-[var(--apex-surface)] px-4 py-3 transition-colors duration-300 hover:border-[#F28C28]/60 ${focus}`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Building2
                        size={18}
                        strokeWidth={1.6}
                        className="shrink-0 text-[#F28C28]"
                        aria-hidden="true"
                      />

                      <span className="min-w-0 break-words text-xs font-semibold leading-relaxed transition-colors group-hover:text-[#F28C28] sm:text-sm">
                        {business.shortName}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="shrink-0 text-[#F28C28] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   CONNECTED CAPABILITIES
========================================================= */

function CapabilitiesSection() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="border-y border-[var(--apex-border)] bg-[var(--apex-surface)]"
    >
      <div className={`${container} ${sectionSpacing}`}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <SectionLabel>The Apex advantage</SectionLabel>
          </div>

          <h2 id="capabilities-heading" className={`${heading} mt-5`}>
            Stronger capabilities.
            <span className="block text-[#F28C28]">Connected expertise.</span>
          </h2>

          <p className={`${paragraph} mx-auto mt-5 max-w-xl`}>
            Our diversified business portfolio brings together complementary
            industrial capabilities under a shared commitment to customer value.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {CAPABILITIES.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-bg)] p-6 transition-colors duration-300 hover:border-[#F28C28]/60 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 font-display text-5xl font-bold text-[var(--apex-text-secondary)] opacity-10"
              >
                0{index + 1}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F28C28]/10 text-[#F28C28] transition-colors duration-300 group-hover:bg-[#F28C28] group-hover:text-[#101820]">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>

              <p className="mt-3 text-sm leading-[1.85] text-[var(--apex-text-secondary)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export function IndustriesPage() {
  const [activeSector, setActiveSector] = useState<string>(INDUSTRIES[0].id);

  const heroImage = apexIndustriesImage;

  const contactImage = getBusiness("apex-road-lines")?.imageUrl ?? heroImage;

  // Highlight the industry currently visible in the viewport.
  useEffect(() => {
    const sections = INDUSTRIES.map((industry) =>
      document.getElementById(industry.id),
    ).filter((element): element is HTMLElement => element !== null);

    let frameId: number | null = null;

    const updateActiveSector = () => {
      const navigationOffset = window.innerWidth >= 1024 ? 190 : 160;

      let currentSector = INDUSTRIES[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= navigationOffset) {
          currentSector = section.id;
        } else {
          break;
        }
      }

      setActiveSector((previous) =>
        previous === currentSector ? previous : currentSector,
      );

      frameId = null;
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateActiveSector);
    };

    updateActiveSector();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <main className="relative min-w-0 bg-[var(--apex-bg)] pt-16 text-[var(--apex-text-primary)] lg:pt-20">
      <IndustriesHero imageUrl={heroImage} />

      <IndustryIntroduction />
      <div className="relative min-w-0">
        <SectorNavigation activeSector={activeSector} />

        <section
          aria-label="Industries served by Apex Group"
          className={`${container} pb-6 sm:pb-10 lg:pb-12`}
        >
          {INDUSTRIES.map((industry, index) => (
            <IndustryShowcase
              key={industry.id}
              industry={industry}
              index={index}
            />
          ))}
        </section>
      </div>
      <CapabilitiesSection />
    </main>
  );
}

export default IndustriesPage;
