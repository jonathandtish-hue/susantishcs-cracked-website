/**
 * Hero Section Component
 * 
 * The main landing section of the website featuring practitioner name,
 * title, and call-to-action buttons.
 */

import Image from 'next/image';
import { PractitionerData } from '@/types/practitioner';

interface HeroProps {
  data: Pick<PractitionerData, 'name' | 'title' | 'tagline' | 'logoImage'>;
}

export default function Hero({ data }: HeroProps) {
  const { name, title, tagline, logoImage } = data;

  // Only show logo if it's not a placeholder
  const hasValidLogo = logoImage && !logoImage.includes('{{');

  return (
    <section className="relative bg-gradient-to-br from-sage-50 via-white to-sand-50 py-20 lg:py-32 overflow-hidden">
      {/* Optional decorative background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(85,136,85,0.04),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(149,138,120,0.03),transparent_50%)]"></div>
      
      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          {hasValidLogo && (
            <div className="mb-10">
              <Image
                src={logoImage}
                alt={`${name} Logo`}
                width={180}
                height={90}
                className="mx-auto drop-shadow-sm opacity-90"
                priority
                loading="eager"
                quality={90}
              />
            </div>
          )}
          
          <h1 className="text-4xl md:text-5xl font-semibold text-stone-800 mb-6 leading-tight">
            {title}
          </h1>
          
          {tagline && (
            <p className="text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto mb-10">
              {tagline}
            </p>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary CTA - more prominent */}
            <a 
              href="#contact" 
              className="w-full sm:w-auto bg-sage-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-sage-700 transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
            >
              Book Your Free Consultation
            </a>
            
            {/* Secondary CTA - less prominent */}
            <a 
              href="#about" 
              className="w-full sm:w-auto text-sage-700 px-8 py-4 rounded-lg font-medium hover:bg-sage-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:ring-offset-2 underline underline-offset-4"
            >
              Learn About My Approach
            </a>
          </div>

          {/* Add urgency/social proof below */}
          <p className="mt-8 text-sm text-stone-600 flex items-center justify-center gap-2">
            <svg className="w-5 h-5 text-sage-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            New clients welcomed • Evening &amp; weekend appointments available
          </p>
        </div>
      </div>
    </section>
  );
}

