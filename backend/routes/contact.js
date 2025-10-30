import { Router } from 'express' // Import Router class from Express to create route handlers
import nodemailer from 'nodemailer' // Import nodemailer library for sending emails

const router = Router() // Create a new router instance to define API endpoints

router.post('/', async (req, res) => { // Define POST endpoint for contact form submissions
  const { name, email, message, subject } = req.body || {} // Extract form data from request body with fallback to empty object

  if (!name || !email || !message) { // Check if required fields are present
    return res.status(400).json({ error: 'name, email, and message are required' }) // Return error if any required field is missing
  }

  try { // Begin try/catch block to handle potential errors
    const { // Extract email configuration from environment variables
      SMTP_HOST, // SMTP server hostname
      SMTP_PORT, // SMTP server port
      SMTP_USER, // SMTP username for authentication
      SMTP_PASS, // SMTP password for authentication
      MAIL_TO: ENV_MAIL_TO, // Destination email address from environment
      MAIL_FROM, // Sender email address
      USE_ETHEREAL, // Flag to use Ethereal test email service
      RESEND_API_KEY // API key for Resend email service
    } = process.env

    const MAIL_TO = ENV_MAIL_TO || 'charbel.assaad@net.usek.edu.lb' // Use environment variable or fallback to default email

    // Compose message content once - prepare both text and HTML versions
    const subjectLine = subject || `New contact from ${name}` // Use provided subject or create default one
    const textBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}` // Plain text email body
    const htmlBody = `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br/>${message.replace(/\n/g,'<br/>')}</p>` // HTML email body with formatting

    // 1) Ethereal test mode for immediate verification without real SMTP - Used for testing email functionality
    if (String(USE_ETHEREAL).toLowerCase() === 'true') { // Check if Ethereal test mode is enabled
      const testAccount = await nodemailer.createTestAccount() // Create a temporary test email account
      const transporter = nodemailer.createTransport({ // Configure email transport with Ethereal settings
        host: 'smtp.ethereal.email', // Ethereal SMTP server
        port: 587, // Standard SMTP port
        secure: false, // Don't use SSL for this connection
        auth: { user: testAccount.user, pass: testAccount.pass } // Use generated credentials
      })

      const info = await transporter.sendMail({ // Send the email using the configured transporter
        from: MAIL_FROM || testAccount.user, // Use configured sender or default to test account
        to: MAIL_TO, // Send to the recipient email
        replyTo: email, // Set reply-to as the contact form submitter
        subject: subjectLine, // Use the prepared subject line
        text: textBody, // Include plain text version
        html: htmlBody // Include HTML version for modern email clients
      })

      const previewUrl = nodemailer.getTestMessageUrl?.(info) || null // Get URL to preview the sent test email
      return res.json({ ok: true, mode: 'ethereal', previewUrl }) // Return success response with preview URL
    }

    // 2) Resend API fallback — no SMTP needed, uses API key
    if (RESEND_API_KEY) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: MAIL_FROM || 'onboarding@resend.dev',
          to: MAIL_TO,
          reply_to: email,
          subject: subjectLine,
          text: textBody,
          html: htmlBody
        })
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        return res.status(500).json({ error: data?.error?.message || 'Resend API failed' })
      }

      return res.json({ ok: true, mode: 'resend', id: data?.id })
    }

    // 3) SMTP via Nodemailer (requires valid credentials)
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
      return res.status(500).json({
        error: 'Email service not configured. Set RESEND_API_KEY or SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, and optionally MAIL_FROM in .env.'
      })
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    })

    const info = await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER || 'no-reply@example.com',
      to: MAIL_TO,
      replyTo: email,
      subject: subjectLine,
      text: textBody,
      html: htmlBody
    })

    return res.json({ ok: true, mode: 'smtp' })
  } catch (err) {
    console.error('Contact email error:', err)

    if (err && (err.code === 'EAUTH' || err.responseCode === 535)) {
      return res.status(400).json({ error: 'Invalid SMTP credentials. Prefer RESEND_API_KEY or verify SMTP_USER/SMTP_PASS (Gmail App Password required).' })
    }

    res.status(500).json({ error: 'Failed to send email' })
  }
})

export default router