const nodemailer = require('nodemailer');

// 1. Mail bhejne ka engine setup karna
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// 2. Mail bhejne ka function
const sendApprovalEmail = async (to, subject, text) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            text: text
        });
        console.log("📧 Email sent successfully to: " + to);
    } catch (error) {
        console.log("❌ Email Error: ", error);
    }
};

module.exports = sendApprovalEmail;