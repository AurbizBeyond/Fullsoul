# FULL SOUL – Website Setup Guide

## 📁 File Structure
```
fullsoul/
├── index.html        ← Home page
├── about.html        ← About Us page
├── products.html     ← All Products page
├── shirts.html       ← Shirts category page
├── jeans.html        ← Jeans category page
├── trousers.html     ← Trousers category page
├── contact.html      ← Contact Us page
├── style.css         ← All styles (shared)
├── script.js         ← All JavaScript (shared)
├── logo.png          ← ⚠️ ADD YOUR LOGO HERE (rename your file to logo.png)
└── README.md         ← This file
```

---

## 🚀 Quick Start
1. Extract / copy all files into one folder
2. **Rename your logo file** to `logo.png` and place it in the same folder
3. Open `index.html` in any browser — done!

> No build tools, no npm, no server needed. Pure HTML/CSS/JS.

---

## 📧 Setting Up EmailJS (Contact Forms)

Both `index.html` and `contact.html` have contact forms powered by EmailJS.

### Steps:
1. Sign up free at **https://www.emailjs.com**
2. Go to **Email Services** → Add a service (Gmail, Outlook, etc.) → note your **Service ID**
3. Go to **Email Templates** → Create a template with these variables:
   - `{{user_name}}` – sender's name
   - `{{user_email}}` – sender's email
   - `{{user_phone}}` – phone (contact page)
   - `{{subject}}` – subject
   - `{{interest}}` – product interest (contact page)
   - `{{message}}` – message body
   → Note your **Template ID**
4. Go to **Account** → **Public Key** → copy it

### Replace in both `index.html` and `contact.html`:
```js
// Find this block at the bottom of each file and replace:
emailjs.init('YOUR_PUBLIC_KEY');  // ← your public key

// In script.js, find and replace:
const SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← your service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // ← your template ID
const PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';  // ← your public key
```

---

## 🗺️ Setting Up Google Maps

In `contact.html`, find the `<iframe>` inside `.map-wrapper` and replace the `src` with your own embed URL:

1. Go to **Google Maps** (maps.google.com)
2. Search your store/location
3. Click **Share** → **Embed a map**
4. Copy the URL from the `src="..."` attribute
5. Paste it into the iframe `src` in `contact.html`

---

## 🎨 Brand Customization

### Colors (in `style.css`, top of file):
```css
--orange: #FF5500;        ← Brand accent color
--bg:     #080808;        ← Page background
--white:  #F0F0F0;        ← Text color
```

### Contact Details (update in `index.html`, `contact.html`, `footer` in all pages):
- Address: Search for "Bengaluru, Karnataka" and update
- Phone: Search for "+91 98765 43210" and update
- Email: Search for "hello@fullsoulclothing.com" and update

### Instagram Link:
Already linked to `https://www.instagram.com/fullsoulclothing` ✅

---

## 📱 What's Included

| Feature | Status |
|---|---|
| Responsive design (mobile/tablet/desktop) | ✅ |
| Animated hero carousel (3 slides, auto-play, touch swipe) | ✅ |
| Sticky navbar with scroll effect | ✅ |
| Mobile hamburger menu | ✅ |
| Products dropdown in navbar | ✅ |
| Category cards (home → filtered product pages) | ✅ |
| Product grid (home: 9 cards in 3 rows) | ✅ |
| Sale / Hot / New badges on products | ✅ |
| Animated stat counters | ✅ |
| Scroll reveal animations | ✅ |
| EmailJS contact forms | ✅ (needs your credentials) |
| Google Maps embed | ✅ (needs your location URL) |
| FAQ section (Contact page) | ✅ |
| Vision & Mission (About page) | ✅ |
| Footer with social links | ✅ |

---

## 💡 Tips
- To add more products: duplicate any `product-card` block in the relevant HTML page
- To change product prices: find the `product-price` spans and update the text
- To add new pages: copy any existing HTML page as a template
- All images are from Unsplash (free, no attribution required for web use)

---

*Full Soul Clothing © 2025*
