/**
 * About Section Component
 * 
 * Displays practitioner biography, credentials, and experience
 */

import Image from 'next/image';
import { PractitionerData } from '@/types/practitioner';

interface AboutProps {
  data: Pick<PractitionerData, 'name' | 'bio' | 'longBio' | 'approach' | 'yearsExperience' | 'profileImage' | 'specialties'>;
}

export default function About({ data }: AboutProps) {
  const { name, bio, longBio, approach, yearsExperience, profileImage, specialties } = data;
  
  // Only show profile image if it's not a placeholder
  const hasValidImage = profileImage && !profileImage.includes('{{');

  return (
    <section className="py-20 lg:py-24 bg-gradient-to-br from-stone-50 via-white to-emerald-50/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-4 tracking-tight">
            About {name}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Image Column */}
          {hasValidImage && (
            <div className="order-2 lg:order-1">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src={profileImage!}
                    alt={`${name} - Professional Photo`}
                    width={500}
                    height={625}
                    className="object-cover w-full h-full"
                    loading="lazy"
                    quality={85}
                  />
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-emerald-200/40 to-teal-200/40 rounded-3xl -z-10"></div>
              </div>
            </div>
          )}

          {/* Content Column */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Bio Text */}
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
                {bio}
              </p>
              {longBio && (
                <p className="text-lg text-gray-600 leading-relaxed font-light">
                  {longBio}
                </p>
              )}
              {approach && (
                <p className="text-lg text-gray-600 leading-relaxed font-light italic border-l-4 border-emerald-400 pl-6 py-2">
                  {approach}
                </p>
              )}
            </div>

            {/* Specialties */}
            {specialties && specialties.length > 0 && (
              <div className="pt-8">
                <h3 className="text-2xl md:text-3xl font-normal text-gray-800 mb-5 tracking-wide">
                  Areas of Focus
                </h3>
                <div className="flex flex-wrap gap-3">
                  {specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-5 py-2.5 bg-white text-emerald-700 rounded-full text-sm font-medium border border-emerald-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Experience Stats */}
            {yearsExperience && (
              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-stone-100">
                  <div className="text-4xl md:text-5xl font-light text-emerald-600 mb-2">
                    {yearsExperience}+
                  </div>
                  <div className="text-sm text-gray-600 font-medium uppercase tracking-wider">
                    Years Experience
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-stone-100">
                  <div className="text-4xl md:text-5xl font-light text-teal-600 mb-2">
                    ✓
                  </div>
                  <div className="text-sm text-gray-600 font-medium uppercase tracking-wider">
                    Licensed Professional
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
