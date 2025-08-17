import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ServiceSelectionStep = ({ selectedServices, onServiceToggle, onContinue }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const services = [
    {
      id: 'haircut-womens-bob',
      name: "Women\'s Classic Bob",
      category: 'Haircuts',
      price: 85,
      duration: 60,
      description: 'Timeless bob cut with precision styling and finishing',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400',
      popular: true
    },
    {
      id: 'haircut-mens-fade',
      name: "Men\'s Fade",
      category: 'Haircuts',
      price: 45,
      duration: 45,
      description: 'Modern fade cut with clean lines and professional finish',
      image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=400',
      popular: true
    },
    {
      id: 'haircut-children-pixie',
      name: "Children\'s Pixie Cut",
      category: 'Haircuts',
      price: 35,
      duration: 30,
      description: 'Adorable pixie cut designed specifically for children',
      image: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'color-full',
      name: 'Full Color',
      category: 'Coloring',
      price: 120,
      duration: 120,
      description: 'Complete hair color transformation with premium products',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
      popular: true
    },
    {
      id: 'color-balayage',
      name: 'Balayage',
      category: 'Coloring',
      price: 150,
      duration: 150,
      description: 'Hand-painted highlights for natural sun-kissed look',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'color-highlights',
      name: 'Highlights/Ombre',
      category: 'Coloring',
      price: 135,
      duration: 135,
      description: 'Beautiful highlights or ombre effect with expert blending',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'manicure-classic',
      name: 'Classic Manicure',
      category: 'Nail Care',
      price: 35,
      duration: 45,
      description: 'Professional nail care with polish application',
      image: 'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'facial-hydrating',
      name: 'Hydrating Facial',
      category: 'Skincare',
      price: 75,
      duration: 60,
      description: 'Deep cleansing and moisturizing facial treatment',
      image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'massage-relaxing',
      name: 'Relaxing Massage',
      category: 'Wellness',
      price: 90,
      duration: 60,
      description: 'Therapeutic massage for ultimate relaxation',
      image: 'https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const categories = [...new Set(services.map(service => service.category))];

  const filteredServices = services?.filter(service =>
    service?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    service?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    service?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const isServiceSelected = (serviceId) => {
    return selectedServices?.some(service => service?.id === serviceId);
  };

  const handleServiceClick = (service) => {
    onServiceToggle(service);
  };

  const getTotalPrice = () => {
    return selectedServices?.reduce((total, service) => total + service?.price, 0);
  };

  const getTotalDuration = () => {
    return selectedServices?.reduce((total, service) => total + service?.duration, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
          Select Your Services
        </h2>
        <p className="font-body text-muted-foreground">
          Choose the services you'd like to book for your appointment
        </p>
      </div>
      {/* Search */}
      <div className="max-w-md mx-auto">
        <Input
          type="search"
          placeholder="Search services..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Popular Services Banner */}
      {!searchTerm && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Star" size={20} className="text-primary" />
            <span className="font-body font-medium text-foreground">Popular Services</span>
          </div>
          <p className="font-body text-sm text-muted-foreground">
            Most booked services this month
          </p>
        </div>
      )}
      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices?.map((service) => (
          <div
            key={service?.id}
            className={`relative bg-card border rounded-lg overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-medium ${
              isServiceSelected(service?.id)
                ? 'border-primary ring-2 ring-primary/20' :'border-border hover:border-primary/50'
            }`}
            onClick={() => handleServiceClick(service)}
          >
            {/* Popular Badge */}
            {service?.popular && (
              <div className="absolute top-3 left-3 z-10">
                <div className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                  Popular
                </div>
              </div>
            )}

            {/* Selection Indicator */}
            {isServiceSelected(service?.id) && (
              <div className="absolute top-3 right-3 z-10">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}

            {/* Service Image */}
            <div className="h-40 overflow-hidden">
              <Image
                src={service?.image}
                alt={service?.name}
                className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
              />
            </div>

            {/* Service Details */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-body font-semibold text-foreground mb-1">
                    {service?.name}
                  </h3>
                  <span className="inline-block bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-medium">
                    {service?.category}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-body font-bold text-primary text-lg">
                    ${service?.price}
                  </div>
                </div>
              </div>

              <p className="font-body text-sm text-muted-foreground mb-3 line-clamp-2">
                {service?.description}
              </p>

              <div className="flex items-center text-sm text-muted-foreground">
                <Icon name="Clock" size={16} className="mr-1" />
                <span>{service?.duration} min</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* No Results */}
      {filteredServices?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-body font-semibold text-foreground mb-2">No services found</h3>
          <p className="font-body text-muted-foreground">
            Try adjusting your search terms or browse all services
          </p>
          <Button
            variant="outline"
            onClick={() => setSearchTerm('')}
            className="mt-4"
          >
            Clear Search
          </Button>
        </div>
      )}
      {/* Selection Summary */}
      {selectedServices?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4 sticky bottom-4 shadow-medium">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-body font-semibold text-foreground">
              Selected Services ({selectedServices?.length})
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => selectedServices?.forEach(service => onServiceToggle(service))}
            >
              Clear All
            </Button>
          </div>

          <div className="space-y-2 mb-4">
            {selectedServices?.map((service) => (
              <div key={service?.id} className="flex items-center justify-between text-sm">
                <span className="font-body text-foreground">{service?.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="font-body text-muted-foreground">${service?.price}</span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={(e) => {
                      e?.stopPropagation();
                      onServiceToggle(service);
                    }}
                  >
                    <Icon name="X" size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-body font-semibold text-foreground">Total</span>
              <span className="font-body font-bold text-primary text-lg">
                ${getTotalPrice()}
              </span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Clock" size={16} className="mr-1" />
              <span>Estimated duration: {getTotalDuration()} minutes</span>
            </div>
          </div>

          <Button
            variant="default"
            fullWidth
            onClick={onContinue}
            className="mt-4"
          >
            Continue to Stylist Selection
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ServiceSelectionStep;