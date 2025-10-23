/**
 * Test Script for Comprehensive Practitioner Scraper
 * 
 * This script creates a simple HTML test page and scrapes it
 * to verify all extraction methods work correctly.
 */

const { PractitionerScraper } = require('./scrapeData.js');
const fs = require('fs').promises;
const path = require('path');
const http = require('http');

// Sample HTML for testing
const TEST_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dr. Jane Smith - Licensed Therapist</title>
    <meta name="description" content="Experienced therapist specializing in anxiety, depression, and relationship counseling.">
    <meta name="keywords" content="therapist, counseling, mental health, anxiety, depression">
    <meta property="og:title" content="Dr. Jane Smith - Licensed Therapist">
    <meta property="og:description" content="Compassionate therapy services in Los Angeles">
    <meta property="og:image" content="https://via.placeholder.com/600x600/4A90E2/FFFFFF?text=Dr.+Jane+Smith">
</head>
<body>
    <header>
        <img src="https://via.placeholder.com/200x100/4A90E2/FFFFFF?text=Logo" alt="Practice Logo" class="logo">
        <h1>Dr. Jane Smith</h1>
        <p class="subtitle">Licensed Clinical Psychologist, Ph.D.</p>
    </header>
    
    <section class="hero">
        <h2 class="tagline">Creating a safe space for healing and growth</h2>
    </section>
    
    <section id="about">
        <h2>About Me</h2>
        <p class="bio-text">
            I'm a licensed clinical psychologist with over 15 years of experience helping individuals 
            navigate life's challenges. My approach combines evidence-based therapies with a warm, 
            compassionate style that puts clients at ease.
        </p>
        <p>
            I received my Ph.D. in Clinical Psychology from UCLA and completed my postdoctoral 
            training at the Stanford Medical Center. I'm passionate about helping people discover 
            their inner strength and resilience.
        </p>
        
        <h3>Specialties</h3>
        <ul class="specialties">
            <li>Anxiety Disorders</li>
            <li>Depression</li>
            <li>Relationship Issues</li>
            <li>Trauma & PTSD</li>
            <li>Life Transitions</li>
        </ul>
        
        <h3>Credentials</h3>
        <div class="credential">
            <h4 class="title">Ph.D. in Clinical Psychology</h4>
            <p class="institution">University of California, Los Angeles</p>
            <p class="year">2007</p>
        </div>
        <div class="credential">
            <h4 class="title">Licensed Clinical Psychologist</h4>
            <p class="institution">California Board of Psychology</p>
            <p class="year">2008</p>
        </div>
    </section>
    
    <section id="services">
        <h2>Services Offered</h2>
        
        <div class="service-item">
            <h3 class="service-title">Individual Therapy</h3>
            <p class="service-description">
                One-on-one sessions tailored to your unique needs. We'll work together to identify 
                goals and develop strategies for positive change.
            </p>
            <span class="tag">Adults</span>
            <span class="tag">Adolescents</span>
        </div>
        
        <div class="service-item">
            <h3 class="service-title">Couples Therapy</h3>
            <p class="service-description">
                Help for couples experiencing communication difficulties, conflict, or life transitions. 
                Learn new ways to connect and strengthen your relationship.
            </p>
            <span class="tag">Relationships</span>
            <span class="tag">Communication</span>
        </div>
        
        <div class="service-item">
            <h3 class="service-title">Online Therapy</h3>
            <p class="service-description">
                Convenient virtual sessions via secure video platform. Perfect for busy schedules 
                or those who prefer remote care.
            </p>
            <span class="tag">Teletherapy</span>
            <span class="tag">Flexible</span>
        </div>
    </section>
    
    <section class="approach">
        <h2>My Approach</h2>
        <p>
            I practice from an integrative perspective, drawing from cognitive-behavioral therapy (CBT), 
            mindfulness-based approaches, and psychodynamic theory. Each person is unique, and I tailor 
            my methods to fit your individual needs and goals.
        </p>
    </section>
    
    <section class="testimonials">
        <h2>What Clients Say</h2>
        
        <div class="testimonial">
            <blockquote class="text">
                "Dr. Smith helped me through one of the darkest periods of my life. Her compassion 
                and insight were exactly what I needed to find my way back to myself."
            </blockquote>
            <cite class="name">Sarah M.</cite>
            <p class="role">Individual Therapy Client</p>
        </div>
        
        <div class="testimonial">
            <blockquote class="text">
                "Working with Dr. Smith has transformed our marriage. She gave us tools we use 
                every day to communicate better and support each other."
            </blockquote>
            <cite class="name">Tom & Lisa K.</cite>
            <p class="role">Couples Therapy Clients</p>
        </div>
    </section>
    
    <section class="quote-section">
        <blockquote>
            "The greatest discovery of my generation is that human beings can alter their lives 
            by altering their attitudes of mind."
        </blockquote>
        <cite class="quote-author">William James</cite>
    </section>
    
    <section id="contact">
        <h2>Get In Touch</h2>
        <p class="contact-info">
            <strong>Email:</strong> <a href="mailto:drsmith@example-therapy.com">drsmith@example-therapy.com</a><br>
            <strong>Phone:</strong> (310) 555-0123<br>
            <strong>Address:</strong> 123 Wilshire Blvd, Suite 400, Los Angeles, CA 90025
        </p>
        
        <div class="social-links">
            <a href="https://facebook.com/drjanesmith">Facebook</a>
            <a href="https://instagram.com/drjanesmith">Instagram</a>
            <a href="https://linkedin.com/in/drjanesmith">LinkedIn</a>
        </div>
    </section>
    
    <section id="resources">
        <h2>Helpful Resources</h2>
        <a href="https://www.psychologytoday.com/basics/anxiety" class="resource-link">
            Understanding Anxiety
        </a>
        <a href="https://www.apa.org/topics/depression" class="resource-link">
            Depression Information
        </a>
    </section>
    
    <footer>
        <p>&copy; 2025 Dr. Jane Smith Psychology Practice. All rights reserved.</p>
    </footer>
