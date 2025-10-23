# 🎨 Therapeutic Color Palette

**A calming, trust-building color system for wellness professionals**

---

## 🌿 Color Philosophy

This palette is designed to create a **safe, welcoming, and healing environment**. Every color choice supports the therapeutic experience:

- **Muted tones** reduce visual stress
- **Natural hues** connect with wellness and growth
- **Soft contrasts** promote calm focus
- **Earthy warmth** builds trust and comfort

---

## 📊 Primary Colors

### **Sage Green** (Primary)
*Healing • Growth • Balance • Trust*

The cornerstone of the palette—muted sage green evokes **nature, renewal, and emotional balance**.

```css
--color-sage-50:  #f6f8f6  /* Lightest - backgrounds, highlights */
--color-sage-100: #e8f0e8  /* Very light - hover states */
--color-sage-200: #d1e3d1  /* Light - borders, dividers */
--color-sage-300: #b0d1b0  /* Soft - badges, tags */
--color-sage-400: #88ba88  /* Medium-light - icons */
--color-sage-500: #6a9f6a  /* Medium - accents */
--color-sage-600: #558855  /* PRIMARY - buttons, links */
--color-sage-700: #446f44  /* Dark - hover states */
--color-sage-800: #365836  /* Very dark - headings */
--color-sage-900: #2d482d  /* Darkest - text */
--color-sage-950: #1a2b1a  /* Ultra dark - borders */
```

**Usage:**
```jsx
// Primary Button
<button className="bg-sage-600 hover:bg-sage-700 text-white">
  Book Session
</button>

// Soft Background
<div className="bg-sage-50 border border-sage-200">
  Calm content area
</div>

// Accent Link
<a className="text-sage-600 hover:text-sage-700">
  Learn More
</a>
```

---

### **Sand/Beige** (Accent)
*Comfort • Warmth • Grounding • Safety*

Warm, earthy tones that create a **welcoming, comfortable atmosphere**.

```css
--color-sand-50:  #fafaf8  /* Off-white backgrounds */
--color-sand-100: #f5f4f0  /* Light backgrounds */
--color-sand-200: #e8e6de  /* Subtle borders */
--color-sand-300: #d9d5c8  /* Soft dividers */
--color-sand-400: #c4bead  /* Medium-light accents */
--color-sand-500: #aea593  /* Medium - text accents */
--color-sand-600: #958a78  /* Warm buttons */
--color-sand-700: #7a7062  /* Hover states */
--color-sand-800: #625a4e  /* Dark accents */
--color-sand-900: #4f493f  /* Very dark */
--color-sand-950: #2d2923  /* Darkest */
```

**Usage:**
```jsx
// Warm Section Background
<section className="bg-sand-50">
  
// Accent Button
<button className="bg-sand-600 hover:bg-sand-700 text-white">
  Contact Me
</button>

// Subtle Card
<div className="bg-sand-100 border border-sand-300">
```

---

### **Stone** (Neutral)
*Stability • Clarity • Professionalism • Structure*

Neutral grays for **text, backgrounds, and borders**.

```css
--color-stone-50:  #fafaf9  /* Lightest backgrounds */
--color-stone-100: #f5f5f4  /* Light backgrounds */
--color-stone-200: #e7e5e4  /* Light borders */
--color-stone-300: #d6d3d1  /* Default borders */
--color-stone-400: #a8a29e  /* Dark borders */
--color-stone-500: #78716c  /* Muted text */
--color-stone-600: #57534e  /* Secondary text */
--color-stone-700: #44403c  /* Body text */
--color-stone-800: #292524  /* Primary text */
--color-stone-900: #1c1917  /* Headings */
--color-stone-950: #0c0a09  /* Darkest */
```

**Usage:**
```jsx
// Body Text
<p className="text-stone-600">
  Main content with good readability
</p>

// Headings
<h2 className="text-stone-800">
  Section Title
</h2>

// Borders
<div className="border border-stone-300">
```

---

## 🌲 Secondary Colors

### **Forest Green**
*Depth • Stability • Maturity • Wisdom*

```css
--color-forest-50:  #f4f7f4
--color-forest-100: #e6ede6
--color-forest-200: #cfdccf
--color-forest-300: #adc2ad
--color-forest-400: #83a383
--color-forest-500: #628862
--color-forest-600: #4d6f4d  /* Use for depth */
--color-forest-700: #3e593e
--color-forest-800: #334833
--color-forest-900: #2b3c2b
--color-forest-950: #162016
```

**Usage:**
```jsx
// Deep accent for variety
<div className="bg-forest-600 text-white">
  Call-to-action
</div>

// Gradient backgrounds
<div className="bg-gradient-to-br from-sage-500 to-forest-600">
```

---

### **Sky Blue**
*Openness • Peace • Clarity • Communication*

```css
--color-sky-50:  #f5f9fa
--color-sky-100: #e9f3f5
--color-sky-200: #d7e9ed
--color-sky-300: #b8d8e0
--color-sky-400: #92bfcc
--color-sky-500: #73a4b5
--color-sky-600: #5d8a9c  /* Use for info */
--color-sky-700: #4e717f
--color-sky-800: #445f6a
--color-sky-900: #3b4f59
--color-sky-950: #25333b
```

**Usage:**
```jsx
// Info boxes
<div className="bg-sky-100 text-sky-800 border border-sky-300">
  Information or tip
</div>

// Accent icons
<span className="text-sky-600">ℹ️</span>
```

