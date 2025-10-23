# 📋 Complete Setup Guide

This guide will walk you through setting up your practitioner website from scratch.

## 🎯 Step-by-Step Setup

### Step 1: Initial Setup (5 minutes)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd practitioner-website-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000 - you should see the template with placeholder data.

### Step 2: Add Your Information (15 minutes)

**Important:** This template uses `{{placeholder}}` syntax for all data fields to ensure complete privacy and sanitization.

1. **Open `/data/practitioner.json`**

2. **Replace all `{{placeholders}}` with your actual information:**
   - `{{name}}` → "Your actual name"
   - `{{title}}` → "Your professional title"
   - `{{tagline}}` → "Your tagline"
   - `{{bio}}` → "Your biography"

3. **Add your services**
   - Replace `{{service1Title}}`, `{{service2Title}}`, etc. with actual service names
   - Replace `{{service1Description}}` with 2-3 sentence descriptions
   - Replace tag placeholders with relevant tags

4. **Update contact information**
   - `{{contactEmail}}` → "your@email.com"
   - `{{contactPhone}}` → "(555) 123-4567"
   - `{{contactAddress}}` → "Your address or 'Virtual sessions available'"`

### Step 3: Add Your Images (10 minutes)

1. **Prepare your images**
   - Profile photo: 600x600px minimum (square ratio)
   - Logo: 400x200px recommended (transparent PNG)
   - Format: JPG for photos, PNG for logos

2. **Add to `/public` folder**
   ```
   /public/
     profile.jpg    ← Your professional photo
     logo.png       ← Your practice logo
   ```

3. **Update image references in practitioner.json**
   
   Replace placeholders with actual image paths:
   ```json
   {
     "profileImage": "{{profileImage}}",  // Replace with: "/profile.jpg"
     "logoImage": "{{logoImage}}"         // Replace with: "/logo.png"
   }
   ```

### Step 4: Customize Colors (5 minutes)

Replace color placeholders with hex codes that match your brand:

```json
{
  "theme": {
    "primaryColor": "{{primaryColor}}",    // Replace with: "#3B82F6" (Main buttons and links)
    "secondaryColor": "{{secondaryColor}}", // Replace with: "#8B5CF6" (Secondary elements)
    "accentColor": "{{accentColor}}"        // Replace with: "#06B6D4" (Highlights)
  }
}
```

**Color tools**:
- [Coolors.co](https://coolors.co) - Color palette generator
- [Adobe Color](https://color.adobe.com) - Color wheel

### Step 5: SEO Setup (10 minutes)

1. **Update SEO metadata**
   
   Replace placeholders with your actual SEO content:
   ```json
   {
     "seo": {
       "title": "{{seoTitle}}",           // Replace with: "Your Name - Professional Title | City, State"
       "description": "{{seoDescription}}", // Replace with: "Professional [service] in [location]..."
       "keywords": ["{{keyword1}}", "{{keyword2}}"] // Replace with: ["your specialty", "your city"]
     }
   }
   ```

2. **Best practices**:
   - Title: 50-60 characters
   - Description: 150-160 characters
   - Keywords: 5-10 relevant terms

### Step 6: Add Resources (Optional, 15 minutes)

If you have articles, podcasts, or resources:

```json
{
  "resources": [
    {
      "title": "Article Title",
      "url": "https://...",
      "description": "Brief description",
      "category": "Category"
    }
  ],
  "audioResources": [
    {
      "title": "Podcast Episode",
      "url": "https://path-to-audio.mp3",
      "description": "Episode description"
    }
  ]
}
```

### Step 7: Test Your Site (10 minutes)

1. **Run locally**
   ```bash
   npm run dev
   ```

2. **Check all sections**
   - ✅ Hero displays your name and title
   - ✅ About section shows your photo and bio
   - ✅ Services are listed correctly
   - ✅ Contact information is accurate
   - ✅ All links work

3. **Test on mobile**
   - Open Chrome DevTools (F12)
   - Click "Toggle Device Toolbar"
   - Test different screen sizes

### Step 8: Deploy (15 minutes)

#### Option A: Vercel (Easiest)

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

Done! Your site will be live at `your-project.vercel.app`

#### Option B: Netlify

1. Push to GitHub (same as above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repo
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

### Step 9: Custom Domain (Optional, 20 minutes)

1. **Purchase a domain** (if you don't have one)
   - Namecheap, Google Domains, or GoDaddy
   - Recommended format: `yourname.com` or `yournamecoaching.com`

2. **Connect to Vercel/Netlify**
   - In your hosting dashboard, go to "Domains"
   - Click "Add custom domain"
   - Follow the DNS configuration instructions

3. **Wait for DNS propagation** (can take up to 48 hours)

### Step 10: Analytics (Optional, 10 minutes)

**Google Analytics**:

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get your tracking ID (G-XXXXXXXXXX)
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
4. Add tracking code to `/src/app/layout.tsx`

## 🎨 Design Customization

### Change Fonts

Edit `/src/app/layout.tsx`:

```tsx
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"] });
```

### Adjust Section Order

Edit `/src/app/page.tsx` - rearrange the components:

```tsx
return (
  <div>
    <Hero />
    <Services />    {/* Moved up */}
    <About />
    <Contact />
  </div>
);
```

### Add Social Media Icons

Install react-icons:
```bash
npm install react-icons
```

Add to Footer component:
```tsx
import { FaLinkedIn, FaFacebook } from 'react-icons/fa';
```

## 🔧 Troubleshooting

### Issue: Images not showing

**Solution**: 
- Ensure images are in `/public` folder
- Check file names match exactly (case-sensitive)
- Try accessing directly: `http://localhost:3000/profile.jpg`

### Issue: Build fails

**Solution**:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: TypeScript errors

**Solution**:
- Check that all required fields in `practitioner.json` are filled
- Validate JSON syntax at [jsonlint.com](https://jsonlint.com)

### Issue: Styles not updating

**Solution**:
```bash
# Stop the dev server (Ctrl+C)
rm -rf .next
npm run dev
```

## 📊 Content Writing Tips

### Writing Your Bio

**Good bio structure**:
1. Opening: Who you are and what you do
2. Middle: Your approach and specialties
3. End: What makes you unique

**Example**:
> I'm a certified yoga instructor with 12 years of experience. I specialize in vinyasa flow and restorative practices, helping students build strength while finding inner peace. My classes are designed for all levels, creating a welcoming space where everyone can explore their practice without judgment.

### Writing Service Descriptions

**Template**:
> [Service name] offers [what it provides]. [How it works]. [Who it's for]. [Expected outcome].

**Example**:
> Individual therapy offers one-on-one counseling tailored to your unique needs. We'll work together through evidence-based techniques to address your specific challenges. This service is ideal for adults dealing with anxiety, depression, or life transitions. You'll develop practical tools for lasting change.

## 🎯 Next Steps After Launch

1. **Week 1**: Monitor analytics and fix any issues
2. **Week 2**: Gather feedback from colleagues
3. **Month 1**: Add testimonials from clients
4. **Month 2**: Create a blog or resources section
5. **Month 3**: Implement online booking

## 📞 Getting Help

- **Technical Issues**: Open an issue on GitHub
- **Design Questions**: Check Tailwind CSS docs
- **Content Help**: Hire a copywriter or marketing consultant

---

**Estimated Total Setup Time**: 1-2 hours

**Ready to launch?** You've got this! 🚀

