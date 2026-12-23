// Passwords changed through "Forgot password" are kept here, hashed (scrypt) and then encrypted,
// in data/admin-auth.enc in the GitHub repo. The file is never served (.vercelignore) and saving it
// does not redeploy the site (vercel.json ignoreCommand). For an email with a saved password,
// that password replaces the one in Vercel's ADMIN_PASSWORD settings.
const crypto = require('crypto');
const { ENV, gh, seal, unseal } = require('./_lib');
const PATH = 'data/admin-auth.enc', SCOPE = 'zm-auth';
let cache = { at: 0, sha: null, map: {} };

async function readAll(fresh) {
  const e = ENV();
  if (!e.token) return { sha: null, map: {} };
  if (!fresh && Date.now() - cache.at < 30000) return cache;
  try {
    const f = await gh(`/repos/${e.repo}/contents/${PATH}?ref=${encodeURIComponent(e.branch)}`);
    const text = Buffer.from(f.content || '', 'base64').toString('utf8');
    let map = {}; try { map = unseal(text, SCOPE) || {} } catch (_) { map = {} }
    cache = { at: Date.now(), sha: f.sha, map };
  } catch (err) { if (err.status === 404) cache = { at: Date.now(), sha: null, map: {} }; else throw err }
  return cache;
}
const hash = (pw, salt) => crypto.scryptSync(String(pw), salt, 32).toString('base64');
function check(pw, rec) {
  const a = Buffer.from(hash(pw, Buffer.from(rec.salt, 'base64')), 'base64'), b = Buffer.from(rec.hash, 'base64');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
async function setPassword(email, pw, who) {
  const e = ENV();
  for (let attempt = 0; attempt < 3; attempt++) {
    const r = await readAll(true), map = { ...r.map }, salt = crypto.randomBytes(16);
    map[email] = { hash: hash(pw, salt), salt: salt.toString('base64'), at: Date.now() };
    try {
      await gh(`/repos/${e.repo}/contents/${PATH}`, { method: 'PUT', body: JSON.stringify({
        message: `Admin password reset (${who || 'admin'})`, branch: e.branch,
        content: Buffer.from(seal(map, SCOPE)).toString('base64'), ...(r.sha ? { sha: r.sha } : {})
      }) });
      cache = { at: 0, sha: null, map: {} };
      return true;
    } catch (err) { if (err.status !== 409 && err.status !== 422) throw err }
  }
  throw new Error('Someone else is saving at the same moment. Try again.');
}
module.exports = { readAll, check, setPassword };