</body>
</html>
`;

/**
 * Start a simple HTTP server to serve the test HTML
 */
function startTestServer(port = 8765) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(TEST_HTML);
    });
    
    server.listen(port, () => {
      console.log(`✓ Test server started on http://localhost:${port}`);
      resolve(server);
    });
  });
}

/**
 * Run the scraper test
 */
async function runTest() {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║            PRACTITIONER SCRAPER - TEST SUITE                   ║
╚════════════════════════════════════════════════════════════════╝
  `);
  
  let server;
  
  try {
    // Start test server
    console.log('[1/4] Starting test HTTP server...');
    server = await startTestServer();
    
    // Create scraper instance
    console.log('\n[2/4] Creating scraper instance...');
    const scraper = new PractitionerScraper({
      usePuppeteer: false,
      downloadImages: false, // Skip image download for test
      respectRobotsTxt: false,
      verbose: true
    });
    console.log('✓ Scraper instance created\n');
    
    // Run the scraper
    console.log('[3/4] Running scraper on test page...\n');
    const data = await scraper.scrape('http://localhost:8765');
    
    // Validate results
    console.log('\n[4/4] Validating extracted data...\n');
    
    const tests = [
      { name: 'Name extraction', value: data.name, expected: 'Dr. Jane Smith' },
      { name: 'Title extraction', value: data.title, expected: 'Licensed Clinical Psychologist' },
      { name: 'Tagline extraction', value: data.tagline, includes: 'safe space' },
      { name: 'Bio extraction', value: data.bio, includes: 'clinical psychologist' },
      { name: 'Email extraction', value: data.contact.email, expected: 'drsmith@example-therapy.com' },
      { name: 'Phone extraction', value: data.contact.phone, includes: '310' },
      { name: 'Address extraction', value: data.contact.address, includes: 'Los Angeles' },
      { name: 'Services count', value: data.services?.length, min: 3 },
      { name: 'Specialties count', value: data.specialties?.length, min: 4 },
      { name: 'Credentials count', value: data.credentials?.length, min: 2 },
      { name: 'Testimonials count', value: data.testimonials?.length, min: 2 },
      { name: 'Social media count', value: data.socialMedia?.length, min: 3 },
      { name: 'SEO title', value: data.seo?.title, includes: 'Jane Smith' },
      { name: 'Quote extraction', value: data.quote, includes: 'greatest discovery' }
    ];
    
    let passed = 0;
    let failed = 0;
    
    tests.forEach(test => {
      let result = false;
      let details = '';
      
      if (test.expected !== undefined) {
        result = test.value === test.expected;
        details = result ? `✓ "${test.value}"` : `✗ Expected "${test.expected}", got "${test.value}"`;
      } else if (test.includes !== undefined) {
        result = test.value && test.value.toLowerCase().includes(test.includes.toLowerCase());
        details = result ? `✓ Contains "${test.includes}"` : `✗ Should contain "${test.includes}"`;
      } else if (test.min !== undefined) {
        result = test.value >= test.min;
        details = result ? `✓ ${test.value} items` : `✗ Expected at least ${test.min}, got ${test.value}`;
      }
      
      if (result) {
        console.log(`  ✅ ${test.name}: ${details}`);
        passed++;
      } else {
        console.log(`  ❌ ${test.name}: ${details}`);
        failed++;
      }
    });
    
    // Summary
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║                      TEST RESULTS                              ║
╚════════════════════════════════════════════════════════════════╝

Total Tests: ${tests.length}
Passed: ${passed} ✅
Failed: ${failed} ❌
Success Rate: ${((passed / tests.length) * 100).toFixed(1)}%

Data Quality Score: ${data._quality?.completeness.toFixed(1)}%

${failed === 0 ? '🎉 ALL TESTS PASSED!' : '⚠️  Some tests failed - review output above'}
    `);
    
    // Save test output
    const outputPath = path.join(__dirname, '../data/test-scraper-output.json');
    await fs.writeFile(outputPath, JSON.stringify(data, null, 2));
    console.log(`📁 Full scraped data saved to: ${outputPath}\n`);
    
    // Cleanup
    server.close();
    process.exit(failed === 0 ? 0 : 1);
    
  } catch (error) {
    console.error(`
╔════════════════════════════════════════════════════════════════╗
║                      TEST FAILED! ❌                            ║
╚════════════════════════════════════════════════════════════════╝

Error: ${error.message}

Stack trace:
${error.stack}
    `);
    
    if (server) {
      server.close();
    }
    process.exit(1);
  }
}

// Run the test
if (require.main === module) {
  runTest();
}

module.exports = { runTest };


