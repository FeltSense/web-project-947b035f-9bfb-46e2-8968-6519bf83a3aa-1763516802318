'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Luxe Estate <span className="text-blue-600">Properties</span>
            </h1>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#properties"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              Properties
            </a>
            <a
              href="#buy"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              Buy
            </a>
            <a
              href="#sell"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              Sell
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
            >
              Contact
            </a>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg">
              Schedule Viewing
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a
                href="#properties"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                onClick={toggleMenu}
              >
                Properties
              </a>
              <a
                href="#buy"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                onClick={toggleMenu}
              >
                Buy
              </a>
              <a
                href="#sell"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                onClick={toggleMenu}
              >
                Sell
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                onClick={toggleMenu}
              >
                About
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                onClick={toggleMenu}
              >
                Contact
              </a>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md text-left">
                Schedule Viewing
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}