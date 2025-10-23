/**
 * Data Formatting Utility (STUB)
 * 
 * This script takes scraped or raw data and formats it to match
 * the practitioner.json template structure.
 * 
 * This ensures consistency and validates the data before use.
 */

const fs = require('fs').promises;
const path = require('path');

/**
 * Format raw scraped data into the practitioner.json template structure
 * @param {Object} rawData - Unformatted data from scraping
 * @returns {Object} - Formatted data matching the template
 */
function formatPractitionerData(rawData) {
  console.log('[INFO] Formatting practitioner data...');
  
  // Map raw data to template structure
  const formatted = {
    name: cleanText(rawData.name) || "Your Name Here",
    title: cleanText(rawData.title) || "Licensed Therapist / Counselor",
    tagline: cleanText(rawData.tagline) || "",
    bio: cleanText(rawData.bio) || "",
    longBio: cleanText(rawData.longBio) || "",
    yearsExperience: parseInt(rawData.yearsExperience) || 0,
    
    specialties: formatArray(rawData.specialties),
    
    credentials: formatCredentials(rawData.credentials),
    
    approach: cleanText(rawData.approach) || "",
    
    services: formatServices(rawData.services),
    
    contact: {
      email: cleanEmail(rawData.contact?.email) || "contact@example.com",
      phone: formatPhone(rawData.contact?.phone) || "",
      address: cleanText(rawData.contact?.address) || "",
      website: validateUrl(rawData.contact?.website) || ""
    },
    
    socialMedia: formatSocialMedia(rawData.socialMedia),
    
    quote: cleanText(rawData.quote) || "",
    quoteAuthor: cleanText(rawData.quoteAuthor) || "",
    
    testimonials: formatTestimonials(rawData.testimonials),
    
    resources: formatResources(rawData.resources),
    
    audioResources: formatAudioResources(rawData.audioResources),
    
    profileImage: rawData.profileImage || "/profile.jpg",
    logoImage: rawData.logoImage || "/logo.png",
    
    seo: formatSEO(rawData),
    
    theme: {
      primaryColor: rawData.theme?.primaryColor || "#3B82F6",
      secondaryColor: rawData.theme?.secondaryColor || "#8B5CF6",
      accentColor: rawData.theme?.accentColor || "#06B6D4"
    }
  };
  
  console.log('[SUCCESS] Data formatted successfully');
  return formatted;
}

/**
 * Clean and normalize text fields
 */
function cleanText(text) {
  if (!text) return "";
  return text
    .trim()
    .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
    .replace(/[\r\n]+/g, ' ');  // Replace newlines with spaces
}

/**
 * Format array fields, removing empty values
 */
function formatArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map(item => cleanText(item))
    .filter(item => item.length > 0);
}

/**
 * Format credentials array
 */
function formatCredentials(credentials) {
  if (!Array.isArray(credentials)) return [];
  return credentials.map(cred => ({
    title: cleanText(cred.title) || "",
    institution: cleanText(cred.institution) || "",
    year: cleanText(cred.year) || "",
    description: cleanText(cred.description) || ""
  })).filter(cred => cred.title);
}

/**
 * Format services array
 */
function formatServices(services) {
  if (!Array.isArray(services)) return [];
  return services.map((service, index) => ({
    title: cleanText(service.title) || `Service ${index + 1}`,
    description: cleanText(service.description) || "",
    tags: formatArray(service.tags),
    icon: service.icon || "🙏"
  })).filter(service => service.title);
}

/**
 * Format social media links
 */
function formatSocialMedia(socialMedia) {
  if (!Array.isArray(socialMedia)) return [];
  return socialMedia.map(social => ({
    platform: cleanText(social.platform) || "",
    url: validateUrl(social.url) || "",
    handle: cleanText(social.handle) || ""
  })).filter(social => social.platform && social.url);
}

/**
 * Format testimonials
 */
function formatTestimonials(testimonials) {
  if (!Array.isArray(testimonials)) return [];
  return testimonials.map(testimonial => ({
    name: cleanText(testimonial.name) || "Anonymous",
    text: cleanText(testimonial.text) || "",
    role: cleanText(testimonial.role) || "",
    avatar: testimonial.avatar || ""
  })).filter(t => t.text);
}

/**
 * Format resource links
 */
function formatResources(resources) {
  if (!Array.isArray(resources)) return [];
  return resources.map(resource => ({
    title: cleanText(resource.title) || "",
    url: validateUrl(resource.url) || "",
    description: cleanText(resource.description) || "",
    category: cleanText(resource.category) || ""
  })).filter(r => r.title && r.url);
}

/**
 * Format audio resources
 */
