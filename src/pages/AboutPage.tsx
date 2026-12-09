import type { MouseEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  ShieldCheck,
  Lightbulb,
  Handshake,
  Target,
  Building2,
  Globe2,
  UsersRound,
  Factory,
} from "lucide-react";
import apexAboutImage from "../assets/images/apex-about.png";
import { Link } from "react-router-dom";
import { APEX_BUSINESSES } from "../data/businesses";

interface AboutPageProps {
  onNavigateHome?: () => void;
  onNavigateContact?: () => void;
  onNavigateBusiness?: (businessId: string) => void;
}

const HISTORY = [
  {
    year: "1966",
    title: "Where it all began",
    subtitle: "Ravi Lubricants",
    description:
      "Mr. Jawahar Lal Solanki established Ravi Lubricants at Mahabub Gunj, Hyderabad, pioneering lubricant trading across Andhra Pradesh.",
  },
  {
    year: "1980",
    title: "Moving forward",
    subtitle: "Solanki Road Lines",
    description:
      "The business expanded into transportation, specialising in the movement of lubricants and oils, laying the foundation for its logistics operations.",
  },
  {
    year: "1988",
    title: "A new chapter",
    subtitle: "Formation of Apex Group",
    description:
      "Mr. Arun Kumar Solanki and Mr. Varun Kumar Solanki joined the business under the founder’s guidance. Ravi Lubricants and Solanki Road Lines came together under Apex Group.",
  },
  {
    year: "Today",
    title: "Building the future",
    subtitle: "A diversified industrial group",
    description:
      "Apex Group brings together specialist businesses across logistics, alternative energy, industrial oils, lubricants and retail fuelling.",
  },
];

const VALUES = [
  {
    number: "01",
    title: "Integrity",
    icon: ShieldCheck,
    description:
      "We honour our commitments and believe in transparent, ethical and dependable business relationships.",
  },
  {
    number: "02",
    title: "Innovation",
    icon: Lightbulb,
    description:
      "We embrace better processes, fresh perspectives and new opportunities to create meaningful industrial value.",
  },
  {
    number: "03",
    title: "Respect",
    icon: Handshake,
    description:
      "We value our people, customers and partners, building relationships grounded in trust and professionalism.",
  },
  {
    number: "04",
    title: "Responsibility",
    icon: Target,
    description:
      "We take ownership of our commitments, operational standards and the impact of our business decisions.",
  },
];

const LEADERS = [
  {
    name: "Mr. Arun Kumar Solanki",
    role: "Managing Director",
    initials: "AS",
  },
  {
    name: "Mr. Varun Kumar Solanki",
    role: "Managing Director",
    initials: "VS",
  },
];

const STATS = [
  {
    value: "1966",
    label: "Our business origins",
  },
  {
    value: "1988",
    label: "Apex Group established",
  },
  {
    value: String(APEX_BUSINESSES.length).padStart(2, "0"),
    label: "Specialist businesses",
  },
];

const container =
  "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-20";

const sectionSpacing = "py-16 sm:py-20 lg:py-28";

const heading =
  "font-display text-[30px] font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[48px]";

