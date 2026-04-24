const express = require('express');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const eventsPath = path.join(__dirname, 'data/events.json');
const serviceTimesPath = path.join(__dirname, 'data/service-times.json');
const contactSubmissionsPath = path.join(__dirname, 'data/contact_submissions.json');
const settingsPath = path.join(__dirname, 'data/settings.json');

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

function initDataFiles() {
    if (!fs.existsSync(serviceTimesPath)) {
        const defaultServiceTimes = [
            { id: 1, day: "Sunday", service: "First Service", time: "8:00 AM" },
            { id: 2, day: "Sunday", service: "Second Service", time: "10:00 AM" },
            { id: 3, day: "Tuesday", service: "Bible Study", time: "6:00 PM" },
            { id: 4, day: "Thursday", service: "Prayer Meeting", time: "5:00 AM" },
            { id: 5, day: "Friday", service: "Deliverance Service", time: "6:00 PM" },
            { id: 6, day: "Saturday", service: "Youth Service", time: "4:00 PM" }
        ];
        writeJSON(serviceTimesPath, defaultServiceTimes);
    }
    
    if (!fs.existsSync(contactSubmissionsPath)) {
        writeJSON(contactSubmissionsPath, []);
    }
    
    if (!fs.existsSync(settingsPath)) {
        writeJSON(settingsPath, { adminPassword: 'CESadmin2026' });
    }
}

initDataFiles();

const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

app.get('/api/settings', (req, res) => {
    const settings = readJSON(settingsPath);
    res.json({ adminPassword: settings.adminPassword ? '********' : '' });
});

app.post('/api/settings/password', (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const settings = readJSON(settingsPath);
    
    if (settings.adminPassword !== currentPassword) {
        return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    
    settings.adminPassword = newPassword;
    if (writeJSON(settingsPath, settings)) {
        res.json({ success: true, message: 'Password updated successfully' });
    } else {
        res.status(500).json({ success: false, message: 'Failed to update password' });
    }
});

app.get('/api/events', (req, res) => {
    res.json(readJSON(eventsPath));
});

app.post('/api/events', (req, res) => {
    const events = readJSON(eventsPath);
    const newEvent = {
        id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
        title: req.body.title,
        date: req.body.date,
        description: req.body.description
    };
    events.push(newEvent);
    
    if (writeJSON(eventsPath, events)) {
        res.json({ success: true, event: newEvent });
    } else {
        res.status(500).json({ success: false, message: 'Failed to save event' });
    }
});

app.put('/api/events/:id', (req, res) => {
    const events = readJSON(eventsPath);
    const index = events.findIndex(e => e.id === parseInt(req.params.id));
    
    if (index !== -1) {
        events[index] = { ...events[index], ...req.body };
        if (writeJSON(eventsPath, events)) {
            res.json({ success: true, event: events[index] });
        } else {
            res.status(500).json({ success: false, message: 'Failed to update event' });
        }
    } else {
        res.status(404).json({ success: false, message: 'Event not found' });
    }
});

app.delete('/api/events/:id', (req, res) => {
    let events = readJSON(eventsPath);
    events = events.filter(e => e.id !== parseInt(req.params.id));
    
    if (writeJSON(eventsPath, events)) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false, message: 'Failed to delete event' });
    }
});

app.delete('/api/events', (req, res) => {
    if (writeJSON(eventsPath, [])) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false, message: 'Failed to clear events' });
    }
});

app.get('/api/service-times', (req, res) => {
    res.json(readJSON(serviceTimesPath));
});

app.post('/api/service-times', (req, res) => {
    if (writeJSON(serviceTimesPath, req.body)) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false, message: 'Failed to update service times' });
    }
});

app.post('/api/contact', (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ message: 'Name, email, and message are required' });
    }
    
    const submissions = readJSON(contactSubmissionsPath);
    const submission = {
        id: submissions.length > 0 ? Math.max(...submissions.map(s => s.id)) + 1 : 1,
        name,
        email,
        phone: phone || 'N/A',
        subject: subject || 'General Inquiry',
        message,
        timestamp: new Date().toISOString(),
        status: 'new'
    };
    submissions.unshift(submission);
    writeJSON(contactSubmissionsPath, submissions);
    
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Contact: ${submission.subject} - ${name}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                <p><strong>Subject:</strong> ${submission.subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
                <hr>
                <p><em>Received: ${new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' })} (EAT)</em></p>
            `
        };
        
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Email error:', error);
            } else {
                console.log('Email sent:', info.response);
            }
        });
    }
    
    res.json({ success: true, message: 'Message sent successfully!' });
});

app.get('/api/contact-submissions', (req, res) => {
    res.json(readJSON(contactSubmissionsPath));
});

app.put('/api/contact-submissions/:id', (req, res) => {
    let submissions = readJSON(contactSubmissionsPath);
    const index = submissions.findIndex(s => s.id === parseInt(req.params.id));
    
    if (index !== -1) {
        submissions[index].status = 'read';
        writeJSON(contactSubmissionsPath, submissions);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Submission not found' });
    }
});

app.delete('/api/contact-submissions', (req, res) => {
    if (writeJSON(contactSubmissionsPath, [])) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false, message: 'Failed to clear messages' });
    }
});

app.get('/api/export', (req, res) => {
    const data = {
        events: readJSON(eventsPath),
        serviceTimes: readJSON(serviceTimesPath),
        contactSubmissions: readJSON(contactSubmissionsPath),
        exportedAt: new Date().toISOString()
    };
    res.json(data);
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/admin.html'));
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════╗
║       Christ Embassy Sanctuary - Server Running        ║
╠═══════════════════════════════════════════════════════╣
║  Website:    http://localhost:${PORT}                   ║
║  Admin:      http://localhost:${PORT}/admin              ║
╚═══════════════════════════════════════════════════════╝
    `);
});