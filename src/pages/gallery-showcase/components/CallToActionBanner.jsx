import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CallToActionBanner = ({ title, description, buttonText, linkTo }) => {
  return (
    <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center my-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Sparkles" size={32} color="var(--color-primary)" />
          </div>
          <h2 className="font-heading font-semibold text-2xl md:text-3xl text-foreground mb-4">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {description}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link to={linkTo} className="text-inherit no-underline flex items-center">
              <Icon name="Calendar" size={20} className="mr-2" />
              {buttonText}
            </Link>
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/services-catalog" className="text-inherit no-underline flex items-center">
              <Icon name="Scissors" size={20} className="mr-2" />
              View Services
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CallToActionBanner;