import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CustomerDetailsStep = ({ 
  customerDetails, 
  onCustomerDetailsChange, 
  onContinue, 
  onBack,
  selectedServices,
  selectedStylist,
  selectedDate,
  selectedTime 
}) => {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!customerDetails?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!customerDetails?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!customerDetails?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(customerDetails?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!customerDetails?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(\d{3}\) \d{3}-\d{4}$/?.test(customerDetails?.phone)) {
      newErrors.phone = 'Please enter a valid phone number (XXX) XXX-XXXX';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    onCustomerDetailsChange({
      ...customerDetails,
      [field]: value
    });

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors({
        ...errors,
        [field]: ''
      });
    }
  };

  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const digits = value?.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (digits?.length >= 6) {
      return `(${digits?.slice(0, 3)}) ${digits?.slice(3, 6)}-${digits?.slice(6, 10)}`;
    } else if (digits?.length >= 3) {
      return `(${digits?.slice(0, 3)}) ${digits?.slice(3)}`;
    } else {
      return digits;
    }
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e?.target?.value);
    handleInputChange('phone', formatted);
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onContinue();
    }
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
          Your Details
        </h2>
        <p className="font-body text-muted-foreground">
          Please provide your contact information to complete the booking
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Customer Information Form */}
        <div className="space-y-6">
          <h3 className="font-body font-semibold text-foreground text-lg">
            Contact Information
          </h3>

          <div className="space-y-4">
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                value={customerDetails?.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                error={errors?.firstName}
                required
              />
              <Input
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                value={customerDetails?.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                error={errors?.lastName}
                required
              />
            </div>

            {/* Email */}
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email address"
              value={customerDetails?.email || ''}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              description="We'll send your appointment confirmation here"
              required
            />

            {/* Phone */}
            <Input
              label="Phone Number"
              type="tel"
              placeholder="(555) 123-4567"
              value={customerDetails?.phone || ''}
              onChange={handlePhoneChange}
              error={errors?.phone}
              description="For appointment reminders and updates"
              required
            />

            {/* Special Requests */}
            <div>
              <label className="block font-body font-medium text-foreground mb-2">
                Special Requests or Notes
                <span className="text-muted-foreground font-normal ml-1">(Optional)</span>
              </label>
              <textarea
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={4}
                placeholder="Any specific requests, allergies, or preferences we should know about..."
                value={customerDetails?.specialRequests || ''}
                onChange={(e) => handleInputChange('specialRequests', e?.target?.value)}
              />
            </div>

            {/* Marketing Preferences */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="emailUpdates"
                  className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  checked={customerDetails?.emailUpdates || false}
                  onChange={(e) => handleInputChange('emailUpdates', e?.target?.checked)}
                />
                <label htmlFor="emailUpdates" className="font-body text-sm text-foreground">
                  I'd like to receive email updates about promotions and new services
                </label>
              </div>
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="smsReminders"
                  className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-ring"
                  checked={customerDetails?.smsReminders !== false} // Default to true
                  onChange={(e) => handleInputChange('smsReminders', e?.target?.checked)}
                />
                <label htmlFor="smsReminders" className="font-body text-sm text-foreground">
                  Send me SMS appointment reminders
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="space-y-6">
          <h3 className="font-body font-semibold text-foreground text-lg">
            Booking Summary
          </h3>

          <div className="bg-card border border-border rounded-lg p-6 space-y-6">
            {/* Services */}
            <div>
              <h4 className="font-body font-medium text-foreground mb-3 flex items-center">
                <Icon name="Scissors" size={16} className="mr-2" />
                Services ({selectedServices?.length})
              </h4>
              <div className="space-y-2">
                {selectedServices?.map((service) => (
                  <div key={service?.id} className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-body text-foreground">{service?.name}</span>
                      <span className="text-muted-foreground ml-2">({service?.duration} min)</span>
                    </div>
                    <span className="font-body font-medium text-foreground">${service?.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stylist */}
            <div className="border-t border-border pt-4">
              <h4 className="font-body font-medium text-foreground mb-2 flex items-center">
                <Icon name="User" size={16} className="mr-2" />
                Stylist
              </h4>
              <div className="flex items-center justify-between">
                <span className="font-body text-foreground">{selectedStylist?.name}</span>
                {selectedStylist?.isAnyOption && selectedStylist?.discount && (
                  <span className="bg-success text-success-foreground px-2 py-1 rounded text-xs font-medium">
                    {selectedStylist?.discount}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Date & Time */}
            <div className="border-t border-border pt-4">
              <h4 className="font-body font-medium text-foreground mb-2 flex items-center">
                <Icon name="Calendar" size={16} className="mr-2" />
                Date & Time
              </h4>
              <div className="space-y-1">
                <div className="font-body text-foreground">{formatDate(selectedDate)}</div>
                <div className="font-body text-foreground">{formatTime(selectedTime)}</div>
                <div className="text-sm text-muted-foreground">
                  Duration: {getTotalDuration()} minutes
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center">
                <span className="font-body font-semibold text-foreground">Total</span>
                <div className="text-right">
                  {selectedStylist?.isAnyOption && selectedStylist?.discount && (
                    <div className="text-sm text-muted-foreground line-through">
                      ${selectedServices?.reduce((sum, service) => sum + service?.price, 0)}
                    </div>
                  )}
                  <div className="font-body font-bold text-primary text-xl">
                    ${getTotalPrice()?.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} className="text-success mt-0.5" />
              <div>
                <h4 className="font-body font-medium text-foreground mb-1">Secure Booking</h4>
                <p className="font-body text-sm text-muted-foreground">
                  Your information is protected with SSL encryption. No payment required to book.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Back to Date & Time
        </Button>

        <Button
          variant="default"
          onClick={handleSubmit}
        >
          Review & Confirm
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default CustomerDetailsStep;