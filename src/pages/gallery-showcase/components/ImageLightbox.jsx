import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImageLightbox = ({ 
  isOpen, 
  onClose, 
  images, 
  currentIndex, 
  onNavigate 
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const currentImage = images?.[currentIndex];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setImageLoaded(false);
    } else {
      document.body.style.overflow = 'unset';
      setIsZoomed(false);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      switch (e?.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : images?.length - 1;
    onNavigate(newIndex);
    setImageLoaded(false);
    setIsZoomed(false);
  };

  const handleNext = () => {
    const newIndex = currentIndex < images?.length - 1 ? currentIndex + 1 : 0;
    onNavigate(newIndex);
    setImageLoaded(false);
    setIsZoomed(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleShare = async () => {
    if (navigator.share && currentImage) {
      try {
        await navigator.share({
          title: currentImage?.title,
          text: `Check out this amazing work by ${currentImage?.stylist}`,
          url: window.location?.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    }
  };

  if (!isOpen || !currentImage) return null;

  const lightboxContent = (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4 md:p-6">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <h2 className="font-heading font-semibold text-lg">{currentImage?.title}</h2>
            <span className="text-sm opacity-80">
              {currentIndex + 1} of {images?.length}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleShare}
              className="text-white hover:bg-white/20"
            >
              <Icon name="Share2" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsZoomed(!isZoomed)}
              className="text-white hover:bg-white/20"
            >
              <Icon name={isZoomed ? "ZoomOut" : "ZoomIn"} size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        onClick={handlePrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20 w-12 h-12"
      >
        <Icon name="ChevronLeft" size={24} />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20 w-12 h-12"
      >
        <Icon name="ChevronRight" size={24} />
      </Button>

      {/* Main Image Container */}
      <div className="flex items-center justify-center h-full p-4 md:p-16">
        <div className={`relative max-w-full max-h-full transition-transform duration-300 ${
          isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
        }`}>
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
          )}
          
          {currentImage?.beforeImage && currentImage?.afterImage ? (
            // Before/After Image
            (<div className="relative">
              <Image
                src={currentImage?.afterImage}
                alt={`After - ${currentImage?.title}`}
                className="max-w-full max-h-[80vh] object-contain"
                onLoad={handleImageLoad}
                onClick={() => setIsZoomed(!isZoomed)}
              />
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg">
                <p className="text-sm font-medium">Before/After Transformation</p>
                <p className="text-xs opacity-80">by {currentImage?.stylist}</p>
              </div>
            </div>)
          ) : (
            // Regular Image
            (<Image
              src={currentImage?.src}
              alt={currentImage?.alt}
              className="max-w-full max-h-[80vh] object-contain"
              onLoad={handleImageLoad}
              onClick={() => setIsZoomed(!isZoomed)}
            />)
          )}
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4 md:p-6">
        <div className="text-white text-center">
          <p className="text-sm opacity-80 mb-2">
            <Icon name="User" size={14} className="inline mr-1" />
            Styled by {currentImage?.stylist}
          </p>
          <div className="flex justify-center space-x-2">
            {images?.slice(Math.max(0, currentIndex - 2), currentIndex + 3)?.map((img, idx) => {
              const actualIndex = Math.max(0, currentIndex - 2) + idx;
              return (
                <button
                  key={img?.id}
                  onClick={() => onNavigate(actualIndex)}
                  className={`w-12 h-12 rounded overflow-hidden border-2 transition-all duration-200 ${
                    actualIndex === currentIndex ? 'border-primary' : 'border-white/30'
                  }`}
                >
                  <Image
                    src={img?.src || img?.afterImage}
                    alt={img?.alt || img?.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Click outside to close */}
      <div 
        className="absolute inset-0 -z-10"
        onClick={onClose}
      />
    </div>
  );

  return createPortal(lightboxContent, document.body);
};

export default ImageLightbox;