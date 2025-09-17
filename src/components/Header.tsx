import React, { useState } from 'react';
import { Wrench, Menu, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../App';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setCurrentView } = useAuth();

  const navigationItems = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Technicians', href: '#technicians' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="luxury-card border-0 border-b luxury-border sticky top-0 z-50 backdrop-blur-md"
            style={{ 
              background: 'rgba(255, 255, 255, 0.95)',
              borderBottom: '1px solid rgba(148, 163, 184, 0.2)'
            }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative p-3 rounded-2xl luxury-gradient glow-primary">
              <Wrench className="h-7 w-7 text-white" />
              <div className="absolute -top-1 -right-1">
                <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold gradient-text">Fixigo</span>
              <span className="text-xs text-muted-foreground -mt-1">Premium Repair Service</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-foreground hover:text-primary font-medium transition-all duration-300 
                         hover:scale-105 group py-2"
              >
                {item.name}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-primary to-accent 
                               scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('login')}
              className="hover:bg-primary-light/20 hover:text-primary font-medium"
            >
              Login
            </Button>
            <Button
              onClick={() => setCurrentView('signup')}
              className="luxury-gradient text-white hover:scale-105 transition-all duration-300 
                       glow-primary font-medium px-6 py-2.5 rounded-xl"
            >
              Sign Up
            </Button>
            
            {/* Dashboard Quick Access */}
            <div className="border-l luxury-border pl-4 ml-4 space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentView('user-dashboard')}
                className="luxury-border hover:bg-primary-light/10 hover:border-primary/30 transition-all duration-300"
              >
                User
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentView('technician-dashboard')}
                className="luxury-border hover:bg-primary-light/10 hover:border-primary/30 transition-all duration-300"
              >
                Tech
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentView('admin-dashboard')}
                className="luxury-border hover:bg-primary-light/10 hover:border-primary/30 transition-all duration-300"
              >
                Admin
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 rounded-xl luxury-glass luxury-border hover:bg-primary-light/10 
                     transition-all duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t luxury-border animate-fade-in">
            <nav className="flex flex-col space-y-6">
              {navigationItems.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-primary font-medium transition-all duration-300 
                           hover:translate-x-2 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-6 border-t luxury-border flex flex-col space-y-3">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setCurrentView('login');
                    setIsMenuOpen(false);
                  }}
                  className="justify-start hover:bg-primary-light/20 hover:text-primary"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    setCurrentView('signup');
                    setIsMenuOpen(false);
                  }}
                  className="luxury-gradient text-white glow-primary"
                >
                  Sign Up
                </Button>
                
                {/* Mobile Dashboard Quick Access */}
                <div className="pt-3 border-t luxury-border">
                  <p className="text-xs text-muted-foreground mb-3 font-medium">Quick Access:</p>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentView('user-dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start luxury-border hover:bg-primary-light/10"
                    >
                      User Dashboard
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentView('technician-dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start luxury-border hover:bg-primary-light/10"
                    >
                      Tech Dashboard
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentView('admin-dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start luxury-border hover:bg-primary-light/10"
                    >
                      Admin Dashboard
                    </Button>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}