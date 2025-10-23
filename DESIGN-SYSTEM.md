# 🎨 Design System & Brand Guidelines

Complete typography and brand style system for the Practitioner Website Template.

---

## 📐 Typography System

### **Font Pairing**
- **Body Text**: Modern sans-serif (Geist Sans / System fonts)
- **Headings**: Same sans-serif with semi-bold weight for consistency
- **Accent**: Serif (Georgia) available for special quotes or emphasis

### **Heading Styles**

```jsx
// H1 - Page Titles
<h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800">
  Main Page Title
</h1>

// H2 - Section Headers
<h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
  Section Header
</h2>

// H3 - Subsection Headers
<h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-3">
  Subsection Title
</h3>

// H4 - Card/Component Headers
<h4 className="text-xl font-semibold text-gray-800 mb-2">
  Card Title
</h4>
```

### **Body Text**

```jsx
// Primary Body Text
<p className="text-base md:text-lg text-gray-600 leading-relaxed">
  Main body content with comfortable reading experience.
</p>

// Secondary/Supporting Text
<p className="text-sm text-gray-500 leading-relaxed">
  Supporting information or captions.
</p>

// Large Lead Text
<p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
  Introductory paragraph or important callout.
</p>
```

---

## 🎨 Color Palette

### **Primary: Sage Green** 
*Calming, trustworthy, healing*

```css
--color-sage-50:  #f0f9f4  /* Lightest - backgrounds */
--color-sage-100: #d1f0e0  /* Very light - subtle accents */
--color-sage-500: #10b981  /* Medium - badges, icons */
--color-sage-600: #059669  /* PRIMARY - buttons, links */
--color-sage-700: #047857  /* Hover states */
--color-sage-800: #065f46  /* Dark text accents */
```

**Usage:**
```jsx
// Primary Button
<button className="bg-emerald-600 hover:bg-emerald-700 text-white">
  Primary Action
</button>

// Accent Backgrounds
<div className="bg-emerald-50 border border-emerald-100">
  Highlighted content
</div>

// Links
<a className="text-emerald-600 hover:text-emerald-700">
  Link Text
</a>
```

### **Secondary: Warm Beige/Stone**
*Comfort, warmth, grounding*

```css
--color-warm-50:  #fafaf9  /* Off-white backgrounds */
--color-warm-100: #f5f5f4  /* Light backgrounds */
--color-warm-200: #e7e5e4  /* Borders */
--color-warm-300: #d6d3d1  /* Subtle borders */
--color-warm-500: #78716c  /* Medium gray text */
--color-warm-700: #44403c  /* Dark text */
```

**Usage:**
```jsx
// Section Backgrounds
<section className="bg-stone-50">

// Card Backgrounds
<div className="bg-white border border-stone-200">

// Neutral Text
<p className="text-stone-600">
```

### **Accent: Soft Blue**
*Peace, clarity, openness*

```css
--color-accent-100: #e0f2fe  /* Light backgrounds */
--color-accent-500: #0ea5e9  /* Accent elements */
--color-accent-600: #0284c7  /* Accent hover */
```

**Usage:**
```jsx
// Info Boxes
<div className="bg-sky-100 text-sky-800">
  Informational content
</div>

// Accent Icons
<span className="text-sky-600">🔔</span>
```

### **Semantic Colors**

```jsx
// Success
<div className="text-emerald-600 bg-emerald-50">
  Success message
</div>

// Info
<div className="text-sky-600 bg-sky-50">
  Information
</div>

// Warning
<div className="text-amber-600 bg-amber-50">
  Warning message
</div>

// Error
<div className="text-red-600 bg-red-50">
  Error message
</div>
```

---

## 🔘 Button System

### **Primary Button**
```jsx
<button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
  Primary Action
</button>
```

### **Secondary Button**
```jsx
<button className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-base font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2">
  Secondary Action
</button>
```

### **Button Sizes**

```jsx
// Large Button
<button className="px-10 py-5 text-lg rounded-2xl">
  Large CTA
</button>

// Default Button
<button className="px-8 py-4 text-base rounded-xl">
  Default
</button>

// Small Button
<button className="px-6 py-3 text-sm rounded-lg">
  Small
</button>
```

### **Button Variants**

