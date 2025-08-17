import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationHeader from '../../components/ui/NavigationHeader';
import HeroSection from './components/HeroSection';
import SpecialOffersBanner from './components/SpecialOffersBanner';
import ServiceCategoriesGrid from './components/ServiceCategoriesGrid';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import ContactLocationSection from './components/ContactLocationSection';

const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookingStart = () => {
    // This function can be used to trigger booking flow
    // Currently handled by navigation to booking page
  };

  return (
    <>
      <Helmet>
        <title>APEX SALOON - Premium Beauty Services | Hair, Nails, Facials & More</title>
        <meta 
          name="description" 
          content="Experience luxury beauty services at APEX SALOON. Professional haircuts, coloring, manicures, facials, and massage therapy. Book your appointment today in New York." 
        />
        <meta 
          name="keywords" 
          content="salon, beauty, haircut, hair coloring, manicure, facial, massage, New York, luxury salon, professional styling" 
        />
        <meta name="author" content="APEX SALOON" />
        <meta property="og:title" content="APEX SALOON - Premium Beauty Services" />
        <meta 
          property="og:description" 
          content="Transform your look at APEX SALOON. Expert stylists, premium products, and personalized service in an elegant setting." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://apexsaloon.com" />
        <link rel="canonical" href="https://apexsaloon.com" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationHeader onBookingStart={handleBookingStart} />
        
        <main>
          <HeroSection />
          <SpecialOffersBanner />
          <ServiceCategoriesGrid />
          <TestimonialsCarousel />
          <ContactLocationSection />
        </main>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">SL</span>
                  </div>
                  <span className="font-heading font-semibold text-xl text-background">
                    APEX SALOON
                  </span>
                </div>
                <p className="font-body text-background/80 mb-6 max-w-md">
                  Your premier destination for luxury beauty services. We combine expert techniques with premium products to deliver exceptional results in an elegant, relaxing environment.
                </p>
                <div className="flex space-x-4">
                  <a 
                    href="https://instagram.com/apexsaloon" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <span className="text-background text-sm">IG</span>
                  </a>
                  <a 
                    href="https://facebook.com/apexsaloon" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <span className="text-background text-sm">FB</span>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-heading font-semibold text-background mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-2">
                  <li>
                    <a href="/services-catalog" className="font-body text-background/80 hover:text-primary transition-colors">
                      Our Services
                    </a>
                  </li>
                  <li>
                    <a href="/appointment-booking-flow" className="font-body text-background/80 hover:text-primary transition-colors">
                      Book Appointment
                    </a>
                  </li>
                  <li>
                    <a href="/gallery-showcase" className="font-body text-background/80 hover:text-primary transition-colors">
                      Gallery
                    </a>
                  </li>
                  <li>
                    <a href="/about-team" className="font-body text-background/80 hover:text-primary transition-colors">
                      Our Team
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-heading font-semibold text-background mb-4">
                  Contact Info
                </h4>
                <div className="space-y-2">
                  <p className="font-body text-background/80">
                    123 Beauty Boulevard<br />
                    New York, NY 10001
                  </p>
                  <p className="font-body text-background/80">
                    (555) 123-4567
                  </p>
                  <p className="font-body text-background/80">
                    hello@apexsaloon.com
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-background/20 mt-12 pt-8 text-center">
              <p className="font-caption text-background/60">
                © {new Date()?.getFullYear()} APEX SALOON. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomePage;