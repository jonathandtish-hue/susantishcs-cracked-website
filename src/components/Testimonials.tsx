/**
 * Testimonials Section Component
 * 
 * Displays client testimonials for social proof
 */

import { PractitionerData, Testimonial } from '@/types/practitioner';

interface TestimonialsProps {
  data: Pick<PractitionerData, 'testimonials'>;
}

export default function Testimonials({ data }: TestimonialsProps) {
  const { testimonials } = data;

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-20 lg:py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-stone-800 mb-4">
            What Clients Say
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Real experiences from people I&apos;ve had the privilege to work with
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial: Testimonial, index: number) => (
            <blockquote 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <svg 
                  className="w-10 h-10 text-emerald-600/20" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Testimonial Text */}
              <p className="text-stone-700 leading-relaxed mb-6 italic flex-grow">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author Info */}
              <footer className="text-sm border-t border-stone-100 pt-4">
                <div className="font-semibold text-stone-800">{testimonial.name}</div>
                {testimonial.role && (
                  <div className="text-stone-600 mt-1">{testimonial.role}</div>
                )}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <p className="text-sm text-stone-500 flex items-center justify-center gap-2">
            <svg 
              className="w-5 h-5 text-emerald-600" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path 
                fillRule="evenodd" 
                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                clipRule="evenodd" 
              />
            </svg>
            All testimonials are from real clients who have given permission to share their experiences
          </p>
        </div>
      </div>
    </section>
  );
}

