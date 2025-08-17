import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const SalonStorySection = () => {
  const achievements = [
    { icon: 'Award', label: 'Licensed Professionals', value: '15+' },
    { icon: 'Users', label: 'Happy Clients', value: '5000+' },
    { icon: 'Calendar', label: 'Years of Excellence', value: '20+' },
    { icon: 'Star', label: 'Average Rating', value: '4.9' }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Story Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
                Our Story of
                <span className="text-primary block">Beauty & Excellence</span>
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Founded in 2004, APEX SALOON has been transforming lives through the art of beauty for over two decades.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-body text-foreground leading-relaxed">
                What started as a small neighborhood salon has grown into a premier destination for luxury beauty services. Our journey began with a simple belief: every person deserves to feel beautiful, confident, and pampered.
              </p>
              <p className="font-body text-foreground leading-relaxed">
                Today, we continue to honor that commitment through our team of skilled professionals, cutting-edge techniques, and unwavering dedication to customer satisfaction. Each service is crafted with precision, care, and an artistic eye that has made us a trusted name in the beauty industry.
              </p>
            </div>

            {/* Philosophy */}
            <div className="bg-muted rounded-lg p-6 border-l-4 border-primary">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Our Philosophy
              </h3>
              <p className="font-body text-muted-foreground italic">
                "Beauty is not just about looking good—it's about feeling confident, empowered, and authentically yourself. We're here to help you discover and celebrate your unique beauty."
              </p>
            </div>
          </div>

          {/* Story Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-medium">
              <Image
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=700&fit=crop"
                alt="APEX SALOON interior showcasing elegant styling stations"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            {/* Floating Achievement Cards */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-pronounced border border-border p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Award" size={20} color="white" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold text-foreground">20+</p>
                  <p className="font-caption text-xs text-muted-foreground">Years Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements?.map((achievement, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card rounded-xl border border-border hover:shadow-soft transition-shadow duration-200"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name={achievement?.icon} size={20} className="text-primary" />
              </div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-1">
                {achievement?.value}
              </p>
              <p className="font-caption text-sm text-muted-foreground">
                {achievement?.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SalonStorySection;