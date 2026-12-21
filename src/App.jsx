import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/shared/ScrollToTop";
const Home = lazy(() => import("./pages/Home/Home"));
const About = lazy(() => import("./pages/About/About"));
const Properties = lazy(() => import("./pages/Properties/Properties"));
const PropertyDetails = lazy(() => import("./pages/PropertyDetails/PropertyDetails"));
const Services = lazy(() => import("./pages/Services/Services"));
const Locations = lazy(() => import("./pages/Locations/Locations"));
const LocationDetail = lazy(() => import("./pages/Locations/LocationDetail"));
const Testimonials = lazy(() => import("./pages/Testimonials/Testimonials"));
const FAQ = lazy(() => import("./pages/FAQ/FAQ"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const PrivacyPage = lazy(() => import("./pages/Privacy/Privacy"));
const TermsPage = lazy(() => import("./pages/Terms/Terms"));
const DisclaimerPage = lazy(() => import("./pages/Terms/Disclaimer"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

// Admin bundle is code-split — public visitors never download it.
const AdminLogin = lazy(() => import("./admin/pages/Login"));
const AdminRoute = lazy(() => import("./admin/components/AdminRoute"));
const AdminDashboard = lazy(() => import("./admin/pages/Dashboard"));
const AdminProperties = lazy(() => import("./admin/pages/Properties"));
const AdminPropertyForm = lazy(() => import("./admin/pages/PropertyForm"));
const AdminEnquiries = lazy(() => import("./admin/pages/Enquiries"));
const AdminTestimonials = lazy(() => import("./admin/pages/Testimonials"));
const AdminLocations = lazy(() => import("./admin/pages/Locations"));
const AdminSettings = lazy(() => import("./admin/pages/Settings"));

const adminFallback = (
  <div className="flex min-h-screen items-center justify-center bg-ivory-100">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-maroon-800 border-t-transparent" />
  </div>
);

function LangRedirect() {
  return <Navigate to="/en" replace />;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={adminFallback}>
        <Routes>
          <Route path="/" element={<LangRedirect />} />
          <Route path="/:lang" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="properties" element={<Properties />} />
            <Route path="properties/:slug" element={<PropertyDetails />} />
            <Route path="services" element={<Services />} />
            <Route path="locations" element={<Locations />} />
            <Route path="locations/:slug" element={<LocationDetail />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="*" element={<NotFound />} />
          {/* Admin */}
          <Route path="/admin/login" element={<Suspense fallback={adminFallback}><AdminLogin /></Suspense>} />
          <Route path="/admin" element={<Suspense fallback={adminFallback}><AdminRoute /></Suspense>}>
            <Route index element={<Suspense fallback={adminFallback}><AdminDashboard /></Suspense>} />
            <Route path="properties" element={<Suspense fallback={adminFallback}><AdminProperties /></Suspense>} />
            <Route path="properties/new" element={<Suspense fallback={adminFallback}><AdminPropertyForm /></Suspense>} />
            <Route path="properties/:id/edit" element={<Suspense fallback={adminFallback}><AdminPropertyForm /></Suspense>} />
            <Route path="enquiries" element={<Suspense fallback={adminFallback}><AdminEnquiries /></Suspense>} />
            <Route path="testimonials" element={<Suspense fallback={adminFallback}><AdminTestimonials /></Suspense>} />
            <Route path="locations" element={<Suspense fallback={adminFallback}><AdminLocations /></Suspense>} />
            <Route path="settings" element={<Suspense fallback={adminFallback}><AdminSettings /></Suspense>} />
          </Route>
        </Routes>
        </Suspense>
      </BrowserRouter>
    </LanguageProvider>
  );
}
