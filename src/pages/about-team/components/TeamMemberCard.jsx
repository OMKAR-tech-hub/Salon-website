import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const TeamMemberCard = ({ member }) => {
  return (
    <div className="bg-card rounded-xl shadow-soft border border-border overflow-hidden group hover:shadow-medium transition-all duration-300">
      {/* Member Image */}
      <div className="relative overflow-hidden">
        <Image
          src={member?.image}
          alt={`${member?.name} - ${member?.title}`}
          className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      {/* Member Info */}
      <div className="p-6">
        <div className="text-center mb-4">
          <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
            {member?.name}
          </h3>
          <p className="font-body text-primary font-medium mb-2">
            {member?.title}
          </p>
          <p className="font-caption text-sm text-muted-foreground">
            {member?.experience}
          </p>
        </div>

        {/* Specialties */}
        <div className="mb-4">
          <h4 className="font-body text-sm font-medium text-foreground mb-2">
            Specialties:
          </h4>
          <div className="flex flex-wrap gap-2">
            {member?.specialties?.map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="font-body text-sm text-muted-foreground mb-6 leading-relaxed">
          {member?.description}
        </p>

        {/* Book Button */}
        <Link to="/appointment-booking-flow" state={{ selectedStylist: member?.name }}>
          <Button
            variant="default"
            fullWidth
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            iconName="Calendar"
            iconPosition="left"
          >
            Book with {member?.firstName}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default TeamMemberCard;