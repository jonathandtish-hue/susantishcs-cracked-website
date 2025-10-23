import { getPractitionerData } from '@/lib/getPractitionerData';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import QuoteSection from '@/components/QuoteSection';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Resources from '@/components/Resources';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default async function Home() {
  const practitionerData = await getPractitionerData();

  return (
    <div className="min-h-screen bg-white" suppressHydrationWarning>
      {/* Navigation Header */}
      <Navigation data={practitionerData} />

      {/* Main Content */}
      <main id="main-content">
        {/* Hero Section */}
        <section aria-label="Hero">
          <Hero data={practitionerData} />
        </section>

        {/* Inspirational Quote Section */}
        {practitionerData.quote && (
          <section aria-label="Inspirational Quote">
            <QuoteSection data={practitionerData} />
          </section>
        )}

        {/* About Section */}
        <section id="about" aria-label="About">
          <About data={practitionerData} />
        </section>

        {/* Services Section */}
        <section id="services" aria-label="Services">
          <Services data={practitionerData} />
        </section>

        {/* Testimonials Section */}
        {practitionerData.testimonials && practitionerData.testimonials.length > 0 && (
          <section id="testimonials" aria-label="Testimonials">
            <Testimonials data={practitionerData} />
          </section>
        )}

        {/* Resources Section */}
        {(practitionerData.resources || practitionerData.audioResources) && (
          <section id="resources" aria-label="Resources">
            <Resources data={practitionerData} />
          </section>
        )}

        {/* Contact Section */}
        <section id="contact" aria-label="Contact">
          <Contact data={practitionerData} />
        </section>
      </main>

      {/* Footer */}
      <Footer data={practitionerData} />
    </div>
  );
}

