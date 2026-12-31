// Starts the listings jobs on time, because GitHub's own timer is often hours late. It only ever presses "run" on two jobs in this one repository.
// The key that lets it do that is kept in Cloudflare as GITHUB_KEY, never in here. Without one it does nothing.
const JOBS = 'https://api.github.com/repos/sam-stenton/smdb/actions/workflows/', DUE = 'https://raw.githubusercontent.com/sam-stenton/smdb/sport-data/due.json', MIN = 6e4;
// Sport runs every half hour. Just after a match it runs every ten minutes, until the highlights are in: the job works out those times itself and leaves them in due.json.
export const jobsAt = (at, busy = []) => {
  const d = new Date(at), m = Math.floor(d.getUTCMinutes() / 10) * 10, out = [];
  if (m % 30 === 0 || busy.some(w => Array.isArray(w) && at >= w[0] && at <= w[1])) out.push('sport.yml');
  if (m === 20 && [4, 16].includes(d.getUTCHours())) out.push('tv.yml');
  return out;
};
// The key counts however its name was typed: GITHUB_KEY, GITHUB-KEY, github key. Only text is looked at, so nothing else kept here can match.
export const keyOf = env => { const l = Object.entries(env || {}).filter(([n, v]) => typeof v === 'string' && v.trim() && /^git[\s_-]?hub[\s_-]?(key|token)?$/i.test(n.trim())); return (l.find(([n]) => n === 'GITHUB_KEY') || l[0])?.[1].trim() || ''; };
// How the last go went is kept in the small store, for the page at the front (index.js) to say. One that failed is tried again ten minutes later.
export async function tick(env, at) {
  const book = env.BOOK?.getByName('den'), keep = x => book?.note(x).catch?.(() => {});
  const key = keyOf(env); if (!key) { console.log('timer: no key yet'); return keep({ at, none: true }); }
  let busy = [], was = null; try { was = await book?.noted(); } catch (e) {} try { const r = await fetch(DUE, { signal: AbortSignal.timeout(8000) }); if (r.ok) busy = (await r.json()).busy || []; else await r.body?.cancel(); } catch (e) {}
  const jobs = jobsAt(at, busy), again = was?.none ? ['sport.yml'] : was?.bad || (was ? [] : ['sport.yml']), all = [...new Set([...jobs, ...again])], bad = []; let said = ''; if (!all.length) return keep({ ...was, seen: at });
  for (const job of all) try {
    const r = await fetch(`${JOBS}${job}/dispatches`, { method: 'POST', signal: AbortSignal.timeout(10 * 1000), headers: { authorization: 'Bearer ' + key, accept: 'application/vnd.github+json', 'user-agent': 'den-timer', 'content-type': 'application/json' }, body: '{"ref":"main"}' });
    if (r.ok) await r.body?.cancel(); else { bad.push(job); said = `${r.status} ${/"message":\s*"([^"]{1,120})/.exec(await r.text())?.[1] || ''}`.trim(); } console.log('timer:', job, r.status, r.ok ? '' : said);
  } catch (e) { bad.push(job); said = 'no answer'; console.error('timer:', job, e?.message); }
  return keep({ at, seen: at, ...(bad.length && { bad, said }) });
}
// In plain words, for the page at the front.
const clock = at => new Date(at).toLocaleTimeString('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' });
export const story = (key, was) => !key ? 'Timer: there is no key called GITHUB_KEY here yet.' : !was || was.none ? 'Timer: the key is here. Its first go is within ten minutes.' : was.bad ? `Timer: GitHub said no at ${clock(was.at)} (${was.said}). It tries again every ten minutes.` : `Timer: working. It last started an update at ${clock(was.at)}.`;
