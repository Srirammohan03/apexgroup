// src\components\layout\Navbar.tsx
import {
  Menu,
  Moon,
  Sun,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { APEX_BUSINESSES } from "../../data/businesses";
import type { BusinessEntity } from "../../data/businesses";
import { businessPage, sectionPage, sectionUrl } from "../../config/navigation";
import type { ThemeMode } from "../../hooks/useThemeMode";

import logoBlack from "../../assets/images/logo-black.png";
import logoWhite from "../../assets/images/logo-white.png";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onJumpToScene: (sceneIndex: number) => void;
}

const NAV_LINKS = [
  { label: "Industries", target: "industries" },
  { label: "Contact", target: "contact" },
];

function ThemeToggle({
  isDay,
  onToggle,
  tabIndex = 0,
}: {
  isDay: boolean;
  onToggle: () => void;
  tabIndex?: number;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isDay}
      aria-label="Night mode"
      tabIndex={tabIndex}
      onClick={onToggle}
      className="relative flex h-10 w-[76px] shrink-0 items-center rounded-full border border-[var(--apex-border)] bg-[var(--apex-surface)] p-1 focus-visible:outline-2 focus-visible:outline-[#F28C28]"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 h-8 w-8 rounded-full bg-[#F28C28] shadow-sm transition-transform duration-300 motion-reduce:transition-none ${isDay ? "translate-x-0" : "translate-x-[34px]"}`}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-2">
        <Sun
          size={16}
          aria-hidden="true"
          className={
            isDay ? "text-[#101820]" : "text-[var(--apex-text-secondary)]"
          }
        />
        <Moon
          size={16}
          aria-hidden="true"
          className={
            !isDay ? "text-[#101820]" : "text-[var(--apex-text-secondary)]"
          }
        />
      </span>
    </button>
  );
}

