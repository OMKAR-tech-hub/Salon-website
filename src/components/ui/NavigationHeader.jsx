import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const NavigationHeader = ({ onBookingStart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: 'Home', path: '/home-page', icon: 'Home' },
    { label: 'Services', path: '/services-catalog', icon: 'Scissors' },
    { label: 'Gallery', path: '/gallery-showcase', icon: 'Image' },
    { label: 'About', path: '/about-team', icon: 'Users' },
    { label: 'Contact', path: '/contact-location', icon: 'MapPin' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleBookingClick = () => {
    closeMobileMenu();
    if (onBookingStart) {
      onBookingStart();
    }
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="flex items-center justify-between h-16 md:h-20 px-5 md:px-10 max-w-7xl mx-auto">
          {/* Logo */}
          <Link 
            to="/home-page" 
            className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors duration-200"
            onClick={closeMobileMenu}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Sparkles" size={20} color="white" />
            </div>
            <span className="font-heading font-semibold text-lg md:text-xl text-foreground">
              APEX SALOON
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`font-body text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  isActivePath(item?.path) 
                    ? 'text-primary border-b-2 border-primary pb-1' :'text-foreground'
                }`}
              >
                {item?.label}
              </Link>
            ))}
          </div>

          {/* Desktop Book Now Button */}
          <div className="hidden md:block">
            <Button
              variant="default"
              size="default"
              onClick={handleBookingClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium"
            >
              <Link to="/appointment-booking-flow" className="text-inherit no-underline">
                Book Now
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBookingClick}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link to="/appointment-booking-flow" className="text-inherit no-underline">
                Book
              </Link>
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-foreground hover:text-primary transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
            </button>
          </div>
        </nav>
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-background/95 backdrop-blur-sm">
            <div className="flex flex-col pt-20 px-5">
              <div className="space-y-6">
                {menuItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-colors duration-200 ${
                      isActivePath(item?.path)
                        ? 'bg-primary/10 text-primary border-l-4 border-primary' :'text-foreground hover:bg-muted hover:text-primary'
                    }`}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span className="font-body text-lg font-medium">{item?.label}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  onClick={handleBookingClick}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium"
                >
                  <Link to="/appointment-booking-flow" className="text-inherit no-underline w-full">
                    Book Appointment
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavigationHeader;