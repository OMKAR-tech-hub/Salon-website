import React from 'react';
import { Helmet } from 'react-helmet';
import NavigationHeader from '../../components/ui/NavigationHeader';
import SalonStorySection from './components/SalonStorySection';
import TeamMemberCard from './components/TeamMemberCard';
import CertificationsSection from './components/CertificationsSection';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import ContactInfoSection from './components/ContactInfoSection';

const AboutTeamPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Isabella Rossi",
      firstName: "Isabella",
      title: "Lead Stylist & Owner",
      experience: "15+ Years Experience",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=500&fit=crop&crop=face",
      specialties: ["Hair Cutting", "Color Correction", "Bridal Styling", "Hair Extensions"],
      description: `Isabella founded APEX SALOON with a vision to create a space where artistry meets luxury. With over 15 years of experience in the beauty industry, she specializes in transformative cuts and advanced color techniques. Her passion for continuous learning keeps her at the forefront of beauty trends.`
    },
    {
      id: 2,
      name: "Sophia Bianchi",
      firstName: "Sophia",
      title: "Senior Stylist",
      experience: "12+ Years Experience",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=500&fit=crop",
      specialties: ["Hair Treatments", "Extensions", "Keratin Treatments", "Updos"],
      description: `Sophia brings expertise in hair health and restoration to our team. She's passionate about helping clients achieve their hair goals while maintaining optimal hair health. Her gentle approach and attention to detail make her a favorite among clients seeking treatments and extensions.`
    },
    {
      id: 3,
      name: "Ava Moretti",
      firstName: "Ava",
      title: "Color Specialist",
      experience: "10+ Years Experience",
      image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=500&fit=crop&crop=face",
      specialties: ["Balayage", "Highlights", "Color Correction", "Fashion Colors"],
      description: `Ava is our color virtuoso, known for creating stunning balayage and highlight effects that look effortlessly natural. Her artistic eye and technical precision have made her the go-to specialist for complex color transformations and fashion-forward looks.`
    }
  ];

  const handleBookingStart = () => {
    // Handle booking start logic
    window.location.href = '/appointment-booking-flow';
  };

  return (
    <>
      <Helmet>
        <title>About Our Team - APEX SALOON | Expert Stylists & Beauty Professionals</title>
        <meta 
          name="description" 
          content="Meet the expert team at APEX SALOON. Our licensed professionals bring 15+ years of experience in hair styling, coloring, and beauty treatments. Book with Isabella, Sophia, or Ava today." 
        />
        <meta name="keywords" content="salon team, expert stylists, hair professionals, beauty specialists, licensed cosmetologists, apex saloon staff" />
        <meta property="og:title" content="About Our Team - APEX SALOON" />
        <meta property="og:description" content="Meet our expert team of beauty professionals with 15+ years of experience." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationHeader onBookingStart={handleBookingStart} />
        
        {/* Page Content */}
        <main className="pt-16 md:pt-20">
          {/* Hero Section */}
          <section className="py-16 md:py-24 bg-gradient-to-br from-background via-muted/30 to-background">
            <div className="max-w-7xl mx-auto px-5 md:px-10 text-center">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 leading-tight">
                Meet Our Expert
                <span className="text-primary block">Beauty Team</span>
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Our passionate team of licensed professionals brings decades of combined experience, 
                artistic vision, and unwavering commitment to making you look and feel your absolute best.
              </p>
            </div>
          </section>

          {/* Salon Story Section */}
          <SalonStorySection />

          {/* Team Members Section */}
          <section className="py-16 md:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-5 md:px-10">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
                  Our Talented Team
                </h2>
                <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
                  Each member of our team brings unique skills and expertise to ensure you receive 
                  the highest quality service tailored to your individual needs.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                {teamMembers?.map((member) => (
                  <TeamMemberCard key={member?.id} member={member} />
                ))}
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <CertificationsSection />

          {/* Testimonials Section */}
          <TestimonialsCarousel />

          {/* Contact Information Section */}
          <ContactInfoSection />
        </main>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-heading text-xl font-semibold mb-4">APEX SALOON</h3>
                <p className="font-body text-background/80 mb-4">
                  Your premier destination for luxury beauty services and expert styling.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-background/80 hover:text-background transition-colors">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-background/80 hover:text-background transition-colors">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C3.85 14.81 3.85 12.939 4.726 12.064c.875-.875 2.026-1.297 3.323-1.297s2.448.422 3.323 1.297c.875.875.875 2.746 0 3.627-.875.807-2.026 1.297-3.323 1.297zm7.718 0c-1.297 0-2.448-.49-3.323-1.297-.875-.881-.875-2.752 0-3.627.875-.875 2.026-1.297 3.323-1.297s2.448.422 3.323 1.297c.875.875.875 2.746 0 3.627-.875.807-2.026 1.297-3.323 1.297z"/>
                    </svg>
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 font-body text-background/80">
                  <li><a href="/services-catalog" className="hover:text-background transition-colors">Services</a></li>
                  <li><a href="/appointment-booking-flow" className="hover:text-background transition-colors">Book Appointment</a></li>
                  <li><a href="/gallery-showcase" className="hover:text-background transition-colors">Gallery</a></li>
                  <li><a href="/contact-location" className="hover:text-background transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-heading text-lg font-semibold mb-4">Contact Info</h4>
                <div className="space-y-2 font-body text-background/80">
                  <p>123 Beauty Boulevard</p>
                  <p>New York, NY 10001</p>
                  <p>(555) 123-APEX</p>
                  <p>hello@apexsaloon.com</p>
                </div>
              </div>
            </div>
            <div className="border-t border-background/20 pt-8 text-center">
              <p className="font-body text-background/60">
                © {new Date()?.getFullYear()} APEX SALOON. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AboutTeamPage;