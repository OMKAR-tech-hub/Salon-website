import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactInfoSection = () => {
  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Visit Us',
      details: ['123 Beauty Boulevard', 'Downtown District', 'New York, NY 10001'],
      action: 'Get Directions'
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      details: ['(555) 123-LUXE', '(555) 123-5893'],
      action: 'Call Now'
    },
    {
      icon: 'Mail',
      title: 'Email Us',
      details: ['hello@salonluxe.com', 'bookings@salonluxe.com'],
      action: 'Send Email'
    }
  ];

  const businessHours = [
    { day: 'Monday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Wednesday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Thursday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Friday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 5:00 PM' }
  ];

  const getCurrentDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days?.[new Date()?.getDay()];
  };

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Visit Our Salon
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of downtown, we're easily accessible and ready to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid gap-6">
              {contactInfo?.map((info, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 border border-border hover:shadow-soft transition-shadow duration-200"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name={info?.icon} size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                        {info?.title}
                      </h3>
                      <div className="space-y-1 mb-3">
                        {info?.details?.map((detail, detailIndex) => (
                          <p key={detailIndex} className="font-body text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        {info?.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="Clock" size={20} className="text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Business Hours
                </h3>
              </div>
              <div className="space-y-3">
                {businessHours?.map((schedule, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                      schedule?.day === getCurrentDay()
                        ? 'bg-primary/10 border border-primary/20' :'hover:bg-muted'
                    }`}
                  >
                    <span className={`font-body font-medium ${
                      schedule?.day === getCurrentDay() ? 'text-primary' : 'text-foreground'
                    }`}>
                      {schedule?.day}
                    </span>
                    <span className={`font-mono text-sm ${
                      schedule?.day === getCurrentDay() ? 'text-primary' : 'text-muted-foreground'
                    }`}>
                      {schedule?.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl overflow-hidden border border-border shadow-soft">
              <div className="h-96 md:h-[500px] relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Salon Luxe Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=40.7589,-73.9851&z=15&output=embed"
                  className="border-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Location Features */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                Location Features
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Icon name="Car" size={16} className="text-primary" />
                  <span className="font-body text-sm text-muted-foreground">Free Parking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Accessibility" size={16} className="text-primary" />
                  <span className="font-body text-sm text-muted-foreground">Wheelchair Accessible</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Wifi" size={16} className="text-primary" />
                  <span className="font-body text-sm text-muted-foreground">Free WiFi</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Coffee" size={16} className="text-primary" />
                  <span className="font-body text-sm text-muted-foreground">Complimentary Drinks</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfoSection;