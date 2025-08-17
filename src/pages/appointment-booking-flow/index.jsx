import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BookingProgressIndicator from '../../components/ui/BookingProgressIndicator';
import ServiceSelectionStep from './components/ServiceSelectionStep';
import StylistSelectionStep from './components/StylistSelectionStep';
import DateTimeSelectionStep from './components/DateTimeSelectionStep';
import CustomerDetailsStep from './components/CustomerDetailsStep';
import BookingConfirmationStep from './components/BookingConfirmationStep';

const AppointmentBookingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [customerDetails, setCustomerDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    emailUpdates: false,
    smsReminders: true
  });

  const totalSteps = 5;
  const stepLabels = ['Services', 'Stylist', 'Date & Time', 'Details', 'Confirmation'];

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  // Handle service selection/deselection
  const handleServiceToggle = (service) => {
    setSelectedServices(prev => {
      const isSelected = prev?.some(s => s?.id === service?.id);
      if (isSelected) {
        return prev?.filter(s => s?.id !== service?.id);
      } else {
        return [...prev, service];
      }
    });
  };

  // Handle stylist selection
  const handleStylistSelect = (stylist) => {
    setSelectedStylist(stylist);
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    // Reset time when date changes
    setSelectedTime(null);
  };

  // Handle time selection
  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  // Handle customer details change
  const handleCustomerDetailsChange = (details) => {
    setCustomerDetails(details);
  };

  // Navigation functions
  const goToNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step) => {
    setCurrentStep(step);
  };

  // Start over function
  const handleStartOver = () => {
    setCurrentStep(1);
    setSelectedServices([]);
    setSelectedStylist(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setCustomerDetails({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      specialRequests: '',
      emailUpdates: false,
      smsReminders: true
    });
  };

  // Render current step
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ServiceSelectionStep
            selectedServices={selectedServices}
            onServiceToggle={handleServiceToggle}
            onContinue={goToNextStep}
          />
        );
      case 2:
        return (
          <StylistSelectionStep
            selectedStylist={selectedStylist}
            onStylistSelect={handleStylistSelect}
            onContinue={goToNextStep}
            onBack={goToPreviousStep}
          />
        );
      case 3:
        return (
          <DateTimeSelectionStep
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onDateSelect={handleDateSelect}
            onTimeSelect={handleTimeSelect}
            onContinue={goToNextStep}
            onBack={goToPreviousStep}
          />
        );
      case 4:
        return (
          <CustomerDetailsStep
            customerDetails={customerDetails}
            onCustomerDetailsChange={handleCustomerDetailsChange}
            onContinue={goToNextStep}
            onBack={goToPreviousStep}
            selectedServices={selectedServices}
            selectedStylist={selectedStylist}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
          />
        );
      case 5:
        return (
          <BookingConfirmationStep
            selectedServices={selectedServices}
            selectedStylist={selectedStylist}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            customerDetails={customerDetails}
            onBack={goToPreviousStep}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Book Appointment - Salon Luxe | Professional Beauty Services</title>
        <meta 
          name="description" 
          content="Book your appointment at Salon Luxe. Choose from our range of professional beauty services including haircuts, coloring, manicures, and more. Easy online booking with expert stylists."
        />
        <meta name="keywords" content="salon booking, hair appointment, beauty services, haircut booking, salon luxe" />
        <meta property="og:title" content="Book Appointment - Salon Luxe" />
        <meta property="og:description" content="Book your appointment at Salon Luxe with our easy online booking system." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <NavigationHeader onBookingStart={() => setCurrentStep(1)} />
        
        {/* Progress Indicator */}
        <BookingProgressIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepLabels={stepLabels}
        />

        {/* Main Content */}
        <main className="pt-4 pb-16 px-5 md:px-10">
          <div className="max-w-6xl mx-auto">
            {renderCurrentStep()}
          </div>
        </main>

        {/* Background Pattern */}
        <div className="fixed inset-0 -z-10 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        </div>
      </div>
    </>
  );
};

export default AppointmentBookingFlow;