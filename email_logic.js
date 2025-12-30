/**
 * =================================================================
 * NODE.JS EMAIL LOGIC (Render.com Optimized)
 * =================================================================
 * SAFETY NOTICE: 
 * On Render.com, do NOT upload a .env file.
 * Instead, go to: Dashboard > your-app > Environment > Add Environment Variable.
 * Add 'MAIL_PASS' with your mail.com password as the value.
 * * SETUP:
 * 1. Run: npm install nodemailer dotenv
 */

require('dotenv').config();
const nodemailer = require('nodemailer');

const nodeConfig = {
    host: "smtp.mail.com",
    port: 587,
    secure: false, 
    auth: {
        user: "rationality@webname.com", 
        pass: process.env.MAIL_PASS 
    }
};

/**
 * Sends an email using the provided configuration.
 */
async function sendEmail(recipient, subject, body) {
    if (!process.env.MAIL_PASS) {
        console.error("CRITICAL: MAIL_PASS not found in Render Environment Variables.");
        return;
    }

    const transporter = nodemailer.createTransport(nodeConfig);
    
    try {
        const info = await transporter.sendMail({
            from: `"System Hub" <${nodeConfig.auth.user}>`,
            to: recipient,
            subject: subject,
            text: body,
        });
        
        console.log("-----------------------------------------");
        console.log("SUCCESS: Message synchronized with relay.");
        console.log("ID: %s", info.messageId);
        console.log("-----------------------------------------");
        return true;
    } catch (err) {
        console.error("-----------------------------------------");
        console.error("RELAY ERROR: Connection failed.");
        console.error("Details:", err.message);
        console.error("-----------------------------------------");
        return false;
    }
}

// Render.com often expects a web process to stay alive.
// If you are deploying this as a 'Web Service', you might need a basic listener.
// If you are deploying as a 'Background Worker', this part isn't needed.
if (require.main === module) {
    console.log("Email Logic Module Active.");
    console.log("Status: Awaiting execution...");
}

module.exports = { sendEmail };
