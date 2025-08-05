import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Cloud, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Workflows', href: '/workflows' },
    { name: 'Resources', href: '/resources' },
    { name: 'Monitoring', href: '/monitoring' },
    { name: 'AI Assistant', href: '/ai-assistant' },
    { name: 'Pricing', href: '/pricing' },
  ];

  return (
    <header className="glass-enhanced border-b border-white/20 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <div className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="flex items-center space-x-3 focus-ring rounded-lg p-2 -m-2 transition-all duration-200 hover:bg-white/10"
              aria-label="CloudBuddy Home"
            >
              <Cloud className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">CloudBuddy</span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-1" role="navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus-ring ${
                  location.pathname === item.href
                    ? 'text-blue-400 bg-blue-400/20 border border-blue-400/30'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                aria-current={location.pathname === item.href ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:block">
              <ConnectButton />
            </div>
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors focus-ring"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile menu */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden border-t border-white/20 bg-black/20 backdrop-blur-xl"
            id="mobile-menu"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 focus-ring ${
                    location.pathname === item.href
                      ? 'text-blue-400 bg-blue-400/20 border border-blue-400/30'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={location.pathname === item.href ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Connect Button */}
              <div className="pt-4 border-t border-white/10 sm:hidden">
                <ConnectButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
