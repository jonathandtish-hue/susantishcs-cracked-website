# 🎨 Customization Guide

This guide covers advanced customization options for your practitioner website.

## 🎨 Design Customization

### Changing Color Schemes

The easiest way to customize colors is through your `practitioner.json`:

```json
{
  "theme": {
    "primaryColor": "#3B82F6",
    "secondaryColor": "#8B5CF6",
    "accentColor": "#06B6D4"
  }
}
```

For more control, edit Tailwind classes directly in components:

**Example**: Change button colors in `Hero.tsx`:
```tsx
// From:
<button className="bg-blue-600 hover:bg-blue-700">

// To:
<button className="bg-emerald-600 hover:bg-emerald-700">
```

### Custom Fonts

1. **Google Fonts** (recommended)

Edit `/src/app/layout.tsx`:

```tsx
import { Playfair_Display, Lato } from "next/font/google";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-sans",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
});
```

2. **Custom Fonts**

Place font files in `/public/fonts/` and add to `globals.css`:

```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/CustomFont.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
}
```

### Layout Modifications

#### Full-Width Sections

Change container width in any component:

```tsx
// From:
<div className="max-w-7xl mx-auto">

// To:
<div className="max-w-full">
```

#### Add Background Images

Add to any section:

```tsx
<section 
  className="py-16 bg-cover bg-center"
  style={{ backgroundImage: 'url(/background.jpg)' }}
>
  <div className="bg-white/90 backdrop-blur-sm">
    {/* Content */}
  </div>
</section>
```

#### Two-Column About Layout

Modify `About.tsx`:

```tsx
<div className="grid lg:grid-cols-2 gap-12">
  <div>{/* Left column */}</div>
  <div>{/* Right column */}</div>
</div>
```

## 🧩 Adding New Components

### Example: Testimonials Section

1. Create `/src/components/Testimonials.tsx`:

```tsx
import { PractitionerData } from '@/types/practitioner';

interface TestimonialsProps {
  data: Pick<PractitionerData, 'testimonials'>;
}

export default function Testimonials({ data }: TestimonialsProps) {
  const { testimonials } = data;
  
  if (!testimonials || testimonials.length === 0) return null;
  
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-serif text-center mb-12">
          Client Testimonials
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow">
              <p className="text-slate-600 italic mb-4">
                "{testimonial.text}"
              </p>
              <div className="font-medium text-slate-800">
                {testimonial.name}
              </div>
              {testimonial.role && (
                <div className="text-sm text-slate-500">
                  {testimonial.role}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

2. Add to `/src/app/page.tsx`:

```tsx
import Testimonials from '@/components/Testimonials';

// In your page component:
{practitionerData.testimonials && (
  <Testimonials data={practitionerData} />
)}
```

### Example: FAQ Section

1. Create `/src/components/FAQ.tsx`:

```tsx
'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-serif text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-lg">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-4 flex justify-between items-center"
              >
                <span className="font-medium">{faq.question}</span>
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

2. Add to `practitioner.json`:

```json
{
  "faqs": [
    {
      "question": "What can I expect in a first session?",
      "answer": "Your first session is an opportunity for us to get to know each other..."
    }
  ]
}
```

## 📱 Mobile Customization

### Adjust Mobile Layouts

Use Tailwind's responsive prefixes:

```tsx
// Stack on mobile, row on desktop
<div className="flex flex-col lg:flex-row gap-6">

// Different padding for mobile
<div className="px-4 sm:px-6 lg:px-8">

// Hide on mobile, show on desktop
<div className="hidden lg:block">
```

### Mobile Menu

Add a hamburger menu (requires client component):

```tsx
'use client';

import { useState } from 'react';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="lg:hidden">
      <button onClick={() => setIsOpen(!isOpen)}>
        Menu
      </button>
      {isOpen && (
        <div className="fixed inset-0 bg-white z-50">
          {/* Menu items */}
        </div>
      )}
    </div>
  );
}
```

## 🎭 Animation & Interactions

### Hover Effects

Add to any component:

```tsx
<div className="transition-transform hover:scale-105 duration-300">
  {/* Content */}
</div>
```

### Fade In on Scroll

Install framer-motion:

```bash
npm install framer-motion
```

Use in components:

```tsx
'use client';

import { motion } from 'framer-motion';

export default function AnimatedSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Content */}
    </motion.div>
  );
}
```

## 📋 Forms & Interactions

### Contact Form Backend

#### Option 1: Formspree

```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  {/* Form fields */}
</form>
```

#### Option 2: API Route

Create `/src/app/api/contact/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json();
  
  // Send email using SendGrid, etc.
  // ... email sending logic ...
  
  return NextResponse.json({ success: true });
}
```

Update Contact component:

```tsx
'use client';

async function handleSubmit(e: FormEvent) {
  e.preventDefault();
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  // Handle response
}
```

## 🔌 Third-Party Integrations

### Calendly Booking

Add to Contact section:

```tsx
<div className="calendly-inline-widget" 
     data-url="https://calendly.com/your-username"
     style={{ minWidth: '320px', height: '630px' }}>
</div>

<Script src="https://assets.calendly.com/assets/external/widget.js" />
```

### Google Maps

```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%"
  height="400"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
/>
```

### Social Media Feed

Install react-instagram-embed:

```bash
npm install react-instagram-embed
```

Use in component:

```tsx
import InstagramEmbed from 'react-instagram-embed';

<InstagramEmbed
  url="https://www.instagram.com/p/POST_ID/"
  maxWidth={320}
/>
```

## 🎯 SEO Customization

### Add JSON-LD Schema

Create `/src/components/Schema.tsx`:

```tsx
export default function Schema({ data }: { data: PractitionerData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": data.name,
    "description": data.bio,
    "telephone": data.contact.phone,
    "email": data.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": data.contact.address
    }
  };
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

Add to layout:

```tsx
<Schema data={practitionerData} />
```

### Sitemap

Create `/src/app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://yoursite.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
```

## 🎨 Advanced Styling

### Custom Tailwind Theme

Create `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          // ... more shades
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
};
```

### CSS Variables

Add to `globals.css`:

```css
:root {
  --color-primary: #3B82F6;
  --color-secondary: #8B5CF6;
  --spacing-section: 4rem;
}

.section-spacing {
  padding-top: var(--spacing-section);
  padding-bottom: var(--spacing-section);
}
```

## 📊 Analytics & Tracking

### Google Analytics

1. Add to `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

2. Create `/src/lib/gtag.ts`:

```typescript
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};
```

3. Add to layout.tsx:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
  strategy="afterInteractive"
/>
```

## 🌐 Multi-Language Support

1. Install next-intl:
```bash
npm install next-intl
```

2. Create language files in `/messages`:
```json
// en.json
{
  "hero": {
    "title": "Welcome"
  }
}
```

3. Configure in your components

---

**Need more help?** Check the main README or open an issue!

