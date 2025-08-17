import React, { useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import ContactInfo from './components/ContactInfo';
import LocationMap from './components/LocationMap';
import ContactForm from './components/ContactForm';
import SocialMediaSection from './components/SocialMediaSection';

const ContactLocationPage = () => {
  useEffect(() => {
    document.title = 'Contact & Location - APEX SALOON';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader onBookingStart={() => {}} />
      {/* Main Content */}
      <main className="pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-muted/30 to-background py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-8">
              <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4">
                Get in Touch
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                We're here to answer your questions, schedule your appointment, and help you look and feel your absolute best.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information & Map Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Information */}
              <div>
                <ContactInfo />
              </div>
              
              {/* Location Map */}
              <div>
                <LocationMap />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12 md:py-16 bg-muted/20">
          <div className="max-w-4xl mx-auto px-5 md:px-10">
            <ContactForm />
          </div>
        </section>

        {/* Social Media Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <SocialMediaSection />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Salon Info */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-primary-foreground font-heading font-bold text-sm">SL</span>
                  </div>
                  <span className="font-heading font-semibold text-xl">APEX SALOON</span>
                </div>
                <p className="font-body text-background/80 mb-4 max-w-md">
                  Your premier destination for luxury beauty services. We're committed to making you look and feel your absolute best.
                </p>
                <div className="space-y-2 text-sm">
                  <p className="font-body text-background/80">123 Beauty Boulevard, Luxury District</p>
                  <p className="font-body text-background/80">New York, NY 10001</p>
                  <p className="font-body text-background/80">(555) 123-APEX</p>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-body font-semibold text-background mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/services-catalog" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Services</a></li>
                  <li><a href="/appointment-booking-flow" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Book Now</a></li>
                  <li><a href="/gallery-showcase" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Gallery</a></li>
                  <li><a href="/about-team" className="font-body text-background/80 hover:text-primary transition-colors duration-200">About Us</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-body font-semibold text-background mb-4">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="tel:+15551235893" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Call Us</a></li>
                  <li><a href="mailto:hello@apexsaloon.com" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Email Us</a></li>
                  <li><a href="https://instagram.com/apexsaloon" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Instagram</a></li>
                  <li><a href="https://facebook.com/apexsaloon" className="font-body text-background/80 hover:text-primary transition-colors duration-200">Facebook</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-background/20 mt-8 pt-8 text-center">
              <p className="font-caption text-sm text-background/60">
                © {new Date()?.getFullYear()} APEX SALOON. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ContactLocationPage;