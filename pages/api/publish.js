// Saves the edited catalogue (and any new photos) to GitHub as ONE commit. Vercel then redeploys the site.
const { json, authed, configured, ENV, gh, fromAdmin, readBody, seal, device } = require('../../lib/admin/_lib');
const okPath = p => /^public\/products\/[a-z0-9][a-z0-9-]{0,120}\.(webp|jpg|jpeg|png)$/.test(p);
function validate(c) {
  if (!c || !Array.isArray(c.departments) || !Array.isArray(c.categories) || !Array.isArray(c.products)) return 'Catalogue format is invalid.';
  if (c.products.length > 5000) return 'Too many products.';
  const ids = new Set();
  for (const p of c.products) {
    if (!p || typeof p.id !== 'string' || !/^[a-z0-9-]{1,140}$/.test(p.id)) return 'A product has an invalid id.';
    if (ids.has(p.id)) return `Duplicate product id: ${p.id}`; ids.add(p.id);
    if (typeof p.n !== 'string' || !p.n.trim()) return `Product ${p.id} has no name.`;
    if (!Number.isInteger(p.c) || p.c < 0 || p.c >= c.categories.length) return `Product ${p.id} has an invalid category.`;
    if (p.bh != null && !(Number.isInteger(p.bh) && p.bh >= 50 && p.bh <= 100)) return `Product ${p.id} has an invalid battery health.`;
    for (const k of ['b', 'd', 'i']) if (p[k] != null && typeof p[k] !== 'string') return `Product ${p.id} has an invalid ${k}.`;
    if (p.st != null && !['out', 'soon', 'res', 'sold'].includes(p.st)) return `Product ${p.id} has an invalid stock status.`;
    if (p.pr != null) return `Product ${p.id} has a price. Prices are not shown on this website; remove it.`;
    if (p.gr != null && !['Excellent', 'Very Good', 'Good'].includes(p.gr)) return `Product ${p.id} has an invalid grade.`;
    if (p.w != null && !(typeof p.w === 'string' && p.w.length <= 60)) return `Product ${p.id} has an invalid warranty.`;
  }
  return null;
}
// Human-readable summary of what changed, stored in the commit message for the admin History view.
const ST = { '': 'In stock', out: 'Out of stock', soon: 'Coming soon', res: 'Reserved', sold: 'Sold' };
const money = v => v ? '\u20b9' + Number(v).toLocaleString('en-IN', { maximumFractionDigits: 2 }) : 'no price';
const label = p => { const b = (p.b || '').trim(), n = (p.n || '').trim(); return (b && !n.toLowerCase().startsWith(b.toLowerCase()) ? b + ' ' : '') + n };
const clip = (s, n = 60) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s };
function describe(oldC, newC) {
  const out = [], om = new Map((oldC.products || []).map(p => [p.id, p])), nm = new Map(newC.products.map(p => [p.id, p]));
  const cat = (c, i) => (c.categories[i] || {}).en || '?';
  for (const p of newC.products) {
    const o = om.get(p.id);
    if (!o) { out.push(`Added: ${clip(label(p))}${p.pr ? ' (' + money(p.pr) + ')' : ''}`); continue }
    const ch = [];
    if ((o.n || '') !== (p.n || '')) ch.push(`name “${clip(o.n, 40)}” → “${clip(p.n, 40)}”`);
    if ((o.b || '') !== (p.b || '')) ch.push(`brand ${o.b || '—'} → ${p.b || '—'}`);
    if ((o.d || '') !== (p.d || '')) ch.push('details updated');
    if ((o.pr || 0) !== (p.pr || 0)) ch.push(!o.pr ? `price set to ${money(p.pr)}` : !p.pr ? `price removed (was ${money(o.pr)})` : `price ${money(o.pr)} → ${money(p.pr)}`);
    if ((o.gr || '') !== (p.gr || '')) ch.push(`grade ${o.gr || '—'} → ${p.gr || '—'}`);
    if ((o.w || '') !== (p.w || '')) ch.push(`warranty ${o.w || '—'} → ${p.w || '—'}`);
    if ((o.bh || 0) !== (p.bh || 0)) ch.push(`battery health ${o.bh ? o.bh + '%' : '—'} → ${p.bh ? p.bh + '%' : '—'}`);
    if ((o.st || '') !== (p.st || '')) ch.push(`${ST[o.st || '']} → ${ST[p.st || '']}`);
    if (!!o.h !== !!p.h) ch.push(p.h ? 'hidden from website' : 'shown on website');
    if ((o.i || '') !== (p.i || '')) ch.push(p.i ? (o.i ? 'photo changed' : 'photo added') : 'photo removed');
    if (o.c !== p.c) ch.push(`category ${cat(oldC, o.c)} → ${cat(newC, p.c)}`);
    if (ch.length) out.push(`Edited ${clip(label(p))}: ${ch.join('; ')}`);
  }
  for (const o of oldC.products || []) if (!nm.has(o.id)) out.push(`Deleted: ${clip(label(o))}`);
  if (JSON.stringify(oldC.categories) !== JSON.stringify(newC.categories) || JSON.stringify(oldC.departments) !== JSON.stringify(newC.departments)) out.push('Departments / categories updated');
  return out;
}
function withClient(d, c) {
  const t = v => String(v || '').replace(/[^\w .,()+\/-]/g, '').trim().slice(0, 60);
  if (c && typeof c === 'object') { const m = t(c.model); if (m && /^Android/.test(d.device) && !d.device.includes('·')) d.device += ' · ' + m; if (m && !/^Android|iPhone|iPad/.test(d.device)) d.device += ' · ' + m }
  return d;
}
async function readCatalog(R, f) {
  let text = f.content && f.encoding === 'base64' ? Buffer.from(f.content, 'base64').toString('utf8') : '';
  if (!text) { const bl = await gh(`${R}/git/blobs/${f.sha}`); text = Buffer.from(bl.content, 'base64').toString('utf8') }
  return JSON.parse(text);
}

