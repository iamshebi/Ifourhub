// Step 1 of a password reset: email a short-lived, single-use link to an admin login's own address.
const crypto = require('crypto');
const { json, configured, ENV, fromAdmin, readBody } = require('../_lib');
const { readAll } = require('../pw');
const mail = require('../mail');
const SITE = () => (process.env.SITE_URL || 'https://www.ifourhub.dollar44.pro').replace(/\/+$/, '');
const TTL = 30 * 60; // 30 minutes
const byIp = new Map(), byEmail = new Map();
const tooMany = (m, k, max, win) => { const now = Date.now(), l = (m.get(k) || []).filter(t => now - t < win); l.push(now); m.set(k, l); return l.length > max };

// Token: base64url(json).signature. "s" ties it to the current password, so it stops working once used.
const stampOf = (email, map, users) => map[email] ? 'o' + map[email].at : 'e' + crypto.createHash('sha256').update(users.find(u => u.emails.includes(email)).pass).digest('hex').slice(0, 16);
const signTok = (body) => crypto.createHmac('sha256', 'zm-reset|' + ENV().secret).update(body).digest('base64url');
function makeToken(email, stamp) {
  const body = Buffer.from(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + TTL, n: crypto.randomBytes(8).toString('hex'), s: stamp })).toString('base64url');
  return body + '.' + signTok(body);
}
function readToken(tok) {
  const [body, mac] = String(tok || '').split('.');
  if (!body || !mac) return null;
  const want = signTok(body);
  if (want.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(mac))) return null;
  try { const o = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')); return o.x > Date.now() / 1000 ? o : null } catch (_) { return null }
}

async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  if (!fromAdmin(req)) return json(res, 403, { error: 'Forbidden' });
  if (!configured().login) return json(res, 503, { error: 'Admin login is not set up yet.' });
  if (!mail.ready() || !configured().github) return json(res, 503, { error: 'Password reset by email is not set up yet. Ask your developer to add the mail settings in Vercel.' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
  if (tooMany(byIp, ip, 5, 15 * 60 * 1000)) return json(res, 429, { error: 'Too many requests. Try again in 15 minutes.' });
  let b; try { b = await readBody(req) } catch (_) { return json(res, 400, { error: 'Bad request' }) }
  const email = String(b.email || '').trim().toLowerCase();
  const done = () => json(res, 200, { ok: true });
  const e = ENV();
  if (!email || !e.users.some(u => u.emails.includes(email))) { await new Promise(r => setTimeout(r, 600)); return done() }
  if (tooMany(byEmail, email, 3, 60 * 60 * 1000)) return done();
  try {
    const { map } = await readAll(true);
    const link = `${SITE()}/admin?reset=${encodeURIComponent(makeToken(email, stampOf(email, map, e.users)))}`;
    const text = `A password reset was asked for the IFOURHUB admin login ${email}.\n\nOpen this link within 30 minutes to choose a new password:\n${link}\n\nIf you did not ask for this, ignore this email. Your password stays the same.`;
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;line-height:1.5"><p>A password reset was asked for the IFOURHUB admin login <b>${email}</b>.</p><p><a href="${link}" style="display:inline-block;background:#3e5440;color:#ffffff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600">Choose a new password</a></p><p style="color:#555">The link works once, for 30 minutes. If you did not ask for this, ignore this email. Your password stays the same.</p></div>`;
    await mail.send(email, 'Reset your IFOURHUB admin password', text, html);
  } catch (err) { return json(res, 502, { error: 'The reset email could not be sent. Try again in a few minutes.' }) }
  done();
}
module.exports = handler;
module.exports.readToken = readToken;
module.exports.stampOf = stampOf;
module.exports.makeToken = makeToken;
