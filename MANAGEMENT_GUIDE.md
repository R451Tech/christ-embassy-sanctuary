# Christ Embassy Sanctuary - Website Management Guide

Complete documentation for managing your church website.

---

## 🚀 Quick Start

### Running the Website

```bash
# 1. Navigate to project folder
cd C:\Users\Reuben\Desktop\CES

# 2. Start the server
npm start

# 3. Open in browser
Website:    http://localhost:3000
Admin Panel: http://localhost:3000/admin
```

---

## 📊 Admin Dashboard

Access at: **http://localhost:3000/admin**

**Default Password:** `CESadmin2026`

### Dashboard Features

| Feature | Description |
|---------|-------------|
| **Stats Overview** | See total events, new messages, total messages |
| **Events Management** | Add, view, and delete upcoming events |
| **Contact Messages** | View all contact form submissions |
| **Service Times** | Update weekly service schedule |

---

## ✏️ How to Update Content

### 1. Updating Events

**Through Admin Dashboard (Recommended):**
1. Go to http://localhost:3000/admin
2. Enter password: `CESadmin2026`
3. Click **Events** tab
4. Fill in:
   - Event Title (e.g., "Sunday Service")
   - Date (select date)
   - Description (e.g., "Join us for worship")
5. Click **Add Event**

**Direct JSON Edit:**
Edit `server/data/events.json`:
```json
{
  "id": 7,
  "title": "Christmas Service",
  "date": "2026-12-25",
  "description": "Special Christmas celebration"
}
```

---

### 2. Updating Service Times

**Through Admin Dashboard:**
1. Go to Admin Dashboard → **Service Times** tab
2. Click on any field to edit directly
3. Click **Save All Changes**

**JSON Location:** `server/data/service-times.json`

```json
[
  { "id": 1, "day": "Sunday", "service": "First Service", "time": "8:00 AM" },
  { "id": 2, "day": "Sunday", "service": "Second Service", "time": "10:00 AM" }
]
```

---

### 3. Managing Contact Form Messages

When someone submits the contact form:
- Messages are saved to `server/data/contact_submissions.json`
- If email is configured, you'll receive an email notification
- View messages in Admin Dashboard → **Contact Messages** tab
- Mark as read when you've responded

---

## 📧 Setting Up Email Notifications

### Step 1: Get a Gmail App Password

1. Go to your Google Account: https://myaccount.google.com
2. Navigate to **Security**
3. Enable **2-Step Verification** (required)
4. Go to **App passwords**
5. Select app: "Mail"
6. Select device: "Windows Computer"
7. Copy the 16-character password

### Step 2: Configure Environment Variables

**Windows (PowerShell):**
```powershell
$env:EMAIL_USER="christembassysanctuary@gmail.com"
$env:EMAIL_PASS="abcd efgh ijkl mnop"  # Your app password (no spaces)
npm start
```

**Windows (Command Prompt):**
```cmd
set EMAIL_USER=christembassysanctuary@gmail.com
set EMAIL_PASS=your-app-password
npm start
```

**Create a startup script (start.bat):**
```batch
@echo off
set EMAIL_USER=christembassysanctuary@gmail.com
set EMAIL_PASS=your-app-password
npm start
```

---

## 📁 File Structure

```
CES/
├── public/
│   ├── index.html        # Homepage
│   ├── about.html        # About page
│   ├── pillars.html      # Five pillars
│   ├── centres.html      # Church centres
│   ├── ministries.html   # Ministries
│   ├── events.html       # Events page
│   ├── contact.html      # Contact page
│   ├── admin.html        # Admin dashboard
│   ├── css/style.css     # Styles
│   ├── js/main.js        # JavaScript
│   └── images/           # Images folder
├── server/
│   ├── index.js          # Backend server
│   └── data/
│       ├── events.json              # Events data
│       ├── service-times.json      # Service times
│       └── contact_submissions.json # Contact messages
├── package.json
└── README.md
```

---

## 🌐 Deployment Guide

### Option 1: Local Network (Same WiFi)

```bash
# Find your IP address
ipconfig

# Modify server/index.js line 76:
app.listen(PORT, '0.0.0.0', () => {  // Add '0.0.0.0'

# Other devices can access via: http://YOUR_IP:3000
```

### Option 2: Netlify (Free Static Hosting)

1. Create a folder called `dist`
2. Copy all files from `public/` into `dist/`
3. Go to https://netlify.com/drop
4. Drag and drop the `dist` folder
5. Your site will be live at a URL like `random-name.netlify.app`

### Option 3: GitHub Pages (Free)

1. Create a GitHub repository
2. Upload the `public/` folder contents
3. Go to Settings → Pages
4. Select "Deploy from branch: main"
5. Your site will be at: `username.github.io/repo-name`

### Option 4: InfinityFree (Free PHP Hosting)

1. Create account at infinityfree.com
2. Upload `public/` folder contents via FTP
3. Your domain will be: `your-account.if.og`

---

## 🎨 Customizing Content

### Changing Contact Information

Edit these files:
- `public/contact.html`
- `public/index.html`
- `public/footer` sections in all pages

### Changing Social Media Links

Search for `facebook.com` or `youtube.com` in all HTML files and replace with actual URLs.

### Changing Colors

Edit `public/css/style.css`:
```css
:root {
    --primary: #1a365d;      /* Navy Blue */
    --secondary: #c9a227;     /* Gold */
    --accent: #2b6cb0;        /* Light Blue */
}
```

---

## 🔒 Security Notes

- Change the admin password in `public/admin.html` (search for `CESadmin2026`)
- Keep your `EMAIL_PASS` private
- For production, use HTTPS

---

## ❓ Troubleshooting

### "Module not found" error
```bash
npm install
```

### Contact form not sending email
- Check EMAIL_USER and EMAIL_PASS are set
- Make sure 2-Step Verification is enabled on Google
- Use an App Password, not your regular password

### Events not updating
- Make sure you're running the server (not just opening HTML files)
- Check `server/data/events.json` exists

### Admin panel shows blank
- Make sure server is running on port 3000
- Access via http://localhost:3000/admin (not file://)

---

## 📞 Need Help?

Contact: **christembassysanctuary@gmail.com**

---

*Last Updated: April 2026*
*Christ Embassy Sanctuary - A Place of Restoration and Glory*