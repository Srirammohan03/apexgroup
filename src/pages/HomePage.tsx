// src\pages\HomePage.tsx
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  createInitialExperienceState,
  initMasterScrollTimeline,
  type MasterTimelineController,
} from "../animations/masterTimeline";
import {
  evaluateSceneState,
  getSceneKeyframes,
  type LiveExperienceState,
} from "../animations/sceneConfig";
import { Navbar } from "../components/layout/Navbar";
import { BusinessStageSection } from "../components/sections/BusinessStageSection";
import { CorporateGroupSection } from "../components/sections/CorporateGroupSection";
import { FinaleSection } from "../components/sections/FinaleSection";
import { HeroSection } from "../components/sections/HeroSection";
import { APEX_BUSINESSES, SCENE_CHAPTERS } from "../data/businesses";
import { MasterCanvas } from "../experience/MasterCanvas";
import { useReducedMotion } from "../hooks/useReducedMotion";
import type { useThemeMode } from "../hooks/useThemeMode";
import { useViewportMode } from "../hooks/useViewportMode";

const STAGE_PAIRS = [
  {
    bizIdx: 0,
    introId: "scene-02-roadlines-intro",
    capId: "scene-03-roadlines-capabilities",
    introNextLabel: "Explore Transport Services",
    capNextLabel: "Discover Apex Bio Fuel",
  },
  {
    bizIdx: 1,
    introId: "scene-04-biofuel-intro",
    capId: "scene-05-biofuel-capabilities",
    introNextLabel: "Explore Energy Solutions",
    capNextLabel: "Discover Pranar Oils",
  },
  {
    bizIdx: 2,
    introId: "scene-06-pranar-intro",
    capId: "scene-07-pranar-capabilities",
    introNextLabel: "Explore Industrial Solutions",
    capNextLabel: "Discover Natural Lubes",
  },
  {
    bizIdx: 3,
    introId: "scene-08-lubes-intro",
    capId: "scene-09-lubes-tech",
    introNextLabel: "Explore Lubricant Range",
    capNextLabel: "Discover JS Fuels",
  },
  {
    bizIdx: 4,
    introId: "scene-10-jsfuels-intro",
    capId: "scene-11-jsfuels-experience",
    introNextLabel: "Explore Fuel Solutions",
    capNextLabel: "Discover Our Group",
  },
];

interface HomePageProps {
  themeState: ReturnType<typeof useThemeMode>;
}

export function HomePage({ themeState }: HomePageProps) {
  const viewportMode = useViewportMode();
  const reducedMotion = useReducedMotion();
  const { theme, isDay, toggleTheme } = themeState;
  const location = useLocation();

  const keyframes = useMemo(
    () => getSceneKeyframes(viewportMode),
    [viewportMode],
  );
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const timelineCtrlRef = useRef<MasterTimelineController | null>(null);
  const stateRef = useRef<LiveExperienceState>(
    createInitialExperienceState(keyframes, isDay ? 1 : 0),
  );

  useEffect(() => {
    stateRef.current.themeTarget = isDay ? 1 : 0;
  }, [isDay]);

  useEffect(() => {
    const el = scrollTrackRef.current;
    if (!el) return;

    evaluateSceneState(
      keyframes,
      stateRef.current.scrollProgress,
      stateRef.current.interpolated,
    );
    const ctrl = initMasterScrollTimeline(
      el,
      keyframes,
      stateRef,
      reducedMotion,
      () => {},
    );
    timelineCtrlRef.current = ctrl;

    return () => {
      ctrl.destroy();
      timelineCtrlRef.current = null;
    };
  }, [keyframes, reducedMotion]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const scene = params.get("scene");
    const section = params.get("section") ?? (location.hash.slice(1) || null);
    const frame = requestAnimationFrame(() => {
      const ctrl = timelineCtrlRef.current;
      if (!ctrl) return;
      if (scene !== null && /^\d+$/.test(scene)) {
        const index = Number(scene);
        if (index >= 0 && index < SCENE_CHAPTERS.length) {
          ctrl.scrollToScene(index);
          return;
        }
      }
      if (section && document.getElementById(section)) {
        ctrl.scrollToElement(section);
      } else {
        ctrl.scrollToScene(0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.search, location.hash]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      stateRef.current.mouseNorm.x =
        (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      stateRef.current.mouseNorm.y = -(
        (e.clientY / Math.max(1, window.innerHeight)) * 2 -
        1
      );
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const handleJumpToScene = useCallback((sceneIndex: number) => {
    timelineCtrlRef.current?.scrollToScene(sceneIndex);
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    timelineCtrlRef.current?.scrollToElement(sectionId);
  }, []);

  return (
    <div
      id="top"
      className="relative min-h-screen apex-theme-bg text-[var(--apex-text-primary)]"
    >
      <MasterCanvas stateRef={stateRef} />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={handleNavigateSection}
        onJumpToScene={handleJumpToScene}
      />
      <main className="relative z-10">
        <div ref={scrollTrackRef} className="relative">
          <HeroSection
            onExplore={() => handleJumpToScene(1)}
            onDirectory={() => handleNavigateSection("businesses")}
          />
          {STAGE_PAIRS.map((pair) => {
            const biz = APEX_BUSINESSES[pair.bizIdx];
            return (
              <div key={biz.id}>
                <BusinessStageSection
                  id={pair.introId}
                  business={biz}
                  variant="intro"
                  nextLabel={pair.introNextLabel}
                  onNextScene={() =>
                    handleJumpToScene(biz.capabilitiesSceneIndex)
                  }
                />
                <BusinessStageSection
                  id={pair.capId}
                  business={biz}
                  variant="capabilities"
                  nextLabel={pair.capNextLabel}
                  onNextScene={() =>
                    handleJumpToScene(biz.capabilitiesSceneIndex + 1)
                  }
                />
              </div>
            );
          })}
          <FinaleSection
            onExploreDirectory={() => handleNavigateSection("businesses")}
          />
        </div>
        <CorporateGroupSection
          theme={theme}
          onJumpToBusinessScene={handleJumpToScene}
          onNavigateSection={handleNavigateSection}
        />
      </main>
    </div>
  );
}
