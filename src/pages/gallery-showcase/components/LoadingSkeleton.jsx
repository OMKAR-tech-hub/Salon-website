import React from 'react';

const LoadingSkeleton = ({ type = 'grid' }) => {
  if (type === 'beforeAfter') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {[...Array(6)]?.map((_, index) => (
          <div key={index} className="bg-card rounded-lg overflow-hidden shadow-soft animate-pulse">
            <div className="aspect-[4/3] bg-secondary"></div>
            <div className="p-4">
              <div className="h-5 bg-secondary rounded mb-2"></div>
              <div className="h-4 bg-secondary rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {[...Array(12)]?.map((_, index) => (
        <div 
          key={index}
          className={`bg-secondary rounded-lg animate-pulse ${
            index % 7 === 0 ? 'md:col-span-2 md:row-span-2 aspect-square' : 'aspect-square'
          }`}
        >
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;