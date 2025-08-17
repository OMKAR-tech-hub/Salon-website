import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  const featuredServices = [
    {
      id: 1,
      name: "Premium Haircuts",
      description: "Expert styling for all hair types",
      startingPrice: "$45",
      image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: "Scissors"
    },
    {
      id: 2,
      name: "Luxury Manicures",
      description: "Professional nail care & design",
      startingPrice: "$35",
      image: "https://images.pixabay.com/photo/2020/10/21/18/07/manicure-5674240_960_720.jpg",
      icon: "Sparkles"
    },
    {
      id: 3,
      name: "Rejuvenating Facials",
      description: "Customized skincare treatments",
      startingPrice: "$65",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      icon: "Heart"
    }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-muted to-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-20 md:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-5rem)]">
          {/* Content Section */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
                Discover Your
                <span className="block text-primary">Perfect Look</span>
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                Experience luxury beauty services in our elegant salon. From precision cuts to rejuvenating treatments, we bring out your natural radiance.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/appointment-booking-flow">
                <Button 
                  variant="default" 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-3"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Book Appointment
                </Button>
              </Link>
              <Link to="/services-catalog">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
                  iconName="Eye"
                  iconPosition="left"
                >
                  View Services
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-4">
              <div className="text-center">
                <div className="font-heading text-2xl font-semibold text-primary">15+</div>
                <div className="font-caption text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-2xl font-semibold text-primary">500+</div>
                <div className="font-caption text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-2xl font-semibold text-primary">4.9</div>
                <div className="font-caption text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-pronounced">
              <Image
                src="https://images.pexels.com/photos/3993456/pexels-photo-3993456.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Elegant salon interior with modern styling chairs"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent"></div>
            </div>

            {/* Floating Service Cards */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-medium border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Award" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="font-body font-medium text-foreground">Certified Professionals</div>
                  <div className="font-caption text-sm text-muted-foreground">Licensed & Insured</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Services Carousel */}
        <div className="mt-16 md:mt-24">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Featured Services
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular treatments designed to enhance your natural beauty
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredServices?.map((service) => (
              <div key={service?.id} className="group cursor-pointer">
                <div className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border hover:shadow-medium transition-all duration-300 group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service?.image}
                      alt={service?.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 w-10 h-10 bg-primary/90 rounded-full flex items-center justify-center">
                      <Icon name={service?.icon} size={20} color="white" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        {service?.name}
                      </h3>
                      <span className="font-body text-lg font-medium text-primary">
                        {service?.startingPrice}
                      </span>
                    </div>
                    <p className="font-body text-muted-foreground mb-4">
                      {service?.description}
                    </p>
                    <Link to="/appointment-booking-flow">
                      <Button 
                        variant="outline" 
                        size="sm"
                        fullWidth
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;