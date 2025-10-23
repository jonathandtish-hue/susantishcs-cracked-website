/**
 * Comprehensive Web Scraping Utility for Practitioner Websites
 * 
 * This script provides a robust, ethical, and comprehensive scraping system
 * for extracting practitioner data from existing websites.
 * 
 * Features:
 * - Smart fallback selectors for different site structures
 * - Image downloading and optimization
 * - Robots.txt compliance
 * - Rate limiting and retry logic
 * - Support for both static and JavaScript-heavy sites
 * - Data quality validation
 */

const axios = require('axios');
const cheerio = require('cheerio');
const puppeteer = require('puppeteer');
const sharp = require('sharp');
const robotsParser = require('robots-parser');
const fs = require('fs').promises;
const path = require('path');
const { URL } = require('url');
const compromise = require('compromise');
const natural = require('natural');

/**
 * Main Practitioner Scraper Class
 */
class PractitionerScraper {
  constructor(config = {}) {
    this.config = {
      userAgent: 'PractitionerBot/1.0 (Website Template Generator)',
      timeout: 15000,
      maxRetries: 3,
      delayBetweenRequests: 2000,
      respectRobotsTxt: true,
      downloadImages: true,
      usePuppeteer: false,
      useNER: true, // Enable Named Entity Recognition
      confidenceThreshold: 0.6, // Threshold for using NER fallback
      verbose: true,
      ...config
    };
    
    this.robotsCache = new Map();
    this.requestCount = 0;
    this.extractionConfidence = {}; // Track confidence scores
  }

  /**
   * Main scraping pipeline
   */
  async scrape(url) {
    this.log(`🚀 Starting comprehensive scrape of: ${url}`);
    
    try {
      // Step 1: Validate URL
      const parsedUrl = new URL(url);
      this.log(`✓ URL validated: ${parsedUrl.origin}`);
      
      // Step 2: Check robots.txt
      if (this.config.respectRobotsTxt) {
        const allowed = await this.checkRobotsTxt(url);
        if (!allowed) {
          throw new Error(`❌ Blocked by robots.txt: ${url}`);
        }
        this.log(`✓ Robots.txt check passed`);
      }
      
      // Step 3: Fetch HTML
      this.log(`⏳ Fetching HTML...`);
      const html = this.config.usePuppeteer 
        ? await this.fetchWithPuppeteer(url)
        : await this.fetchWithAxios(url);
      this.log(`✓ HTML fetched (${html.length} bytes)`);
      
      // Step 4: Parse HTML
      const $ = cheerio.load(html);
      this.log(`✓ HTML parsed`);
      
      // Step 5: Extract all data fields
      this.log(`⏳ Extracting data...`);
      const data = await this.extractAllData($, html, url);
      this.log(`✓ Data extracted`);
      
      // Step 6: Download images
      if (this.config.downloadImages && data.name) {
        this.log(`⏳ Downloading media...`);
        await this.downloadMedia(data, url);
        this.log(`✓ Media downloaded`);
      }
      
      // Step 7: Validate and score quality
      this.log(`⏳ Validating data quality...`);
      const validated = this.validateData(data);
      this.log(`✓ Quality score: ${validated._quality.completeness.toFixed(1)}%`);
      
      // Step 8: Save results
      const outputPath = path.join(__dirname, '../data/scraped-data.json');
      await this.saveResults(validated, outputPath);
      this.log(`✓ Results saved to: ${outputPath}`);
      
      this.log(`✅ Scraping complete!`);
      return validated;
      
    } catch (error) {
      this.log(`❌ Scraping failed: ${error.message}`, 'error');
      throw error;
    }
  }

  /**
   * Extract all practitioner data from the page
   */
  async extractAllData($, html, baseUrl) {
    const data = {
      // Identity
      name: this.extractName($),
      title: this.extractTitle($),
      tagline: this.extractTagline($),
      
      // About
      bio: this.extractBio($, html),
      longBio: this.extractLongBio($, html),
      yearsExperience: this.extractExperience($, html),
      
      // Professional
      specialties: this.extractSpecialties($),
      credentials: this.extractCredentials($),
      approach: this.extractApproach($),
      
      // Services
      services: this.extractServices($),
      
      // Contact
      contact: this.extractContact($, html),
      socialMedia: this.extractSocialMedia($, baseUrl),
      
      // Content
      quote: this.extractQuote($),
      quoteAuthor: this.extractQuoteAuthor($),
      testimonials: this.extractTestimonials($),
      resources: this.extractResources($, baseUrl),
      audioResources: this.extractAudioResources($, baseUrl),
      
      // Media
      profileImage: this.extractProfileImage($, baseUrl),
      logoImage: this.extractLogo($, baseUrl),
      
      // SEO
      seo: this.extractSEO($),
      
      // Theme (detect colors from CSS)
      theme: this.detectTheme($, html)
    };
    
    return data;
  }

  /**
   * Extract practitioner name (with NER fallback)
   */
  extractName($) {
    const selectors = [
      '[itemprop="name"]',
      'h1.name',
      'h1.practitioner-name',
      '.bio-header h1',
      '.profile-name',
      '.about-name',
      'header h1',
      '.hero h1',
      'h1'
    ];
    
    // Try traditional selectors first
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (this.isValidName(text)) {
        this.log(`  → Name found via: ${selector}`);
        const confidence = this.assessNameConfidence(text);
        this.extractionConfidence.name = confidence;
        
        // If confidence is high, use it
        if (confidence >= this.config.confidenceThreshold) {
          this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
          return text;
        }
      }
    }
    
    // Fallback: check meta tags
    const ogTitle = $('meta[property="og:title"]').attr('content');
    if (ogTitle && this.isValidName(ogTitle)) {
      this.log(`  → Name found via: og:title`);
      const confidence = this.assessNameConfidence(ogTitle);
      this.extractionConfidence.name = confidence;
      
      if (confidence >= this.config.confidenceThreshold) {
        this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
        return ogTitle;
      }
    }
    
    // Try NER if enabled and confidence is low
    if (this.config.useNER) {
      this.log(`  ⚠ Low confidence, trying NER...`);
      const nerName = this.extractNameWithNER($);
      if (nerName) {
        const confidence = this.assessNameConfidence(nerName);
        this.extractionConfidence.name = confidence;
        this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
        return nerName;
      }
    }
    
