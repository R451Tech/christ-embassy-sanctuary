const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const eventsPath = path.join(__dirname, '../server/data/events.json');
const serviceTimesPath = path.join(__dirname, '../server/data/service-times.json');
const contactSubmissionsPath = path.join(__dirname, '../server/data/contact_submissions.json');

function readJSON(filePath, defaultValue = []) {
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
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error(`Error writing ${filePath}:`, err);
        return false;
    }
}

const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

module.exports = async (req, res) => {
    const { method, query, body, url } = req;
    const pathParts = url.split('?')[0].split('/').filter(Boolean);
    const apiIndex = pathParts.indexOf('api');
    const endpoint = pathParts.slice(apiIndex + 1).join('/');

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
            ...body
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

    // POST /api/contact
    if (endpoint === 'contact' && method === 'POST') {
        const { name, email, phone, subject, message } = body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        // Save to file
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
                const transporter = createTransporter();
                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: process.env.EMAIL_USER,
                    replyTo: email,
                    subject: `New Contact: ${subject || 'General Inquiry'} - ${name}`,
                    html: `<h2>New Contact Form</h2><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`
                });
            } catch (error) {
                console.error('Email error:', error);
            }
        }

        return res.status(200).json({ success: true, message: 'Message sent!' });
    }

    // Default
    res.status(200).json({ message: 'CES API', status: 'running' });
};