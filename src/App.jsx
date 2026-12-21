import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Properties from "./pages/Properties/Properties";
import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";
import Services from "./pages/Services/Services";
import Locations from "./pages/Locations/Locations";
import LocationDetail from "./pages/Locations/LocationDetail";
import Testimonials from "./pages/Testimonials/Testimonials";
import FAQ from "./pages/FAQ/FAQ";
import Contact from "./pages/Contact/Contact";
import PrivacyPage from "./pages/Privacy/Privacy";
import TermsPage from "./pages/Terms/Terms";
import DisclaimerPage from "./pages/Terms/Disclaimer";
import NotFound from "./pages/NotFound/NotFound";
import AdminLogin from "./admin/pages/Login";
import AdminRoute from "./admin/components/AdminRoute";
import AdminDashboard from "./admin/pages/Dashboard";
import AdminProperties from "./admin/pages/Properties";
import AdminPropertyForm from "./admin/pages/PropertyForm";
import AdminEnquiries from "./admin/pages/Enquiries";
import AdminTestimonials from "./admin/pages/Testimonials";
import AdminLocations from "./admin/pages/Locations";
import AdminSettings from "./admin/pages/Settings";

function LangRedirect() {
  return <Navigate to="/en" replace />;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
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
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminRoute />}>
            <Route index element={<AdminDashboard />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="properties/new" element={<AdminPropertyForm />} />
            <Route path="properties/:id/edit" element={<AdminPropertyForm />} />
            <Route path="enquiries" element={<AdminEnquiries />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="locations" element={<AdminLocations />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
