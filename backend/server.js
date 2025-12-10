require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// State for DB connection
let isMongoConnected = false;

// fallback data file path
const FILE_PATH = path.join(__dirname, 'contacts.json');

// MongoDB Connection
// We start connection but don't await it to block server start
mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000 // 5 seconds timeout
})
    .then(() => {
        console.log('MongoDB Connected');
        isMongoConnected = true;
    })
    .catch(err => {
        console.log('MongoDB Connection Failed (will use local file storage):', err.message);
        isMongoConnected = false;
    });

// Schema
const contactSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    subject: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// Email Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Routes
app.post('/api/contact', async (req, res) => {
    try {
        const { firstName, lastName, email, subject, message } = req.body;
        console.log('Received contact request:', { firstName, email, subject });

        // 1. SAVE DATA
        if (isMongoConnected) {
            // Save to Database
            const newContact = new Contact({ firstName, lastName, email, subject, message });
            await newContact.save();
            console.log('Saved to MongoDB successfully');
        } else {
            // Save to local file
            console.log('MongoDB not connected, saving to local file...');
            const newContact = {
                id: Date.now(),
                firstName,
                lastName,
                email,
                subject,
                message,
                createdAt: new Date()
            };

            let contacts = [];
            if (fs.existsSync(FILE_PATH)) {
                try {
                    const fileData = fs.readFileSync(FILE_PATH, 'utf8');
                    contacts = JSON.parse(fileData);
                } catch (e) {
                    console.error('Error reading contacts file, starting fresh', e);
                }
            }
            contacts.push(newContact);
            fs.writeFileSync(FILE_PATH, JSON.stringify(contacts, null, 2));
            console.log('Saved to contacts.json successfully');
        }

        // 2. SEND EMAIL
        // We wrap this in a try/catch or just don't await it strictly if we want to return success regardless of email
        // But usually users want to know if email failed. However, for this demo, we can just log it.
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.RECEIVER_EMAIL,
            subject: `New Contact Message: ${subject}`,
            text: `
                Name: ${firstName} ${lastName}
                Email: ${email}
                Subject: ${subject}
                Message: ${message}
            `
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Email sending failed (check .env credentials):', error.message);
                // We do NOT return an error to the client here because the data WAS saved.
                // If you want strict email success, move this before res.json
            } else {
                console.log('Email sent: ' + info.response);
            }
        });

        res.status(201).json({ message: 'Message sent successfully' });
    } catch (error) {
        console.error('Server Error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
