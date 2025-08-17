import React, { useState, useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import CategoryFilter from './components/CategoryFilter';
import BeforeAfterCard from './components/BeforeAfterCard';
import GalleryGrid from './components/GalleryGrid';
import ImageLightbox from './components/ImageLightbox';
import CallToActionBanner from './components/CallToActionBanner';
import LoadingSkeleton from './components/LoadingSkeleton';
import Icon from '../../components/AppIcon';

const GalleryShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filteredImages, setFilteredImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleImages, setVisibleImages] = useState(12);

  // Mock data for categories
  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'haircuts', label: 'Haircuts' },
    { id: 'color', label: 'Color' },
    { id: 'nails', label: 'Nails' },
    { id: 'salon', label: 'Salon' }
  ];

  // Mock data for before/after transformations
  const beforeAfterImages = [
    {
      id: 'ba1',
      beforeImage: 'https://images.unsplash.com/photo-1560869713-7d0b29837c64?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop',
      title: 'Dramatic Color Transformation',
      stylist: 'Isabella Rossi',
      category: 'color'
    },
    {
      id: 'ba2',
      beforeImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=300&fit=crop',
      title: 'Modern Bob Makeover',
      stylist: 'Sophia Bianchi',
      category: 'haircuts'
    },
    {
      id: 'ba3',
      beforeImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=300&fit=crop',
      title: 'Balayage Highlights',
      stylist: 'Ava Moretti',
      category: 'color'
    },
    {
      id: 'ba4',
      beforeImage: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop',
      title: 'Pixie Cut Transformation',
      stylist: 'Isabella Rossi',
      category: 'haircuts'
    },
    {
      id: 'ba5',
      beforeImage: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=300&fit=crop',
      title: 'Ombre Color Blend',
      stylist: 'Ava Moretti',
      category: 'color'
    },
    {
      id: 'ba6',
      beforeImage: 'https://images.unsplash.com/photo-1503185912284-5271ff81b9a8?w=400&h=300&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
      title: 'Layered Cut & Style',
      stylist: 'Sophia Bianchi',
      category: 'haircuts'
    }
  ];

  // Mock data for gallery images
  const galleryImages = [
    {
      id: 'g1',
      src: 'https://images.unsplash.com/photo-1560869713-7d0b29837c64?w=500&h=500&fit=crop',
      alt: 'Elegant updo hairstyle',
      title: 'Elegant Updo',
      stylist: 'Isabella Rossi',
      category: 'haircuts'
    },
    {
      id: 'g2',
      src: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500&h=500&fit=crop',
      alt: 'Vibrant hair color',
      title: 'Vibrant Color',
      stylist: 'Ava Moretti',
      category: 'color'
    },
    {
      id: 'g3',
      src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=500&h=500&fit=crop',
      alt: 'Modern bob haircut',
      title: 'Modern Bob',
      stylist: 'Sophia Bianchi',
      category: 'haircuts'
    },
    {
      id: 'g4',
      src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=500&h=500&fit=crop',
      alt: 'Balayage highlights',
      title: 'Balayage Highlights',
      stylist: 'Ava Moretti',
      category: 'color'
    },
    {
      id: 'g5',
      src: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop',
      alt: 'Pixie cut style',
      title: 'Pixie Cut',
      stylist: 'Isabella Rossi',
      category: 'haircuts'
    },
    {
      id: 'g6',
      src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=500&h=500&fit=crop',
      alt: 'Ombre hair color',
      title: 'Ombre Style',
      stylist: 'Ava Moretti',
      category: 'color'
    },
    {
      id: 'g7',
      src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500&h=500&fit=crop',
      alt: 'Layered haircut',
      title: 'Layered Cut',
      stylist: 'Sophia Bianchi',
      category: 'haircuts'
    },
    {
      id: 'g8',
      src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&h=500&fit=crop',
      alt: 'Beach waves hairstyle',
      title: 'Beach Waves',
      stylist: 'Isabella Rossi',
      category: 'haircuts'
    },
    {
      id: 'g9',
      src: 'https://images.unsplash.com/photo-1503185912284-5271ff81b9a8?w=500&h=500&fit=crop',
      alt: 'Curly hair styling',
      title: 'Curly Styling',
      stylist: 'Sophia Bianchi',
      category: 'haircuts'
    },
    {
      id: 'g10',
      src: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&h=500&fit=crop',
      alt: 'Short hair transformation',
      title: 'Short & Chic',
      stylist: 'Isabella Rossi',
      category: 'haircuts'
    },
    {
      id: 'g11',
      src: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?w=500&h=500&fit=crop',
      alt: 'Nail art design',
      title: 'Artistic Nails',
      stylist: 'Sophia Bianchi',
      category: 'nails'
    },
    {
      id: 'g12',
      src: 'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?w=500&h=500&fit=crop',
      alt: 'French manicure',
      title: 'Classic French',
      stylist: 'Ava Moretti',
      category: 'nails'
    },
    {
      id: 'g13',
      src: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?w=500&h=500&fit=crop',
      alt: 'Salon interior',
      title: 'Salon Interior',
      stylist: 'Salon Luxe',
      category: 'salon'
    },
    {
      id: 'g14',
      src: 'https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?w=500&h=500&fit=crop',
      alt: 'Styling station',
      title: 'Styling Station',
      stylist: 'Salon Luxe',
      category: 'salon'
    },
    {
      id: 'g15',
      src: 'https://images.pexels.com/photos/3997376/pexels-photo-3997376.jpeg?w=500&h=500&fit=crop',
      alt: 'Gel manicure',
      title: 'Gel Manicure',
      stylist: 'Isabella Rossi',
      category: 'nails'
    },
    {
      id: 'g16',
      src: 'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?w=500&h=500&fit=crop',
      alt: 'Reception area',
      title: 'Reception Area',
      stylist: 'Salon Luxe',
      category: 'salon'
    }
  ];

  // Combine all images for lightbox
  const allImages = [...beforeAfterImages, ...galleryImages];

  // Filter images based on active category
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      if (activeCategory === 'all') {
        setFilteredImages(galleryImages);
      } else {
        setFilteredImages(galleryImages?.filter(img => img?.category === activeCategory));
      }
      setIsLoading(false);
      setVisibleImages(12);
    }, 500);
  }, [activeCategory]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleImageClick = (image, index) => {
    const imageIndex = allImages?.findIndex(img => img?.id === image?.id);
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const handleBeforeAfterClick = (image) => {
    const imageIndex = allImages?.findIndex(img => img?.id === image?.id);
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const handleLightboxNavigate = (newIndex) => {
    setCurrentImageIndex(newIndex);
  };

  const handleLoadMore = () => {
    setVisibleImages(prev => prev + 8);
  };

  const handleBookingStart = () => {
    // Handle booking start logic
    window.location.href = '/appointment-booking-flow';
  };

  const visibleGalleryImages = filteredImages?.slice(0, visibleImages);
  const hasMoreImages = visibleImages < filteredImages?.length;

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader onBookingStart={handleBookingStart} />
      {/* Hero Section */}
      <section className="pt-20 md:pt-24 pb-12 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Icon name="Camera" size={32} color="var(--color-primary)" />
              </div>
            </div>
            <h1 className="font-heading font-semibold text-3xl md:text-5xl text-foreground mb-6">
              Our Gallery
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Discover the artistry and expertise of our talented stylists through our curated collection of transformations and salon moments.
            </p>
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <Icon name="Sparkles" size={16} className="mr-2" />
              <span>Over 500+ satisfied clients showcased</span>
            </div>
          </div>
        </div>
      </section>
      {/* Before & After Transformations */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-foreground mb-4">
              Before & After Transformations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Witness the incredible transformations our skilled stylists create. Slide to reveal the amazing results.
            </p>
          </div>

          {isLoading ? (
            <LoadingSkeleton type="beforeAfter" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {beforeAfterImages?.map((image) => (
                <BeforeAfterCard
                  key={image?.id}
                  beforeImage={image?.beforeImage}
                  afterImage={image?.afterImage}
                  title={image?.title}
                  stylist={image?.stylist}
                  onImageClick={handleBeforeAfterClick}
                />
              ))}
            </div>
          )}

          <CallToActionBanner
            title="Love What You See?"
            description="Book your transformation today and let our expert stylists create your perfect look."
            buttonText="Book Your Appointment"
            linkTo="/appointment-booking-flow"
          />
        </div>
      </section>
      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-foreground mb-4">
              Style Gallery
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Browse our complete collection of hairstyles, colors, nail art, and salon atmosphere.
            </p>
            
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          {isLoading ? (
            <LoadingSkeleton type="grid" />
          ) : (
            <>
              <GalleryGrid
                images={visibleGalleryImages}
                onImageClick={handleImageClick}
              />

              {hasMoreImages && (
                <div className="text-center mt-12">
                  <button
                    onClick={handleLoadMore}
                    className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
                  >
                    <Icon name="Plus" size={20} className="mr-2" />
                    Load More Images
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="max-w-4xl mx-auto px-5 md:px-10 text-center">
          <h2 className="font-heading font-semibold text-2xl md:text-3xl text-foreground mb-6">
            Ready for Your Transformation?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust Salon Luxe for their beauty needs. Book your appointment today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium text-lg">
              <Icon name="Calendar" size={20} className="mr-2" />
              Book Appointment
            </button>
            <button className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-medium text-lg">
              <Icon name="Phone" size={20} className="mr-2" />
              Call Us Now
            </button>
          </div>
        </div>
      </section>
      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={allImages}
        currentIndex={currentImageIndex}
        onNavigate={handleLightboxNavigate}
      />
    </div>
  );
};

export default GalleryShowcase;