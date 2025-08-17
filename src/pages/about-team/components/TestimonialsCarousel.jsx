import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      service: "Hair Color & Cut",
      rating: 5,
      text: `Isabella transformed my hair completely! I came in with damaged, over-processed hair and left feeling like a new person. Her expertise in color correction is unmatched, and the cut she gave me perfectly frames my face. The salon atmosphere is so relaxing and professional.`,
      date: "2 weeks ago"
    },
    {
      id: 2,
      name: "Michael Chen",
      service: "Men\'s Styling",
      rating: 5,
      text: `As a guy who's particular about his hair, I was nervous trying a new salon. Sophia exceeded all my expectations! She listened to exactly what I wanted and delivered a perfect fade. The attention to detail and professionalism here is outstanding.`,
      date: "1 month ago"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      service: "Balayage & Treatment",
      rating: 5,
      text: `Ava is a color genius! My balayage looks so natural and beautiful. She took the time to explain the process and made sure I was comfortable throughout. The deep conditioning treatment left my hair feeling incredibly soft and healthy.`,
      date: "3 weeks ago"
    },
    {
      id: 4,
      name: "Jennifer Williams",
      service: "Facial & Manicure",
      rating: 5,
      text: `The spa services here are incredible! My facial left my skin glowing, and the manicure was perfectly done. The staff is so knowledgeable about skincare and took time to recommend products for my skin type. I'll definitely be back!`,
      date: "1 week ago"
    },
    {
      id: 5,
      name: "David Thompson",
      service: "Wedding Party Styling",
      rating: 5,
      text: `The entire team at Salon Luxe made our wedding day perfect! They handled styling for the bride, bridesmaids, and even the mothers. Everyone looked absolutely stunning. Their coordination and professionalism made the morning stress-free.`,
      date: "2 months ago"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials?.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it—hear from the clients who trust us with their beauty needs.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="bg-card rounded-2xl shadow-medium border border-border p-8 md:p-12 min-h-[300px] flex items-center">
            <div className="w-full text-center">
              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-6">
                {renderStars(testimonials?.[currentIndex]?.rating)}
              </div>

              {/* Testimonial Text */}
              <blockquote className="font-body text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                "{testimonials?.[currentIndex]?.text}"
              </blockquote>

              {/* Client Info */}
              <div className="space-y-2">
                <h4 className="font-heading text-xl font-semibold text-foreground">
                  {testimonials?.[currentIndex]?.name}
                </h4>
                <p className="font-body text-primary font-medium">
                  {testimonials?.[currentIndex]?.service}
                </p>
                <p className="font-caption text-sm text-muted-foreground">
                  {testimonials?.[currentIndex]?.date}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card border-border hover:bg-muted"
            iconName="ChevronLeft"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card border-border hover:bg-muted"
            iconName="ChevronRight"
          />

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex 
                    ? 'bg-primary' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="font-body text-muted-foreground mb-6">
            Ready to experience the Salon Luxe difference?
          </p>
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            iconName="Calendar"
            iconPosition="left"
          >
            <a href="/appointment-booking-flow" className="text-inherit no-underline">
              Book Your Appointment
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;