    this.log(`  ⚠ Name not found`, 'warn');
    this.extractionConfidence.name = 0;
    return '';
  }

  /**
   * Extract professional title
   */
  extractTitle($) {
    const selectors = [
      '[itemprop="jobTitle"]',
      '.subtitle',          // Check subtitle before .title
      'p.subtitle',         // Specific paragraph subtitle
      'h2.subtitle',
      '.job-title',
      'h1 + p',            // Paragraph right after h1
      '.hero p.subtitle',
      'header .subtitle',
      'header p'           // Any paragraph in header
    ];
    
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      // Avoid picking up credential titles or section headings
      if (text && 
          text.length > 5 && 
          text.length < 150 &&
          !text.toLowerCase().includes('ph.d. in') &&
          !text.toLowerCase().includes('credentials')) {
        this.log(`  → Title found via: ${selector}`);
        return this.cleanTitle(text);
      }
    }
    
    // Fallback: check for credentials pattern but extract the professional title part
    const credentialText = $('.credentials, .title').first().text().trim();
    if (credentialText) {
      this.log(`  → Title found via: credential fallback`);
      return this.cleanTitle(credentialText);
    }
    
    this.log(`  ⚠ Title not found`, 'warn');
    return '';
  }

  /**
   * Clean title by removing credential suffixes
   */
  cleanTitle(title) {
    if (!title) return '';
    
    // Remove common credential suffixes
    const credentialSuffixes = [
      /,\s*Ph\.?D\.?$/i,
      /,\s*M\.?D\.?$/i,
      /,\s*Psy\.?D\.?$/i,
      /,\s*Ed\.?D\.?$/i,
      /,\s*LCSW$/i,
      /,\s*LMFT$/i,
      /,\s*LPC$/i,
      /,\s*LPCC$/i,
      /,\s*MSW$/i,
      /,\s*MA$/i,
      /,\s*MS$/i,
      /,\s*MBA$/i,
      /,\s*RN$/i,
      /,\s*NP$/i
    ];
    
    let cleaned = title.trim();
    for (const suffix of credentialSuffixes) {
      cleaned = cleaned.replace(suffix, '');
    }
    
    return cleaned.trim();
  }

  /**
   * Extract tagline/headline
   */
  extractTagline($) {
    const selectors = [
      '.tagline',
      '.headline',
      '.hero-text',
      '.hero h2',
      '.intro-text',
      'header p.lead'
    ];
    
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (text && text.length > 10 && text.length < 200) {
        this.log(`  → Tagline found via: ${selector}`);
        return text;
      }
    }
    
    return '';
  }

  /**
   * Extract bio (short version) with NER fallback
   */
  extractBio($, html) {
    // Try structured data first
    const structuredBio = this.extractStructuredData($, 'Person', 'description');
    if (structuredBio) {
      this.log(`  → Bio found via: structured data`);
      const confidence = this.assessBioConfidence(structuredBio);
      this.extractionConfidence.bio = confidence;
      if (confidence >= this.config.confidenceThreshold) {
        return this.cleanText(structuredBio);
      }
    }
    
    const selectors = [
      '[itemprop="description"]',
      '.bio-text',
      '.about-text p',
      '#about p',
      '.biography p',
      'section.about p',
      '.intro-text'
    ];
    
    // Try traditional selectors
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (text.length > 100 && text.length < 1000) {
        this.log(`  → Bio found via: ${selector}`);
        const confidence = this.assessBioConfidence(text);
        this.extractionConfidence.bio = confidence;
        
        if (confidence >= this.config.confidenceThreshold) {
          this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
          return this.cleanText(text);
        }
      }
    }
    
    // Fallback: get first substantial paragraph
    const paragraphs = $('p').toArray();
    for (const p of paragraphs) {
      const text = $(p).text().trim();
      if (text.length > 100 && text.length < 1000 && !this.isNavigationText(text)) {
        this.log(`  → Bio found via: first paragraph heuristic`);
        const confidence = this.assessBioConfidence(text);
        this.extractionConfidence.bio = confidence;
        
        if (confidence >= this.config.confidenceThreshold) {
          this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
          return this.cleanText(text);
        }
      }
    }
    
    // Try NER if enabled and confidence is low
    if (this.config.useNER) {
      this.log(`  ⚠ Low confidence, trying NER...`);
      const nerBio = this.extractBioWithNER($, html);
      if (nerBio) {
        const confidence = this.assessBioConfidence(nerBio);
        this.extractionConfidence.bio = confidence;
        this.log(`    (confidence: ${(confidence * 100).toFixed(0)}%)`);
        return nerBio;
      }
    }
    
    this.log(`  ⚠ Bio not found`, 'warn');
    this.extractionConfidence.bio = 0;
    return '';
  }

  /**
   * Extract long bio (full about section)
   */
  extractLongBio($, html) {
    const selectors = [
      '#about',
      'section.about',
      '.about-section',
      '.biography',
      '.full-bio'
    ];
    
    for (const selector of selectors) {
      const $section = $(selector).first();
      if ($section.length) {
        const paragraphs = $section.find('p').toArray()
          .map(p => $(p).text().trim())
          .filter(text => text.length > 50);
        
        if (paragraphs.length > 0) {
          const fullText = paragraphs.join('\n\n');
          if (fullText.length > 200) {
            this.log(`  → Long bio found via: ${selector}`);
            return this.cleanText(fullText);
          }
        }
      }
    }
    
    return '';
  }

  /**
   * Extract years of experience
   */
  extractExperience($, html) {
    const patterns = [
      /(\d+)\+?\s*years?\s*(?:of\s*)?experience/i,
      /experience:\s*(\d+)\+?\s*years?/i,
      /over\s*(\d+)\s*years?/i
    ];
    
    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match && match[1]) {
        const years = parseInt(match[1]);
        if (years > 0 && years < 100) {
          this.log(`  → Experience found: ${years} years`);
          return years;
        }
      }
    }
    
    return 0;
  }

  /**
   * Extract specialties/areas of focus
   */
  extractSpecialties($) {
    const specialties = [];
    
    const selectors = [
      '.specialties li',
      '.specializations li',
      '.areas-of-focus li',
      '.expertise li',
      'ul:contains("Specialties") li',
      'ul:contains("Areas") li'
    ];
    
    for (const selector of selectors) {
      $(selector).each((i, el) => {
        const text = $(el).text().trim();
        if (text && text.length > 2 && text.length < 100) {
          specialties.push(text);
        }
      });
      
      if (specialties.length > 0) {
        this.log(`  → Found ${specialties.length} specialties via: ${selector}`);
        break;
      }
    }
    
    return [...new Set(specialties)]; // Remove duplicates
  }

  /**
   * Extract credentials/education
   */
  extractCredentials($) {
    const credentials = [];
    
    const selectors = [
      '.credential',
      '.education-item',
      '.qualification',
      '.credentials li',
      '.education li'
    ];
    
    for (const selector of selectors) {
      $(selector).each((i, el) => {
        const $el = $(el);
        const title = $el.find('h3, h4, .title, strong').first().text().trim();
        const institution = $el.find('.institution, .school').text().trim();
        const year = $el.find('.year').text().trim();
        const description = $el.find('p, .description').text().trim();
        
        if (title || $el.text().trim().length > 5) {
          credentials.push({
            title: title || this.cleanText($el.text()),
            institution: institution || '',
            year: year || '',
            description: description || ''
          });
        }
      });
      
      if (credentials.length > 0) {
        this.log(`  → Found ${credentials.length} credentials via: ${selector}`);
        break;
      }
    }
    
    return credentials;
  }

  /**
   * Extract therapeutic approach
   */
  extractApproach($) {
    const selectors = [
      '.approach',
      '.methodology',
      '.philosophy',
      'section:contains("Approach") p',
      'section:contains("Philosophy") p'
    ];
    
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (text.length > 50 && text.length < 2000) {
        this.log(`  → Approach found via: ${selector}`);
        return this.cleanText(text);
      }
    }
    
    return '';
  }

  /**
   * Extract services offered
   */
  extractServices($) {
    const services = [];
    
    // Pattern 1: Service cards/items with structured content
    const cardSelectors = [
      '.service-item',
      '.service-card',
      '.service',
      '[class*="service-"]'
    ];
    
    for (const selector of cardSelectors) {
      $(selector).each((i, el) => {
        const $el = $(el);
        const title = $el.find('h2, h3, h4, .title, .service-title').first().text().trim();
        const description = $el.find('p, .description, .service-description').first().text().trim();
        const tags = [];
        
        $el.find('.tag, .badge, .category').each((j, tag) => {
          tags.push($(tag).text().trim());
        });
        
        if (title && title.length > 2) {
          services.push({
            title: this.cleanText(title),
            description: this.cleanText(description),
            tags: tags.length > 0 ? tags : [],
            icon: '🙏'
          });
        }
      });
      
      if (services.length > 0) {
        this.log(`  → Found ${services.length} services via: ${selector}`);
        break;
      }
    }
    
    // Pattern 2: List-based services
    if (services.length === 0) {
      const listSelectors = [
        'section:contains("Services") ul li',
        '#services ul li',
        '.services-list li'
      ];
      
      for (const selector of listSelectors) {
        $(selector).each((i, el) => {
          const text = $(el).text().trim();
          if (text && text.length > 3 && text.length < 200) {
            services.push({
              title: this.cleanText(text),
              description: '',
              tags: [],
              icon: '🙏'
            });
          }
        });
        
        if (services.length > 0) {
          this.log(`  → Found ${services.length} services via: ${selector}`);
          break;
        }
      }
    }
    
    return services;
  }

  /**
   * Extract contact information
   */
  extractContact($, html) {
    return {
      email: this.findEmail(html),
      phone: this.findPhone(html),
      address: this.findAddress($),
      website: this.findWebsite($)
    };
  }

  /**
   * Find email address
   */
  findEmail(html) {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const matches = html.match(emailRegex) || [];
    
    // Filter out common false positives
    const filtered = matches.filter(email => 
      !email.includes('example.com') &&
      !email.includes('domain.com') &&
      !email.includes('@sentry') &&
      !email.includes('wixpress') &&
      !email.includes('placeholder')
    );
    
    if (filtered.length > 0) {
      this.log(`  → Email found: ${filtered[0]}`);
      return filtered[0];
    }
    
    this.log(`  ⚠ Email not found`, 'warn');
    return '';
  }

  /**
   * Find phone number
   */
  findPhone(html) {
    const phonePatterns = [
      /(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g,
      /\d{3}[-.\s]\d{3}[-.\s]\d{4}/g,
      /\(\d{3}\)\s*\d{3}[-.\s]\d{4}/g
    ];
    
    for (const pattern of phonePatterns) {
      const matches = html.match(pattern) || [];
      const filtered = matches.filter(phone => 
        !phone.includes('1234') && // Likely placeholder
        !phone.includes('5555')    // Likely placeholder
      );
      
      if (filtered.length > 0) {
        this.log(`  → Phone found: ${filtered[0]}`);
        return filtered[0].trim();
      }
    }
    
    this.log(`  ⚠ Phone not found`, 'warn');
    return '';
  }

  /**
   * Find address
   */
  findAddress($) {
    const selectors = [
      '[itemprop="address"]',
      '.address',
      '.location',
      '.contact-address',
      '.contact-info'
    ];
    
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (text && text.length > 10 && text.length < 500) {
        // Try to extract just the address part if it's mixed with other contact info
        const addressMatch = text.match(/(?:Address:?\s*)(.*?)(?:\n|$)/i);
        if (addressMatch && addressMatch[1]) {
          this.log(`  → Address found via: ${selector} (extracted)`);
          return this.cleanText(addressMatch[1]);
        }
        
        // If the text looks like an address (has street/city patterns), use it
        if (/\d+\s+\w+.*(?:street|st|avenue|ave|blvd|boulevard|road|rd|drive|dr|suite|ste)/i.test(text) ||
            /\d{5}/.test(text)) { // Has zip code
          this.log(`  → Address found via: ${selector}`);
          return this.cleanText(text);
        }
      }
    }
    
    // Fallback: search all text for address patterns
    const allText = $('body').text();
    const addressPattern = /(?:Address:?\s*)([^<\n]+(?:Street|St|Avenue|Ave|Blvd|Boulevard|Road|Rd|Drive|Dr|Suite|Ste)[^<\n]+\d{5})/i;
    const match = allText.match(addressPattern);
    if (match && match[1]) {
      this.log(`  → Address found via: text pattern`);
      return this.cleanText(match[1]);
    }
    
    return '';
  }

  /**
   * Find website URL
   */
  findWebsite($) {
    const url = $('meta[property="og:url"]').attr('content') || 
                $('link[rel="canonical"]').attr('href') || '';
    
    if (url) {
      this.log(`  → Website URL found: ${url}`);
    }
    
    return url;
  }

  /**
   * Extract social media links
   */
  extractSocialMedia($, baseUrl) {
    const socialMedia = [];
    const platforms = {
      facebook: ['facebook.com', 'fb.com'],
      instagram: ['instagram.com'],
      twitter: ['twitter.com', 'x.com'],
      linkedin: ['linkedin.com'],
      youtube: ['youtube.com'],
      tiktok: ['tiktok.com']
    };
    
    $('a[href]').each((i, el) => {
      const href = $(el).attr('href');
      if (!href) return;
      
      for (const [platform, domains] of Object.entries(platforms)) {
        if (domains.some(domain => href.includes(domain))) {
          const url = this.resolveUrl(href, baseUrl);
          socialMedia.push({
            platform: platform.charAt(0).toUpperCase() + platform.slice(1),
            url: url,
            handle: this.extractSocialHandle(url, platform)
          });
        }
      }
    });
    
    // Remove duplicates
    const unique = socialMedia.filter((item, index, self) =>
      index === self.findIndex(t => t.platform === item.platform)
    );
    
    if (unique.length > 0) {
      this.log(`  → Found ${unique.length} social media links`);
    }
    
    return unique;
  }

  /**
   * Extract social media handle from URL
   */
  extractSocialHandle(url, platform) {
    try {
      const parsed = new URL(url);
      const pathParts = parsed.pathname.split('/').filter(p => p);
      return pathParts.length > 0 ? '@' + pathParts[0] : '';
    } catch {
      return '';
    }
  }

  /**
   * Extract inspirational quote
   */
  extractQuote($) {
    const selectors = [
      '.quote-section blockquote',  // Prioritize quote section
      'section.quote blockquote',
      '#quote blockquote',
      '.inspirational-quote',
      '.quote:not(.testimonial-quote)', // Quote but not testimonial
      'blockquote:not(.testimonial blockquote)', // Blockquote not in testimonial
      '.quote',
      'blockquote',
      '[class*="quote"]'
    ];
    
    for (const selector of selectors) {
      const $el = $(selector).first();
      if ($el.length) {
        const text = $el.text().trim();
        
        // Skip if it's inside a testimonial section
        const isTestimonial = $el.closest('.testimonial, .testimonials, .review').length > 0;
        
        if (text && text.length > 20 && text.length < 500 && !isTestimonial) {
          this.log(`  → Quote found via: ${selector}`);
          return this.cleanText(text);
        }
      }
    }
    
    return '';
  }

  /**
   * Extract quote author
   */
  extractQuoteAuthor($) {
    const selectors = [
      'blockquote cite',
      '.quote-author',
      'blockquote + .author',
      '.quote footer'
    ];
    
    for (const selector of selectors) {
      const text = $(selector).first().text().trim();
      if (text && text.length > 2 && text.length < 100) {
        return this.cleanText(text);
      }
    }
    
    return '';
  }

  /**
   * Extract testimonials
   */
  extractTestimonials($) {
    const testimonials = [];
    
    const selectors = [
      '.testimonial',
      '.review',
      '.client-review',
      '[class*="testimonial"]'
    ];
    
    for (const selector of selectors) {
      $(selector).each((i, el) => {
        const $el = $(el);
        const text = $el.find('.text, p, blockquote').first().text().trim();
        const name = $el.find('.name, .author, cite').first().text().trim();
        const role = $el.find('.role, .title').first().text().trim();
        
        if (text && text.length > 20) {
          testimonials.push({
            name: name || 'Anonymous',
            text: this.cleanText(text),
            role: role || '',
            avatar: ''
          });
        }
      });
      
      if (testimonials.length > 0) {
        this.log(`  → Found ${testimonials.length} testimonials via: ${selector}`);
        break;
      }
    }
    
    return testimonials;
  }

  /**
   * Extract resource links
   */
  extractResources($, baseUrl) {
    const resources = [];
    
    const selectors = [
      '.resource',
      '.resource-link',
      'section:contains("Resources") a',
      '#resources a'
    ];
    
    for (const selector of selectors) {
      $(selector).each((i, el) => {
        const $el = $(el);
        const title = $el.text().trim() || $el.attr('title') || '';
        const href = $el.attr('href');
        const description = $el.attr('aria-label') || '';
        
        if (title && href) {
          resources.push({
            title: this.cleanText(title),
            url: this.resolveUrl(href, baseUrl),
            description: description || '',
            category: ''
          });
        }
      });
      
      if (resources.length > 0) {
        this.log(`  → Found ${resources.length} resources via: ${selector}`);
        break;
      }
    }
    
    return resources;
  }

  /**
   * Extract audio resources (podcasts, meditations, etc.)
   */
  extractAudioResources($, baseUrl) {
    const audio = [];
    
    // Audio tags
    $('audio').each((i, el) => {
      const $el = $(el);
      const src = $el.attr('src') || $el.find('source').attr('src');
      if (src) {
        audio.push({
          title: $el.attr('title') || `Audio ${i + 1}`,
          url: this.resolveUrl(src, baseUrl),
          description: '',
          duration: '',
          date: ''
        });
      }
    });
    
    // Podcast/audio links
    $('a[href*="podcast"], a[href*=".mp3"], a[href*="soundcloud"], a[href*="spotify"]').each((i, el) => {
      const $el = $(el);
      const href = $el.attr('href');
      if (href) {
        audio.push({
          title: $el.text().trim() || 'Podcast',
          url: this.resolveUrl(href, baseUrl),
          description: $el.attr('aria-label') || '',
          duration: '',
          date: ''
        });
      }
    });
    
    if (audio.length > 0) {
      this.log(`  → Found ${audio.length} audio resources`);
    }
    
    return audio;
  }

  /**
   * Extract profile/headshot image
   */
  extractProfileImage($, baseUrl) {
    const selectors = [
      'img.profile-photo',
      'img.headshot',
      'img.bio-photo',
      'img[itemprop="image"]',
      '.about img',
      '.profile img',
      '#about img',
      'img[alt*="profile" i]',
      'img[alt*="photo" i]',
      'img[alt*="headshot" i]',
      'img[alt*="portrait" i]'
    ];
    
    for (const selector of selectors) {
      const src = $(selector).first().attr('src');
      if (src) {
        const url = this.resolveUrl(src, baseUrl);
        if (this.isValidImageUrl(url)) {
          this.log(`  → Profile image found via: ${selector}`);
          return url;
        }
      }
    }
    
    // Fallback: check Open Graph image
    const ogImage = $('meta[property="og:image"]').attr('content');
    if (ogImage) {
      const url = this.resolveUrl(ogImage, baseUrl);
      // Open Graph images are always valid, even if they don't have standard extensions
      if (url) {
        this.log(`  → Profile image found via: og:image`);
        return url;
      }
    }
    
    // Additional fallback: first substantial image on the page
    const firstImg = $('img').filter((i, el) => {
      const src = $(el).attr('src');
      const width = $(el).attr('width') || $(el).css('width');
      const height = $(el).attr('height') || $(el).css('height');
      
      // Look for images that are likely profile photos (square-ish, reasonable size)
      const hasReasonableSize = (!width || parseInt(width) > 200) && 
                                 (!height || parseInt(height) > 200);
      
      return src && hasReasonableSize;
    }).first().attr('src');
    
    if (firstImg) {
      const url = this.resolveUrl(firstImg, baseUrl);
      if (this.isValidImageUrl(url)) {
        this.log(`  → Profile image found via: first substantial image`);
        return url;
      }
    }
    
    this.log(`  ⚠ Profile image not found`, 'warn');
    return '';
  }

  /**
   * Extract logo image
   */
  extractLogo($, baseUrl) {
    const selectors = [
      'img.logo',
      '.logo img',
      'header img',
      '.site-logo img',
      'img[alt*="logo" i]'
    ];
    
    for (const selector of selectors) {
      const src = $(selector).first().attr('src');
      if (src && this.isValidImageUrl(src)) {
        const url = this.resolveUrl(src, baseUrl);
        this.log(`  → Logo found via: ${selector}`);
        return url;
      }
    }
    
    return '';
  }

  /**
   * Extract SEO metadata
   */
  extractSEO($) {
    const title = $('title').text() || 
                  $('meta[property="og:title"]').attr('content') || '';
    
    const description = $('meta[name="description"]').attr('content') || 
                       $('meta[property="og:description"]').attr('content') || '';
    
    const keywords = ($('meta[name="keywords"]').attr('content') || '')
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);
    
    this.log(`  → SEO data extracted (title: ${title ? 'yes' : 'no'}, desc: ${description ? 'yes' : 'no'})`);
    
    return {
      title: this.cleanText(title),
      description: this.cleanText(description),
      keywords: keywords
    };
  }

  /**
   * Detect theme colors from CSS
   */
  detectTheme($, html) {
    const theme = {
      primaryColor: '#3B82F6',
      secondaryColor: '#8B5CF6',
      accentColor: '#06B6D4'
    };
    
    // Try to extract colors from inline styles or CSS variables
    const styles = $('style').text() + $('[style]').attr('style') || '';
    
    const colorPatterns = [
      /#[0-9A-Fa-f]{6}/g,
      /rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)/g
    ];
    
    const colors = [];
    for (const pattern of colorPatterns) {
      const matches = styles.match(pattern) || [];
      colors.push(...matches);
    }
    
    // Use first few unique colors found (simplified approach)
    const uniqueColors = [...new Set(colors)];
    if (uniqueColors.length > 0) {
      theme.primaryColor = uniqueColors[0] || theme.primaryColor;
      theme.secondaryColor = uniqueColors[1] || theme.secondaryColor;
      theme.accentColor = uniqueColors[2] || theme.accentColor;
      this.log(`  → Theme colors detected: ${uniqueColors.length} colors`);
    }
    
    return theme;
  }

  /**
   * Extract structured data (JSON-LD, Microdata)
   */
  extractStructuredData($, type, field) {
    // Try JSON-LD
    $('script[type="application/ld+json"]').each((i, el) => {
      try {
        const data = JSON.parse($(el).html());
        if (data['@type'] === type && data[field]) {
          return data[field];
        }
      } catch {}
    });
    
    return null;
  }

  /**
   * Download and save media files
   */
  async downloadMedia(data, baseUrl) {
    const clientName = this.sanitizeFilename(data.name);
    
    // Download profile image
    if (data.profileImage) {
      try {
        const savedPath = await this.downloadImage(data.profileImage, clientName, 'profile');
        if (savedPath) {
          data.profileImage = savedPath;
          this.log(`  ✓ Profile image saved: ${savedPath}`);
        }
      } catch (error) {
        this.log(`  ✗ Failed to download profile image: ${error.message}`, 'error');
      }
    }
    
    // Download logo
    if (data.logoImage) {
      try {
        const savedPath = await this.downloadImage(data.logoImage, clientName, 'logo');
        if (savedPath) {
          data.logoImage = savedPath;
          this.log(`  ✓ Logo saved: ${savedPath}`);
        }
      } catch (error) {
        this.log(`  ✗ Failed to download logo: ${error.message}`, 'error');
      }
    }
  }

  /**
   * Download and optimize a single image
   */
  async downloadImage(url, clientName, type) {
    try {
      // Validate URL
      if (!url || !this.isValidImageUrl(url)) {
        return null;
      }
      
      // Fetch image
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 15000,
        headers: { 
          'User-Agent': this.config.userAgent,
          'Accept': 'image/*'
        },
        maxRedirects: 5
      });
      
      // Create directory
      const dir = path.join(__dirname, '../public/images', clientName);
      await fs.mkdir(dir, { recursive: true });
      
      // Optimize with sharp
      const maxSize = type === 'logo' ? 800 : 1200;
      const optimized = await sharp(response.data)
        .resize(maxSize, maxSize, { 
          fit: 'inside', 
          withoutEnlargement: true 
        })
        .jpeg({ quality: 85 })
        .toBuffer();
      
      // Save
      const filename = `${type}.jpg`;
      const filePath = path.join(dir, filename);
      await fs.writeFile(filePath, optimized);
      
      return `/images/${clientName}/${filename}`;
      
    } catch (error) {
      this.log(`  ✗ Image download failed: ${error.message}`, 'error');
      return null;
    }
  }

  /**
   * Check robots.txt compliance
   */
  async checkRobotsTxt(url) {
    try {
      const { origin } = new URL(url);
      
      if (!this.robotsCache.has(origin)) {
        const robotsUrl = `${origin}/robots.txt`;
        const response = await axios.get(robotsUrl, { 
          timeout: 5000,
          headers: { 'User-Agent': this.config.userAgent }
        });
        
        const robots = robotsParser(robotsUrl, response.data);
        this.robotsCache.set(origin, robots);
      }
      
      const robots = this.robotsCache.get(origin);
      const allowed = robots.isAllowed(url, this.config.userAgent);
      
      return allowed;
      
    } catch (error) {
      // If robots.txt doesn't exist or fails, allow scraping
      return true;
    }
  }

  /**
   * Fetch HTML with axios (for static sites)
   */
  async fetchWithAxios(url) {
    // Rate limiting
    if (this.requestCount > 0) {
      await this.delay(this.config.delayBetweenRequests);
    }
    
    let lastError;
    for (let attempt = 1; attempt <= this.config.maxRetries; attempt++) {
      try {
        const response = await axios.get(url, {
          timeout: this.config.timeout,
          headers: { 
            'User-Agent': this.config.userAgent,
            'Accept': 'text/html,application/xhtml+xml,application/xml',
            'Accept-Language': 'en-US,en;q=0.9'
          },
          maxRedirects: 5
        });
        
        this.requestCount++;
        return response.data;
        
      } catch (error) {
        lastError = error;
        this.log(`  ⚠ Attempt ${attempt}/${this.config.maxRetries} failed: ${error.message}`, 'warn');
        
        if (attempt < this.config.maxRetries) {
          const backoff = Math.pow(2, attempt) * 1000;
          await this.delay(backoff);
        }
      }
    }
    
    throw lastError;
  }

  /**
   * Fetch HTML with Puppeteer (for JavaScript-heavy sites)
   */
  async fetchWithPuppeteer(url) {
    let browser;
    try {
      browser = await puppeteer.launch({ 
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      
      const page = await browser.newPage();
      await page.setUserAgent(this.config.userAgent);
      
      await page.goto(url, { 
        waitUntil: 'networkidle2', 
        timeout: 30000 
      });
      
      const html = await page.content();
      await browser.close();
      
      this.requestCount++;
      return html;
      
    } catch (error) {
      if (browser) {
        await browser.close();
      }
      throw error;
    }
  }

  /**
   * Validate and score data quality
   */
  validateData(data) {
    const quality = {
      completeness: 0,
      totalFields: 0,
      filledFields: 0,
      issues: [],
      warnings: [],
      extractionConfidence: { ...this.extractionConfidence } // Include confidence scores
    };
    
    // Check required fields
    const requiredFields = [
      'name',
      'title',
      'bio',
      'contact.email'
    ];
    
    requiredFields.forEach(fieldPath => {
      quality.totalFields++;
      const value = this.getNestedValue(data, fieldPath);
      if (value && value.length > 0) {
        quality.filledFields++;
      } else {
        quality.issues.push(`Missing required field: ${fieldPath}`);
      }
    });
    
    // Check optional but important fields
    const importantFields = [
      'services',
      'profileImage',
      'contact.phone',
      'specialties'
    ];
    
    importantFields.forEach(fieldPath => {
      quality.totalFields++;
      const value = this.getNestedValue(data, fieldPath);
      if (value && (Array.isArray(value) ? value.length > 0 : value.length > 0)) {
        quality.filledFields++;
      } else {
        quality.warnings.push(`Missing important field: ${fieldPath}`);
      }
    });
    
    quality.completeness = (quality.filledFields / quality.totalFields) * 100;
    
    // Calculate average extraction confidence
    const confValues = Object.values(this.extractionConfidence).filter(v => v > 0);
    quality.avgConfidence = confValues.length > 0
      ? (confValues.reduce((a, b) => a + b, 0) / confValues.length * 100)
      : 0;
    
    // Add quality metadata to data
    return {
      ...data,
      _quality: quality,
      _scrapedAt: new Date().toISOString(),
      _nerEnabled: this.config.useNER
    };
  }

  /**
   * Save results to JSON file
   */
  async saveResults(data, outputPath) {
    try {
      const formatted = JSON.stringify(data, null, 2);
      await fs.writeFile(outputPath, formatted, 'utf8');
      return outputPath;
    } catch (error) {
      this.log(`Failed to save results: ${error.message}`, 'error');
      throw error;
    }
  }

  // ============================================
  // NER & MACHINE LEARNING METHODS
  // ============================================

  /**
   * Extract name using Named Entity Recognition
   */
  extractNameWithNER($, html) {
    this.log('  → Trying NER-based name extraction...');
    
    // Get candidate text from headings and hero sections
    const candidates = [];
    $('h1, h2, .header, .hero, .profile-header').each((i, el) => {
      const text = $(el).text().trim();
      if (text.length > 3 && text.length < 100) {
        candidates.push(text);
      }
    });
    
    // Use compromise.js to find person names
    for (const text of candidates) {
      const doc = compromise(text);
      const people = doc.people().out('array');
      
      if (people.length > 0) {
        const name = people[0];
        if (this.isValidPersonName(name)) {
          this.log(`    ✓ NER found name: "${name}"`);
          return name;
        }
      }
    }
    
    // Fallback: look for patterns like "Dr. FirstName LastName"
    for (const text of candidates) {
      const namePattern = /^(?:Dr\.?|Mr\.?|Ms\.?|Mrs\.?|Professor)?\s*([A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/;
      const match = text.match(namePattern);
      if (match && this.isValidPersonName(match[1])) {
        this.log(`    ✓ NER pattern matched: "${match[1]}"`);
        return match[1];
      }
    }
    
    this.log('    ✗ NER could not find name');
    return '';
  }

  /**
   * Extract bio using NLP analysis
   */
  extractBioWithNER($, html) {
    this.log('  → Trying NER-based bio extraction...');
    
    const paragraphs = [];
    $('p, div.bio, div.about-text').each((i, el) => {
      const text = $(el).text().trim();
      if (text.length > 100 && text.length < 2000) {
        paragraphs.push({
          text: text,
          element: el
        });
      }
    });
    
    // Score paragraphs for "bio-ness"
    const scored = paragraphs.map(p => ({
      ...p,
      score: this.scoreBioParagraph(p.text)
    }));
    
    // Sort by score
    scored.sort((a, b) => b.score - a.score);
    
    if (scored.length > 0 && scored[0].score > 0.5) {
      this.log(`    ✓ NER found bio (score: ${scored[0].score.toFixed(2)})`);
      return this.cleanText(scored[0].text);
    }
    
    this.log('    ✗ NER could not find bio');
    return '';
  }

  /**
   * Score a paragraph for how likely it is to be a bio
   */
  scoreBioParagraph(text) {
    let score = 0;
    const doc = compromise(text);
    
    // Has first-person pronouns (strong indicator)
    if (doc.match('(I|my|me)').found) score += 0.3;
    
    // Has professional terms
    const professionalTerms = [
      'therapist', 'counselor', 'psychologist', 'coach', 'practitioner',
      'licensed', 'certified', 'experience', 'practice', 'approach',
      'specialize', 'help', 'clients', 'patients'
    ];
    const termCount = professionalTerms.filter(term => 
      text.toLowerCase().includes(term)
    ).length;
    score += Math.min(termCount * 0.1, 0.3);
    
    // Has years of experience mentioned
    if (/\d+\s*years?\s*(of\s*)?experience/i.test(text)) score += 0.2;
    
    // Has credentials (PhD, MD, etc.)
    if (/\b(PhD|MD|PsyD|LCSW|LMFT|MA|MS)\b/i.test(text)) score += 0.15;
    
    // Has education/training mentioned
    if (doc.match('(university|college|degree|training|studied)').found) score += 0.1;
    
    // Length is appropriate (150-800 words is ideal for bio)
    const wordCount = text.split(/\s+/).length;
    if (wordCount >= 50 && wordCount <= 400) {
      score += 0.1;
    } else if (wordCount > 400) {
      score -= 0.1; // Penalty for too long
    }
    
    return Math.min(score, 1.0);
  }

  /**
   * Extract credentials using entity recognition
   */
  extractCredentialsWithNER($, html) {
    this.log('  → Trying NER-based credential extraction...');
    
    const credentials = [];
    const text = $('body').text();
    
    // Find degree patterns
    const degreePatterns = [
      /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s*,?\s*(PhD|Ph\.D\.|MD|M\.D\.|PsyD|Psy\.D\.|EdD|Ed\.D\.|MA|M\.A\.|MS|M\.S\.)/gi,
      /(PhD|Ph\.D\.|MD|M\.D\.|PsyD|Psy\.D\.)\s+in\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/gi,
      /(Licensed|Certified)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/gi
    ];
    
    for (const pattern of degreePatterns) {
      let match;
      while ((match = pattern.exec(text)) !== null) {
        const credential = {
          title: match[0],
          institution: '',
          year: '',
          description: ''
        };
        
        // Look for year nearby (within 20 chars)
        const surroundingText = text.substring(
          Math.max(0, match.index - 50),
          Math.min(text.length, match.index + match[0].length + 50)
        );
        const yearMatch = surroundingText.match(/\b(19|20)\d{2}\b/);
        if (yearMatch) {
          credential.year = yearMatch[0];
        }
        
        credentials.push(credential);
      }
    }
    
    if (credentials.length > 0) {
      this.log(`    ✓ NER found ${credentials.length} credentials`);
    }
    
    // Remove duplicates
    return credentials.filter((c, index, self) =>
      index === self.findIndex(t => t.title === c.title)
    ).slice(0, 5); // Limit to 5
  }

  /**
   * Validate if text is a real person name
   */
  isValidPersonName(name) {
    if (!name) return false;
    
    // Must have at least first and last name
    const words = name.trim().split(/\s+/);
    if (words.length < 2) return false;
    
    // Each word should be capitalized
    if (!words.every(w => /^[A-Z]/.test(w))) return false;
    
    // Shouldn't be navigation terms
    const invalidWords = ['home', 'about', 'contact', 'services', 'welcome', 'menu'];
    const lower = name.toLowerCase();
    if (invalidWords.some(word => lower.includes(word))) return false;
    
    // Shouldn't be too long (probably not a name)
    if (words.length > 5) return false;
    
    return true;
  }

  /**
   * Calculate confidence score for extracted name
   */
  assessNameConfidence(name) {
    if (!name) return 0;
    
    let score = 0;
    const words = name.split(/\s+/);
    
    // Has appropriate length (2-4 words is typical)
    if (words.length >= 2 && words.length <= 4) score += 0.4;
    
    // All words capitalized
    if (words.every(w => /^[A-Z]/.test(w))) score += 0.3;
    
    // Has title (Dr., Mr., etc.)
    if (/^(Dr|Mr|Ms|Mrs|Professor)\.?\s/i.test(name)) score += 0.2;
    
    // Reasonable length
    if (name.length >= 5 && name.length <= 50) score += 0.1;
    
    return Math.min(score, 1.0);
  }

  /**
   * Calculate confidence score for extracted bio
   */
  assessBioConfidence(bio) {
    if (!bio) return 0;
    
    let score = 0;
    
    // Good length (100-1000 chars is ideal)
    if (bio.length >= 100 && bio.length <= 1000) {
      score += 0.3;
    } else if (bio.length > 50) {
      score += 0.1;
    }
    
    // Has first-person pronouns (typical for bios)
    if (/\b(I|my|me|I'm|I've)\b/i.test(bio)) score += 0.2;
    
    // Has professional terms
    const professionalTerms = [
      'licensed', 'certified', 'therapist', 'counselor', 'psychologist',
      'experience', 'practice', 'clients', 'specialize'
    ];
    const termCount = professionalTerms.filter(term =>
      bio.toLowerCase().includes(term)
    ).length;
    score += Math.min(termCount * 0.1, 0.3);
    
    // Has credentials mentioned
    if (/\b(PhD|MD|PsyD|LCSW|LMFT|licensed|certified)\b/i.test(bio)) score += 0.2;
    
    return Math.min(score, 1.0);
  }

  /**
   * Calculate confidence score for extracted title
   */
  assessTitleConfidence(title) {
    if (!title) return 0;
    
    let score = 0;
    
    // Has professional keywords
    const professionalKeywords = [
      'therapist', 'counselor', 'psychologist', 'psychiatrist', 'coach',
      'licensed', 'certified', 'clinical', 'practitioner', 'doctor'
    ];
    if (professionalKeywords.some(kw => title.toLowerCase().includes(kw))) {
      score += 0.5;
    }
    
    // Has credentials
    if (/\b(PhD|MD|PsyD|EdD|LCSW|LMFT|LPC|LPCC)\b/i.test(title)) score += 0.3;
    
    // Reasonable length
    if (title.length >= 10 && title.length <= 100) score += 0.2;
    
    return Math.min(score, 1.0);
  }

  // ============================================
  // UTILITY METHODS
  // ============================================

  /**
   * Utility: Clean text (whitespace, encoding, etc.)
   */
  cleanText(text) {
    if (!text) return '';
    return text
      .replace(/\s+/g, ' ')
      .replace(/[\r\n]+/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .trim();
  }

  /**
   * Utility: Check if text is a valid name
   */
  isValidName(text) {
    if (!text) return false;
    
    const invalid = [
      'home', 'about', 'contact', 'services', 'welcome',
      'menu', 'navigation', 'header', 'footer'
    ];
    
    return text.length > 2 && 
           text.length < 100 &&
           !invalid.includes(text.toLowerCase());
  }

  /**
   * Utility: Check if text is navigation/UI text
   */
  isNavigationText(text) {
    const navKeywords = [
      'home', 'about', 'contact', 'services', 'menu',
      'copyright', 'privacy', 'terms', 'login', 'sign up'
    ];
    
    const lower = text.toLowerCase();
    return navKeywords.some(keyword => lower.includes(keyword));
  }

  /**
   * Utility: Check if URL is a valid image
   */
  isValidImageUrl(url) {
    if (!url) return false;
    
    const lower = url.toLowerCase();
    
    // Check for common image extensions
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.ico'];
    if (imageExtensions.some(ext => lower.includes(ext))) {
      return true;
    }
    
    // Check for image-related keywords in URL
    const imageKeywords = ['image', 'photo', 'picture', 'avatar', 'profile', 'headshot', 'portrait'];
    if (imageKeywords.some(keyword => lower.includes(keyword))) {
      return true;
    }
    
    // Check for common image hosting/CDN patterns
    const imagePatterns = [
      'placeholder',      // placeholder services
      'unsplash',        // Unsplash
      'pexels',          // Pexels
      'imgur',           // Imgur
      'cloudinary',      // Cloudinary
      'amazonaws.com',   // AWS S3
      'googleusercontent', // Google
      '/uploads/',       // Common upload directory
      '/media/',         // Common media directory
      '/assets/images/', // Common assets directory
      'data:image/'      // Base64 images
    ];
    
    if (imagePatterns.some(pattern => lower.includes(pattern))) {
      return true;
    }
    
    // Check if URL looks like it could be an image (ends with query params but has image extension before)
    if (/\.(jpg|jpeg|png|gif|webp|svg)\?/i.test(url)) {
      return true;
    }
    
    return false;
  }

  /**
   * Utility: Resolve relative URLs to absolute
   */
  resolveUrl(relativeUrl, baseUrl) {
    if (!relativeUrl) return '';
    
    try {
      if (relativeUrl.startsWith('http://') || relativeUrl.startsWith('https://')) {
        return relativeUrl;
      }
      
      const base = new URL(baseUrl);
      const resolved = new URL(relativeUrl, base.origin);
      return resolved.href;
    } catch {
      return relativeUrl;
    }
  }

  /**
   * Utility: Sanitize filename
   */
  sanitizeFilename(name) {
    if (!name) return 'unknown';
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 50);
  }

  /**
   * Utility: Get nested object value by path
   */
  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  /**
   * Utility: Delay execution
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Utility: Logging
   */
  log(message, level = 'info') {
    if (!this.config.verbose && level === 'info') return;
    
    const prefix = {
      info: '[INFO]',
      warn: '[WARN]',
      error: '[ERROR]'
    }[level] || '[INFO]';
    
    console.log(`${prefix} ${message}`);
  }
}

/**
 * Main execution
 */
async function main() {
  const url = process.argv[2];
  
  if (!url) {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║        COMPREHENSIVE PRACTITIONER WEBSITE SCRAPER              ║
╚════════════════════════════════════════════════════════════════╝

Usage:
  node scripts/scrapeData.js <website-url> [options]

Arguments:
  <website-url>    The URL of the practitioner website to scrape

Options:
  --puppeteer      Use Puppeteer for JavaScript-heavy sites
  --no-images      Skip image downloading
  --no-robots      Don't check robots.txt
  --quiet          Minimal output

Examples:
  node scripts/scrapeData.js https://example-therapist.com
  node scripts/scrapeData.js https://spa-site.com --puppeteer
  node scripts/scrapeData.js https://site.com --no-images --quiet

Features:
  ✓ Smart fallback selectors for various site structures
  ✓ Extracts all practitioner data (bio, services, contact, etc.)
  ✓ Downloads and optimizes images
  ✓ Respects robots.txt and rate limits
  ✓ Supports both static and JavaScript-heavy sites
  ✓ Data quality scoring and validation
  ✓ Ethical scraping with retry logic

Output:
  → Scraped data saved to: /data/scraped-data.json
  → Images saved to: /public/images/[practitioner-name]/

Next Steps:
  1. Review the scraped data in /data/scraped-data.json
  2. Format and validate: npm run format
  3. Update your site: Copy formatted data to /data/practitioner.json
    `);
    process.exit(1);
  }
  
  // Parse options
  const options = {
    usePuppeteer: process.argv.includes('--puppeteer'),
    downloadImages: !process.argv.includes('--no-images'),
    respectRobotsTxt: !process.argv.includes('--no-robots'),
    verbose: !process.argv.includes('--quiet')
  };
  
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║        COMPREHENSIVE PRACTITIONER WEBSITE SCRAPER              ║
╚════════════════════════════════════════════════════════════════╝
  `);
  
  const scraper = new PractitionerScraper(options);
  
  try {
    const data = await scraper.scrape(url);
    
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║                     SCRAPING COMPLETE! ✅                       ║
╚════════════════════════════════════════════════════════════════╝

📊 Data Quality Report:
   Completeness: ${data._quality.completeness.toFixed(1)}%
   Filled Fields: ${data._quality.filledFields}/${data._quality.totalFields}
   ${data._quality.avgConfidence ? `Avg. Confidence: ${data._quality.avgConfidence.toFixed(1)}%` : ''}
   ${data._nerEnabled ? '🧠 NER: Enabled' : ''}

${data._quality.extractionConfidence && Object.keys(data._quality.extractionConfidence).length > 0 ? `🎯 Extraction Confidence:
   ${Object.entries(data._quality.extractionConfidence)
     .filter(([k, v]) => v > 0)
     .map(([field, conf]) => `${field}: ${(conf * 100).toFixed(0)}%`)
     .join('\n   ')}
` : ''}
${data._quality.issues.length > 0 ? `⚠️  Issues Found:
   ${data._quality.issues.map(i => '• ' + i).join('\n   ')}
` : ''}
${data._quality.warnings.length > 0 ? `💡 Warnings:
   ${data._quality.warnings.map(w => '• ' + w).join('\n   ')}
` : ''}
📁 Output:
   → Scraped data: /data/scraped-data.json
   ${data.profileImage ? `→ Profile image: ${data.profileImage}` : ''}
   ${data.logoImage ? `→ Logo image: ${data.logoImage}` : ''}

🎯 Next Steps:
   1. Review the scraped data
   2. Format and validate: npm run format
   3. Copy to practitioner.json and customize as needed
    `);
    
  } catch (error) {
    console.error(`
╔════════════════════════════════════════════════════════════════╗
║                     SCRAPING FAILED! ❌                         ║
╚════════════════════════════════════════════════════════════════╝

Error: ${error.message}

Troubleshooting:
  • Verify the URL is correct and accessible
  • Try with --puppeteer flag for JavaScript-heavy sites
  • Check if the site blocks automated access
  • Ensure you have internet connectivity

For help, see: /scripts/README.md
    `);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

// Export for use in other scripts
module.exports = { PractitionerScraper };
