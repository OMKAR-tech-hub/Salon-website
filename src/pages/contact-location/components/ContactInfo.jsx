import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: 'MapPin',
      label: 'Address',
      value: '123 Beauty Boulevard, Luxury District',
      subValue: 'New York, NY 10001',
      action: 'directions',
      href: 'https://maps.google.com/?q=123+Beauty+Boulevard+New+York+NY'
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '(555) 123-LUXE',
      subValue: 'Call for appointments',
      action: 'call',
      href: 'tel:+15551235893'
    },
    {
      icon: 'Mail',
      label: 'Email',
      value: 'hello@salonluxe.com',
      subValue: 'We reply within 24 hours',
      action: 'email',
      href: 'mailto:hello@salonluxe.com'
    }
  ];

  const businessHours = [
    { day: 'Monday', hours: '9:00 AM - 7:00 PM', isToday: false },
    { day: 'Tuesday', hours: '9:00 AM - 7:00 PM', isToday: false },
    { day: 'Wednesday', hours: '9:00 AM - 7:00 PM', isToday: false },
    { day: 'Thursday', hours: '9:00 AM - 8:00 PM', isToday: false },
    { day: 'Friday', hours: '9:00 AM - 8:00 PM', isToday: true },
    { day: 'Saturday', hours: '8:00 AM - 6:00 PM', isToday: false },
    { day: 'Sunday', hours: '10:00 AM - 5:00 PM', isToday: false }
  ];

  return (
    <div className="space-y-8">
      {/* Salon Header */}
      <div className="text-center lg:text-left">
        <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-2">
          Visit Salon Luxe
        </h1>
        <p className="font-body text-lg text-muted-foreground">
          We're here to make you look and feel your absolute best
        </p>
      </div>
      {/* Contact Details */}
      <div className="space-y-6">
        {contactDetails?.map((detail, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border hover:shadow-soft transition-all duration-200">
            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={detail?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-body font-medium text-foreground mb-1">
                {detail?.label}
              </h3>
              <a
                href={detail?.href}
                className="block font-body text-primary hover:text-primary/80 transition-colors duration-200 mb-1"
              >
                {detail?.value}
              </a>
              <p className="font-caption text-sm text-muted-foreground">
                {detail?.subValue}
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href={detail?.href}
                className="inline-flex items-center justify-center w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200"
                aria-label={`${detail?.action} ${detail?.label}`}
              >
                <Icon 
                  name={detail?.action === 'directions' ? 'Navigation' : detail?.action === 'call' ? 'Phone' : 'Send'} 
                  size={16} 
                />
              </a>
            </div>
          </div>
        ))}
      </div>
      {/* Business Hours */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Clock" size={20} color="var(--color-primary)" />
          <h3 className="font-body font-semibold text-foreground">Business Hours</h3>
        </div>
        <div className="space-y-3">
          {businessHours?.map((schedule, index) => (
            <div 
              key={index} 
              className={`flex justify-between items-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                schedule?.isToday 
                  ? 'bg-primary/10 border border-primary/20' :'hover:bg-muted/50'
              }`}
            >
              <span className={`font-body ${schedule?.isToday ? 'font-medium text-primary' : 'text-foreground'}`}>
                {schedule?.day}
                {schedule?.isToday && (
                  <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                    Today
                  </span>
                )}
              </span>
              <span className={`font-mono text-sm ${schedule?.isToday ? 'font-medium text-primary' : 'text-muted-foreground'}`}>
                {schedule?.hours}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertCircle" size={20} color="var(--color-warning)" />
          <div>
            <h4 className="font-body font-medium text-foreground mb-1">
              Emergency Cancellations
            </h4>
            <p className="font-caption text-sm text-muted-foreground mb-2">
              For same-day cancellations or emergencies, please call us directly.
            </p>
            <a 
              href="tel:+15551235893" 
              className="font-body text-sm font-medium text-warning hover:text-warning/80 transition-colors duration-200"
            >
              (555) 123-LUXE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;