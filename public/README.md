# Public Assets Folder

This folder contains all static assets for your website, including images, icons, and other media files.

## 📁 Required Files

### Images

Add these files to get started:

1. **logo.png** (or logo.svg)
   - Your practice or personal logo
   - Recommended size: 400x200px
   - Format: PNG with transparent background or SVG
   - Used in: Header/Hero section

2. **profile.jpg**
   - Your professional headshot
   - Recommended size: 600x600px (square ratio)
   - Format: JPG or PNG
   - Quality: High-resolution, professional photo
   - Used in: About section

### Optional Files

3. **favicon.ico**
   - Small icon for browser tab
   - Size: 32x32px or 16x16px
   - Generate at: [favicon.io](https://favicon.io)

4. **og-image.jpg**
   - Social media preview image
   - Size: 1200x630px
   - Used when sharing your site on social media

## 🎨 Image Guidelines

### Profile Photo
- **Style**: Professional, approachable
- **Background**: Clean, uncluttered
- **Lighting**: Natural, even lighting
- **Framing**: Head and shoulders or upper body
- **Expression**: Warm, welcoming smile

### Logo
- **Format**: PNG with transparency or SVG
- **Colors**: Match your brand colors
- **Simplicity**: Clean, readable design
- **Scalability**: Should look good at all sizes

## 📐 Image Optimization

Before adding images:

1. **Resize** to recommended dimensions
2. **Compress** using tools like:
   - [TinyPNG](https://tinypng.com)
   - [Squoosh](https://squoosh.app)
   - [ImageOptim](https://imageoptim.com)

3. **Convert** to modern formats:
   - WebP for photos (better compression)
   - SVG for logos and icons

## 🔧 How to Add Images

1. Place your image files in this folder (`/public`)
2. Update `/data/practitioner.json`:

```json
{
  "profileImage": "/profile.jpg",
  "logoImage": "/logo.png"
}
```

3. Access in code: Use `/filename.ext` path

## 📝 File Naming

- Use lowercase
- Use hyphens for spaces
- Be descriptive
- Examples:
  - ✅ `profile-photo.jpg`
  - ✅ `practice-logo.png`
  - ❌ `IMG_1234.jpg`
  - ❌ `My Photo.jpg`

## 🖼️ Additional Assets

You can add more images as needed:

- Service icons
- Background images
- Certificates or credentials
- Office photos
- Additional team member photos

Reference them in your code:

```tsx
<Image src="/office-photo.jpg" alt="Office" width={800} height={600} />
```

## 🎯 Best Practices

1. **Keep file sizes small** (< 200KB for photos)
2. **Use descriptive alt text** in your components
3. **Maintain aspect ratios** to avoid distortion
4. **Backup your original files** before optimization
5. **Test images on different devices**

---

**Need help with images?**
- Hire a photographer for professional headshots
- Use [Canva](https://canva.com) for logo design
- Get stock photos from [Unsplash](https://unsplash.com)

