# 🌟 Practitioner Website Template

A modern, **fully generic** Next.js template designed for therapists, counselors, coaches, yoga instructors, and wellness practitioners. Built with Next.js 15, TypeScript, and Tailwind CSS.

**✅ Completely Sanitized** - No personal data, names, or contact information included. Ready to be populated with your own data or via scraping/API integration.

## ✨ Features

- **🎨 Modern Design**: Clean, professional design with soft, calming colors ([Design System →](DESIGN-SYSTEM.md))
- **📱 Fully Responsive**: Optimized for all devices and screen sizes
- **⚡ Fast Performance**: Built on Next.js 15 with Turbopack
- **🔧 Easy Customization**: Simple JSON configuration - no coding required
- **📬 Functional Contact Form**: Full validation, loading states, and error handling ([Setup Guide →](FORM-SETUP.md))
- **♿ Accessible**: WCAG compliant with semantic HTML
- **🔍 SEO Optimized**: Built-in metadata and Open Graph support
- **📊 TypeScript**: Type-safe development with full TypeScript support
- **🎯 Component-Based**: Modular, reusable React components

## 🔒 Privacy & Data Security

This template is **100% sanitized and generic**:

- ✅ No real names, contact information, or personal data
- ✅ All data fields use `{{placeholder}}` syntax
- ✅ Ready for manual data entry, API integration, or web scraping
- ✅ Example files are also fully anonymized

**What this means for you:**
- Safe to use without worrying about privacy leaks
- Easy to populate with your own data or client data
- Perfect for agencies building multiple practitioner sites
- Compatible with automated data population workflows

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download this repository**

```bash
git clone <your-repo-url>
cd practitioner-website-template
```

2. **Install dependencies**

```bash
npm install
```

3. **Customize your data**

Edit `/data/practitioner.json` and replace all `{{placeholder}}` values with your actual information:

```json
{
  "name": "{{name}}",           // Replace with: "Dr. Jane Smith"
  "title": "{{title}}",         // Replace with: "Licensed Clinical Psychologist"
  "bio": "{{bio}}",            // Replace with: "Your biography..."
  "contactEmail": "{{contactEmail}}", // Replace with: "contact@example.com"
  ...
}
```

**Note:** All data fields use `{{placeholder}}` syntax. Replace these with your actual content.

4. **Add your images**

Place your images in the `/public` folder:
- `profile.jpg` - Your professional headshot
- `logo.png` - Your practice logo

5. **Configure the contact form** (Optional but recommended)

The template includes a fully functional contact form with validation. To enable it:

**⚡ Quick Setup (Automated):**
```bash
./scripts/setup-formspree.sh
```
The script will guide you through the entire Formspree setup in under 60 seconds!

**Or Manual Setup:**
```bash
# Create environment file
cp .env.local.example .env.local
# Then add: NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

📖 **[Complete Form Setup Guide →](FORM-SETUP.md)** - Automated script, manual steps, custom APIs, and more.

6. **Run the development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your website!

## 📁 Project Structure

```
practitioner-website-template/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main page component
│   │   ├── layout.tsx         # Root layout with metadata
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── Hero.tsx           # Hero section
│   │   ├── About.tsx          # About section
│   │   ├── Services.tsx       # Services section
│   │   ├── Contact.tsx        # Contact section
│   │   ├── Resources.tsx      # Resources section
│   │   ├── QuoteSection.tsx   # Quote display
│   │   └── Footer.tsx         # Footer
│   ├── lib/
│   │   └── getPractitionerData.ts  # Data loader
│   └── types/
│       └── practitioner.ts    # TypeScript interfaces
├── data/
│   ├── practitioner.json      # YOUR DATA FILE (customize this!)
│   └── examples/              # Example configurations
│       ├── yoga-instructor.json
│       └── life-coach.json
├── scripts/
│   ├── scrapeData.js          # Web scraping stub
│   └── formatData.js          # Data formatting utility
├── public/                    # Static assets (images, etc.)
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 🎨 Customization Guide

### Understanding Placeholders

This template uses `{{placeholder}}` syntax for all data fields. You have two options:

1. **Manual Replacement**: Replace placeholders directly in the JSON file
2. **Script/API Integration**: Use the placeholder format with a templating engine or data population script

### 1. Basic Information

Edit `/data/practitioner.json` and replace placeholders:

```json
{
  "name": "{{name}}",              // Your full name
  "title": "{{title}}",            // Your professional title
  "tagline": "{{tagline}}",        // Your tagline or motto
  "bio": "{{bio}}",                // Short biography
  "yearsExperience": 10            // Number (no quotes)
}
```

### 2. Services

Replace service placeholders with your offerings:

```json
{
  "services": [
    {
      "title": "{{service1Title}}",         // e.g., "Individual Therapy"
      "description": "{{service1Description}}", // e.g., "One-on-one sessions..."
      "tags": ["{{service1Tag1}}", "{{service1Tag2}}"], // e.g., ["Adults", "Adolescents"]
      "icon": "{{service1Icon}}"            // e.g., "🙏"
    }
  ]
}
```

### 3. Contact Information

Replace contact placeholders:

```json
{
  "contact": {
    "email": "{{contactEmail}}",      // Your email address
    "phone": "{{contactPhone}}",      // Your phone number
    "address": "{{contactAddress}}",  // Your physical address
    "website": "{{websiteURL}}"       // Your website URL
  }
}
```

### 4. Theme Colors

Replace color placeholders with hex codes:

