import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingConfirmationStep = ({ 
  selectedServices,
  selectedStylist,
  selectedDate,
  selectedTime,
  customerDetails,
  onBack,
  onStartOver
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  const getTotalPrice = () => {
    let total = selectedServices?.reduce((sum, service) => sum + service?.price, 0);
    
    // Apply discount for "Any Available" stylist
    if (selectedStylist?.isAnyOption && selectedStylist?.discount) {
      total = total * (1 - selectedStylist?.discount / 100);
    }
    
    return total;
  };

  const getTotalDuration = () => {
    return selectedServices?.reduce((sum, service) => sum + service?.duration, 0);
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString?.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const generateBookingReference = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'SL-';
    for (let i = 0; i < 6; i++) {
      result += chars?.charAt(Math.floor(Math.random() * chars?.length));
    }
    return result;
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const reference = generateBookingReference();
    setBookingReference(reference);
    setIsConfirmed(true);
    setIsSubmitting(false);
  };

  if (isConfirmed) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Success Animation */}
        <div className="relative">
          <div className="w-24 h-24 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Check" size={48} color="white" />
          </div>
          <div className="absolute inset-0 w-24 h-24 bg-success rounded-full mx-auto animate-ping opacity-20"></div>
        </div>
        {/* Success Message */}
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Booking Confirmed!
          </h2>
          <p className="font-body text-lg text-muted-foreground mb-2">
            Your appointment has been successfully scheduled
          </p>
          <p className="font-body text-sm text-muted-foreground">
            Booking Reference: <span className="font-mono font-semibold text-foreground">{bookingReference}</span>
          </p>
        </div>
        {/* Appointment Summary */}
        <div className="bg-card border border-border rounded-lg p-6 text-left">
          <h3 className="font-body font-semibold text-foreground text-lg mb-4 text-center">
            Appointment Details
          </h3>
          
          <div className="space-y-4">
            {/* Date & Time */}
            <div className="flex items-center space-x-3">
              <Icon name="Calendar" size={20} className="text-primary" />
              <div>
                <div className="font-body font-medium text-foreground">
                  {formatDate(selectedDate)} at {formatTime(selectedTime)}
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  Duration: {getTotalDuration()} minutes
                </div>
              </div>
            </div>

            {/* Stylist */}
            <div className="flex items-center space-x-3">
              <Icon name="User" size={20} className="text-primary" />
              <div>
                <div className="font-body font-medium text-foreground">
                  {selectedStylist?.name}
                </div>
                <div className="font-body text-sm text-muted-foreground">
                  {selectedStylist?.title}
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="flex items-start space-x-3">
              <Icon name="Scissors" size={20} className="text-primary mt-0.5" />
              <div className="flex-1">
                <div className="font-body font-medium text-foreground mb-1">
                  Services ({selectedServices?.length})
                </div>
                <div className="space-y-1">
                  {selectedServices?.map((service) => (
                    <div key={service?.id} className="font-body text-sm text-muted-foreground">
                      {service?.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center space-x-3 pt-4 border-t border-border">
              <Icon name="DollarSign" size={20} className="text-primary" />
              <div className="flex-1 flex justify-between items-center">
                <span className="font-body font-medium text-foreground">Total</span>
                <span className="font-body font-bold text-primary text-lg">
                  ${getTotalPrice()?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Next Steps */}
        <div className="bg-muted/50 border border-border rounded-lg p-6">
          <h3 className="font-body font-semibold text-foreground mb-4">What's Next?</h3>
          <div className="space-y-3 text-left">
            <div className="flex items-start space-x-3">
              <Icon name="Mail" size={16} className="text-primary mt-1" />
              <div>
                <div className="font-body font-medium text-foreground text-sm">Confirmation Email</div>
                <div className="font-body text-xs text-muted-foreground">
                  Sent to {customerDetails?.email}
                </div>
              </div>
            </div>
            {customerDetails?.smsReminders && (
              <div className="flex items-start space-x-3">
                <Icon name="MessageSquare" size={16} className="text-primary mt-1" />
                <div>
                  <div className="font-body font-medium text-foreground text-sm">SMS Reminder</div>
                  <div className="font-body text-xs text-muted-foreground">
                    24 hours before your appointment
                  </div>
                </div>
              </div>
            )}
            <div className="flex items-start space-x-3">
              <Icon name="MapPin" size={16} className="text-primary mt-1" />
              <div>
                <div className="font-body font-medium text-foreground text-sm">Location</div>
                <div className="font-body text-xs text-muted-foreground">
                  123 Beauty Street, Salon District, NY 10001
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" asChild>
            <Link to="/home-page">
              <Icon name="Home" size={16} className="mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/services-catalog">
              <Icon name="Scissors" size={16} className="mr-2" />
              View Services
            </Link>
          </Button>
          <Button variant="default" onClick={onStartOver}>
            <Icon name="Plus" size={16} className="mr-2" />
            Book Another
          </Button>
        </div>
        {/* Contact Info */}
        <div className="text-center pt-6 border-t border-border">
          <p className="font-body text-sm text-muted-foreground mb-2">
            Need to make changes or have questions?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <a 
              href="tel:+1-555-123-4567" 
              className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
            >
              <Icon name="Phone" size={16} />
              <span>(555) 123-4567</span>
            </a>
            <a 
              href="mailto:info@salonluxe.com" 
              className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
            >
              <Icon name="Mail" size={16} />
              <span>info@salonluxe.com</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
          Review & Confirm
        </h2>
        <p className="font-body text-muted-foreground">
          Please review your appointment details before confirming
        </p>
      </div>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Customer Information */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-body font-semibold text-foreground text-lg mb-4 flex items-center">
            <Icon name="User" size={20} className="mr-2" />
            Customer Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-body font-medium text-muted-foreground">Name:</span>
              <div className="font-body text-foreground">
                {customerDetails?.firstName} {customerDetails?.lastName}
              </div>
            </div>
            <div>
              <span className="font-body font-medium text-muted-foreground">Phone:</span>
              <div className="font-body text-foreground">{customerDetails?.phone}</div>
            </div>
            <div className="sm:col-span-2">
              <span className="font-body font-medium text-muted-foreground">Email:</span>
              <div className="font-body text-foreground">{customerDetails?.email}</div>
            </div>
            {customerDetails?.specialRequests && (
              <div className="sm:col-span-2">
                <span className="font-body font-medium text-muted-foreground">Special Requests:</span>
                <div className="font-body text-foreground mt-1">
                  {customerDetails?.specialRequests}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Appointment Details */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-body font-semibold text-foreground text-lg mb-4 flex items-center">
            <Icon name="Calendar" size={20} className="mr-2" />
            Appointment Details
          </h3>
          
          <div className="space-y-4">
            {/* Date & Time */}
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="font-body font-medium text-muted-foreground">Date & Time:</span>
              <div className="text-right">
                <div className="font-body text-foreground">{formatDate(selectedDate)}</div>
                <div className="font-body text-foreground">{formatTime(selectedTime)}</div>
              </div>
            </div>

            {/* Stylist */}
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="font-body font-medium text-muted-foreground">Stylist:</span>
              <div className="text-right">
                <div className="font-body text-foreground">{selectedStylist?.name}</div>
                <div className="font-body text-sm text-muted-foreground">{selectedStylist?.title}</div>
              </div>
            </div>

            {/* Services */}
            <div className="py-2 border-b border-border">
              <div className="flex justify-between items-start mb-2">
                <span className="font-body font-medium text-muted-foreground">Services:</span>
                <span className="font-body text-sm text-muted-foreground">
                  Duration: {getTotalDuration()} min
                </span>
              </div>
              <div className="space-y-2">
                {selectedServices?.map((service) => (
                  <div key={service?.id} className="flex justify-between items-center text-sm">
                    <span className="font-body text-foreground">{service?.name}</span>
                    <span className="font-body font-medium text-foreground">${service?.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center py-2">
              <span className="font-body font-semibold text-foreground">Total:</span>
              <div className="text-right">
                {selectedStylist?.isAnyOption && selectedStylist?.discount && (
                  <div className="text-sm text-muted-foreground line-through">
                    ${selectedServices?.reduce((sum, service) => sum + service?.price, 0)}
                  </div>
                )}
                <div className="font-body font-bold text-primary text-xl">
                  ${getTotalPrice()?.toFixed(2)}
                </div>
                {selectedStylist?.isAnyOption && selectedStylist?.discount && (
                  <div className="text-xs text-success">
                    {selectedStylist?.discount}% discount applied
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="bg-muted/50 border border-border rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="terms"
              className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-ring"
              required
            />
            <label htmlFor="terms" className="font-body text-sm text-foreground">
              I agree to the{' '}
              <Link to="/terms" className="text-primary hover:text-primary/80 underline">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-primary hover:text-primary/80 underline">
                Privacy Policy
              </Link>
              . I understand the cancellation policy requires 24-hour notice.
            </label>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <h4 className="font-body font-medium text-foreground mb-2 flex items-center">
            <Icon name="AlertTriangle" size={16} className="mr-2 text-warning" />
            Important Notes
          </h4>
          <ul className="font-body text-sm text-muted-foreground space-y-1">
            <li>• Please arrive 10 minutes early for your appointment</li>
            <li>• Cancellations require 24-hour notice to avoid charges</li>
            <li>• Late arrivals may result in shortened service time</li>
            <li>• Payment is due at the time of service</li>
          </ul>
        </div>
      </div>
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Back to Details
        </Button>

        <Button
          variant="default"
          onClick={handleConfirmBooking}
          disabled={isSubmitting}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
          {!isSubmitting && <Icon name="Check" size={16} className="ml-2" />}
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmationStep;