# 📜 Utility Scripts

This directory contains helpful scripts to automate common tasks for your practitioner website.

---

## 📬 Setup Scripts

### `setup-formspree.sh`

**Automated Formspree configuration for the contact form**

Quickly set up your contact form with Formspree in under 60 seconds. This interactive script will:

- ✅ Guide you through creating a Formspree account (if needed)
- ✅ Prompt you for your Formspree Form ID
- ✅ Automatically create or update your `.env.local` file
- ✅ Provide testing instructions and next steps

**Usage:**
```bash
./scripts/setup-formspree.sh
```

**What you'll need:**
- A Formspree account (free tier available at [formspree.io](https://formspree.io))
- Your Formspree Form ID (e.g., `xyzabc12`)

**Example:**
```bash
$ ./scripts/setup-formspree.sh

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  📬 Formspree Contact Form Setup
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 Step 2: Enter Your Form ID

Enter your Formspree Form ID: xyzabc12

✅ Setup Complete!

Your Formspree endpoint has been configured:
  https://formspree.io/f/xyzabc12

📌 Next Steps:

1. Restart your development server:
   npm run dev
   
2. Test your contact form at http://localhost:3000
```

---

## 🔧 Data Management Scripts

### `scrapeData.js`

**Comprehensive web scraping utility for practitioner websites**

Automatically extract practitioner data from existing websites with intelligent fallback selectors, image downloading, and ethical scraping practices.

**Status:** ✅ Fully Implemented

**Features:**
- ✅ Smart fallback selectors for various site structures
- ✅ Extracts all practitioner data (bio, services, contact, etc.)
- ✅ Downloads and optimizes images automatically
- ✅ Respects robots.txt and implements rate limiting
- ✅ Supports both static and JavaScript-heavy sites (Puppeteer)
- ✅ Data quality scoring and validation
- ✅ Retry logic with exponential backoff

**Usage:**
```bash
npm run scrape <website-url> [options]

# Or directly:
node scripts/scrapeData.js <website-url> [options]
```

**Options:**
- `--puppeteer` - Use Puppeteer for JavaScript-heavy sites (SPAs, React, Vue, etc.)
- `--no-images` - Skip image downloading (faster, but no images)
- `--no-robots` - Don't check robots.txt (use responsibly)
- `--quiet` - Minimal console output

**Examples:**
```bash
# Basic scrape
npm run scrape https://example-therapist.com

# For JavaScript-heavy site
npm run scrape https://modern-spa-site.com -- --puppeteer

# Quick scrape without images
npm run scrape https://site.com -- --no-images
```

**What it scrapes:**
| Category | Data Points |
|----------|-------------|
| **Identity** | Name, title, tagline |
| **About** | Bio, long bio, years of experience |
| **Professional** | Specialties, credentials, approach |
| **Services** | Service names, descriptions, tags |
| **Contact** | Email, phone, address, website |
| **Social** | Facebook, Instagram, Twitter, LinkedIn, etc. |
| **Content** | Quotes, testimonials, resources |
| **Media** | Profile image, logo (auto-downloaded) |
| **SEO** | Title, description, keywords |
| **Theme** | Primary/secondary/accent colors |

**Output:**
- Scraped data saved to: `/data/scraped-data.json`
- Images saved to: `/public/images/[practitioner-name]/`

---

### `formatData.js`

**Format and validate practitioner data**

Takes scraped or raw data and formats it to match the `practitioner.json` template structure with proper validation and normalization.

**Status:** ✅ Fully Implemented

**Features:**
- ✅ Text cleaning and normalization
- ✅ Email validation (regex)
- ✅ URL validation
- ✅ Array filtering (removes empty values)
- ✅ Phone number formatting
- ✅ Data validation with required field checking

**Usage:**
```bash
npm run format [input-file] [output-file]

# Or directly:
node scripts/formatData.js [input-file] [output-file]
```

**Defaults:**
- Input: `./data/scraped-data.json`
- Output: `./data/practitioner.json`

**Examples:**
```bash
# Format scraped data (default paths)
npm run format

# Custom input/output
node scripts/formatData.js ./custom-data.json ./custom-output.json
```

**What it does:**
1. Loads raw/scraped data
2. Cleans and normalizes all text fields
3. Validates emails and URLs
4. Removes empty array elements
5. Maps to practitioner.json structure
6. Validates required fields
7. Saves formatted output

---

## 🚀 Complete Workflow

### Option A: Scrape → Format → Use

**Step 1: Scrape a website**
```bash
npm run scrape https://example-therapist.com
```

**Step 2: Format the data**
```bash
npm run format
```

**Step 3: Review and customize**
```bash
# Review the generated file
cat data/practitioner.json

# Make any manual edits
nano data/practitioner.json
```

**Step 4: Preview your site**
```bash
npm run dev
```

Visit http://localhost:3000 to see your generated site!

---

### Option B: Manual Data Entry

If you prefer to manually enter data or the website isn't scrapeable:

**Step 1: Edit practitioner.json directly**
```bash
nano data/practitioner.json
```

**Step 2: Add your images**
Place `profile.jpg` and `logo.png` in `/public/`

**Step 3: Preview**
```bash
npm run dev
```

---

## 🆘 Troubleshooting

### Script Permission Denied

If you get a "permission denied" error:

```bash
chmod +x scripts/setup-formspree.sh
```

### Script Not Found

Ensure you're running the script from the project root:

```bash
cd /path/to/practitioner-website-template
./scripts/setup-formspree.sh
```

---

## 💡 Need Help?

- **Contact Form Setup:** See [FORM-SETUP.md](../FORM-SETUP.md) for detailed documentation
- **General Questions:** Check the main [README.md](../README.md)
- **Design System:** See [DESIGN-SYSTEM.md](../DESIGN-SYSTEM.md)
- **UX Guidelines:** See [UX-AUDIT.md](../UX-AUDIT.md)

---

## 🚀 Contributing

Have an idea for a new utility script? Feel free to contribute!

**Potential script ideas:**
- Image optimization and resizing
- Data validation and error checking
- Backup and restore practitioner data
- Generate placeholder content for testing
- Deploy configuration helpers

Open an issue or submit a pull request with your suggestions!