```json
{
  "theme": {
    "primaryColor": "{{primaryColor}}",     // e.g., "#3B82F6" (blue)
    "secondaryColor": "{{secondaryColor}}", // e.g., "#8B5CF6" (purple)
    "accentColor": "{{accentColor}}"        // e.g., "#06B6D4" (cyan)
  }
}
```

### 5. SEO Metadata

Replace SEO placeholders for better search visibility:

```json
{
  "seo": {
    "title": "{{seoTitle}}",           // e.g., "Professional Therapy | Your Name"
    "description": "{{seoDescription}}", // Your meta description
    "keywords": ["{{keyword1}}", "{{keyword2}}"] // Relevant keywords
  }
}
```

## 🔧 Advanced Configuration

### Using External Data Source

You can fetch practitioner data from an API instead of the local JSON file:

1. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

2. Configure your data source:

```env
DATA_SOURCE=api
PRACTITIONER_API_URL=https://api.yourservice.com/practitioner
```

3. The app will automatically fetch from your API endpoint

### Adding New Sections

To add a new section:

1. Create a component in `/src/components/YourSection.tsx`
2. Import and use it in `/src/app/page.tsx`:

```tsx
import YourSection from '@/components/YourSection';

export default async function Home() {
  // ...
  return (
    <div>
      {/* ... other sections ... */}
      <YourSection data={practitionerData} />
    </div>
  );
}
```

## 📊 Data Population Options

### Option 1: Manual Entry

Simply edit `/data/practitioner.json` and replace all `{{placeholder}}` values with your actual content.

### Option 2: Data Scraping (Optional)

The template includes stub scripts for scraping existing practitioner websites:

**Setup:**

```bash
npm install cheerio axios puppeteer
```

**Usage:**

1. **Scrape a website**:

```bash
node scripts/scrapeData.js https://example-website.com
```

2. **Format the scraped data** to replace placeholders:

```bash
node scripts/formatData.js ./data/scraped-data.json ./data/practitioner.json
```

**Note**: These are stub files. You'll need to customize the selectors and logic for your specific use case.

### Option 3: Template Engine Integration

Use a templating engine (Handlebars, Mustache, etc.) to programmatically replace placeholders:

```javascript
const template = require('./data/practitioner.json');
const data = fetchFromYourAPI();

// Replace {{name}} with actual name, etc.
const populated = replaceTemplateVariables(template, data);
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository at [vercel.com](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

### Deploy to any Node.js host

```bash
npm run build
npm start
```

## 📝 Example Configurations

Check out `/data/examples/` for reference templates:

- **Yoga Instructor**: `/data/examples/yoga-instructor.json`
- **Life Coach**: `/data/examples/life-coach.json`

**Note:** These examples also use `{{placeholder}}` syntax and are fully sanitized. They serve as structural references, not pre-filled data.

To use an example as your starting point:

```bash
cp data/examples/yoga-instructor.json data/practitioner.json
# Then replace all {{placeholders}} with your actual data
```

## 🎯 Component Props

### Hero Component

```tsx
<Hero data={{
  name: string;
  title: string;
  tagline?: string;
  logoImage?: string;
}} />
```

### About Component

```tsx
<About data={{
  name: string;
  bio: string;
  longBio?: string;
  approach?: string;
  yearsExperience?: number;
  profileImage?: string;
  specialties?: string[];
}} />
```

### Services Component

```tsx
<Services data={{
  services: Array<{
    title: string;
    description: string;
    tags?: string[];
    icon?: string;
  }>;
}} />
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run scrape` - Run scraping script (customize first)
- `npm run format` - Run data formatter

## 📖 TypeScript Types

All data types are defined in `/src/types/practitioner.ts`. Key interfaces:

- `PractitionerData` - Main data structure
- `Service` - Service definition
- `ContactInfo` - Contact details
- `Testimonial` - Client testimonial
- `ResourceLink` - External resource

## 🎨 Styling

This template uses Tailwind CSS v4. Key color palette:

- **Blue**: Primary actions and links
- **Purple**: Secondary actions and accents
- **Slate**: Text and backgrounds
- **Green/Cyan**: Success states

Customize in `/src/app/globals.css` and `/data/practitioner.json` theme section.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This template is free to use for personal and commercial projects.

## 🆘 Support

Need help? Check these resources:

- **[Implementation Test Report](TEST-REPORT.md)** - ✅ Verified working features & quality assurance
- **[UX Audit Report](UX-AUDIT.md)** - Comprehensive usability & accessibility review with actionable fixes
- **[Design System Guide](DESIGN-SYSTEM.md)** - Complete brand & typography system
- **[Color Palette Guide](COLOR-PALETTE.md)** - Therapeutic color system with usage examples
- **[Form Setup Guide](FORM-SETUP.md)** - Contact form configuration & Formspree integration
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🔄 Updating

To get the latest updates:

```bash
git pull origin main
npm install
```

## 💡 Tips

1. **Images**: Use optimized images (WebP format recommended)
2. **Performance**: Keep your bio and descriptions concise
3. **SEO**: Update meta tags in `/data/practitioner.json`
4. **Testing**: Test on multiple devices before deploying
5. **Backup**: Keep a backup of your `practitioner.json` file

## 🎉 What's Next?

- Add a booking/scheduling integration (Calendly, Acuity)
- Set up a contact form backend
- Add Google Analytics
- Create a blog section
- Add multi-language support

---

**Built with ❤️ for practitioners helping others**

Need a custom feature? Consider hiring a developer or exploring Next.js plugins!

