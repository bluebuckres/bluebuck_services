import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Lazy load original section apps
const HomePage = lazy(() => import('@/pages/Home/App'));
const AboutPage = lazy(() => import('@/pages/About/App'));
const ServicesPage = lazy(() => import('@/pages/Services'));
const AIMLServicesPage = lazy(() => import('@/pages/ai-ml/App'));
const DataEngineeringPage = lazy(() => import('@/pages/data-engineering/App'));
const CloudPage = lazy(() => import('@/pages/Services/Cloud'));
const SoftwarePage = lazy(() => import('@/pages/Services/Software'));
const UIUXPage = lazy(() => import('@/pages/Services/UIUX'));
const CaseStudiesPage = lazy(() => import('@/pages/case-studies/App'));
const BlogPage = lazy(() => import('@/pages/Blog/App'));
const CareersPage = lazy(() => import('@/pages/Careers/App'));
const ContactPage = lazy(() => import('@/pages/Contact/App'));
const HeaderDemoPage = lazy(() => import('@/pages/header/App'));
const FooterDemoPage = lazy(() => import('@/pages/footer/App'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));

// Loading fallback component
const PageLoader: React.FC = () => (
    <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400 text-sm">Loading...</p>
        </div>
    </div>
);

/**
 * AppRoutes - Central routing configuration
 * All routes are defined here for easy management
 */
// Import MainLayout
import { MainLayout } from '@/components/MainLayout';

/**
 * AppRoutes - Central routing configuration
 * All routes are defined here for easy management
 */
export const AppRoutes: React.FC = () => (
    <Suspense fallback={<PageLoader />}>
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<Navigate to="/" replace />} />

                <Route path="/about" element={<AboutPage />} />

                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/ai-ml" element={<AIMLServicesPage />} />
                <Route path="/services/data-engineering" element={<DataEngineeringPage />} />
                <Route path="/services/cloud" element={<CloudPage />} />
                <Route path="/services/software" element={<SoftwarePage />} />
                <Route path="/services/ui-ux" element={<UIUXPage />} />

                <Route path="/case-studies" element={<CaseStudiesPage />} />

                <Route path="/blog" element={<BlogPage />} />

                <Route path="/careers" element={<CareersPage />} />

                <Route path="/contact" element={<ContactPage />} />

                <Route path="/header-demo" element={<HeaderDemoPage />} />
                <Route path="/footer-demo" element={<FooterDemoPage />} />

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    </Suspense>
);

export default AppRoutes;

