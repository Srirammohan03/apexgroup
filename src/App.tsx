import { lazy, Suspense, type ComponentType } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { InnerPageLayout } from "./components/layout/InnerPageLayout";
import { APEX_BUSINESSES } from "./data/businesses";
import { useThemeMode } from "./hooks/useThemeMode";
import {
  INNER_PAGES,
  businessPage,
  sceneUrl,
  sectionUrl,
} from "./config/navigation";
import TermsAndConditionsPage from "./pages/TermsAndConditionsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";

interface PageProps {
  onNavigateHome: () => void;
  onNavigateContact: () => void;
  onNavigateBusiness: (id: string) => void;
}

const registeredPages = INNER_PAGES.flatMap(({ path, load }) => {
  if (!load) return [];
  const Page = lazy(async () => {
    const module = (await load()) as { default: ComponentType<PageProps> };
    return { default: module.default };
  });
  return [{ path, Page }];
});

function InnerRoute({ Page }: { Page: ComponentType<PageProps> }) {
  const navigate = useNavigate();
  return (
    <Suspense
      fallback={
        <main className="min-h-[50vh] pt-24 text-center" role="status">
          Loading page…
        </main>
      }
    >
      <Page
        onNavigateHome={() => navigate("/")}
        onNavigateContact={() => navigate(sectionUrl("contact"))}
        onNavigateBusiness={(id) => {
          const business = APEX_BUSINESSES.find((item) => item.id === id);
          if (business)
            navigate(businessPage(id) ?? sceneUrl(business.introSceneIndex));
        }}
      />
    </Suspense>
  );
}

function AppRoutes() {
  const themeState = useThemeMode();
  return (
    <Routes>
      <Route path="/" element={<HomePage themeState={themeState} />} />
      <Route element={<InnerPageLayout themeState={themeState} />}>
        {registeredPages.map(({ path, Page }) => (
          <Route key={path} path={path} element={<InnerRoute Page={Page} />} />
        ))}
      </Route>
      <Route element={<InnerPageLayout themeState={themeState} />}>
        <Route
          path="/terms-and-conditions"
          element={<TermsAndConditionsPage />}
        />

        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
