import React from 'react';
import ServiceCard from './ServiceCard';
import Icon from '../../../components/AppIcon';

const ServiceGrid = ({ services, loading, onBookService }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading services...</p>
        </div>
      </div>
    );
  }

  if (!services || services?.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Search" size={24} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
            No Services Found
          </h3>
          <p className="text-muted-foreground text-sm">
            Try adjusting your search criteria or browse all available services.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services?.map((service) => (
          <ServiceCard
            key={service?.id}
            service={service}
            onBookService={onBookService}
          />
        ))}
      </div>
    </div>
  );
};

export default ServiceGrid;