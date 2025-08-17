import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StylistSelectionStep = ({ selectedStylist, onStylistSelect, onContinue, onBack }) => {
  const stylists = [
    {
      id: 'any',
      name: 'Any Available Stylist',
      title: 'First Available',
      experience: 'Varies',
      specialties: ['All Services'],
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Book with the first available stylist for your preferred time slot',
      rating: 4.8,
      isAnyOption: true,
      discount: 10
    },
    {
      id: 'isabella',
      name: 'Isabella Rossi',
      title: 'Lead Stylist',
      experience: '15+ years',
      specialties: ['Precision Cuts', 'Color Correction', 'Bridal Styling'],
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master stylist specializing in precision cuts and advanced color techniques with over 15 years of experience',
      rating: 4.9,
      certifications: ['Vidal Sassoon', 'L\'Oréal Professional'],
      languages: ['English', 'Italian']
    },
    {
      id: 'sophia',
      name: 'Sophia Bianchi',
      title: 'Senior Stylist',
      experience: '10+ years',
      specialties: ['Hair Treatments', 'Extensions', 'Keratin Treatments'],
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert in hair treatments and extensions with a passion for hair health and restoration',
      rating: 4.8,
      certifications: ['Olaplex Certified', 'Great Lengths'],
      languages: ['English', 'Spanish']
    },
    {
      id: 'ava',
      name: 'Ava Moretti',
      title: 'Color Specialist',
      experience: '8+ years',
      specialties: ['Balayage', 'Ombre', 'Fashion Colors'],
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Creative color specialist known for stunning balayage and fashion color transformations',
      rating: 4.9,
      certifications: ['Redken Certified', 'Wella Master'],
      languages: ['English']
    }
  ];

  const handleStylistSelect = (stylist) => {
    onStylistSelect(stylist);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
          Choose Your Stylist
        </h2>
        <p className="font-body text-muted-foreground">
          Select a stylist or let us assign the first available professional
        </p>
      </div>
      {/* Stylists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stylists?.map((stylist) => (
          <div
            key={stylist?.id}
            className={`bg-card border rounded-lg overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-medium ${
              selectedStylist?.id === stylist?.id
                ? 'border-primary ring-2 ring-primary/20' :'border-border hover:border-primary/50'
            }`}
            onClick={() => handleStylistSelect(stylist)}
          >
            {/* Special Badge for Any Option */}
            {stylist?.isAnyOption && (
              <div className="bg-success text-success-foreground px-4 py-2 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Zap" size={16} />
                  <span className="font-body font-medium text-sm">
                    Save {stylist?.discount}% • Fastest Booking
                  </span>
                </div>
              </div>
            )}

            <div className="p-6">
              {/* Selection Indicator */}
              {selectedStylist?.id === stylist?.id && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="white" />
                  </div>
                </div>
              )}

              {/* Stylist Image and Basic Info */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={stylist?.image}
                    alt={stylist?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-body font-semibold text-foreground text-lg mb-1">
                    {stylist?.name}
                  </h3>
                  <p className="font-body text-primary font-medium mb-1">
                    {stylist?.title}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{stylist?.experience}</span>
                    </div>
                    {!stylist?.isAnyOption && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={14} className="text-warning fill-current" />
                        <span>{stylist?.rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="font-body text-sm text-muted-foreground mb-4">
                {stylist?.description}
              </p>

              {/* Specialties */}
              <div className="mb-4">
                <h4 className="font-body font-medium text-foreground mb-2 text-sm">
                  Specialties
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stylist?.specialties?.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Additional Info for Regular Stylists */}
              {!stylist?.isAnyOption && (
                <div className="space-y-3">
                  {/* Certifications */}
                  {stylist?.certifications && (
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-2 text-sm">
                        Certifications
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {stylist?.certifications?.map((cert, index) => (
                          <div key={index} className="flex items-center space-x-1 text-xs text-muted-foreground">
                            <Icon name="Award" size={12} />
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Languages */}
                  {stylist?.languages && (
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-2 text-sm">
                        Languages
                      </h4>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Icon name="Globe" size={12} />
                        <span>{stylist?.languages?.join(', ')}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Selection Button */}
              <Button
                variant={selectedStylist?.id === stylist?.id ? "default" : "outline"}
                fullWidth
                className="mt-4"
                onClick={(e) => {
                  e?.stopPropagation();
                  handleStylistSelect(stylist);
                }}
              >
                {selectedStylist?.id === stylist?.id ? (
                  <>
                    <Icon name="Check" size={16} className="mr-2" />
                    Selected
                  </>
                ) : (
                  `Select ${stylist?.name?.split(' ')?.[0]}`
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Back to Services
        </Button>

        <Button
          variant="default"
          onClick={onContinue}
          disabled={!selectedStylist}
        >
          Continue to Date & Time
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default StylistSelectionStep;