const sendEmail = async (options) => {
  // Check if we have valid SMTP credentials
  const isPlaceholder =
    !process.env.SMTP_EMAIL ||
    process.env.SMTP_EMAIL === "your_mailtrap_user" ||
    !process.env.SMTP_HOST;

  if (isPlaceholder) {
    console.log("-----------------------------------------");
    console.log("DEVELOPMENT MODE: Email Sending Mocked");
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message: ${options.message}`);
    console.log("-----------------------------------------");
    return;
  }

  // Only require nodemailer if we are actually trying to send a real email
  const nodemailer = require("nodemailer");

  const transporterConfig = {
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    }
  };

  // If using Gmail, use the service shortcut which is more reliable
  if (process.env.SMTP_HOST === "smtp.gmail.com") {
    transporterConfig.service = "gmail";
  } else {
    transporterConfig.host = process.env.SMTP_HOST;
    transporterConfig.port = process.env.SMTP_PORT;
    transporterConfig.secure = process.env.SMTP_PORT == 465;
  }

  const transporter = nodemailer.createTransport(transporterConfig);

  const message = {
    from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  try {
    const info = await transporter.sendMail(message);
    console.log(`Email successfully sent to: ${options.email}`);
    console.log("Message ID: %s", info.messageId);
  } catch (error) {
    console.error("Error sending real email, falling back to log:");
    console.log(`To: ${options.email}\nMessage: ${options.message}`);
    // Still throw if they actually tried to use real credentials but it failed
    throw error;
  }
};

module.exports = sendEmail;
