// src/components/layout/InnerPageLayout.tsx

import { useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { Navbar } from "./Navbar";
import { CorporateFooter } from "../corporate/CorporateFooter";

import { sceneUrl, sectionUrl } from "../../config/navigation";

import type { useThemeMode } from "../../hooks/useThemeMode";

interface InnerPageLayoutProps {
  themeState: ReturnType<typeof useThemeMode>;
}

export function InnerPageLayout({ themeState }: InnerPageLayoutProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return (
    <div
      id="top"
      className="relative min-h-screen apex-theme-bg text-[var(--apex-text-primary)]"
    >
      <Navbar
        theme={themeState.theme}
        onToggleTheme={themeState.toggleTheme}
        onNavigateSection={(id) => navigate(sectionUrl(id))}
        onJumpToScene={(index) => navigate(sceneUrl(index))}
      />

      <Outlet />

      <CorporateFooter theme={themeState.theme} />
    </div>
  );
}
