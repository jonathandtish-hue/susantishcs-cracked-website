/**
 * Footer Component
 * 
 * The footer section with links, contact info, and copyright
 */

import { PractitionerData } from '@/types/practitioner';

interface FooterProps {
  data: Pick<PractitionerData, 'name' | 'title' | 'contact' | 'socialMedia'>;
}

export default function Footer({ data }: FooterProps) {
  const { name, title, contact, socialMedia } = data;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-800 text-stone-200 py-12 lg:py-16" aria-label="Site footer">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-3 gap-10 lg:gap-16 mb-10">
          {/* Primary CTA Section - Larger */}
          <div className="md:col-span-2">
            <h4 className="text-lg md:text-xl font-semibold mb-4 text-stone-100">{name}</h4>
            <p className="text-base text-stone-300 mb-6 max-w-md leading-relaxed">{title}</p>
            <p className="text-sm text-stone-400 mb-6 max-w-lg leading-relaxed">
              Taking the first step is courageous. I&apos;m here to support your journey toward healing and growth.
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-stone-800"
            >
              Schedule Consultation
            </a>
          </div>

          {/* Secondary Info Column - Compact */}
          <div className="space-y-8">
            {/* Quick Links Navigation */}
            <nav aria-label="Footer navigation">
              <h4 className="text-sm font-medium mb-3 text-stone-100 tracking-wide uppercase">Quick Links</h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li>
                  <a href="#about" className="hover:text-emerald-300 transition-colors font-light">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-emerald-300 transition-colors font-light">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#resources" className="hover:text-emerald-300 transition-colors font-light">
                    Resources
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-emerald-300 transition-colors font-light">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

            {/* Contact Information */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-stone-100 tracking-wide uppercase">Contact</h4>
            <address className="not-italic">
              <ul className="space-y-2.5 text-sm text-stone-400 font-light">
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="hover:text-emerald-300 transition-colors">
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone}`} className="hover:text-emerald-300 transition-colors">
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.address && <li>{contact.address}</li>}
              </ul>
            </address>
            {socialMedia && socialMedia.length > 0 && (
              <nav aria-label="Social media" className="mt-4">
                <ul className="flex gap-4">
                  {socialMedia.map((social, index) => (
                    <li key={index}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-400 hover:text-emerald-300 transition-colors text-sm font-light"
                        aria-label={`Visit our ${social.platform} page`}
                      >
                        {social.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-stone-700 pt-8 text-center">
          <p className="text-sm text-stone-500 font-light">
            © {currentYear} {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
