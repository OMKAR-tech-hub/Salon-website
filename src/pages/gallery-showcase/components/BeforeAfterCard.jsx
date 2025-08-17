import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const BeforeAfterCard = ({ beforeImage, afterImage, title, stylist, onImageClick }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    e?.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const percentage = Math.max(0, Math.min(100, (x / rect?.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    e?.preventDefault();
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = e?.touches?.[0]?.clientX - rect?.left;
    const percentage = Math.max(0, Math.min(100, (x / rect?.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 group">
      <div 
        className="relative aspect-[4/3] overflow-hidden cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => onImageClick({ beforeImage, afterImage, title, stylist })}
      >
        {/* Before Image */}
        <div className="absolute inset-0">
          <Image
            src={beforeImage}
            alt={`Before - ${title}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* After Image with Clip Path */}
        <div 
          className="absolute inset-0"
          style={{
            clipPath: `polygon(${sliderPosition}% 0%, 100% 0%, 100% 100%, ${sliderPosition}% 100%)`
          }}
        >
          <Image
            src={afterImage}
            alt={`After - ${title}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
            <Icon name="ArrowLeftRight" size={16} color="var(--color-primary)" />
          </div>
        </div>

        {/* Before/After Labels */}
        <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
          Before
        </div>
        <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
          After
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Icon name="ZoomIn" size={20} color="var(--color-primary)" />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <h3 className="font-heading font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground flex items-center">
          <Icon name="User" size={14} className="mr-1" />
          by {stylist}
        </p>
      </div>
    </div>
  );
};

export default BeforeAfterCard;