export function Navbar({
  theme,
  onToggleTheme,
  onNavigateSection,
  onJumpToScene,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBusinessesOpen, setMobileBusinessesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);
  const hoverSuppressedRef = useRef(false);

  const isDay = theme === "day";
  const { pathname } = useLocation();
  const isAboutPage = pathname === "/about";
  const navigate = useNavigate();

  const activeBusiness = APEX_BUSINESSES[activeIndex] ?? APEX_BUSINESSES[0];

  const solidHeader =
    pathname !== "/" || isScrolled || dropdownOpen || mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        window.clearTimeout(closeTimerRef.current);
        hoverSuppressedRef.current = false;
        setDropdownOpen(false);
      }

      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
        setMobileBusinessesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      window.clearTimeout(closeTimerRef.current);

      if (dropdownOpen) {
        hoverSuppressedRef.current = true;
        setDropdownOpen(false);
        dropdownButtonRef.current?.focus();
      }

      if (mobileOpen) {
        setMobileOpen(false);
        setMobileBusinessesOpen(false);
        mobileButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);

      document.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen, mobileOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleBreakpointChange = () => {
      hoverSuppressedRef.current = false;
      window.clearTimeout(closeTimerRef.current);

      setDropdownOpen(false);
      setMobileOpen(false);
      setMobileBusinessesOpen(false);
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);

      window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const closeAllMenus = () => {
    hoverSuppressedRef.current = false;
    window.clearTimeout(closeTimerRef.current);

    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileBusinessesOpen(false);
  };

  const openDropdown = () => {
    window.clearTimeout(closeTimerRef.current);
    if (!hoverSuppressedRef.current) setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    hoverSuppressedRef.current = false;
    window.clearTimeout(closeTimerRef.current);

    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const handleHomeClick = () => {
    closeAllMenus();
    onJumpToScene(0);
  };

  const handleLinkClick = (target: string) => {
    closeAllMenus();
    const path = sectionPage(target);
    if (path) navigate(path);
    else onNavigateSection(target);
  };

  const handleBusinessClick = (business: BusinessEntity) => {
    closeAllMenus();
    const path = businessPage(business.id);
    if (path) navigate(path);
    else onJumpToScene(business.introSceneIndex);
  };

  const handleCapabilitiesClick = (business: BusinessEntity) => {
    closeAllMenus();
    onJumpToScene(business.capabilitiesSceneIndex);
  };

  const navLinkClass =
    "relative inline-flex items-center py-2 text-sm font-medium whitespace-nowrap text-[var(--apex-text-secondary)] hover:text-[#F28C28] transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#F28C28] hover:after:w-full after:transition-all after:duration-300 focus-visible:outline-2 focus-visible:outline-[#F28C28] focus-visible:outline-offset-4";

  const iconButtonClass =
    "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--apex-border)] bg-[var(--apex-surface)] text-[var(--apex-text-primary)] hover:border-[#F28C28] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28C28]";

  const enquiryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-sm bg-[#F28C28] text-[#0B0D10] hover:bg-[#ff9c3d] font-semibold uppercase tracking-[0.05em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28C28] focus-visible:outline-offset-2";

  const mobileLinkClass =
    "flex w-full items-center justify-between border-b border-[var(--apex-border)] py-4 text-left text-base font-medium text-[var(--apex-text-primary)] hover:text-[#F28C28] transition-colors duration-200 cursor-pointer";

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        solidHeader
          ? "border-[var(--apex-border)] bg-[var(--apex-bg)] shadow-lg"
          : "border-transparent"
      }`}
      style={
        solidHeader
          ? undefined
          : {
              background:
                "linear-gradient(to bottom, rgba(var(--apex-scrim-rgb), 0.92) 0%, rgba(var(--apex-scrim-rgb), 0.56) 68%, rgba(var(--apex-scrim-rgb), 0) 100%)",
            }
      }
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 md:px-8 lg:h-20 lg:gap-3 xl:gap-6 xl:px-10">
        <a
          href="/"
          aria-label="Apex Group Home"
          onClick={(event) => {
            event.preventDefault();
            handleHomeClick();
          }}
          className="inline-flex min-w-0 flex-1 items-center lg:flex-none transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#F28C28] focus-visible:outline-offset-4"
        >
          <img
            src={isDay ? logoBlack : logoWhite}
            alt="Apex Group"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="block h-10 w-auto max-w-full object-contain object-left sm:h-11 lg:h-11 lg:max-w-[160px] xl:h-12 xl:max-w-[200px]"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden h-full items-center justify-center gap-4 lg:flex xl:gap-9"
        >
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              handleHomeClick();
            }}
            className={navLinkClass}
          >
            Home
          </a>

          <Link
            to="/about"
            onClick={closeAllMenus}
            aria-current={isAboutPage ? "page" : undefined}
            className={`${navLinkClass} ${isAboutPage ? "!text-[#F28C28] after:!w-full" : ""}`}
          >
            About
          </Link>

          <div
            ref={dropdownRef}
            className="relative flex h-full shrink-0 items-center"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                openDropdown();
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                scheduleCloseDropdown();
              }
            }}
            onBlur={(event) => {
              const nextFocused = event.relatedTarget as Node | null;

              if (!nextFocused || !event.currentTarget.contains(nextFocused)) {
                setDropdownOpen(false);
              }
            }}
          >
            <button
              ref={dropdownButtonRef}
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="apex-business-dropdown"
              onClick={() => {
                window.clearTimeout(closeTimerRef.current);
                hoverSuppressedRef.current = dropdownOpen;
                setDropdownOpen(!dropdownOpen);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b py-2 text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28C28] focus-visible:outline-offset-4 ${
                dropdownOpen || pathname.startsWith("/businesses/")
                  ? "border-[#F28C28] text-[#F28C28]"
                  : "border-transparent text-[var(--apex-text-secondary)] hover:border-[#F28C28] hover:text-[#F28C28]"
              }`}
            >
              Our Businesses
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            <div
              id="apex-business-dropdown"
              aria-hidden={!dropdownOpen}
              className={`fixed inset-x-0 top-20 z-50 origin-top transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none ${
                dropdownOpen
                  ? "visible translate-y-0 opacity-100 pointer-events-auto"
                  : "invisible -translate-y-2 opacity-0 pointer-events-none"
              }`}
            >
              <div
                data-lenis-prevent
                className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-b border-[var(--apex-border)] bg-[var(--apex-bg)] shadow-2xl"
              >
                <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-7 xl:gap-12 xl:px-10 xl:py-9">
                  <div className="col-span-7 min-w-0">
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--apex-border)] pb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--apex-text-secondary)]">
                        {String(APEX_BUSINESSES.length).padStart(2, "0")}{" "}
                        Specialist Divisions
                      </span>

                      <button
                        type="button"
                        tabIndex={dropdownOpen ? 0 : -1}
                        onClick={() => handleLinkClick("businesses")}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline cursor-pointer"
                      >
                        View All
                        <ArrowRight size={14} />
                      </button>
                    </div>

                    <div className="divide-y divide-[var(--apex-border)]">
                      {APEX_BUSINESSES.map((business, index) => (
                        <div
                          key={business.id}
                          onMouseEnter={() => setActiveIndex(index)}
                          onFocus={() => setActiveIndex(index)}
                          className={`group relative flex items-center justify-between gap-3 py-4 transition-colors duration-200 ${
                            activeIndex === index
                              ? "bg-[var(--apex-surface)]"
                              : ""
                          }`}
                        >
                          <span
                            className={`absolute inset-y-2 left-0 w-[2px] bg-[#F28C28] transition-opacity duration-200 ${
                              activeIndex === index
                                ? "opacity-100"
                                : "opacity-0"
                            }`}
                          />

                          <button
                            type="button"
                            tabIndex={dropdownOpen ? 0 : -1}
                            onClick={() => handleBusinessClick(business)}
                            className="flex min-w-0 flex-1 items-start gap-3 px-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28C28]"
                          >
                            <span className="mt-0.5 shrink-0 text-xs font-semibold tabular-nums text-[#F28C28]">
                              {business.index}
                            </span>

                            <div className="min-w-0">
                              <span
                                className={`block font-display text-sm font-semibold leading-snug transition-colors duration-200 xl:text-base ${
                                  activeIndex === index
                                    ? "text-[#F28C28]"
                                    : "text-[var(--apex-text-primary)]"
                                }`}
                              >
                                {business.name}
                              </span>

                              <span className="mt-1 block text-xs leading-relaxed text-[var(--apex-text-secondary)]">
                                {business.sector}
                              </span>
                            </div>
                          </button>

                          <a
                            href={business.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={dropdownOpen ? 0 : -1}
                            onClick={closeAllMenus}
                            aria-label={`Visit ${business.name} website`}
                            className="inline-flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--apex-text-secondary)] transition-colors hover:text-[#F28C28] focus-visible:outline-2 focus-visible:outline-[#F28C28]"
                          >
                            <span className="hidden xl:inline">Website</span>

                            <ArrowUpRight
                              size={16}
                              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-5 min-w-0">
                    <div className="flex h-full flex-col border border-[var(--apex-border)] bg-[var(--apex-surface)] p-4">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D10]">
                        {APEX_BUSINESSES.map((business, index) => (
                          <img
                            key={business.id}
                            src={business.imageUrl}
                            alt={activeIndex === index ? business.name : ""}
                            aria-hidden={activeIndex !== index}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                              activeIndex === index
                                ? "scale-100 opacity-100"
                                : "scale-105 opacity-0 pointer-events-none"
                            }`}
                          />
                        ))}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                        <div className="absolute bottom-3 left-3 border border-white/20 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                            Division {activeBusiness.index}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col pt-4">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F28C28]">
                          {activeBusiness.sector}
                        </span>

                        <h3 className="mt-2 font-display text-xl font-semibold leading-tight text-[var(--apex-text-primary)]">
                          {activeBusiness.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--apex-text-secondary)]">
                          {activeBusiness.introHeadline}
                        </p>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                          <button
                            type="button"
                            tabIndex={dropdownOpen ? 0 : -1}
                            onClick={() => handleBusinessClick(activeBusiness)}
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--apex-text-primary)] hover:text-[#F28C28] transition-colors cursor-pointer"
                          >
                            Explore Business
                            <ArrowRight size={15} />
                          </button>

                          <a
                            href={activeBusiness.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={dropdownOpen ? 0 : -1}
                            onClick={closeAllMenus}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline"
                          >
                            Visit Website
                            <ArrowUpRight size={15} />
                          </a>
                        </div>

                        <button
                          type="button"
                          tabIndex={dropdownOpen ? 0 : -1}
                          onClick={() =>
                            handleCapabilitiesClick(activeBusiness)
                          }
                          className="mt-4 flex w-full items-center justify-between gap-3 border-t border-[var(--apex-border)] pt-3 text-left text-xs font-medium text-[var(--apex-text-secondary)] hover:text-[#F28C28] transition-colors cursor-pointer"
                        >
                          Explore Capabilities
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {NAV_LINKS.map((item) => (
            <a
              key={item.target}
              href={sectionUrl(item.target)}
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                handleLinkClick(item.target);
              }}
              aria-current={
                pathname === sectionPage(item.target) ? "page" : undefined
              }
              className={`${navLinkClass} ${pathname === sectionPage(item.target) ? "!text-[#F28C28] after:!w-full" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden lg:block">
            <ThemeToggle isDay={isDay} onToggle={onToggleTheme} />
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick("contact")}
            className={`${enquiryButtonClass} !hidden min-h-10 whitespace-nowrap px-4 text-xs lg:!inline-flex xl:px-5`}
          >
            Enquire Now
            <ArrowUpRight size={14} />
          </button>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="apex-mobile-menu"
            onClick={() => {
              window.clearTimeout(closeTimerRef.current);
              setDropdownOpen(false);
              setMobileOpen((previous) => !previous);
              setMobileBusinessesOpen(false);
            }}
            className={`${iconButtonClass} !h-11 !w-11 !rounded-lg lg:!hidden`}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="apex-mobile-menu"
        aria-hidden={!mobileOpen}
        className={`absolute inset-x-0 top-16 origin-top transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100 pointer-events-auto"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          data-lenis-prevent
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-[var(--apex-border)] bg-[var(--apex-bg)] px-5 py-4 shadow-xl sm:px-8"
        >
          <a
            href="/"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={(event) => {
              event.preventDefault();
              handleHomeClick();
            }}
            className={mobileLinkClass}
          >
            Home
            <ArrowUpRight size={16} />
          </a>

          <Link
            to="/about"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeAllMenus}
            aria-current={isAboutPage ? "page" : undefined}
            className={`${mobileLinkClass} ${isAboutPage ? "!text-[#F28C28]" : ""}`}
          >
            About
            <ArrowUpRight size={16} />
          </Link>

          <div className="border-b border-[var(--apex-border)]">
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              aria-expanded={mobileBusinessesOpen}
              aria-controls="apex-mobile-businesses"
              onClick={() => setMobileBusinessesOpen((previous) => !previous)}
              className={`flex w-full items-center justify-between py-4 text-left text-base font-medium transition-colors cursor-pointer ${
                mobileBusinessesOpen
                  ? "text-[#F28C28]"
                  : "text-[var(--apex-text-primary)]"
              }`}
            >
              Our Businesses
              <ChevronDown
                size={18}
                className={`shrink-0 transition-transform duration-300 ${
                  mobileBusinessesOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            <div
              id="apex-mobile-businesses"
              aria-hidden={!mobileBusinessesOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                mobileBusinessesOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="mb-4 border-l-2 border-[#F28C28] bg-[var(--apex-surface)] px-3">
                  {APEX_BUSINESSES.map((business) => (
                    <div
                      key={business.id}
                      className="flex items-center gap-3 border-b border-[var(--apex-border)] py-3.5 last:border-b-0"
                    >
                      <button
                        type="button"
                        tabIndex={mobileOpen && mobileBusinessesOpen ? 0 : -1}
                        onClick={() => handleBusinessClick(business)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                      >
                        <img
                          src={business.imageUrl}
                          alt=""
                          loading="lazy"
                          className="hidden h-12 w-14 shrink-0 rounded-sm object-cover min-[375px]:block sm:h-14 sm:w-20"
                        />

                        <div className="min-w-0">
                          <span className="block text-[10px] font-semibold text-[#F28C28]">
                            DIVISION {business.index}
                          </span>

                          <span className="mt-1 block break-words text-[13px] font-semibold leading-snug text-[var(--apex-text-primary)]">
                            {business.name}
                          </span>

                          <span className="mt-1 block text-[11px] leading-relaxed text-[var(--apex-text-secondary)]">
                            {business.sector}
                          </span>
                        </div>
                      </button>

                      <a
                        href={business.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={mobileOpen && mobileBusinessesOpen ? 0 : -1}
                        onClick={closeAllMenus}
                        aria-label={`Visit ${business.name} website`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--apex-border)] text-[#F28C28] transition-colors hover:border-[#F28C28]"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  ))}

                  <button
                    type="button"
                    tabIndex={mobileOpen && mobileBusinessesOpen ? 0 : -1}
                    onClick={() => handleLinkClick("businesses")}
                    className="flex w-full items-center justify-between gap-2 border-t border-[var(--apex-border)] py-3 text-xs font-semibold text-[#F28C28] cursor-pointer"
                  >
                    View All Businesses
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {NAV_LINKS.map((item) => (
            <a
              key={item.target}
              href={sectionUrl(item.target)}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                handleLinkClick(item.target);
              }}
              aria-current={
                pathname === sectionPage(item.target) ? "page" : undefined
              }
              className={`${mobileLinkClass} ${pathname === sectionPage(item.target) ? "!text-[#F28C28]" : ""}`}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </a>
          ))}

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--apex-border)] bg-[var(--apex-surface)] p-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--apex-text-primary)]">
                Appearance
              </p>
              <p className="mt-1 text-xs text-[var(--apex-text-secondary)]">
                {isDay ? "Day mode" : "Night mode"}
              </p>
            </div>
            <ThemeToggle
              isDay={isDay}
              onToggle={onToggleTheme}
              tabIndex={mobileOpen ? 0 : -1}
            />
          </div>

          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleLinkClick("contact")}
            className={`${enquiryButtonClass} mt-6 min-h-12 w-full px-5 py-3 text-xs`}
          >
            Enquire Now
            <ArrowUpRight size={16} />
          </button>
        </nav>
      </div>
    </header>
  );
}
