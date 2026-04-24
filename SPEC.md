# Christ Embassy Sanctuary (CES) - Website Specification

## 1. Project Overview

- **Project Name:** Christ Embassy Sanctuary Website
- **Domain:** jccmombasa.org (simulation for free-hosted domain)
- **Type:** Full-stack responsive church website
- **Core Functionality:** Church information portal with contact form, events, multi-centre locations, and media integration
- **Target Users:** Church members, visitors, and online congregation

---

## 2. Technology Stack

### Frontend
- HTML5
- CSS3 (Flexbox + Grid)
- JavaScript (Vanilla ES6+)
- No external frameworks (pure CSS for lightweight)

### Backend
- Node.js with Express
- JSON file storage for events
- Nodemailer for contact form emails

---

## 3. UI/UX Specification

### Color Palette
- **Primary:** `#1a365d` (Deep Navy Blue)
- **Secondary:** `#c9a227` (Gold)
- **Accent:** `#2b6cb0` (Light Blue)
- **Background:** `#ffffff` (White)
- **Light Background:** `#f7fafc` (Off-white)
- **Text Primary:** `#1a202c` (Dark Gray)
- **Text Secondary:** `#4a5568` (Medium Gray)
- **Success:** `#38a169` (Green)

### Typography
- **Headings:** "Playfair Display", serif
- **Body:** "Open Sans", sans-serif
- **Heading Sizes:**
  - H1: 3rem
  - H2: 2.25rem
  - H3: 1.5rem
- **Body Size:** 1rem (16px)
- **Line Height:** 1.6

### Spacing System
- XS: 0.5rem
- SM: 1rem
- MD: 2rem
- LG: 4rem
- XL: 6rem

### Layout
- **Max Width:** 1200px
- **Responsive Breakpoints:**
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Visual Effects
- **Box Shadow:** `0 4px 6px rgba(0, 0, 0, 0.1)`
- **Hover Transitions:** 0.3s ease
- **Border Radius:** 8px (cards), 4px (buttons)

---

## 4. Page Structure

### 4.1 Navigation (Fixed Header)
- Logo (left)
- Nav Links (center):
  - Home
  - About
  - Our Pillars (dropdown)
  - Centres
  - Ministries (dropdown)
  - Events
  - Contact
- CTA Button (right): "Join Us"

### 4.2 Home Page (index.html)

#### Hero Section
- Background: Church image with overlay
- Headline: "Welcome to Christ Embassy Sanctuary"
- Subheadline: "A Place of Restoration and Glory"
- CTA Buttons: "Join Us" | "Watch CES TV"

#### Five Pillars Preview
- 5 cards displaying:
  - Fellowship (icon: people)
  - Prayer (icon: hands)
  - The Word (icon: book)
  - Faith (icon: star)
  - Giving (icon: heart)

#### About Ministry Preview
- Brief description (2-3 sentences)
- "Learn More" button

#### Our Centres Preview
- Mtondia, Maweni cards with images

#### CES TV Section
- YouTube icon button
- Label: "WATCH CES TV"
- Embedded video player

#### Events Section
- Upcoming events list
- Service times display

#### Contact Section
- Address, Phone, Email
- Quick contact form

#### Social Media Section
- Facebook, YouTube icons

### 4.3 About Page (about.html)
- Ministry history
- Mission statement
- Vision statement

### 4.4 Our Pillars Page (pillars.html)
- 5 sections with icons and descriptions:
  - Fellowship
  - Prayer
  - The Word
  - Faith
  - Giving

### 4.5 Centres Page (centres.html)
- Mtondia Centre (image + description)
- Maweni Centre (image + description)

### 4.6 Ministries Page (ministries.html)
- Worship Ministry
- Men's Ministry
- Ladies Ministry
- Children's Ministry
- Youth Ministry

### 4.7 Events Page (events.html)
- Dynamic events from JSON
- Service times table

### 4.8 Contact Page (contact.html)
- Full contact form
- Contact information
- Map (optional embed)

---

## 5. Functionality Specification

### 5.1 Navigation
- Sticky header on scroll
- Mobile hamburger menu
- Dropdown menus for "Our Pillars" and "Ministries"

### 5.2 Contact Form
- Fields: Name, Email, Phone, Subject, Message
- Validation: Required fields, email format
- Backend: Node.js Express + Nodemailer
- Success/Error feedback

### 5.3 Events System
- Load from events.json
- Display upcoming events
- Service times section

### 5.4 Video Integration
- YouTube embed player
- Channel link button

### 5.5 Social Links
- Facebook page link
- Apostle Zabron Muchohi Facebook
- YouTube channel link

---

## 6. Folder Structure

```
CES/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── logo.png
│   │   ├── hero.jpg
│   │   ├── centre-mtondia.jpg
│   │   ├── centre-maweni.jpg
│   │   └── pillars/
│   │       ├── fellowship.png
│   │       ├── prayer.png
│   │       ├── word.png
│   │       ├── faith.png
│   │       └── giving.png
│   ├── index.html
│   ├── about.html
│   ├── pillars.html
│   ├── centres.html
│   ├── ministries.html
│   ├── events.html
│   └── contact.html
├── server/
│   ├── data/
│   │   └── events.json
│   ├── routes/
│   │   └── contact.js
│   └── index.js
├── package.json
└── README.md
```

---

## 7. Acceptance Criteria

### Visual
- [ ] Church-themed color scheme applied (navy, gold, white)
- [ ] Responsive on mobile, tablet, desktop
- [ ] Smooth hover animations
- [ ] Clean, professional typography

### Functionality
- [ ] All navigation links work
- [ ] Dropdown menus function
- [ ] Contact form submits to backend
- [ ] Events load from JSON
- [ ] YouTube embed displays
- [ ] Social links open in new tab

### Technical
- [ ] Semantic HTML5
- [ ] No console errors
- [ ] Fast loading (optimized)
- [ ] SEO-friendly structure

---

## 8. Contact Information

- **Address:** Box 82282-80109, Mtwapa, Kilifi
- **Toll Free:** 0720877207
- **SMS:** 0720877207
- **WhatsApp:** +254720877207
- **Email:** christembassysanctuary@gmail.com

---

## 9. Footer

- Navigation links
- Social icons
- Copyright: "© 2026 Christ Embassy Sanctuary - www.christembassysanctuary.org - All rights reserved"