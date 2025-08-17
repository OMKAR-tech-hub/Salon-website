import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ServiceCategoriesGrid = () => {
  const serviceCategories = [
    {
      id: 1,
      name: "Hair Services",
      description: "Professional cuts, styling, and treatments for all hair types",
      startingPrice: "$45",
      image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: "Scissors",
      services: ["Women\'s Cuts", "Men\'s Cuts", "Styling", "Treatments"],
      popular: true
    },
    {
      id: 2,
      name: "Hair Coloring",
      description: "Expert color services from subtle highlights to bold transformations",
      startingPrice: "$85",
      image: "https://images.pixabay.com/photo/2020/08/03/09/50/hair-5459954_960_720.jpg",
      icon: "Palette",
      services: ["Full Color", "Highlights", "Balayage", "Color Correction"],
      popular: false
    },
    {
      id: 3,
      name: "Nail Care",
      description: "Luxurious manicures and pedicures with premium products",
      startingPrice: "$35",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
      icon: "Sparkles",
      services: ["Classic Manicure", "Gel Polish", "Nail Art", "Pedicure"],
      popular: true
    },
    {
      id: 4,
      name: "Facial Treatments",
      description: "Rejuvenating skincare treatments for glowing, healthy skin",
      startingPrice: "$65",
      image: "https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: "Heart",
      services: ["Deep Cleansing", "Anti-Aging", "Hydrating", "Acne Treatment"],
      popular: false
    },
    {
      id: 5,
      name: "Massage Therapy",
      description: "Relaxing therapeutic massages to relieve stress and tension",
      startingPrice: "$80",
      image: "https://images.pixabay.com/photo/2016/11/08/05/26/woman-1807533_960_720.jpg",
      icon: "Zap",
      services: ["Swedish", "Deep Tissue", "Hot Stone", "Aromatherapy"],
      popular: false
    },
    {
      id: 6,
      name: "Bridal Services",
      description: "Complete bridal beauty packages for your special day",
      startingPrice: "$200",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
      icon: "Crown",
      services: ["Bridal Hair", "Bridal Makeup", "Trial Run", "Party Packages"],
      popular: true
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Our Services
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive beauty services tailored to enhance your natural radiance and boost your confidence
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories?.map((category) => (
            <div key={category?.id} className="group relative">
              <div className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border hover:shadow-medium transition-all duration-300 group-hover:-translate-y-1">
                {/* Popular Badge */}
                {category?.popular && (
                  <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Popular
                  </div>
                )}

                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={category?.image}
                    alt={category?.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent"></div>
                  <div className="absolute bottom-4 right-4 w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Icon name={category?.icon} size={24} color="white" />
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {category?.name}
                    </h3>
                    <span className="font-body text-lg font-medium text-primary">
                      From {category?.startingPrice}
                    </span>
                  </div>

                  <p className="font-body text-muted-foreground mb-4 line-clamp-2">
                    {category?.description}
                  </p>

                  {/* Service List */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {category?.services?.slice(0, 3)?.map((service, index) => (
                        <span 
                          key={index}
                          className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-sm font-caption"
                        >
                          {service}
                        </span>
                      ))}
                      {category?.services?.length > 3 && (
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-sm font-caption">
                          +{category?.services?.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link to="/services-catalog" className="flex-1">
                      <Button 
                        variant="outline" 
                        size="sm"
                        fullWidth
                        className="border-border text-foreground hover:bg-muted"
                      >
                        View Details
                      </Button>
                    </Link>
                    <Link to="/appointment-booking-flow" className="flex-1">
                      <Button 
                        variant="default" 
                        size="sm"
                        fullWidth
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services CTA */}
        <div className="text-center mt-12">
          <Link to="/services-catalog">
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
              iconName="ArrowRight"
              iconPosition="right"
            >
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategoriesGrid;