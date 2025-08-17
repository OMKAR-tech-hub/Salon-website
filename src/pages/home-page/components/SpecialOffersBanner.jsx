import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SpecialOffersBanner = () => {
  const currentOffers = [
    {
      id: 1,
      title: "New Client Special",
      description: "Get 20% off your first visit",
      discount: "20% OFF",
      validUntil: "Valid until August 31, 2025",
      bgColor: "bg-gradient-to-r from-primary to-primary/80",
      icon: "Gift"
    },
    {
      id: 2,
      title: "Bridal Package",
      description: "Complete bridal beauty package",
      discount: "$50 OFF",
      validUntil: "Book 30 days in advance",
      bgColor: "bg-gradient-to-r from-success to-success/80",
      icon: "Heart"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Special Offers
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on our exclusive deals and seasonal promotions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {currentOffers?.map((offer) => (
            <div key={offer?.id} className="relative overflow-hidden rounded-2xl shadow-medium">
              <div className={`${offer?.bgColor} p-8 md:p-10 text-white relative`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-20 h-20 border-2 border-white rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 border-2 border-white rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <Icon name={offer?.icon} size={20} color="white" />
                        </div>
                        <h3 className="font-heading text-2xl font-semibold">
                          {offer?.title}
                        </h3>
                      </div>
                      <p className="font-body text-lg opacity-90 mb-4">
                        {offer?.description}
                      </p>
                      <p className="font-caption text-sm opacity-75">
                        {offer?.validUntil}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm">
                        <div className="font-heading text-2xl font-bold">
                          {offer?.discount}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link to="/appointment-booking-flow">
                    <Button 
                      variant="secondary"
                      size="lg"
                      className="bg-white text-foreground hover:bg-white/90 font-medium"
                      iconName="ArrowRight"
                      iconPosition="right"
                    >
                      Claim Offer
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Promotion Banner */}
        <div className="mt-12 bg-card rounded-2xl border border-border p-8 md:p-10 text-center shadow-soft">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name="Star" size={24} color="var(--color-primary)" />
              <Icon name="Star" size={24} color="var(--color-primary)" />
              <Icon name="Star" size={24} color="var(--color-primary)" />
              <Icon name="Star" size={24} color="var(--color-primary)" />
              <Icon name="Star" size={24} color="var(--color-primary)" />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Join Our Loyalty Program
            </h3>
            <p className="font-body text-lg text-muted-foreground mb-6">
              Earn points with every visit and unlock exclusive rewards, priority booking, and special member-only discounts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/appointment-booking-flow">
                <Button 
                  variant="default"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  iconName="Crown"
                  iconPosition="left"
                >
                  Learn More
                </Button>
              </Link>
              <Link to="/contact-location">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffersBanner;