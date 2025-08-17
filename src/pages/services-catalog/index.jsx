import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import CategoryFilter from './components/CategoryFilter';
import ServiceFilters from './components/ServiceFilters';
import ServiceGrid from './components/ServiceGrid';
import Icon from '../../components/AppIcon';

const ServicesCatalog = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState({
    priceRange: '',
    duration: '',
    stylist: '',
    sortBy: 'name'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Mock service data
  const allServices = [
    // Haircuts
    {
      id: 'haircut-1',
      name: "Women\'s Classic Bob",
      category: 'haircuts',
      icon: 'Scissors',
      shortDescription: "Timeless bob cut that frames your face beautifully with precision styling.",
      fullDescription: `Our signature women's classic bob is a timeless hairstyle that never goes out of fashion. This precision cut is designed to frame your face beautifully while maintaining a sophisticated and polished look. Our expert stylists will work with your hair texture and face shape to create the perfect bob that enhances your natural beauty.`,
      startingPrice: 65,
      duration: '45 min',
      benefits: [
        'Customized to your face shape','Low maintenance styling','Professional precision cutting','Complimentary styling consultation'
      ],
      pricingTiers: [
        { name: 'Classic Bob', price: 65, description: 'Standard precision cut' },
        { name: 'Layered Bob', price: 75, description: 'With subtle layers for movement' },
        { name: 'Textured Bob', price: 85, description: 'With texturizing for volume' }
      ],
      recommendedStylists: [
        { name: 'Isabella Rossi', specialty: 'Classic cuts' },
        { name: 'Sophia Bianchi', specialty: 'Face framing' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1560869713-7d0b29837c56?w=400&h=300&fit=crop',alt: 'Classic bob haircut before',label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop',alt: 'Classic bob haircut after',label: 'After'
        }
      ]
    },
    {
      id: 'haircut-2',name: "Men\'s Fade",category: 'haircuts',icon: 'Scissors',shortDescription: "Modern fade cut with precise blending and contemporary styling.",fullDescription: `Experience the perfect men's fade cut with our skilled barbers who specialize in modern masculine styling. This contemporary cut features precise blending from short to long, creating a clean and professional appearance that works for any occasion. Whether you prefer a high, mid, or low fade, we'll customize the cut to match your personal style and lifestyle needs.`,
      startingPrice: 45,
      duration: '30 min',
      benefits: [
        'Precision clipper work','Multiple fade options','Beard trimming included','Styling product application'
      ],
      pricingTiers: [
        { name: 'Basic Fade', price: 45, description: 'Standard fade cut' },
        { name: 'Premium Fade', price: 55, description: 'With beard trim and styling' },
        { name: 'Signature Fade', price: 65, description: 'With hot towel treatment' }
      ],
      recommendedStylists: [
        { name: 'Isabella Rossi', specialty: 'Men\'s cuts' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=300&fit=crop',
          alt: 'Men\'s fade before',
          label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
          alt: 'Men\'s fade after',
          label: 'After'
        }
      ]
    },
    {
      id: 'haircut-3',
      name: "Children\'s Pixie Cut",
      category: 'haircuts',
      icon: 'Scissors',
      shortDescription: "Adorable pixie cut designed specifically for children with gentle care.",
      fullDescription: `Our children's pixie cut service is designed with your little one's comfort and safety in mind. This adorable short hairstyle is perfect for active children who want a low-maintenance yet stylish look. Our patient stylists are experienced in working with children and will ensure a fun, comfortable experience while creating a cute and practical pixie cut that's easy to manage.`,startingPrice: 35,duration: '25 min',
      benefits: [
        'Child-friendly environment','Patient and gentle stylists','Fun styling experience','Easy maintenance styling'
      ],
      pricingTiers: [
        { name: 'Basic Pixie', price: 35, description: 'Simple pixie cut' },
        { name: 'Styled Pixie', price: 45, description: 'With fun styling and accessories' }
      ],
      recommendedStylists: [
        { name: 'Sophia Bianchi', specialty: 'Children\'s cuts' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop',
          alt: 'Children\'s pixie cut before',
          label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1518155317743-a8ff43ea6a5f?w=400&h=300&fit=crop',
          alt: 'Children\'s pixie cut after',
          label: 'After'
        }
      ]
    },
    // Coloring Services
    {
      id: 'color-1',
      name: "Full Color",
      category: 'coloring',
      icon: 'Palette',
      shortDescription: "Complete hair color transformation with professional-grade products.",
      fullDescription: `Transform your look with our comprehensive full color service using premium professional-grade products. Whether you're looking to cover gray, go darker, or make a bold color statement, our color specialists will help you achieve the perfect shade. We use only the highest quality color formulations that provide long-lasting results while maintaining hair health and shine.`,
      startingPrice: 85,
      duration: '90 min',
      benefits: [
        'Professional color consultation','Premium color products','Gray coverage guarantee','Color-safe aftercare products'
      ],
      pricingTiers: [
        { name: 'Single Process', price: 85, description: 'One color application' },
        { name: 'Root Touch-up', price: 65, description: 'Regrowth color only' },
        { name: 'Color Correction', price: 150, description: 'Complex color fixing' }
      ],
      recommendedStylists: [
        { name: 'Ava Moretti', specialty: 'Color specialist' },
        { name: 'Isabella Rossi', specialty: 'Color correction' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop',alt: 'Full color before',label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=300&fit=crop',alt: 'Full color after',label: 'After'
        }
      ]
    },
    {
      id: 'color-2',name: "Balayage",category: 'coloring',icon: 'Palette',
      shortDescription: "Hand-painted highlights for natural-looking dimension and movement.",
      fullDescription: `Achieve stunning, natural-looking highlights with our signature balayage technique. This hand-painted method creates beautiful dimension and movement in your hair, giving you that sun-kissed look that grows out gracefully. Our skilled colorists will customize the placement and tone to complement your skin tone and enhance your natural beauty with this low-maintenance coloring technique.`,
      startingPrice: 120,
      duration: '2.5 hours',
      benefits: [
        'Hand-painted technique','Natural-looking results','Low maintenance growth','Customized color placement'
      ],
      pricingTiers: [
        { name: 'Partial Balayage', price: 120, description: 'Face-framing highlights' },
        { name: 'Full Balayage', price: 180, description: 'Complete head highlighting' },
        { name: 'Balayage + Toner', price: 200, description: 'With custom toning service' }
      ],
      recommendedStylists: [
        { name: 'Ava Moretti', specialty: 'Balayage expert' },
        { name: 'Sophia Bianchi', specialty: 'Color blending' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=300&fit=crop',alt: 'Balayage before',label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=300&fit=crop',alt: 'Balayage after',label: 'After'
        }
      ]
    },
    {
      id: 'color-3',name: "Highlights & Ombre",category: 'coloring',icon: 'Palette',
      shortDescription: "Dramatic color transitions and highlighting for stunning visual impact.",
      fullDescription: `Create dramatic and beautiful color transitions with our highlights and ombre services. Whether you want subtle highlights for added dimension or a bold ombre effect that gradually transitions from dark to light, our color experts will create a stunning look that's uniquely yours. This technique adds depth, dimension, and visual interest to any hairstyle.`,
      startingPrice: 95,
      duration: '2 hours',
      benefits: [
        'Dramatic color effects',
        'Professional foiling technique',
        'Custom color blending',
        'Long-lasting results'
      ],
      pricingTiers: [
        { name: 'Traditional Highlights', price: 95, description: 'Classic foil highlights' },
        { name: 'Ombre Effect', price: 130, description: 'Gradient color transition' },
        { name: 'Highlights + Ombre', price: 160, description: 'Combined technique' }
      ],
      recommendedStylists: [
        { name: 'Ava Moretti', specialty: 'Ombre techniques' },
        { name: 'Isabella Rossi', specialty: 'Highlighting' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
          alt: 'Highlights and ombre before',
          label: 'Before'
        },
        {
          url: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop',
          alt: 'Highlights and ombre after',
          label: 'After'
        }
      ]
    },
    // Additional Services
    {
      id: 'additional-1',
      name: "Luxury Manicure",
      category: 'additional',
      icon: 'Hand',
      shortDescription: "Professional nail care with premium products and relaxing experience.",
      fullDescription: `Indulge in our luxury manicure service that combines professional nail care with a relaxing spa experience. Our skilled nail technicians will shape, buff, and polish your nails to perfection using premium products. This comprehensive service includes cuticle care, hand massage, and your choice of classic or gel polish for long-lasting results.`,
      startingPrice: 45,
      duration: '45 min',
      benefits: [
        'Professional nail shaping',
        'Cuticle care and treatment',
        'Relaxing hand massage',
        'Premium polish selection'
      ],
      pricingTiers: [
        { name: 'Classic Manicure', price: 45, description: 'Traditional nail care' },
        { name: 'Gel Manicure', price: 60, description: 'Long-lasting gel polish' },
        { name: 'Luxury Spa Manicure', price: 75, description: 'With extended massage and treatment' }
      ],
      recommendedStylists: [
        { name: 'Sophia Bianchi', specialty: 'Nail artistry' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop',
          alt: 'Manicure service',
          label: 'Professional Care'
        },
        {
          url: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop',
          alt: 'Finished manicure',
          label: 'Beautiful Results'
        }
      ]
    },
    {
      id: 'additional-2',
      name: "Rejuvenating Facial",
      category: 'additional',
      icon: 'Sparkles',
      shortDescription: "Deep cleansing facial treatment for healthy, glowing skin.",
      fullDescription: `Refresh and rejuvenate your skin with our comprehensive facial treatment designed to deep cleanse, exfoliate, and nourish your complexion. Our licensed estheticians will analyze your skin type and customize the treatment to address your specific needs, leaving you with healthy, glowing skin that looks and feels amazing.`,
      startingPrice: 80,
      duration: '60 min',
      benefits: [
        'Deep pore cleansing',
        'Professional skin analysis',
        'Customized treatment plan',
        'Relaxing facial massage'
      ],
      pricingTiers: [
        { name: 'Classic Facial', price: 80, description: 'Standard cleansing treatment' },
        { name: 'Anti-Aging Facial', price: 110, description: 'With specialized anti-aging products' },
        { name: 'Hydrating Facial', price: 95, description: 'Deep moisture treatment' }
      ],
      recommendedStylists: [
        { name: 'Isabella Rossi', specialty: 'Skincare specialist' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
          alt: 'Facial treatment',
          label: 'Relaxing Treatment'
        },
        {
          url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop',
          alt: 'Glowing skin result',
          label: 'Radiant Results'
        }
      ]
    },
    {
      id: 'additional-3',
      name: "Therapeutic Massage",
      category: 'additional',
      icon: 'Heart',
      shortDescription: "Relaxing therapeutic massage to relieve tension and promote wellness.",
      fullDescription: `Unwind and rejuvenate with our therapeutic massage service designed to relieve muscle tension, reduce stress, and promote overall wellness. Our licensed massage therapists use a combination of techniques to target your specific needs, whether you're looking for deep tissue work or gentle relaxation. This service is perfect for busy individuals seeking a moment of tranquility.`,
      startingPrice: 90,
      duration: '60 min',
      benefits: [
        'Stress relief and relaxation','Muscle tension release','Improved circulation','Customized pressure and technique'
      ],
      pricingTiers: [
        { name: 'Relaxation Massage', price: 90, description: 'Gentle, stress-relieving massage' },
        { name: 'Deep Tissue Massage', price: 110, description: 'Targeted muscle therapy' },
        { name: 'Hot Stone Massage', price: 130, description: 'With heated stone therapy' }
      ],
      recommendedStylists: [
        { name: 'Sophia Bianchi', specialty: 'Therapeutic massage' }
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',alt: 'Massage therapy',label: 'Therapeutic Treatment'
        },
        {
          url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',alt: 'Relaxation space',label: 'Peaceful Environment'
        }
      ]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', icon: 'Grid3X3', count: allServices?.length },
    { id: 'haircuts', name: 'Haircuts', icon: 'Scissors', count: allServices?.filter(s => s?.category === 'haircuts')?.length },
    { id: 'coloring', name: 'Coloring', icon: 'Palette', count: allServices?.filter(s => s?.category === 'coloring')?.length },
    { id: 'additional', name: 'Additional Services', icon: 'Sparkles', count: allServices?.filter(s => s?.category === 'additional')?.length }
  ];

  // Filter and sort services
  const filteredServices = useMemo(() => {
    let filtered = allServices;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered?.filter(service => service?.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered?.filter(service =>
        service?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        service?.shortDescription?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        service?.fullDescription?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Filter by price range
    if (filters?.priceRange) {
      const [min, max] = filters?.priceRange?.split('-')?.map(p => p?.replace('+', ''));
      filtered = filtered?.filter(service => {
        if (max) {
          return service?.startingPrice >= parseInt(min) && service?.startingPrice <= parseInt(max);
        } else {
          return service?.startingPrice >= parseInt(min);
        }
      });
    }

    // Filter by duration
    if (filters?.duration) {
      const durationMinutes = parseInt(filters?.duration?.replace('+', ''));
      filtered = filtered?.filter(service => {
        const serviceDuration = parseInt(service?.duration);
        if (filters?.duration?.includes('+')) {
          return serviceDuration >= durationMinutes;
        } else if (filters?.duration === '30') {
          return serviceDuration <= 30;
        } else if (filters?.duration === '60') {
          return serviceDuration > 30 && serviceDuration <= 60;
        } else if (filters?.duration === '90') {
          return serviceDuration > 60 && serviceDuration <= 90;
        }
        return true;
      });
    }

    // Filter by stylist
    if (filters?.stylist) {
      filtered = filtered?.filter(service =>
        service?.recommendedStylists?.some(stylist =>
          stylist?.name?.toLowerCase()?.includes(filters?.stylist)
        )
      );
    }

    // Sort services
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'price-low':
          return a?.startingPrice - b?.startingPrice;
        case 'price-high':
          return b?.startingPrice - a?.startingPrice;
        case 'duration':
          return parseInt(a?.duration) - parseInt(b?.duration);
        case 'popular':
          return b?.id?.localeCompare(a?.id); // Mock popularity sort
        case 'name':
        default:
          return a?.name?.localeCompare(b?.name);
      }
    });

    return filtered;
  }, [activeCategory, searchQuery, filters]);

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery, filters]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleBookService = (service) => {
    navigate('/appointment-booking-flow', { 
      state: { selectedService: service } 
    });
  };

  const handleBookingStart = () => {
    navigate('/appointment-booking-flow');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader onBookingStart={handleBookingStart} />
      {/* Page Header */}
      <div className="pt-16 md:pt-20 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">
          <div className="text-center">
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              Our Services
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive range of professional beauty services designed to enhance your natural beauty and boost your confidence.
            </p>
          </div>
        </div>
      </div>
      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      {/* Service Filters */}
      <ServiceFilters
        onFiltersChange={handleFiltersChange}
        onSearchChange={handleSearchChange}
      />
      {/* Services Grid */}
      <ServiceGrid
        services={filteredServices}
        loading={loading}
        onBookService={handleBookService}
      />
      {/* Call to Action */}
      {!loading && filteredServices?.length > 0 && (
        <div className="bg-gradient-to-br from-primary/5 to-secondary/10 py-16">
          <div className="max-w-4xl mx-auto text-center px-5 md:px-10">
            <div className="bg-card rounded-2xl shadow-medium p-8 md:p-12">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="Calendar" size={24} color="var(--color-primary)" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Ready to Book Your Service?
              </h2>
              <p className="font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
                Choose from our expert stylists and find the perfect time that works for your schedule. Book online in just a few clicks.
              </p>
              <button
                onClick={handleBookingStart}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium transition-colors duration-200 inline-flex items-center space-x-2"
              >
                <Icon name="Calendar" size={20} />
                <span>Book Appointment Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesCatalog;