import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { ROUTES } from "@/lib/routes";
import { BrandLoader } from "@/components/common/BrandLoader";
import { PageLayout } from "@/components/layout/PageLayout";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { StagePlaceholderPage } from "@/pages/StagePlaceholderPage";

const HomePage = lazy(() =>
  import("@/pages/ReferenceHomePage").then((module) => ({ default: module.ReferenceHomePage })),
);
const AboutPage = lazy(() =>
  import("@/pages/ReferenceAboutPage").then((module) => ({ default: module.ReferenceAboutPage })),
);
const ServicesPage = lazy(() =>
  import("@/pages/ReferenceServicesPage").then((module) => ({ default: module.ReferenceServicesPage })),
);
const ThemesPage = lazy(() =>
  import("@/pages/ReferenceThemesPage").then((module) => ({ default: module.ReferenceThemesPage })),
);
const PackagesPage = lazy(() =>
  import("@/pages/ReferencePackagesPage").then((module) => ({ default: module.ReferencePackagesPage })),
);
const PortfolioPage = lazy(() =>
  import("@/pages/ReferencePortfolioPage").then((module) => ({ default: module.ReferencePortfolioPage })),
);
const TestimonialsPage = lazy(() =>
  import("@/pages/ReferenceTestimonialsPage").then((module) => ({ default: module.ReferenceTestimonialsPage })),
);
const BlogPage = lazy(() =>
  import("@/pages/ReferenceBlogPage").then((module) => ({ default: module.ReferenceBlogPage })),
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((module) => ({ default: module.ContactPage })),
);

export function dismissAppPreloader(immediate = false) {
  const preloader = document.getElementById("app-preloader");
  if (!preloader || preloader.dataset.dismissed === "true") return;
  preloader.dataset.dismissed = "true";

  const hideNow = () => {
    preloader.classList.add("is-hidden");
    preloader.setAttribute("aria-hidden", "true");
    window.setTimeout(() => preloader.remove(), 460);
  };

  if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hideNow();
    return;
  }

  const minDisplayMs = 450;
  const remaining = Math.max(0, minDisplayMs - performance.now());
  window.setTimeout(hideNow, remaining);
}

function PreloaderReadySignal() {
  useEffect(() => {
    dismissAppPreloader();
  }, []);

  return null;
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <PageLayout>
        <Suspense fallback={<BrandLoader />}>
          <PreloaderReadySignal />
          <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.services} element={<ServicesPage />} />
            <Route path={ROUTES.themes} element={<ThemesPage />} />
            <Route path={ROUTES.packages} element={<PackagesPage />} />
            <Route path={ROUTES.portfolio} element={<PortfolioPage />} />
            <Route path={ROUTES.testimonials} element={<TestimonialsPage />} />
            <Route path={ROUTES.blog} element={<BlogPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path="*" element={<StagePlaceholderPage pageKey="notFound" />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </>
  );
}

export default App;
