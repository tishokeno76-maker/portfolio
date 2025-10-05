import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'What we do', href: '#what-we-do' },
    { name: 'Other Service', href: '#other-service' },
    { name: 'Our Partners', href: '#partners' },
  ];

  return (
    <header
      className="absolute top-0 left-0 right-0 z-50 bg-transparent"
      style={{ background: 'transparent', color: 'white' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-semibold text-lg transition-colors duration-300"
                style={{ color: 'white' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'steelblue')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <a
              href="#contact"
              className="px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              style={{
                backgroundColor: 'steelblue',
                color: 'white'
              }}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="h-8 w-8" style={{ color: 'white' }} />
            ) : (
              <Menu className="h-8 w-8" style={{ color: 'white' }} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className="md:hidden rounded-lg mt-2 py-4"
            style={{ backgroundColor: 'mintcream', color: 'darkslategray' }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 text-lg font-medium transition-colors duration-300"
                style={{ color: 'darkslategray' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'steelblue')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'darkslategray')}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 py-3">
              <a
                href="#contact"
                className="block w-full text-center px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300"
                style={{ backgroundColor: 'steelblue', color: 'white' }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
