import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ContactLocationPage from './pages/contact-location';
import ServicesCatalog from './pages/services-catalog';
import AboutTeamPage from './pages/about-team';
import GalleryShowcase from './pages/gallery-showcase';
import AppointmentBookingFlow from './pages/appointment-booking-flow';
import HomePage from './pages/home-page';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutTeamPage />} />
        <Route path="/contact-location" element={<ContactLocationPage />} />
        <Route path="/services-catalog" element={<ServicesCatalog />} />
        <Route path="/about-team" element={<AboutTeamPage />} />
        <Route path="/gallery-showcase" element={<GalleryShowcase />} />
        <Route path="/appointment-booking-flow" element={<AppointmentBookingFlow />} />
        <Route path="/home-page" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
