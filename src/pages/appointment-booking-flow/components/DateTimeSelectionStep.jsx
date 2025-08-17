import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DateTimeSelectionStep = ({ selectedDate, selectedTime, onDateSelect, onTimeSelect, onContinue, onBack }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate available dates (next 30 days, excluding Sundays)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date?.setDate(today?.getDate() + i);
      
      // Skip Sundays (0 = Sunday)
      if (date?.getDay() !== 0) {
        dates?.push({
          date: date,
          available: Math.random() > 0.2, // 80% chance of being available
          slots: generateTimeSlots(date)
        });
      }
    }
    
    return dates;
  };

  // Generate time slots for a given date
  const generateTimeSlots = (date) => {
    const slots = [];
    const dayOfWeek = date?.getDay();
    
    // Different hours for different days
    const startHour = dayOfWeek === 6 ? 9 : 8; // Saturday starts at 9, others at 8
    const endHour = dayOfWeek === 6 ? 17 : 18; // Saturday ends at 5, others at 6
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeSlot = {
          time: `${hour?.toString()?.padStart(2, '0')}:${minute?.toString()?.padStart(2, '0')}`,
          available: Math.random() > 0.3, // 70% chance of being available
          popular: Math.random() > 0.8 // 20% chance of being popular
        };
        slots?.push(timeSlot);
      }
    }
    
    return slots;
  };

  const availableDates = generateAvailableDates();

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateFull = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const isTomorrow = (date) => {
    const tomorrow = new Date();
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    return date?.toDateString() === tomorrow?.toDateString();
  };

  const getDateLabel = (date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return formatDate(date);
  };

  const selectedDateSlots = selectedDate ? 
    availableDates?.find(d => d?.date?.toDateString() === selectedDate?.toDateString())?.slots || [] : 
    [];

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString?.split(':');
    let hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
          Select Date & Time
        </h2>
        <p className="font-body text-muted-foreground">
          Choose your preferred appointment date and time
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Date Selection */}
        <div className="space-y-4">
          <h3 className="font-body font-semibold text-foreground text-lg">
            Available Dates
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
            {availableDates?.map((dateObj, index) => (
              <button
                key={index}
                onClick={() => dateObj?.available && onDateSelect(dateObj?.date)}
                disabled={!dateObj?.available}
                className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                  selectedDate && selectedDate?.toDateString() === dateObj?.date?.toDateString()
                    ? 'border-primary bg-primary text-primary-foreground'
                    : dateObj?.available
                      ? 'border-border bg-card hover:border-primary hover:bg-primary/5 text-foreground'
                      : 'border-border bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                }`}
              >
                <div className="font-body font-medium text-sm mb-1">
                  {getDateLabel(dateObj?.date)}
                </div>
                <div className="font-body text-xs opacity-80">
                  {dateObj?.date?.getDate()}
                </div>
                {!dateObj?.available && (
                  <div className="font-body text-xs mt-1 text-destructive">
                    Unavailable
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-card border border-border rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-muted rounded"></div>
              <span>Unavailable</span>
            </div>
          </div>
        </div>

        {/* Time Selection */}
        <div className="space-y-4">
          <h3 className="font-body font-semibold text-foreground text-lg">
            {selectedDate ? `Available Times - ${formatDateFull(selectedDate)}` : 'Select a date first'}
          </h3>

          {selectedDate ? (
            <div className="space-y-4">
              {/* Morning Slots */}
              <div>
                <h4 className="font-body font-medium text-foreground mb-2 text-sm flex items-center">
                  <Icon name="Sun" size={16} className="mr-2" />
                  Morning (8:00 AM - 12:00 PM)
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {selectedDateSlots?.filter(slot => {
                      let hour = parseInt(slot?.time?.split(':')?.[0]);
                      return hour >= 8 && hour < 12;
                    })?.map((slot, index) => (
                      <button
                        key={index}
                        onClick={() => slot?.available && onTimeSelect(slot?.time)}
                        disabled={!slot?.available}
                        className={`p-2 rounded-lg border text-center transition-all duration-200 text-sm relative ${
                          selectedTime === slot?.time
                            ? 'border-primary bg-primary text-primary-foreground'
                            : slot?.available
                              ? 'border-border bg-card hover:border-primary hover:bg-primary/5 text-foreground'
                              : 'border-border bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                        }`}
                      >
                        {slot?.popular && slot?.available && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-warning rounded-full"></div>
                        )}
                        {formatTime(slot?.time)}
                      </button>
                    ))}
                </div>
              </div>

              {/* Afternoon Slots */}
              <div>
                <h4 className="font-body font-medium text-foreground mb-2 text-sm flex items-center">
                  <Icon name="Sun" size={16} className="mr-2" />
                  Afternoon (12:00 PM - 6:00 PM)
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {selectedDateSlots?.filter(slot => {
                      let hour = parseInt(slot?.time?.split(':')?.[0]);
                      return hour >= 12;
                    })?.map((slot, index) => (
                      <button
                        key={index}
                        onClick={() => slot?.available && onTimeSelect(slot?.time)}
                        disabled={!slot?.available}
                        className={`p-2 rounded-lg border text-center transition-all duration-200 text-sm relative ${
                          selectedTime === slot?.time
                            ? 'border-primary bg-primary text-primary-foreground'
                            : slot?.available
                              ? 'border-border bg-card hover:border-primary hover:bg-primary/5 text-foreground'
                              : 'border-border bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                        }`}
                      >
                        {slot?.popular && slot?.available && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-warning rounded-full"></div>
                        )}
                        {formatTime(slot?.time)}
                      </button>
                    ))}
                </div>
              </div>

              {/* Time Legend */}
              <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span>Popular time</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Icon name="Calendar" size={48} className="mx-auto mb-4 opacity-50" />
              <p className="font-body">Please select a date to view available times</p>
            </div>
          )}
        </div>
      </div>
      {/* Selected Summary */}
      {selectedDate && selectedTime && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={20} className="text-primary" />
            <span className="font-body font-medium text-foreground">Selected Appointment</span>
          </div>
          <p className="font-body text-foreground">
            <span className="font-semibold">{formatDateFull(selectedDate)}</span> at{' '}
            <span className="font-semibold">{formatTime(selectedTime)}</span>
          </p>
        </div>
      )}
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Back to Stylist
        </Button>

        <Button
          variant="default"
          onClick={onContinue}
          disabled={!selectedDate || !selectedTime}
        >
          Continue to Details
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default DateTimeSelectionStep;