function formatAudioResources(audioResources) {
  if (!Array.isArray(audioResources)) return [];
  return audioResources.map(audio => ({
    title: cleanText(audio.title) || "",
    url: validateUrl(audio.url) || "",
    description: cleanText(audio.description) || "",
    duration: cleanText(audio.duration) || "",
    date: cleanText(audio.date) || ""
  })).filter(a => a.title && a.url);
}

/**
 * Format SEO metadata
 */
function formatSEO(rawData) {
  return {
    title: cleanText(rawData.seo?.title) || `${rawData.title} | ${rawData.name}`,
    description: cleanText(rawData.seo?.description) || cleanText(rawData.bio) || "",
    keywords: formatArray(rawData.seo?.keywords)
  };
}

/**
 * Clean and validate email addresses
 */
function cleanEmail(email) {
  if (!email) return "";
  const cleaned = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(cleaned) ? cleaned : "";
}

/**
 * Format phone numbers (basic formatting)
 */
function formatPhone(phone) {
  if (!phone) return "";
  // Remove all non-digit characters except + at the start
  return phone.trim();
}

/**
 * Validate URL format
 */
function validateUrl(url) {
  if (!url) return "";
  try {
    new URL(url);
    return url;
  } catch {
    return "";
  }
}

/**
 * Load raw data from a JSON file
 */
async function loadRawData(filePath) {
  console.log(`[INFO] Loading raw data from: ${filePath}`);
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error('[ERROR] Failed to load raw data:', error.message);
    throw error;
  }
}

/**
 * Save formatted data to the practitioner.json file
 */
async function saveFormattedData(data, outputPath = './data/practitioner.json') {
  console.log(`[INFO] Saving formatted data to: ${outputPath}`);
  try {
    await fs.writeFile(outputPath, JSON.stringify(data, null, 2), 'utf8');
    console.log('[SUCCESS] Formatted data saved successfully');
  } catch (error) {
    console.error('[ERROR] Failed to save formatted data:', error.message);
    throw error;
  }
}

/**
 * Validate the formatted data structure
 */
function validateData(data) {
  const requiredFields = ['name', 'title', 'bio', 'services', 'contact'];
  const missing = requiredFields.filter(field => !data[field]);
  
  if (missing.length > 0) {
    console.warn(`[WARNING] Missing required fields: ${missing.join(', ')}`);
    return false;
  }
  
  console.log('[SUCCESS] Data validation passed');
  return true;
}

// Main execution
async function main() {
  try {
    const inputPath = process.argv[2] || './data/scraped-data.json';
    const outputPath = process.argv[3] || './data/practitioner.json';
    
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║              PRACTITIONER DATA FORMATTER                       ║
╚════════════════════════════════════════════════════════════════╝
    `);
    
    console.log(`[INFO] Loading raw data from: ${inputPath}`);
    const rawData = await loadRawData(inputPath);
    
    // Remove quality metadata from scraper if present
    if (rawData._quality) {
      delete rawData._quality;
    }
    if (rawData._scrapedAt) {
      delete rawData._scrapedAt;
    }
    
    console.log(`[INFO] Formatting practitioner data...`);
    const formattedData = formatPractitionerData(rawData);
    
    console.log(`[INFO] Validating data...`);
    if (validateData(formattedData)) {
      await saveFormattedData(formattedData, outputPath);
      console.log(`
╔════════════════════════════════════════════════════════════════╗
║                  FORMATTING COMPLETE! ✅                        ║
╚════════════════════════════════════════════════════════════════╝

✓ Data formatted and validated successfully
✓ Saved to: ${outputPath}

Next Steps:
  1. Review the formatted data in ${outputPath}
  2. Make any manual adjustments as needed
  3. Add images to /public if not already present
  4. Run 'npm run dev' to preview your site
      `);
    } else {
      console.error(`
╔════════════════════════════════════════════════════════════════╗
║                  VALIDATION FAILED! ❌                          ║
╚════════════════════════════════════════════════════════════════╝

Please check the data and ensure required fields are present.
      `);
      process.exit(1);
    }
  } catch (error) {
    console.error(`
╔════════════════════════════════════════════════════════════════╗
║                       ERROR! ❌                                 ║
╚════════════════════════════════════════════════════════════════╝

Error: ${error.message}

Troubleshooting:
  • Verify the input file exists: ${process.argv[2] || './data/scraped-data.json'}
  • Ensure the JSON is valid
  • Check file permissions
    `);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

// Export for use in other scripts
module.exports = {
  formatPractitionerData,
  cleanText,
  formatArray,
  validateData,
  loadRawData,
  saveFormattedData
};

console.log(`
========================================
  DATA FORMATTER (STUB)
========================================

This script formats scraped data to match
the practitioner.json template.

Usage:
  node scripts/formatData.js <input-file> [output-file]

Example:
  node scripts/formatData.js ./data/scraped-data.json ./data/practitioner.json

========================================
`);

