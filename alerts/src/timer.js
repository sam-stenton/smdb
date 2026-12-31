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
export async function tick(env, at) {
  if (!env.GITHUB_KEY) return console.log('timer: no key yet');
  let busy = []; try { const r = await fetch(DUE, { signal: AbortSignal.timeout(8000) }); if (r.ok) busy = (await r.json()).busy || []; else await r.body?.cancel(); } catch (e) {}
  for (const job of jobsAt(at, busy)) try {
    const r = await fetch(`${JOBS}${job}/dispatches`, { method: 'POST', signal: AbortSignal.timeout(10 * 1000), headers: { authorization: 'Bearer ' + env.GITHUB_KEY.trim(), accept: 'application/vnd.github+json', 'user-agent': 'den-timer', 'content-type': 'application/json' }, body: '{"ref":"main"}' });
    console.log('timer:', job, r.status, r.ok ? '' : (await r.text()).slice(0, 160)); if (r.ok) await r.body?.cancel();
  } catch (e) { console.error('timer:', job, e?.message); }
}
