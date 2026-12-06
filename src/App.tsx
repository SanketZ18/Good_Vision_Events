import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/lib/routes";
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

function RouteLoading() {
  const { t } = useTranslation();

  return (
    <div className="editorial-container flex min-h-[40vh] items-center justify-center py-16">
      <p role="status" className="rounded-full border border-warm-peach bg-pure-white px-5 py-3 text-sm text-royal-maroon shadow-[var(--shadow-soft)]">
        {t("common.loading")}
      </p>
    </div>
  );
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <PageLayout>
        <Suspense fallback={<RouteLoading />}>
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