const paragraph =
  "text-sm leading-[1.9] text-[var(--apex-text-secondary)] sm:text-base";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]";

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs ${
        light ? "text-white/70" : "text-[var(--apex-text-secondary)]"
      }`}
    >
      <span aria-hidden="true" className="h-[2px] w-7 shrink-0 bg-[#F28C28]" />
      {children}
    </div>
  );
}

function handleNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  callback?: () => void,
) {
  if (
    !callback ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  callback();
}

function AboutHero({
  imageUrl,
  onNavigateHome,
}: {
  imageUrl?: string;
  onNavigateHome?: () => void;
}) {
  const scrollToOverview = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.getElementById("about-overview")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <header className="relative isolate flex min-h-[calc(100svh-64px)] flex-col overflow-hidden bg-[#101820] text-white lg:min-h-[calc(100svh-80px)]">
      {/* Hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={imageUrl}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center"
        />

        {/* Horizontal gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08121C]/95 via-[#08121C]/65 to-[#08121C]/10" />

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08121C]/95 via-transparent to-black/20" />

        {/* Mobile readability */}
        <div className="absolute inset-0 bg-black/25 sm:bg-transparent" />
      </div>

      <div
        className={`${container} relative flex w-full min-w-0 flex-1 flex-col`}
      >
        {/* Hero content */}
        <div className="flex flex-1 items-center py-10">
          <div className="w-full min-w-0 max-w-5xl">
            <SectionLabel light>The Apex Group story</SectionLabel>

            {/* Main headline */}
            <h1 className="mt-3 font-display text-[clamp(2rem,5.8vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.045em] ">
              Built on Trust.
              <span className="mt-1 block text-[#F28C28]">
                Driven by Progress.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-[620px] text-sm leading-[1.8] text-white/75  sm:text-base lg:text-lg">
              From our roots in Hyderabad to a diversified industrial group,
              Apex continues to build on decades of experience, trusted
              relationships and a commitment to progress.
            </p>

            {/* Actions */}
            <div className="mt-3 flex flex-col items-start gap-4  sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={scrollToOverview}
                className={`group inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-md bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#101820] transition-colors duration-300 hover:bg-[#ffa34b] sm:w-auto sm:px-6 sm:py-3.5 ${focus}`}
              >
                Discover our journey
                <ArrowDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-y-1"
                />
              </button>

              <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs lg:text-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F28C28]" />
                Our roots since 1966
              </span>
            </div>
          </div>
        </div>

        {/* Heritage statistics */}
        <div className="mt-auto grid shrink-0 grid-cols-3 border-t border-white/15 py-5 sm:py-7 lg:py-9">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 ${
                index > 0
                  ? "border-l border-white/15 pl-3 sm:pl-8 lg:pl-12"
                  : "pr-3"
              }`}
            >
              <span className="block font-display text-[clamp(1.5rem,4vw,3.25rem)] font-bold leading-none tracking-tight text-white">
                {stat.value}

                <span className="text-[#F28C28]">.</span>
              </span>

              <span className="mt-2 block break-words text-[10px] leading-relaxed text-white/65 sm:text-xs lg:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function OverviewSection({ imageUrl }: { imageUrl?: string }) {
  return (
    <section
      id="about-overview"
      aria-labelledby="overview-heading"
      className={`${container} ${sectionSpacing} scroll-mt-24`}
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Industrial image */}
        <div className="relative min-w-0 pb-5 pr-4 sm:pb-8 sm:pr-8">
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-3/4 w-3/4 rounded-xl border-2 border-[#F28C28]/40"
          />

          <div className="relative aspect-[4/4.2] overflow-hidden rounded-xl bg-[#101820] sm:aspect-[5/5.2]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Industrial operations represented in the Apex Group business portfolio"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Factory
                  size={100}
                  strokeWidth={0.8}
                  className="text-white/20"
                  aria-hidden="true"
                />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F28C28]">
                The foundation of Apex
              </p>

              <p className="mt-2 font-display text-xl font-semibold sm:text-3xl">
                Experience that drives progress.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 rounded-lg bg-[#F28C28] px-5 py-4 text-[#101820] shadow-xl sm:px-7 sm:py-5">
            <span className="block text-[10px] font-semibold uppercase tracking-widest">
              Our heritage
            </span>

            <span className="font-display text-3xl font-bold sm:text-4xl">
              Since 1966
            </span>
          </div>
        </div>

        {/* Company introduction */}
        <div className="min-w-0">
          <SectionLabel>Who we are</SectionLabel>

          <h2 id="overview-heading" className={`${heading} mt-5`}>
            One legacy.
            <span className="block">Multiple industries.</span>
            <span className="block text-[#F28C28]">One vision.</span>
          </h2>

          <div className="mt-6 space-y-4">
            <p className={paragraph}>
              Apex Group traces its origins to 1966, when Mr. Jawahar Lal
              Solanki established Ravi Lubricants in Mahabub Gunj, Hyderabad.
              What began as a lubricant trading enterprise evolved into a
              diversified industrial group, formally established in 1988.
            </p>

            <p className={paragraph}>
              Today, our group brings together expertise across transportation,
              alternative energy, industrial oils, chemicals, lubricants and
              mobility, connecting specialist businesses through a shared
              commitment to customer value.
            </p>

            <p className={paragraph}>
              Through in-house raw material processing, where applicable, we
              focus on material requirements and consistency in finished
              products.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                icon: Building2,
                title: "Industrial expertise",
                text: "Diversified business operations",
              },
              {
                icon: Handshake,
                title: "Trusted relationships",
                text: "Built on long-term commitments",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-4 sm:p-5"
              >
                <Icon
                  size={25}
                  strokeWidth={1.5}
                  className="text-[#F28C28]"
                  aria-hidden="true"
                />

                <h3 className="mt-4 text-xs font-semibold sm:text-sm">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--apex-text-secondary)]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HistorySection() {
  return (
    <section
      aria-labelledby="history-heading"
      className="relative overflow-hidden border-y border-[var(--apex-border)] bg-[var(--apex-surface)]"
    >
      <div className={`${container} ${sectionSpacing}`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Our journey</SectionLabel>

            <h2 id="history-heading" className={`${heading} mt-5`}>
              Decades of experience.
              <span className="block text-[#F28C28]">
                A legacy of progress.
              </span>
            </h2>
          </div>

          <p className={`${paragraph} max-w-md`}>
            Every milestone reflects our evolution, entrepreneurial spirit and
            commitment to building a stronger industrial future.
          </p>
        </div>

        <ol className="mt-12 grid gap-0 md:grid-cols-2 md:gap-x-10 md:gap-y-10 xl:grid-cols-4 xl:gap-6">
          {HISTORY.map((item) => (
            <li
              key={item.year}
              className="relative ml-2 border-l border-[var(--apex-border)] pb-10 pl-7 last:pb-0 md:pb-0 xl:ml-0 xl:border-l-0 xl:border-t xl:pl-0 xl:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 h-[13px] w-[13px] rounded-full border-[3px] border-[#F28C28] bg-[var(--apex-surface)] xl:-top-[7px] xl:left-0"
              />

              <span className="font-display text-4xl font-bold tracking-tight text-[#F28C28] sm:text-5xl">
                {item.year}
              </span>

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--apex-text-secondary)]">
                {item.subtitle}
              </p>

              <h3 className="mt-2 font-display text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.85] text-[var(--apex-text-secondary)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MissionSection({ imageUrl }: { imageUrl?: string }) {
  return (
    <section
      aria-labelledby="mission-heading"
      className={`${container} ${sectionSpacing}`}
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Mission statement */}
        <div className="relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-[#101820] p-7 text-white sm:p-10 lg:min-h-[480px]">
          {imageUrl && (
            <img
              src={imageUrl}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#08121C] via-[#08121C]/85 to-[#08121C]/35" />

          <Target
            size={42}
            strokeWidth={1.3}
            className="mb-8 text-[#F28C28]"
            aria-hidden="true"
          />

          <SectionLabel light>Our mission</SectionLabel>

          <h2
            id="mission-heading"
            className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
          >
            Creating
            <span className="block text-[#F28C28]">lasting value.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-[1.9] text-white/70 sm:text-base">
            To create greater value for our company and our customers through
            integrity, innovation, respect and responsibility.
          </p>
        </div>

        {/* Core values */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {VALUES.map(({ number, title, icon: Icon, description }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-6 transition-colors duration-300 hover:border-[#F28C28]/60 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-5 font-display text-3xl font-bold text-[var(--apex-text-secondary)] opacity-15"
              >
                {number}
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F28C28]/10 text-[#F28C28] transition-colors duration-300 group-hover:bg-[#F28C28] group-hover:text-[#101820]">
                <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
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

function LeadershipSection() {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="border-y border-[var(--apex-border)] bg-[var(--apex-surface)]"
    >
      <div className={`${container} ${sectionSpacing}`}>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionLabel>Our leadership</SectionLabel>

            <h2 id="leadership-heading" className={`${heading} mt-5`}>
              Guided by experience.
              <span className="block text-[#F28C28]">
                Focused on the future.
              </span>
            </h2>

            <p className={`${paragraph} mt-6`}>
              Carrying forward the founder’s vision, our managing directors
              bring experience in lubricating oils, chemicals and industrial
              operations.
            </p>

            <p className={`${paragraph} mt-4`}>
              Their leadership has included the management and development of a
              distillation plant in Coimbatore, contributing to the group’s
              industrial journey.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <UsersRound
                size={24}
                strokeWidth={1.5}
                className="text-[#F28C28]"
                aria-hidden="true"
              />

              <span className="text-sm font-semibold">
                Carrying forward the founder’s vision
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {LEADERS.map((leader, index) => (
              <article
                key={leader.name}
                className="relative overflow-hidden rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-bg)] p-6 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#F28C28]/5"
                />

                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F28C28]/30 bg-[#F28C28]/10 font-display text-xl font-bold text-[#F28C28]">
                    {leader.initials}
                  </div>

                  <span className="text-xs font-medium text-[var(--apex-text-secondary)]">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-8 h-[2px] w-8 bg-[#F28C28]" />

                <h3 className="mt-5 font-display text-xl font-bold leading-snug">
                  {leader.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#F28C28]">
                  {leader.role}
                </p>

                <p className="mt-1 text-xs text-[var(--apex-text-secondary)]">
                  Apex Group
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessesSection({
  onNavigateBusiness,
}: {
  onNavigateBusiness?: (businessId: string) => void;
}) {
  return (
    <section
      aria-labelledby="businesses-heading"
      className={`${container} ${sectionSpacing}`}
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <SectionLabel>Our group of companies</SectionLabel>
        </div>

        <h2 id="businesses-heading" className={`${heading} mt-5`}>
          Diverse businesses.
          <span className="block text-[#F28C28]">United by purpose.</span>
        </h2>

        <p className={`${paragraph} mx-auto mt-5 max-w-xl`}>
          Explore the specialist companies that make up Apex Group, each
          bringing its own expertise to a shared industrial vision.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        {APEX_BUSINESSES.map((business, index) => (
          <article
            key={business.id}
            className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-surface)] transition-colors duration-300 hover:border-[#F28C28]/60 ${
              index < 3 ? "lg:col-span-2" : "lg:col-span-3"
            }`}
          >
            <Link
              to={`/?scene=${business.introSceneIndex}`}
              onClick={(event) =>
                handleNavigation(
                  event,
                  onNavigateBusiness
                    ? () => onNavigateBusiness(business.id)
                    : undefined,
                )
              }
              aria-label={`Explore ${business.name}`}
              className={`relative block aspect-[16/10] overflow-hidden bg-[#101820] ${focus}`}
            >
              <img
                src={business.imageUrl}
                alt={business.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

              <span className="absolute left-4 top-4 rounded-md border border-white/20 bg-black/40 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                {business.index}
              </span>

              <span className="absolute bottom-4 left-4 right-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs">
                {business.sector}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold leading-snug">
                {business.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--apex-text-secondary)]">
                {business.sector}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between gap-3 border-t border-[var(--apex-border)] pt-4">
                  <Link
                    to={`/?scene=${business.introSceneIndex}`}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        onNavigateBusiness
                          ? () => onNavigateBusiness(business.id)
                          : undefined,
                      )
                    }
                    className={`inline-flex min-h-11 items-center gap-2 text-xs font-semibold transition-colors hover:text-[#F28C28] sm:text-sm ${focus}`}
                  >
                    Explore business
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>

                  <a
                    href={business.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${business.name} website (opens in a new tab)`}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--apex-border)] transition-colors hover:border-[#F28C28] hover:bg-[#F28C28] hover:text-[#101820] ${focus}`}
                  >
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutPage({
  onNavigateHome,
  onNavigateBusiness,
}: AboutPageProps) {
  const overviewBusiness = APEX_BUSINESSES.find(
    (business) => business.id === "pranar-oils",
  );

  const firstBusiness = APEX_BUSINESSES[0];
  const secondBusiness = APEX_BUSINESSES[1];

  const heroImage = apexAboutImage;

  const overviewImage =
    overviewBusiness?.imageUrl ?? firstBusiness?.imageUrl ?? heroImage;

  const missionImage = secondBusiness?.imageUrl ?? heroImage;

  return (
    <main className="relative min-w-0 overflow-x-clip bg-[var(--apex-bg)] pt-16 text-[var(--apex-text-primary)] lg:pt-20">
      <AboutHero imageUrl={heroImage} onNavigateHome={onNavigateHome} />

      <OverviewSection imageUrl={overviewImage} />

      <HistorySection />

      <MissionSection imageUrl={missionImage} />

      <LeadershipSection />

      <BusinessesSection onNavigateBusiness={onNavigateBusiness} />
    </main>
  );
}

export default AboutPage;
