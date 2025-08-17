import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestimonialsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      service: "Hair Coloring & Cut",
      rating: 5,
      comment: `Isabella transformed my hair completely! The balayage technique she used gave me exactly the natural, sun-kissed look I wanted. The salon atmosphere is so relaxing and professional.`,
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      date: "2 weeks ago"
    },
    {
      id: 2,
      name: "Michael Chen",
      service: "Men\'s Haircut",
      rating: 5,
      comment: `Best haircut I've had in years! The attention to detail and precision is outstanding. The team really listens to what you want and delivers beyond expectations.`,
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      date: "1 month ago"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      service: "Bridal Package",
      rating: 5,
      comment: `Salon Luxe made my wedding day perfect! The trial run was thorough, and on the big day, everything was flawless. My hair and makeup lasted all day and looked amazing in photos.`,
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      date: "3 weeks ago"
    },
    {
      id: 4,
      name: "David Thompson",
      service: "Facial Treatment",
      rating: 5,
      comment: `The deep cleansing facial was incredibly relaxing and effective. My skin has never looked better! The staff is knowledgeable and creates such a peaceful environment.`,
      image: "https://randomuser.me/api/portraits/men/38.jpg",
      date: "1 week ago"
    },
    {
      id: 5,
      name: "Lisa Park",
      service: "Manicure & Pedicure",
      rating: 5,
      comment: `Absolutely love coming here for my monthly nail appointments. The gel polish lasts for weeks, and the nail art designs are always creative and beautiful.`,
      image: "https://randomuser.me/api/portraits/women/41.jpg",
      date: "4 days ago"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        color={index < rating ? "var(--color-primary)" : "var(--color-border)"}
        className={index < rating ? "fill-current" : ""}
      />
    ));
  };

  return (
    <section className="py-16 md:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from our valued clients who trust us with their beauty needs
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Display */}
          <div className="bg-card rounded-2xl shadow-medium border border-border overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Client Photo */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <Image
                      src={testimonials?.[currentSlide]?.image}
                      alt={testimonials?.[currentSlide]?.name}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-primary/20"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Quote" size={16} color="white" />
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-1 mb-4">
                    {renderStars(testimonials?.[currentSlide]?.rating)}
                  </div>

                  <blockquote className="font-body text-lg md:text-xl text-foreground mb-6 leading-relaxed">
                    "{testimonials?.[currentSlide]?.comment}"
                  </blockquote>

                  <div className="space-y-2">
                    <h4 className="font-heading text-xl font-semibold text-foreground">
                      {testimonials?.[currentSlide]?.name}
                    </h4>
                    <p className="font-caption text-primary font-medium">
                      {testimonials?.[currentSlide]?.service}
                    </p>
                    <p className="font-caption text-sm text-muted-foreground">
                      {testimonials?.[currentSlide]?.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Icon name="ChevronLeft" size={20} />
            </Button>

            {/* Slide Indicators */}
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide 
                      ? 'bg-primary scale-125' :'bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Icon name="ChevronRight" size={20} />
            </Button>
          </div>

          {/* Testimonial Counter */}
          <div className="text-center mt-6">
            <span className="font-caption text-sm text-muted-foreground">
              {currentSlide + 1} of {testimonials?.length}
            </span>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="font-body text-lg text-muted-foreground mb-6">
            Ready to experience the Salon Luxe difference?
          </p>
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            iconName="Calendar"
            iconPosition="left"
          >
            Book Your Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;