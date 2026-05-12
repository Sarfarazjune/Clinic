
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/doctors', label: 'Doctors' },
    { path: '/team', label: 'Capabilities' },
    { path: '/diagnostics', label: 'Diagnostics' },
    { path: '/resources', label: 'Resources' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full flex flex-col z-50">
      {/* Top Banner with Clinic Image Background */}
      <div className="relative w-full bg-secondary text-secondary-foreground overflow-hidden hidden md:block">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://horizons-cdn.hostinger.com/029acc8b-a6f6-40a3-9899-8d4a7554a1cc/a8a098f809d530ff75ab334ee434204c.jpg" 
            alt="Clinic Interior"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
        </div>
        <div className="container relative z-10 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-primary-foreground/70" /> 8:00 AM to 9:30 PM</span>
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-primary-foreground/70" /> Ganeshguri, Guwahati</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="tel:9181911324" className="flex items-center hover:text-primary-foreground/80 transition-colors">
              <Phone className="w-4 h-4 mr-2 text-primary-foreground/70" /> 9181911324
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav 
        className={`sticky top-0 w-full transition-all duration-300 border-b ${
          scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-border' : 'bg-background border-border'
        }`}
      >
        <div className="container flex h-20 items-center justify-between">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Rajlakshi Allan Clinic logo"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium transition-colors relative rounded-md ${
                    isActive
                      ? 'text-primary bg-accent/50'
                      : 'text-foreground/80 hover:text-primary hover:bg-accent/30'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="ml-4 pl-4 border-l border-border">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md font-medium rounded-full px-6">
                <Link to="/contact">Book Appointment</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center space-x-4">
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
              <Link to="/contact">Book</Link>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground hover:bg-muted">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l-border w-[300px] sm:w-[350px] pt-12">
                <SheetHeader className="text-left mb-4">
                  <SheetTitle className="text-xl font-bold text-secondary">Rajlakshi Allan Clinic</SheetTitle>
                  <SheetDescription className="text-sm text-muted-foreground">Open the mobile navigation panel to explore services and contact options.</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                        isActive(link.path)
                          ? 'bg-accent text-primary'
                          : 'text-foreground/80 hover:bg-muted hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-6 mt-4 border-t border-border">
                    <a href="tel:9181911324" className="flex items-center space-x-3 px-4 py-3 text-sm font-medium text-foreground hover:text-primary transition-colors">
                      <Phone className="h-5 w-5 text-primary" />
                      <span>9181911324</span>
                    </a>
                    <Button asChild className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-lg h-12">
                      <Link to="/contact" onClick={() => setIsOpen(false)}>Book Appointment</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Header;
