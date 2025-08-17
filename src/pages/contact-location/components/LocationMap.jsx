import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationMap = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  const salonLocation = {
    name: 'Salon Luxe',
    address: '123 Beauty Boulevard, Luxury District, New York, NY 10001',
    lat: 40.7589,
    lng: -73.9851,
    phone: '(555) 123-LUXE'
  };

  const mapSrc = `https://www.google.com/maps?q=${salonLocation?.lat},${salonLocation?.lng}&z=15&output=embed`;

  const handleGetDirections = () => {
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${salonLocation?.lat},${salonLocation?.lng}`;
    window.open(directionsUrl, '_blank');
  };

  const handleMapLoad = () => {
    setMapLoaded(true);
  };

  return (
    <div className="space-y-6">
      {/* Map Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-foreground mb-1">
            Find Us
          </h2>
          <p className="font-body text-muted-foreground">
            Located in the heart of the Luxury District
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleGetDirections}
          iconName="Navigation"
          iconPosition="left"
          className="hidden sm:flex"
        >
          Get Directions
        </Button>
      </div>
      {/* Interactive Map */}
      <div className="relative bg-card rounded-lg border border-border overflow-hidden shadow-soft">
        {/* Map Loading State */}
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-10">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Icon name="MapPin" size={24} color="var(--color-primary)" />
              </div>
              <p className="font-body text-muted-foreground">Loading map...</p>
            </div>
          </div>
        )}

        {/* Google Maps Embed */}
        <div className="w-full h-64 md:h-80 lg:h-96">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Salon Luxe Location"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapSrc}
            onLoad={handleMapLoad}
            className="border-0"
          />
        </div>

        {/* Map Overlay Info */}
        <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-body font-semibold text-foreground mb-1">
                {salonLocation?.name}
              </h3>
              <p className="font-caption text-sm text-muted-foreground mb-2">
                {salonLocation?.address}
              </p>
              <a 
                href={`tel:${salonLocation?.phone?.replace(/[^\d]/g, '')}`}
                className="font-body text-sm text-primary hover:text-primary/80 transition-colors duration-200"
              >
                {salonLocation?.phone}
              </a>
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={handleGetDirections}
              iconName="Navigation"
              iconPosition="left"
              className="ml-3 flex-shrink-0"
            >
              <span className="hidden sm:inline">Directions</span>
              <span className="sm:hidden">Go</span>
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Get Directions Button */}
      <div className="sm:hidden">
        <Button
          variant="default"
          fullWidth
          onClick={handleGetDirections}
          iconName="Navigation"
          iconPosition="left"
        >
          Get Directions
        </Button>
      </div>
      {/* Location Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Car" size={18} color="var(--color-primary)" />
            <h4 className="font-body font-medium text-foreground">Parking</h4>
          </div>
          <p className="font-caption text-sm text-muted-foreground">
            Free street parking available. Paid garage across the street.
          </p>
        </div>

        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Train" size={18} color="var(--color-primary)" />
            <h4 className="font-body font-medium text-foreground">Transit</h4>
          </div>
          <p className="font-caption text-sm text-muted-foreground">
            2 blocks from Central Station. Bus stops 14 &amp; 22 nearby.
          </p>
        </div>
      </div>
      {/* Nearby Landmarks */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h4 className="font-body font-medium text-foreground mb-3 flex items-center">
          <Icon name="Landmark" size={18} color="var(--color-primary)" className="mr-2" />
          Nearby Landmarks
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Building" size={14} color="var(--color-muted-foreground)" />
            <span className="font-caption text-muted-foreground">Luxury Shopping Center - 1 block</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Coffee" size={14} color="var(--color-muted-foreground)" />
            <span className="font-caption text-muted-foreground">Artisan Café - Next door</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Trees" size={14} color="var(--color-muted-foreground)" />
            <span className="font-caption text-muted-foreground">Central Park - 3 blocks</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Hotel" size={14} color="var(--color-muted-foreground)" />
            <span className="font-caption text-muted-foreground">Grand Hotel - 2 blocks</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;