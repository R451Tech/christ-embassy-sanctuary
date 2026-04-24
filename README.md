# Christ Embassy Sanctuary (CES) Website

A full-stack responsive church website built with HTML5, CSS3, JavaScript, and Node.js.

## Quick Start

### Option 1: Static (No Backend)
Simply open `public/index.html` in your browser.

### Option 2: Full Stack (Recommended)
```bash
npm install
start.bat
```
Or manually:
```bash
npm start
```

**Access Points:**
- Website: http://localhost:3000
- Admin: http://localhost:3000/admin

**Admin Password:** `CESadmin2026`

## Features

| Feature | Description |
|---------|-------------|
| Responsive Design | Mobile-first, works on all devices |
| Five Pillars | Fellowship, Prayer, The Word, Faith, Giving |
| Church Centres | Mtondia & Maweni locations |
| CES TV Integration | YouTube channel integration |
| Ministries | Worship, Men's, Ladies, Children's, Youth |
| Events System | Dynamic updates via JSON |
| Contact Form | With email notifications |
| Admin Dashboard | Manage events, contacts, service times |
| Social Media | Facebook & YouTube links |

## Project Structure

```
CES/
├── public/
│   ├── index.html        # Homepage
│   ├── about.html        # About page
│   ├── pillars.html       # Five pillars
│   ├── centres.html       # Church centres
│   ├── ministries.html    # Ministries
│   ├── events.html        # Events page
│   ├── contact.html       # Contact page
│   ├── admin.html         # Admin dashboard
│   ├── css/style.css      # Styles
│   ├── js/main.js         # JavaScript
│   └── images/            # Images
├── server/
│   ├── index.js           # Backend
│   └── data/
│       ├── events.json              # Events
│       ├── service-times.json      # Service times
│       └── contact_submissions.json # Messages
├── start.bat              # Quick launcher
├── MANAGEMENT_GUIDE.md    # Full documentation
└── package.json
```

## Admin Dashboard

Access: http://localhost:3000/admin

**Manage:**
- Add/delete events
- View contact form submissions
- Update service times
- Mark messages as read

## Email Setup

1. Enable 2-Step Verification on your Gmail
2. Generate an App Password (Google Account → Security → App passwords)
3. Edit `start.bat` and add your credentials:
```batch
set EMAIL_USER=your-email@gmail.com
set EMAIL_PASS=your-16-character-app-password
```

## Deployment

| Platform | Steps |
|----------|-------|
| **Netlify** | Drag `public/` folder to netlify.com/drop |
| **GitHub Pages** | Push to repo, enable Pages in settings |
| **InfinityFree** | Upload `public/` contents via FTP |
| **Local Network** | Set server to listen on `0.0.0.0` |

## Customization

### Colors
Edit `public/css/style.css`:
```css
:root {
    --primary: #1a365d;     /* Navy Blue */
    --secondary: #c9a227;   /* Gold */
    --accent: #2b6cb0;      /* Light Blue */
}
```

### YouTube Channel
Already configured for: https://www.youtube.com/@christembassysanctuarychurchmt

## Contact Info

- **Address:** Box 82282-80109, Mtwapa, Kilifi
- **Phone/SMS:** 0720877207
- **WhatsApp:** +254720877207
- **Email:** christembassysanctuary@gmail.com

## Documentation

See `MANAGEMENT_GUIDE.md` for detailed instructions on:
- Managing events and service times
- Contact form message management
- Email notification setup
- Deployment options
- Troubleshooting

---

Copyright © 2026 Christ Embassy Sanctuary. All rights reserved.
www.christembassysanctuary.org