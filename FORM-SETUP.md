# 📬 Contact Form Setup Guide

The contact form in this template includes full client-side validation and is ready to connect to a form backend service. Follow these instructions to get it working.

---

## ⚡ Fastest Setup (Automated Script)

**New!** Use our automated setup script to configure Formspree in under 60 seconds:

```bash
./scripts/setup-formspree.sh
```

The script will:
- ✅ Guide you through creating a Formspree account
- ✅ Automatically configure your `.env.local` file
- ✅ Provide testing instructions

**Don't have a Formspree account yet?** The script includes step-by-step instructions!

---

## 🚀 Manual Setup (Formspree - Recommended)

**Formspree** is the easiest way to get your contact form working. It offers a generous free tier and requires no backend coding.

### Step 1: Create a Formspree Account

1. Go to [https://formspree.io](https://formspree.io)
2. Sign up for a free account
3. Click "New Form" and give it a name (e.g., "Contact Form")
4. Copy your form endpoint (it will look like: `https://formspree.io/f/YOUR_FORM_ID`)

### Step 2: Configure Your Project

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

**Replace `YOUR_FORM_ID` with your actual Formspree form ID.**

### Step 3: Restart Your Development Server

```bash
npm run dev
```

### Step 4: Test Your Form

1. Visit `http://localhost:3000`
2. Scroll to the contact form
3. Fill it out and submit
4. Check your Formspree dashboard for submissions
5. You'll also receive email notifications (configured in Formspree settings)

---

## ✨ Features Included

Your contact form already includes:

- ✅ **Client-side validation** - Real-time error messages
- ✅ **Email format validation** - Ensures valid email addresses
- ✅ **Required field indicators** - Red asterisks for required fields
- ✅ **Loading states** - Spinner animation during submission
- ✅ **Success messages** - Green notification when message is sent
- ✅ **Error handling** - User-friendly error messages with fallback to direct email
- ✅ **Accessibility** - ARIA labels and proper form semantics
- ✅ **Form reset** - Automatically clears after successful submission
- ✅ **Disabled state** - Prevents duplicate submissions

---

## 🔧 Alternative Backend Options

### Option 1: Custom API Endpoint

If you have your own backend, update the form endpoint:

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://your-api.com/api/contact
```

Your API should accept POST requests with this structure:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to schedule a consultation.",
  "_subject": "New contact form submission from John Doe"
}
```

### Option 2: Netlify Forms

If deploying to Netlify, you can use their built-in form handling:

1. Open `/src/components/Contact.tsx`
2. Update the form tag:
   ```jsx
   <form 
     className="space-y-6" 
     onSubmit={handleSubmit} 
     name="contact" 
     method="POST" 
     data-netlify="true"
   >
   ```
3. Deploy to Netlify
4. Forms will appear in your Netlify dashboard

### Option 3: SendGrid

For more control, use SendGrid's API:

1. Sign up at [https://sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Create a serverless function in `/pages/api/contact.ts`
4. Use the SendGrid Node.js library

### Option 4: EmailJS

Another client-side option:

1. Sign up at [https://www.emailjs.com](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Update the form submission logic in `Contact.tsx`

---

## 📝 Customization

### Change Validation Rules

Edit `/src/components/Contact.tsx` in the `validateForm` function:

```typescript
// Name validation
if (!formData.name.trim()) {
  newErrors.name = 'Name is required';
} else if (formData.name.trim().length < 2) {
  newErrors.name = 'Name must be at least 2 characters';
}

// Email validation
if (!formData.email.trim()) {
  newErrors.email = 'Email is required';
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  newErrors.email = 'Please enter a valid email address';
}

// Message validation
if (!formData.message.trim()) {
  newErrors.message = 'Message is required';
} else if (formData.message.trim().length < 10) {
  newErrors.message = 'Message must be at least 10 characters';
}
```

### Add Additional Fields

To add a phone number field:

1. Update the `FormData` interface:
   ```typescript
   interface FormData {
     name: string;
     email: string;
     phone: string;  // Add this
     message: string;
   }
   ```

2. Add the field in the form JSX (around line 311):
   ```jsx
   <div>
     <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
       Phone Number
     </label>
     <input
       type="tel"
       id="phone"
       name="phone"
       value={formData.phone}
       onChange={handleChange}
       className="w-full px-4 py-3 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
       placeholder="(555) 123-4567"
     />
   </div>
   ```

3. Update the initial state:
   ```typescript
   const [formData, setFormData] = useState<FormData>({
     name: '',
     email: '',
     phone: '',  // Add this
     message: ''
   });
   ```

### Customize Success/Error Messages

Edit lines 220-248 in `/src/components/Contact.tsx`:

```jsx
{/* Success Message */}
{status === 'success' && (
  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
    <h4 className="text-sm font-semibold text-emerald-800 mb-1">
      Your custom success message!
    </h4>
    <p className="text-sm text-emerald-700">
      Custom details about what happens next...
    </p>
  </div>
)}
```

---

## 🧪 Testing

### Test Validation

Try submitting the form with:
- ❌ Empty fields → Should show "Field is required"
- ❌ Invalid email (e.g., "test@") → Should show "Please enter a valid email"
- ❌ Short message (< 10 chars) → Should show "Message must be at least 10 characters"
- ✅ Valid data → Should submit successfully

### Test Loading State

1. Fill out the form
2. Click "Send Message"
3. You should see:
   - Button text changes to "Sending..."
   - Spinner icon appears
   - Form fields become disabled
   - Button becomes gray and unclickable

### Test Success State

After successful submission:
- ✅ Green success message appears
- ✅ Form fields are cleared
- ✅ Success message auto-hides after 5 seconds

### Test Error State

If submission fails:
- ❌ Red error message appears
- ❌ Direct email link is provided as fallback
- ❌ Form data is preserved (not cleared)

---

## 🔒 Security Considerations

1. **NEVER expose API keys in client-side code**
   - Use environment variables
   - Keep `.env.local` out of version control (it's in `.gitignore`)

2. **Use HTTPS in production**
   - Formspree and other services handle this automatically

3. **Implement rate limiting**
   - Most form services include this
   - Prevents spam and abuse

4. **Add CAPTCHA for production** (optional)
   - Consider Google reCAPTCHA or hCaptcha
   - Helps prevent bot submissions

---

## 🚨 Troubleshooting

### "Unable to send message" Error

**Possible causes:**
1. Form endpoint not configured
   - Check `.env.local` exists
   - Verify `NEXT_PUBLIC_FORM_ENDPOINT` is set
   - Restart dev server after adding `.env.local`

2. Network issue
   - Check browser console for errors
   - Verify Formspree/API endpoint is accessible

3. CORS issue
   - Formspree handles this automatically
   - For custom APIs, ensure CORS headers are set

### Form Submission Not Appearing

1. Check Formspree dashboard
2. Verify email notifications are enabled in Formspree settings
3. Check spam folder

### Environment Variable Not Working

- Restart your dev server after creating/updating `.env.local`
- Ensure variable starts with `NEXT_PUBLIC_`
- Check for typos in variable name

---

## 📚 Additional Resources

- [Formspree Documentation](https://help.formspree.io/)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [SendGrid API Docs](https://docs.sendgrid.com/)
- [Netlify Forms Docs](https://docs.netlify.com/forms/setup/)

---

## 💡 Pro Tips

1. **Test with a real email** - Don't just check the dashboard, make sure emails arrive
2. **Set up email notifications** - Configure where form submissions are sent
3. **Customize the email subject** - Edit the `_subject` field in the form submission
4. **Monitor spam** - Check your spam folder for legitimate submissions
5. **Back up submissions** - Export from your form service regularly

---

## 🎉 You're All Set!

Your contact form is now fully functional with validation, loading states, and professional error handling. Users will have a smooth experience reaching out to you.

Need help? Check the main [README.md](README.md) or open an issue on GitHub.

