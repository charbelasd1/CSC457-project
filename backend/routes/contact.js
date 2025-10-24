import { Router } from 'express'
import nodemailer from 'nodemailer'

const router = Router()

router.post('/', async (req, res) => {
  const { name, email, message, subject } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' })
  }

  try {
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      MAIL_TO: ENV_MAIL_TO,
      MAIL_FROM,
      USE_ETHEREAL,
      RESEND_API_KEY
    } = process.env

    const MAIL_TO = ENV_MAIL_TO || 'charbel.assaad@net.usek.edu.lb'

    // Compose message content once
    const subjectLine = subject || `New contact from ${name}`
    const textBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    const htmlBody = `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br/>${message.replace(/\n/g,'<br/>')}</p>`

    // 1) Ethereal test mode for immediate verification without real SMTP
    if (String(USE_ETHEREAL).toLowerCase() === 'true') {
      const testAccount = await nodemailer.createTestAccount()
      const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass }
      })

      const info = await transporter.sendMail({
        from: MAIL_FROM || testAccount.user,
        to: MAIL_TO,
        replyTo: email,
        subject: subjectLine,
        text: textBody,
        html: htmlBody
      })

      const previewUrl = nodemailer.getTestMessageUrl?.(info) || null
      return res.json({ ok: true, mode: 'ethereal', previewUrl })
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