const handler = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const who = authed(req);
  if (!fromAdmin(req) || !who) return json(res, 401, { error: 'Please log in again.' });
  if (!configured().github) return json(res, 503, { error: 'GitHub key (GITHUB_TOKEN) is not set up yet.' });
  let b; try { b = await readBody(req) } catch (_) { return json(res, 400, { error: 'Bad request' }) }
  const bad = validate(b.catalog); if (bad) return json(res, 400, { error: bad });
  const imgs = Array.isArray(b.images) ? b.images : [];
  if (imgs.length > 40) return json(res, 400, { error: 'Too many photos in one save. Publish in smaller batches.' });
  for (const im of imgs) if (!okPath(im.path) || typeof im.b64 !== 'string' || im.b64.length > 3_000_000) return json(res, 400, { error: 'A photo is invalid or too large.' });
  const e = ENV(), R = `/repos/${e.repo}`;
  try {
    const cur = await gh(`${R}/contents/public/catalog.json?ref=${encodeURIComponent(e.branch)}`);
    if (b.sha && cur.sha !== b.sha) return json(res, 409, { error: 'The catalogue was changed somewhere else since you opened it. Reload to get the latest, then redo your edit.' });
    const ref = await gh(`${R}/git/ref/heads/${encodeURIComponent(e.branch)}`);
    const head = ref.object.sha, commit = await gh(`${R}/git/commits/${head}`);
    const cat = { ...b.catalog, v: Date.now() };
    const files = [{ path: 'public/catalog.json', content: Buffer.from(JSON.stringify(cat)).toString('base64') }, ...imgs.map(i => ({ path: i.path, content: i.b64 }))];
    const tree = [];
    for (const f of files) {
      const bl = await gh(`${R}/git/blobs`, { method: 'POST', body: JSON.stringify({ content: f.content, encoding: 'base64' }) });
      tree.push({ path: f.path, mode: '100644', type: 'blob', sha: bl.sha });
    }
    const t = await gh(`${R}/git/trees`, { method: 'POST', body: JSON.stringify({ base_tree: commit.tree.sha, tree }) });
    let lines = []; try { lines = describe(await readCatalog(R, cur), b.catalog) } catch (_) { }
    if (lines.length > 80) lines = lines.slice(0, 80).concat(`…and ${lines.length - 80} more changes`);
    const msg = String(b.message || 'Update products').slice(0, 200) + `\n\nBy: ${who}\nDevice: ${Buffer.from(seal(withClient(device(req), b.client), 'zm-device')).toString('base64')}\n` + lines.map(l => '• ' + l).join('\n') + '\n\nSaved from the IFOURHUB admin dashboard.';
    const nc = await gh(`${R}/git/commits`, { method: 'POST', body: JSON.stringify({ message: msg, tree: t.sha, parents: [head] }) });
    await gh(`${R}/git/refs/heads/${encodeURIComponent(e.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: nc.sha }) });
    const after = await gh(`${R}/contents/public/catalog.json?ref=${nc.sha}`);
    json(res, 200, { ok: true, commit: nc.sha, sha: after.sha, v: cat.v });
  } catch (err) { json(res, 500, { error: 'Could not publish: ' + err.message }) }
};

module.exports = handler;
module.exports.config = { api: { bodyParser: { sizeLimit: '4.5mb' } } };
