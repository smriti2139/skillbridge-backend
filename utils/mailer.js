// const nodemailer = require('nodemailer');

// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// async function sendEmail(to, subject, text) {
//   const mailOptions = {
//     from: `"SkillBridge 👥" <${process.env.EMAIL_USER}>`,
//     to,
//     subject,
//     text,
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     console.log('✅ Email sent to', to);
//   } catch (err) {
//     console.error('❌ Failed to send email:', err.message);
//   }
// }

// module.exports = sendEmail;


// const nodemailer = require('nodemailer');

// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// // ✅ supports both plain text + HTML
// async function sendEmail(to, subject, text, html = null) {
//   const mailOptions = {
//     from: `"SkillBridge 👥" <${process.env.EMAIL_USER}>`,
//     to,
//     subject,
//     text,
//     html,
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     console.log('✅ Email sent to', to);
//   } catch (err) {
//     console.error('❌ Failed to send email:', err.message);
//   }
// }

// module.exports = sendEmail;


const nodemailer = require('nodemailer');
require('dotenv').config(); // make sure env is loaded

// Create transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,       // SSL port
  secure: true,    // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// sendEmail function
async function sendEmail(to, subject, text, html = null) {
  const mailOptions = {
    from: `"SkillBridge 👥" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent to', to, 'Message ID:', info.messageId);
  } catch (err) {
    console.error('❌ Failed to send email:', err); // show full error
  }
}

module.exports = sendEmail;
