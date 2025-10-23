/**
 * Quote Section Component
 * 
 * Displays an inspirational quote from the practitioner
 */

import { PractitionerData } from '@/types/practitioner';

interface QuoteSectionProps {
  data: Pick<PractitionerData, 'quote' | 'quoteAuthor'>;
}

export default function QuoteSection({ data }: QuoteSectionProps) {
  const { quote, quoteAuthor } = data;

  if (!quote) return null;

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-emerald-50 via-teal-50/40 to-stone-50">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
        <blockquote className="text-2xl md:text-3xl font-light text-stone-700 italic leading-relaxed">
          "{quote}"
        </blockquote>
        {quoteAuthor && (
          <p className="mt-6 text-emerald-800 font-normal tracking-wide">— {quoteAuthor}</p>
        )}
      </div>
    </section>
  );
}