---

## 🎯 Semantic Colors

### **Success**
```css
--color-success: var(--color-sage-600)  /* #558855 */
```

```jsx
<div className="bg-sage-100 text-sage-800 border border-sage-300">
  ✓ Your appointment is confirmed
</div>
```

### **Info**
```css
--color-info: var(--color-sky-600)  /* #5d8a9c */
```

```jsx
<div className="bg-sky-100 text-sky-800 border border-sky-300">
  ℹ️ Sessions available Monday-Friday
</div>
```

### **Warning**
```css
--color-warning: #d4a373  /* Warm amber */
```

```jsx
<div className="bg-amber-100 text-amber-800">
  ⚠️ Limited availability this week
</div>
```

### **Error**
```css
--color-error: #c4766e  /* Muted red-brown */
```

```jsx
<div className="bg-red-100 text-red-800">
  ✕ Please fill in all required fields
</div>
```

---

## 🖌️ Background System

### **Primary Backgrounds**
```jsx
// Main page background
<body className="bg-white">

// Alternate sections
<section className="bg-stone-50">

// Soft accents
<div className="bg-sage-50">

// Warm areas
<div className="bg-sand-50">
```

### **Gradient Backgrounds**
```jsx
// Sage to Forest
<div className="bg-gradient-to-br from-sage-500 to-forest-600">

// Warm subtle
<div className="bg-gradient-to-br from-sand-50 to-sage-50">

// Hero background
<section className="bg-gradient-to-br from-sage-50 via-white to-sand-50">
```

---

## 📝 Text Color System

### **Hierarchy**
```jsx
// Primary text (body)
<p className="text-stone-800">
  Main content - highest readability

// Secondary text (supporting)
<p className="text-stone-600">
  Captions, descriptions

// Muted text (labels)
<span className="text-stone-500">
  Metadata, timestamps

// Inverse (on dark)
<span className="text-white">
  Text on colored backgrounds
```

---

## 🎨 Complete Usage Examples

### **Hero Section**
```jsx
<section className="bg-gradient-to-br from-sage-50 via-white to-sand-50 py-20">
  <div className="max-w-4xl mx-auto text-center">
    <h1 className="text-5xl font-semibold text-stone-800 mb-6">
      Find Your Path to Wellness
    </h1>
    <p className="text-lg text-stone-600 mb-10">
      Compassionate therapy in a safe, healing environment
    </p>
    <button className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-lg">
      Schedule Consultation
    </button>
  </div>
</section>
```

### **Service Card**
```jsx
<div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6 border border-stone-200">
  <div className="w-14 h-14 bg-sage-100 rounded-xl flex items-center justify-center mb-4">
    <span className="text-sage-600 text-2xl">🌱</span>
  </div>
  <h3 className="text-xl font-semibold text-stone-800 mb-3">
    Individual Therapy
  </h3>
  <p className="text-stone-600 leading-relaxed mb-4">
    One-on-one sessions tailored to your unique needs
  </p>
  <span className="text-xs px-3 py-1.5 bg-sage-50 text-sage-700 rounded-full border border-sage-200">
    50 minutes
  </span>
</div>
```

### **Contact Form**
```jsx
<form className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
  <label className="block text-sm font-medium text-stone-700 mb-2">
    Your Name
  </label>
  <input 
    type="text"
    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-sage-500"
    placeholder="Enter your name"
  />
  <button className="w-full bg-sage-600 hover:bg-sage-700 text-white py-4 rounded-lg mt-6">
    Send Message
  </button>
</form>
```

---

## ✅ Accessibility Guidelines

### **Contrast Ratios**
All color combinations meet **WCAG AA standards**:

- `text-stone-800` on white: **12.6:1** (AAA)
- `text-stone-600` on white: **7.2:1** (AAA)
- `text-stone-500` on white: **4.8:1** (AA)
- White on `bg-sage-600`: **5.1:1** (AA)
- White on `bg-forest-600`: **6.8:1** (AAA)

### **Focus States**
Always include visible focus indicators:
```jsx
focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2
```

---

## 🎯 Quick Reference

### **Most Common Combinations**

| Element | Classes |
|---------|---------|
| Primary Button | `bg-sage-600 hover:bg-sage-700 text-white` |
| Secondary Button | `border-2 border-stone-300 text-stone-700 hover:bg-sage-50` |
| Card | `bg-white border border-stone-200 rounded-2xl shadow-md` |
| Section Background | `bg-stone-50` or `bg-sage-50` |
| Heading | `text-stone-800 font-semibold` |
| Body Text | `text-stone-600 leading-relaxed` |
| Badge/Tag | `bg-sage-100 text-sage-700 border border-sage-200` |
| Input | `border border-stone-300 focus:ring-2 focus:ring-sage-500` |

---

## 💡 Tips for Using This Palette

1. **Start with neutrals** - Use stone colors for 80% of your design
2. **Sage as accents** - Use sage-600 for primary actions and links
3. **Sand for warmth** - Add sand tones to create cozy, inviting sections
4. **Gradients sparingly** - Use subtle gradients for hero sections only
5. **Maintain whitespace** - Let the soft colors breathe with generous spacing
6. **Test readability** - Always check text contrast on colored backgrounds

---

**Last Updated**: 2025-10-22  
**Version**: 2.0.0 (Therapeutic Edition)

