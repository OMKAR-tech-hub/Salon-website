import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onBookService }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleBookService = () => {
    if (onBookService) {
      onBookService(service);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 ease-salon overflow-hidden">
      {/* Service Header */}
      <div 
        className="p-6 cursor-pointer"
        onClick={toggleExpanded}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={service?.icon} size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {service?.name}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} />
                    <span>{service?.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="DollarSign" size={14} />
                    <span>From ${service?.startingPrice}</span>
                  </span>
                </div>
              </div>
            </div>
            
            {!isExpanded && (
              <p className="text-muted-foreground text-sm line-clamp-2">
                {service?.shortDescription}
              </p>
            )}
          </div>
          
          <button
            className="ml-4 p-2 hover:bg-muted rounded-lg transition-colors duration-200"
            onClick={(e) => {
              e?.stopPropagation();
              toggleExpanded();
            }}
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              color="var(--color-muted-foreground)" 
            />
          </button>
        </div>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          {/* Service Images */}
          {service?.images && service?.images?.length > 0 && (
            <div className="grid grid-cols-2 gap-3 mb-4 mt-4">
              {service?.images?.map((image, index) => (
                <div key={index} className="relative overflow-hidden rounded-lg h-32">
                  <Image
                    src={image?.url}
                    alt={image?.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {image?.label && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <span className="text-white text-xs font-medium">{image?.label}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Full Description */}
          <div className="mb-4">
            <p className="text-foreground text-sm leading-relaxed mb-3">
              {service?.fullDescription}
            </p>
            
            {service?.benefits && service?.benefits?.length > 0 && (
              <div className="mb-3">
                <h4 className="font-body font-medium text-foreground mb-2">Benefits:</h4>
                <ul className="space-y-1">
                  {service?.benefits?.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Pricing Tiers */}
          {service?.pricingTiers && service?.pricingTiers?.length > 0 && (
            <div className="mb-4">
              <h4 className="font-body font-medium text-foreground mb-3">Pricing Options:</h4>
              <div className="space-y-2">
                {service?.pricingTiers?.map((tier, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <span className="font-body font-medium text-foreground">{tier?.name}</span>
                      {tier?.description && (
                        <p className="text-xs text-muted-foreground mt-1">{tier?.description}</p>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-primary">${tier?.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Stylists */}
          {service?.recommendedStylists && service?.recommendedStylists?.length > 0 && (
            <div className="mb-4">
              <h4 className="font-body font-medium text-foreground mb-3">Recommended Stylists:</h4>
              <div className="flex flex-wrap gap-2">
                {service?.recommendedStylists?.map((stylist, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-secondary px-3 py-2 rounded-full">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-xs font-medium">
                        {stylist?.name?.charAt(0)}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{stylist?.name}</span>
                    {stylist?.specialty && (
                      <span className="text-xs text-muted-foreground">• {stylist?.specialty}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Book Service Button */}
          <div className="pt-4 border-t border-border">
            <Button
              variant="default"
              fullWidth
              onClick={handleBookService}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link 
                to="/appointment-booking-flow" 
                state={{ selectedService: service }}
                className="text-inherit no-underline w-full"
              >
                Book This Service
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;