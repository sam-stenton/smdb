// What's on the free channels for the next week, one small file a day, from the public Freeview guide at github.com/dp247/Freeview-EPG.
// Only public listings go in here: nothing about who watches what. Which programmes to suggest is worked out inside the app.
import fs from 'fs';
const GUIDE = process.env.GUIDE || 'https://raw.githubusercontent.com/dp247/Freeview-EPG/master/epg.xml', MIN = 6e4, DAY = 864e5;
export const CHANNELS = { 'BBCOneLondonHD.uk': 'BBC One', 'BBCTwoHD.uk': 'BBC Two', 'ITV1London.uk': 'ITV1', 'Channel4London.uk': 'Channel 4', '5.uk': '5', 'BBCThreeHD.uk': 'BBC Three', 'BBCFourHD.uk': 'BBC Four', 'ITV2.uk': 'ITV2', 'ITV3.uk': 'ITV3', 'ITV4.uk': 'ITV4', 'E4.uk': 'E4', 'More4.uk': 'More4', 'Film4.uk': 'Film4', '5USA.uk': '5USA', '5Star.uk': '5Star', '5Action.uk': '5Action', 'UAndDave.uk': 'U&Dave', 'UAndDrama.uk': 'U&Drama', 'UAndW.uk': 'U&W', 'UAndYesterday.uk': 'U&Yesterday', 'SkyArts.uk': 'Sky Arts', 'SkyMix.uk': 'Sky Mix', 'QuestHD.uk': 'Quest', 'Legend.uk': 'Legend', 'TalkingPicturesTV.uk': 'Talking Pictures TV' };
const plain = s => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&(#x?[\da-f]+|\w+);/gi, (m, c) => c[0] === '#' ? String.fromCodePoint(c[1].toLowerCase() === 'x' ? parseInt(c.slice(2), 16) : +c.slice(1)) : { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[c] ?? m).replace(/\s+/g, ' ').trim();
const when = s => { const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)\d\d ([+-])(\d\d)(\d\d)$/.exec(s); return m ? Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5]) - (m[6] === '+' ? 1 : -1) * (+m[7] * 60 + +m[8]) * MIN : 0; };
const FILLER = /^(teleshopping|high street|cruise tv|must have ideas|entertainment news|fyi daily|unwind with|\.\.|programmes start|this is |close$|ideal world|qvc|shop|jml|home shopping|party (election|political)|sign off|off air|to be announced|tba$|supershop|breaking news$|5 news update)/i;
const NEWS = /\bnews(night|round)?\b|weather|^breakfast$|politics live|^good morning britain|^gmb|parliament|^regional|^lorraine|^bbc london|question time/i;
const KIDS = /milkshake|peppa pig|paw patrol|fireman sam|thomas & friends|ben and holly|bluey|cbeebies|cbbc/i;
const FILM = /\b(film|movie|sequel|remake|thriller|comedy|drama|western|epic|adventure|romance|musical|biopic|fantasy|horror|sci-fi|animation|caper|romcom)\b/i;
// "The Beckhams' Billions: How Did..." carries on in the description as "...They Get So Rich? The inside story".
export function tidy(t, d) {
  const isNew = /^new: /i.test(t), film = /^film: /i.test(t); t = t.replace(/^(new|film): /i, ''); const y = / \(((?:19|20)\d\d)\)$/.exec(t)?.[1]; if (y) t = t.slice(0, -7); d = d.replace(/^new series\.?\s*/i, '');
  if (/(\.\.\.|…)$/.test(t) && /^(\.\.\.|…)/.test(d)) { const m = /^(?:\.\.\.|…)\s*(.+?[.?!])(?:\s+|$)(.*)$/.exec(d); if (m && m[1].length < 80) { t = `${t.replace(/(\.\.\.|…)$/, '').trim()} ${m[1].replace(/\.$/, '')}`; d = m[2]; } }
  else if (/(\.\.\.|…)$/.test(t)) { const m = /^(&.{3,50}?|and .{3,50}?):\s+(.*)$/i.exec(d); if (m) { t = `${t.replace(/(\.\.\.|…)$/, '').trim()} ${m[1]}`; d = m[2]; } }
  d = d.replace(/\s*\[[A-Z,\s]+\]\s*$/, '').replace(/^\.\.\.\s*/, '').replace(/\s*\(?S\d+\s*Ep\s*\d+\)?\.?\s*$/i, '').trim();
  return { t, d, isNew, film, y };
}
export function read(xml, now) {
  const by = {};
  for (const m of xml.matchAll(/<programme ([^>]*)>([\s\S]*?)<\/programme>/g)) {
    const at = n => new RegExp(`${n}="([^"]*)"`).exec(m[1])?.[1] || '', c = CHANNELS[at('channel')]; if (!c) continue;
    const s = when(at('start')), e = when(at('stop')); if (!s || e <= s || e < now - 6 * 36e5 || s > now + 8 * DAY) continue;
    const el = n => plain(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`).exec(m[2])?.[1]), raw = el('title'); if (!raw || FILLER.test(raw)) continue;
    const { t, d, isNew, film, y } = tidy(raw, el('desc')), ep = /<episode-num system="onscreen">\s*S(\d+)E(\d+)/.exec(m[2]), img = /<icon src="https:\/\/images\.metadata\.sky\.com\/pd-image\/([\w-]+)\//.exec(m[2])?.[1];
    (by[c] ||= []).push({ c, s, e, t, d, ...(isNew || /<premiere/.test(m[2]) ? { n: 1 } : {}), ...(film || y ? { f: 1 } : {}), ...(y ? { y: +y } : {}), ...(ep ? { ep: [+ep[1], +ep[2]] } : {}), ...(img ? { i: img } : {}) });
  }
  const all = [];
  for (const l of Object.values(by)) {
    l.sort((a, b) => a.s - b.s); let last = null;
    for (const p of l) { if (last && last.t === p.t && last.d === p.d && p.s - last.e <= 25 * MIN) { last.e = Math.max(last.e, p.e); continue; } all.push(last = p); }      // a film with a news break in the middle is one film
  }
  const shown = {}; for (const p of all) shown[p.t] = (shown[p.t] || 0) + 1;
  for (const p of all) {
    const long = (p.e - p.s) / MIN, y = /(?:^\(|, |\()((?:19|20)\d\d)(?:\)|\.)/.exec(p.d.slice(0, 170))?.[1], what = p.d.slice(0, 110);
    if (!p.ep && !p.n && long >= 75 && long < 300 && !NEWS.test(p.t) && !/documentary|countdown|live (from|coverage)|highlights/i.test(what) && (y || p.c === 'Film4' || (FILM.test(what) && /\b(starring|stars|with|featuring|directed by)\b/i.test(what)))) { p.f = 1; if (y) p.y = +y; p.d = p.d.replace(/^\(\d{4}\)\s*/, ''); }
    // Some channels, BBC ones mostly, don't say it's a film. Those are marked as maybe, and the app checks the name against TMDB.
    if (!p.f && !p.ep && !p.n && long >= 80 && long < 240 && !NEWS.test(p.t)) p.f = 2;
    if (shown[p.t] > 1) p.r = shown[p.t];
    if (NEWS.test(p.t)) p.x = 'news'; else if (KIDS.test(p.t) || (p.c === '5' && london(p.s).h * 60 + london(p.s).m < 555)) p.x = 'kids';
  }
  return all.sort((a, b) => a.s - b.s);
}
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
export const london = t => { const p = Object.fromEntries(fmt.formatToParts(t).map(x => [x.type, x.value])); return { d: `${p.year}-${p.month}-${p.day}`, h: +p.hour % 24, m: +p.minute }; };
export const tvDay = t => london(t - 6 * 36e5).d;             // a television day runs from six in the morning to six the next
const small = p => ({ c: p.c, s: p.s / MIN, m: Math.round((p.e - p.s) / MIN), t: p.t, ...(p.d ? { d: p.d.length > 230 ? p.d.slice(0, 228).replace(/\s+\S*$/, '') + '…' : p.d } : {}), ...(p.n ? { n: 1 } : {}), ...(p.f ? { f: p.f } : {}), ...(p.y ? { y: p.y } : {}), ...(p.ep ? { ep: p.ep } : {}), ...(p.r ? { r: p.r } : {}), ...(p.x ? { x: p.x } : {}), ...(p.i ? { i: p.i } : {}) });
async function main() {
  const now = Date.now(), dir = process.argv[2] || 'out', xml = /^https?:/.test(GUIDE) ? await (async () => { const r = await fetch(GUIDE, { signal: AbortSignal.timeout(90e3) }); if (!r.ok) throw new Error(`guide ${r.status}`); return r.text(); })() : fs.readFileSync(GUIDE, 'utf8'), all = read(xml, now);
  const days = {}; for (const p of all) (days[tvDay(p.s)] ||= []).push(small(p)); const full = Object.entries(days).filter(([d, l]) => l.length > 120 && d >= tvDay(now)).sort().slice(0, 8);
  if (!full.length || new Set(full[0][1].map(p => p.c)).size < 12) throw new Error(`the guide looks wrong: ${full.length} days`);      // the last good copy stays as it is
  fs.mkdirSync(dir, { recursive: true }); for (const f of fs.readdirSync(dir)) if (/^\d{4}-\d\d-\d\d\.json$/.test(f) && f.slice(0, 10) < tvDay(now - DAY)) fs.rmSync(`${dir}/${f}`);
  for (const [d, l] of full) fs.writeFileSync(`${dir}/${d}.json`, JSON.stringify({ at: now, d, p: l }));
  console.log(full.map(([d, l]) => `${d}: ${l.length} programmes, ${l.filter(p => p.f).length} films, ${l.filter(p => p.n).length} new, ${(JSON.stringify(l).length / 1024).toFixed(0)} KB`).join('\n'));
}
if (process.argv[1] && /collect[\w.-]*\.mjs$/.test(process.argv[1])) await main();
