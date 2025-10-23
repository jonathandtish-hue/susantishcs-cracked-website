/**
 * Navigation Component
 * 
 * Sticky header navigation with links to all main sections
 */

'use client';

import { useState } from 'react';
import { PractitionerData } from '@/types/practitioner';

interface NavigationProps {
  data: Pick<PractitionerData, 'name'>;
}

export default function Navigation({ data }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-sage-600 text-white px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
      >
        Skip to main content
      </a>

      {/* Navigation Bar */}
      <nav 
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo/Name */}
          <a 
            href="#" 
            className="text-xl md:text-2xl font-semibold text-sage-700 hover:text-sage-800 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {data.name}
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-8 text-sm font-medium text-stone-700">
            <li>
              <a 
                href="#about" 
                className="hover:text-sage-600 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#services" 
                className="hover:text-sage-600 transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a 
                href="#resources" 
                className="hover:text-sage-600 transition-colors"
              >
                Resources
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className="hover:text-sage-600 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-stone-700 p-2 hover:bg-stone-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Desktop CTA Button */}
          <a 
            href="#contact" 
            className="hidden md:block bg-sage-600 hover:bg-sage-700 text-white text-sm px-6 py-2.5 rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
          >
            Book Session
          </a>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40 bg-stone-900/50 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          
          {/* Menu Panel */}
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl md:hidden transform transition-transform">
            <div className="flex flex-col h-full">
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
                <span className="text-lg font-semibold text-stone-800">Menu</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-stone-700 p-2 hover:bg-stone-100 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Mobile Menu Links */}
              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="space-y-6">
                  <li>
                    <a 
                      href="#about" 
                      className="text-2xl font-medium text-stone-800 hover:text-sage-600 transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a 
                      href="#services" 
                      className="text-2xl font-medium text-stone-800 hover:text-sage-600 transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a 
                      href="#resources" 
                      className="text-2xl font-medium text-stone-800 hover:text-sage-600 transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Resources
                    </a>
                  </li>
                  <li>
                    <a 
                      href="#contact" 
                      className="text-2xl font-medium text-stone-800 hover:text-sage-600 transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Mobile Menu CTA */}
              <div className="p-6 border-t border-stone-200">
                <a 
                  href="#contact" 
                  className="block w-full bg-sage-600 hover:bg-sage-700 text-white text-center px-6 py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Your Session
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

