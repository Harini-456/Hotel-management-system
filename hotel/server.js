const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = 3000;

app.use(bodyParser.json());

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'booking form.html'));
});

app.post('/send-email', (req, res) => {
    const { name, email, roomNumber, floorNumber, checkInDate, checkOutDate } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'harinisarav456@gmail.com', // Replace with your email
            pass: 'harini@456'   // Replace with your email password
        }
    });

    const mailOptions = {
        from: 'harinisarav456@gmail.com',
        to: email,
        subject: 'Room Booking Confirmation',
        text: `Dear ${name},
        Your booking is confirmed!
        Room Number: ${roomNumber}
        Floor Number: ${floorNumber}
        Check-in Date: ${checkInDate}
        Check-out Date: ${checkOutDate}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            return res.status(500).send(error.toString());
        }
        console.log('Email sent:', info.response);
        res.status(200).send('Email sent: ' + info.response);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
