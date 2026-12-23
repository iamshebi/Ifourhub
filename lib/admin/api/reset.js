// Step 2 of a password reset: check the link and save the new password (hashed).
const { json, ENV, fromAdmin, readBody, configured } = require('../_lib');
const { readAll, setPassword } = require('../pw');
const { readToken, stampOf } = require('./forgot');
const fails = new Map();
module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  if (!fromAdmin(req)) return json(res, 403, { error: 'Forbidden' });
  if (!configured().login || !configured().github) return json(res, 503, { error: 'Password reset is not set up yet.' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
  const f = fails.get(ip) || { n: 0, t: 0 };
  if (f.n >= 10 && Date.now() - f.t < 15 * 60 * 1000) return json(res, 429, { error: 'Too many attempts. Try again in 15 minutes.' });
  let b; try { b = await readBody(req) } catch (_) { return json(res, 400, { error: 'Bad request' }) }
  const pw = String(b.password || '');
  if (pw.length < 10) return json(res, 400, { error: 'Use at least 10 characters.' });
  if (pw.length > 200) return json(res, 400, { error: 'That password is too long.' });
  const t = readToken(b.token), e = ENV();
  const bad = () => { fails.set(ip, { n: f.n + 1, t: Date.now() }); return json(res, 400, { error: 'This reset link has expired or was already used. Ask for a new one.' }) };
  if (!t || !e.users.some(u => u.emails.includes(t.e))) return bad();
  try {
    const { map } = await readAll(true);
    if (stampOf(t.e, map, e.users) !== t.s) return bad();
    await setPassword(t.e, pw, t.e);
  } catch (err) { return json(res, 500, { error: 'Could not save the new password: ' + err.message }) }
  fails.delete(ip);
  json(res, 200, { ok: true, email: t.e });
};
