const fs = require('fs');
const path = require('path');

const DATA_DIR = '/tmp/ces-data';
const eventsPath = path.join(DATA_DIR, 'events.json');
const serviceTimesPath = path.join(DATA_DIR, 'service-times.json');
const contactSubmissionsPath = path.join(DATA_DIR, 'contact_submissions.json');
const settingsPath = path.join(DATA_DIR, 'settings.json');

function ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
}

function readJSON(filePath, defaultValue = []) {
    ensureDataDir();
    try {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
    } catch (err) {
        console.error(`Error reading ${filePath}:`, err);
    }
    return defaultValue;
}

function writeJSON(filePath, data) {
    ensureDataDir();
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error(`Error writing ${filePath}:`, err);
        return false;
    }
}

function initDefaults() {
    ensureDataDir();
    if (!fs.existsSync(eventsPath)) {
        writeJSON(eventsPath, [
            { id: 1, title: "Sunday Service", date: "2026-04-27", description: "Join us for worship and the Word" },
            { id: 2, title: "Prayer Summit", date: "2026-05-03", description: "A night of prayer and intercession" },
            { id: 3, title: "Youth Conference", date: "2026-05-10", description: "Annual youth gathering" }
        ]);
    }
    if (!fs.existsSync(serviceTimesPath)) {
        writeJSON(serviceTimesPath, [
            { id: 1, day: "Sunday", service: "First Service", time: "8:00 AM" },
            { id: 2, day: "Sunday", service: "Second Service", time: "10:00 AM" },
            { id: 3, day: "Tuesday", service: "Bible Study", time: "6:00 PM" },
            { id: 4, day: "Thursday", service: "Prayer Meeting", time: "5:00 AM" },
            { id: 5, day: "Friday", service: "Deliverance Service", time: "6:00 PM" }
        ]);
    }
    if (!fs.existsSync(contactSubmissionsPath)) {
        writeJSON(contactSubmissionsPath, []);
    }
    if (!fs.existsSync(settingsPath)) {
        writeJSON(settingsPath, { adminPassword: 'CESadmin2026' });
    }
}

initDefaults();

module.exports = (req, res) => {
    const { method, query, body } = req;
    const pathParts = req.url.split('?')[0].split('/').filter(Boolean);
    const endpoint = pathParts.slice(1).join('/');

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
        return res.status(200).end();
    }

    // GET /api/events
    if (endpoint === 'events' && method === 'GET') {
        return res.status(200).json(readJSON(eventsPath));
    }

    // POST /api/events
    if (endpoint === 'events' && method === 'POST') {
        const events = readJSON(eventsPath);
        const newEvent = {
            id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
            title: body.title,
            date: body.date,
            description: body.description || ''
        };
        events.push(newEvent);
        writeJSON(eventsPath, events);
        return res.status(200).json({ success: true, event: newEvent });
    }

    // DELETE /api/events/:id
    if (endpoint.startsWith('events/') && method === 'DELETE') {
        const id = parseInt(endpoint.split('/')[1]);
        let events = readJSON(eventsPath);
        events = events.filter(e => e.id !== id);
        writeJSON(eventsPath, events);
        return res.status(200).json({ success: true });
    }

    // GET /api/service-times
    if (endpoint === 'service-times' && method === 'GET') {
        return res.status(200).json(readJSON(serviceTimesPath));
    }

    // POST /api/service-times
    if (endpoint === 'service-times' && method === 'POST') {
        writeJSON(serviceTimesPath, body);
        return res.status(200).json({ success: true });
    }

    // GET /api/contact-submissions
    if (endpoint === 'contact-submissions' && method === 'GET') {
        return res.status(200).json(readJSON(contactSubmissionsPath));
    }

    // PUT /api/contact-submissions/:id
    if (endpoint.startsWith('contact-submissions/') && method === 'PUT') {
        const id = parseInt(endpoint.split('/')[1]);
        let submissions = readJSON(contactSubmissionsPath);
        const index = submissions.findIndex(s => s.id === id);
        if (index !== -1) {
            submissions[index].status = 'read';
            writeJSON(contactSubmissionsPath, submissions);
        }
        return res.status(200).json({ success: true });
    }

    // DELETE /api/contact-submissions
    if (endpoint === 'contact-submissions' && method === 'DELETE') {
        writeJSON(contactSubmissionsPath, []);
        return res.status(200).json({ success: true });
    }

    // POST /api/contact
    if (endpoint === 'contact' && method === 'POST') {
        const { name, email, phone, subject, message } = body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email, and message are required' });
        }

        const submissions = readJSON(contactSubmissionsPath);
        submissions.unshift({
            id: submissions.length > 0 ? Math.max(...submissions.map(s => s.id)) + 1 : 1,
            name, email, phone: phone || 'N/A', subject: subject || 'General Inquiry', message,
            timestamp: new Date().toISOString(),
            status: 'new'
        });
        writeJSON(contactSubmissionsPath, submissions);

        // Send email if configured
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                const nodemailer = require('nodemailer');
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL_USER,
                        pass: process.env.EMAIL_PASS
                    }
                });
                transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: process.env.EMAIL_USER,
                    replyTo: email,
                    subject: `New Contact: ${subject || 'General Inquiry'} - ${name}`,
                    html: `<h2>New Contact Form</h2><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone || 'N/A'}</p><p><strong>Message:</strong> ${message}</p><hr><p><em>Received: ${new Date().toLocaleString()}</em></p>`
                });
            } catch (error) {
                console.error('Email error:', error);
            }
        }

        return res.status(200).json({ success: true, message: 'Message sent successfully!' });
    }

    // GET /api/settings
    if (endpoint === 'settings' && method === 'GET') {
        return res.status(200).json({ adminPassword: '********' });
    }

    // POST /api/settings/password
    if (endpoint === 'settings/password' && method === 'POST') {
        const { currentPassword, newPassword } = body;
        const settings = readJSON(settingsPath);
        
        if (settings.adminPassword !== currentPassword) {
            return res.status(401).json({ success: false, message: 'Current password is incorrect' });
        }
        
        settings.adminPassword = newPassword;
        writeJSON(settingsPath, settings);
        return res.status(200).json({ success: true, message: 'Password updated' });
    }

    // GET /api/export
    if (endpoint === 'export' && method === 'GET') {
        return res.status(200).json({
            events: readJSON(eventsPath),
            serviceTimes: readJSON(serviceTimesPath),
            contactSubmissions: readJSON(contactSubmissionsPath),
            exportedAt: new Date().toISOString()
        });
    }

    // Default
    return res.status(200).json({ 
        message: 'CES API Serverless', 
        status: 'running',
        endpoints: [
            '/api/events',
            '/api/service-times',
            '/api/contact',
            '/api/contact-submissions',
            '/api/settings'
        ]
    });
};