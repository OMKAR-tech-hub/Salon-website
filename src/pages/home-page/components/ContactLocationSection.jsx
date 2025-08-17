import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactLocationSection = () => {
  const contactInfo = {
    address: "123 Beauty Boulevard, Luxury District, New York, NY 10001",
    phone: "(555) 123-4567",
    email: "hello@salonluxe.com",
    hours: {
      weekdays: "Monday - Friday: 9:00 AM - 8:00 PM",
      saturday: "Saturday: 8:00 AM - 6:00 PM",
      sunday: "Sunday: 10:00 AM - 5:00 PM"
    },
    coordinates: {
      lat: 40.7589,
      lng: -73.9851
    }
  };

  const socialLinks = [
    {
      name: "Instagram",
      icon: "Instagram",
      url: "https://instagram.com/salonluxe",
      followers: "12.5K"
    },
    {
      name: "Facebook",
      icon: "Facebook",
      url: "https://facebook.com/salonluxe",
      followers: "8.2K"
    },
    {
      name: "TikTok",
      icon: "Music",
      url: "https://tiktok.com/@salonluxe",
      followers: "15.8K"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Visit Our Salon
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of the city, our elegant salon provides a luxurious escape from the everyday
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="MapPin" size={24} color="var(--color-primary)" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    Our Location
                  </h3>
                  <p className="font-body text-muted-foreground mb-4">
                    {contactInfo?.address}
                  </p>
                  <Link to="/contact-location">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      iconName="Navigation"
                      iconPosition="left"
                    >
                      Get Directions
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Phone" size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-foreground">
                      Call Us
                    </h4>
                    <a 
                      href={`tel:${contactInfo?.phone}`}
                      className="font-body text-muted-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo?.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Mail" size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-foreground">
                      Email Us
                    </h4>
                    <a 
                      href={`mailto:${contactInfo?.email}`}
                      className="font-body text-muted-foreground hover:text-primary transition-colors"
                    >
                      {contactInfo?.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Clock" size={24} color="var(--color-primary)" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                    Business Hours
                  </h3>
                  <div className="space-y-2">
                    <p className="font-body text-muted-foreground">
                      {contactInfo?.hours?.weekdays}
                    </p>
                    <p className="font-body text-muted-foreground">
                      {contactInfo?.hours?.saturday}
                    </p>
                    <p className="font-body text-muted-foreground">
                      {contactInfo?.hours?.sunday}
                    </p>
                  </div>
                  <div className="mt-4 p-3 bg-success/10 rounded-lg border border-success/20">
                    <p className="font-caption text-sm text-success font-medium">
                      Currently Open • Closes at 8:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
                Follow Us
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-center p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20">
                      <Icon name={social?.icon} size={20} color="var(--color-primary)" />
                    </div>
                    <div className="font-caption text-sm font-medium text-foreground">
                      {social?.name}
                    </div>
                    <div className="font-caption text-xs text-muted-foreground">
                      {social?.followers}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border">
              <div className="h-96 lg:h-[600px] relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Salon Luxe Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${contactInfo?.coordinates?.lat},${contactInfo?.coordinates?.lng}&z=15&output=embed`}
                  className="border-0"
                />
                
                {/* Map Overlay */}
                <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-4 shadow-medium border border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <Icon name="MapPin" size={20} color="white" />
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-foreground">
                        Salon Luxe
                      </div>
                      <div className="font-caption text-sm text-muted-foreground">
                        Beauty Boulevard
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Link to="/appointment-booking-flow">
                <Button 
                  variant="default" 
                  size="lg"
                  fullWidth
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Book Now
                </Button>
              </Link>
              <Link to="/contact-location">
                <Button 
                  variant="outline" 
                  size="lg"
                  fullWidth
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Contact
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocationSection;