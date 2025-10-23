/**
 * Services Section Component
 * 
 * Displays the list of services offered by the practitioner
 */

import { PractitionerData, Service } from '@/types/practitioner';

interface ServicesProps {
  data: Pick<PractitionerData, 'services'>;
}

export default function Services({ data }: ServicesProps) {
  const { services } = data;

  if (!services || services.length === 0) return null;

  return (
    <section className="py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Services Offered
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Professional services tailored to your unique needs and goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service: Service, index: number) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 flex flex-col"
            >
              {/* Icon */}
              {service.icon && (
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl" role="img" aria-label="Service icon">
                    {service.icon}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                {service.description}
              </p>

              {/* Tags */}
              {service.tags && service.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1.5 bg-teal-50 text-teal-700 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA Button */}
              <div className="mt-auto pt-4 border-t border-stone-100">
                <a
                  href={`#contact?service=${encodeURIComponent(service.title)}`}
                  className="group flex items-center justify-between w-full text-sage-700 hover:text-sage-800 font-medium transition-all duration-300"
                  aria-label={`Book ${service.title} service`}
                >
                  <span className="text-sm">Book This Service</span>
                  <svg 
                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
