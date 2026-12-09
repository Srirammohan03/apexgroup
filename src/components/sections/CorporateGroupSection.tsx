// src/components/sections/CorporateGroupSection.tsx

import { BusinessDirectorySection } from "../corporate/BusinessDirectorySection";
import { IndustriesSection } from "../corporate/IndustriesSection";
import { BusinessEnquirySection } from "../corporate/BusinessEnquirySection";
import { CorporateFooter } from "../corporate/CorporateFooter";
import { AboutGroupSection } from "../corporate/AboutGroupSection";
import type { useThemeMode } from "../../hooks/useThemeMode";

interface CorporateGroupSectionProps {
  theme: ReturnType<typeof useThemeMode>["theme"];
  onJumpToBusinessScene: (sceneIndex: number) => void;
  onNavigateSection?: (id: string) => void;
}

export function CorporateGroupSection({
  theme,
  onJumpToBusinessScene,
  onNavigateSection,
}: CorporateGroupSectionProps) {
  return (
    <div className="relative z-20 border-t border-[var(--apex-border)] apex-theme-bg text-[var(--apex-text-primary)]">
      <AboutGroupSection />

      <BusinessDirectorySection onJumpToBusinessScene={onJumpToBusinessScene} />

      <IndustriesSection />

      <BusinessEnquirySection />

      <CorporateFooter theme={theme} onNavigateSection={onNavigateSection} />
    </div>
  );
}