```jsx
// Pill/Rounded Full
<button className="px-8 py-3.5 rounded-full bg-emerald-600 text-white">
  Rounded Button
</button>

// Outline Button
<button className="px-8 py-3 border-2 border-emerald-600 text-emerald-600 rounded-xl hover:bg-emerald-50">
  Outline
</button>

// Ghost Button
<button className="px-8 py-3 text-emerald-600 hover:bg-emerald-50 rounded-xl">
  Ghost
</button>
```

---

## 📦 Card System

### **Standard Card**
```jsx
<div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200">
  <h3 className="text-xl font-semibold text-gray-800 mb-3">
    Card Title
  </h3>
  <p className="text-gray-600 leading-relaxed">
    Card content
  </p>
</div>
```

### **Feature Card**
```jsx
<div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-stone-100">
  {/* Icon */}
  <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
    <span className="text-3xl">🌿</span>
  </div>
  
  {/* Content */}
  <h3 className="text-xl font-semibold text-gray-800 mb-3">
    Feature Title
  </h3>
  <p className="text-gray-600 leading-relaxed mb-4">
    Feature description
  </p>
  
  {/* Tags */}
  <div className="flex flex-wrap gap-2">
    <span className="text-xs px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full font-medium">
      Tag
    </span>
  </div>
</div>
```

---

## 📝 Form Elements

### **Input Field**
```jsx
<div>
  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
    Your Name
  </label>
  <input
    type="text"
    id="name"
    className="w-full px-4 py-3 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
    placeholder="Enter your name"
  />
</div>
```

### **Textarea**
```jsx
<div>
  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
    Message
  </label>
  <textarea
    id="message"
    rows={5}
    className="w-full px-4 py-3 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 resize-none"
    placeholder="Your message..."
  />
</div>
```

---

## 📏 Spacing System

### **Section Spacing**
```jsx
// Standard Section
<section className="py-20">

// Large Section
<section className="py-20 lg:py-28">

// Extra Large Section
<section className="py-24 lg:py-32">
```

### **Container Widths**
```jsx
// Standard Container
<div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

// Narrow Container (for content)
<div className="max-w-4xl mx-auto px-6">

// Wide Container (for grids)
<div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
```

### **Grid Spacing**
```jsx
// Standard Grid
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">

// Tight Grid
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// Loose Grid
<div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
```

---

## 🎭 Common Patterns

### **Section Header**
```jsx
<div className="text-center mb-16">
  <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 mb-4">
    Section Title
  </h2>
  <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
    Section description or tagline
  </p>
</div>
```

### **Info Box**
```jsx
<div className="p-6 bg-emerald-50/50 rounded-xl border border-emerald-100">
  <h4 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
    <span className="text-emerald-600">ℹ️</span>
    Important Information
  </h4>
  <p className="text-sm text-gray-600 leading-relaxed">
    Helpful context or additional details.
  </p>
</div>
```

### **Badge/Tag**
```jsx
<span className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-full text-sm font-medium border border-emerald-100">
  Tag Label
</span>
```

---

## ♿ Accessibility

### **Focus States**
All interactive elements include visible focus states:
```jsx
focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
```

### **Color Contrast**
- Primary text (`text-gray-800`) on white: **AAA compliant**
- Secondary text (`text-gray-600`) on white: **AA compliant**
- Buttons maintain minimum 4.5:1 contrast ratio

### **Semantic HTML**
Always use proper semantic elements (`<button>`, `<nav>`, `<main>`, etc.)

---

## 🌐 Responsive Design

### **Breakpoints**
```
sm:  640px  (Small tablets)
md:  768px  (Tablets)
lg:  1024px (Desktops)
xl:  1280px (Large desktops)
2xl: 1536px (Extra large)
```

### **Mobile-First Example**
```jsx
<h1 className="text-3xl md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
  {/* Cards */}
</div>
```

---

## 📚 Quick Reference

### **Class Combinations to Memorize**

**Heading:**
```
text-3xl md:text-4xl font-semibold text-gray-800 mb-4
```

**Body:**
```
text-base md:text-lg text-gray-600 leading-relaxed
```

**Button:**
```
bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
```

**Card:**
```
bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200
```

**Input:**
```
w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
```

---

## 🎯 Brand Voice

When writing content for this template:

- **Tone**: Warm, professional, approachable
- **Voice**: Supportive, understanding, expert
- **Language**: Clear, jargon-free, compassionate
- **Style**: Conversational yet professional

---

**Last Updated**: 2025-10-22  
**Version**: 1.0.0

