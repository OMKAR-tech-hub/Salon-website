import React from 'react';
import Button from '../../../components/ui/Button';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-8">
      {categories?.map((category) => (
        <Button
          key={category?.id}
          variant={activeCategory === category?.id ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(category?.id)}
          className={`transition-all duration-200 ${
            activeCategory === category?.id 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-primary/10 hover:text-primary hover:border-primary'
          }`}
        >
          {category?.label}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;