// Sends the password reset email. Two ways, both set only in Vercel's environment settings:
// 1. Gmail: SMTP_USER (the Gmail address) and SMTP_PASS (a Google app password, not the normal password).
//    Optional SMTP_HOST and SMTP_PORT for another mail provider.
// 2. Resend: RESEND_API_KEY, with optional MAIL_FROM.
const nodemailer = require('nodemailer');
const conf = () => ({
  user: (process.env.SMTP_USER || '').trim(), pass: (process.env.SMTP_PASS || '').replace(/\s+/g, ''),
  host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(), port: +(process.env.SMTP_PORT || 465),
  resend: (process.env.RESEND_API_KEY || '').trim(), from: (process.env.MAIL_FROM || '').trim()
});
const ready = () => { const c = conf(); return !!((c.user && c.pass) || c.resend) };
async function send(to, subject, text, html) {
  const c = conf();
  if (c.user && c.pass) {
    const t = nodemailer.createTransport({ host: c.host, port: c.port, secure: c.port === 465, auth: { user: c.user, pass: c.pass } });
    await t.sendMail({ from: c.from || `IFOURHUB Admin <${c.user}>`, to, subject, text, html });
    return;
  }
  if (c.resend) {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${c.resend}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: c.from || 'IFOURHUB Admin <onboarding@resend.dev>', to: [to], subject, text, html }) });
    if (!r.ok) throw new Error('Mail service ' + r.status);
    return;
  }
  throw new Error('Mail is not set up');
}
module.exports = { ready, send };
