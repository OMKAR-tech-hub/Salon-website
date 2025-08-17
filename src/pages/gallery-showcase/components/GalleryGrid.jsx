import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const GalleryGrid = ({ images, onImageClick }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {images?.map((image, index) => (
        <div 
          key={image?.id}
          className={`relative group cursor-pointer overflow-hidden rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 ${
            index % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
          }`}
          onClick={() => onImageClick(image, index)}
        >
          <div className="aspect-square overflow-hidden">
            <Image
              src={image?.src}
              alt={image?.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm mb-1">{image?.title}</p>
                  <p className="text-xs opacity-80 flex items-center">
                    <Icon name="User" size={12} className="mr-1" />
                    {image?.stylist}
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <Icon name="ZoomIn" size={16} />
                </div>
              </div>
            </div>
          </div>

          {/* Service Type Badge */}
          <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
            {image?.category}
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryGrid;