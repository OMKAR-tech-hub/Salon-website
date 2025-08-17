import React from 'react';
import Icon from '../AppIcon';

const BookingProgressIndicator = ({ 
  currentStep = 1, 
  totalSteps = 4, 
  stepLabels = ['Service', 'Date & Time', 'Details', 'Confirmation'] 
}) => {
  const steps = Array.from({ length: totalSteps }, (_, index) => ({
    number: index + 1,
    label: stepLabels?.[index] || `Step ${index + 1}`,
    isCompleted: index + 1 < currentStep,
    isCurrent: index + 1 === currentStep,
    isUpcoming: index + 1 > currentStep,
  }));

  return (
    <div className="w-full bg-card border-b border-border py-4 px-5 md:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Mobile Progress Bar */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="font-caption text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="font-caption text-sm text-foreground font-medium">
              {stepLabels?.[currentStep - 1]}
            </span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300 ease-salon"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Desktop Step Indicators */}
        <div className="hidden md:flex items-center justify-between">
          {steps?.map((step, index) => (
            <React.Fragment key={step?.number}>
              <div className="flex flex-col items-center">
                {/* Step Circle */}
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ease-salon ${
                    step?.isCompleted 
                      ? 'bg-success text-success-foreground' 
                      : step?.isCurrent 
                        ? 'bg-primary text-primary-foreground ring-4 ring-primary/20' 
                        : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {step?.isCompleted ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <span className="font-mono text-sm font-medium">{step?.number}</span>
                  )}
                </div>
                
                {/* Step Label */}
                <span 
                  className={`mt-2 font-caption text-sm transition-colors duration-200 ${
                    step?.isCurrent 
                      ? 'text-foreground font-medium' 
                      : step?.isCompleted 
                        ? 'text-success' :'text-muted-foreground'
                  }`}
                >
                  {step?.label}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps?.length - 1 && (
                <div className="flex-1 mx-4">
                  <div 
                    className={`h-0.5 transition-colors duration-300 ease-salon ${
                      step?.isCompleted ? 'bg-success' : 'bg-secondary'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingProgressIndicator;