import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ServiceFilters = ({ onFiltersChange, onSearchChange }) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: '',
    duration: '',
    stylist: '',
    sortBy: 'name'
  });
  const [searchQuery, setSearchQuery] = useState('');

  const priceRangeOptions = [
    { value: '', label: 'All Prices' },
    { value: '0-50', label: 'Under $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-150', label: '$100 - $150' },
    { value: '150+', label: '$150+' }
  ];

  const durationOptions = [
    { value: '', label: 'Any Duration' },
    { value: '30', label: 'Under 30 min' },
    { value: '60', label: '30-60 min' },
    { value: '90', label: '60-90 min' },
    { value: '120+', label: '90+ min' }
  ];

  const stylistOptions = [
    { value: '', label: 'Any Stylist' },
    { value: 'isabella', label: 'Isabella Rossi' },
    { value: 'sophia', label: 'Sophia Bianchi' },
    { value: 'ava', label: 'Ava Moretti' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name A-Z' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'duration', label: 'Duration' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSearchChange = (e) => {
    const query = e?.target?.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  const clearFilters = () => {
    const clearedFilters = {
      priceRange: '',
      duration: '',
      stylist: '',
      sortBy: 'name'
    };
    setFilters(clearedFilters);
    setSearchQuery('');
    onFiltersChange(clearedFilters);
    onSearchChange('');
  };

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const hasActiveFilters = Object.values(filters)?.some(value => value && value !== 'name') || searchQuery;

  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4">
        {/* Search Bar and Filter Toggle */}
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              <Input
                type="search"
                placeholder="Search services..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-10"
              />
            </div>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="md:hidden">
            <Button
              variant="outline"
              onClick={toggleFilters}
              className="relative"
            >
              <Icon name="Filter" size={18} />
              {hasActiveFilters && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
              )}
            </Button>
          </div>

          {/* Desktop Sort */}
          <div className="hidden md:block min-w-48">
            <Select
              options={sortOptions}
              value={filters?.sortBy}
              onChange={(value) => handleFilterChange('sortBy', value)}
              placeholder="Sort by..."
            />
          </div>
        </div>

        {/* Filter Panel */}
        <div className={`${isFiltersOpen ? 'block' : 'hidden'} md:block`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-border">
            {/* Price Range Filter */}
            <div>
              <Select
                label="Price Range"
                options={priceRangeOptions}
                value={filters?.priceRange}
                onChange={(value) => handleFilterChange('priceRange', value)}
                placeholder="Select price range"
              />
            </div>

            {/* Duration Filter */}
            <div>
              <Select
                label="Duration"
                options={durationOptions}
                value={filters?.duration}
                onChange={(value) => handleFilterChange('duration', value)}
                placeholder="Select duration"
              />
            </div>

            {/* Stylist Filter */}
            <div>
              <Select
                label="Stylist"
                options={stylistOptions}
                value={filters?.stylist}
                onChange={(value) => handleFilterChange('stylist', value)}
                placeholder="Select stylist"
              />
            </div>

            {/* Mobile Sort */}
            <div className="md:hidden">
              <Select
                label="Sort By"
                options={sortOptions}
                value={filters?.sortBy}
                onChange={(value) => handleFilterChange('sortBy', value)}
                placeholder="Sort by..."
              />
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="flex items-end">
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Icon name="X" size={16} className="mr-2" />
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceFilters;