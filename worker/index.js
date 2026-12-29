// The shared leaderboard. Phones send a game's seed and moves, and the score only counts if replaying them gives the same one
import { DurableObject } from 'cloudflare:workers';
import { N, A, RULES, GAMMA, replay } from './engine.js';
import { tidy, rude } from './names.js';

const API = '/fusion-2048/api/scores', TOP = 100, MOVES = 20000, DAY = 864e5;
const OLDEST = 3; // Rules before these were easier, so those games stay off the board
const POSTS = 60, WINDOW = 10 * 60e3; // each address may post this often
const json = (x, status = 200) => Response.json(x, { status, headers:{ 'cache-control':'no-store' } });
// Weeks start on Monday at 00:00 UTC. Day 0 was a Thursday
const monday = now => { const d = Math.floor(now / DAY); return (d - (d + 3) % 7) * DAY; };
const whole = (x, max) => Number.isInteger(x) && x >= 0 && x <= max;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== API) return new Response('Not found', { status:404 });
    const board = env.BOARD.get(env.BOARD.idFromName('fusion-2048'));
    if (req.method === 'GET') {
      const q = url.searchParams, n = k => q.has(k) && q.get(k) !== '' ? Number(q.get(k)) : -1;
      return json(await board.list(q.get('board') === 'all' ? 'all' : 'week', n('seed'), n('score'), n('moves')));
    }
    if (req.method !== 'POST') return json({ error:'method' }, 405);
    if (Number(req.headers.get('content-length') ?? Infinity) > MOVES * 2) return json({ error:'game' }, 413);
    let e; try { e = await req.json(); } catch { return json({ error:'game' }, 400); }
    const out = await board.post(e, req.headers.get('cf-connecting-ip') ?? '');
    return json(out, out.error ? 422 : 200);
  }
};

export class Board extends DurableObject {
  recent = new Map(); // who posted lately. Only in memory, never stored
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql;
    // One row per game. The seed names the game, so posting again after Undo or Keep fusing replaces its row
    this.sql.exec(`CREATE TABLE IF NOT EXISTS scores(seed INTEGER PRIMARY KEY, name TEXT NOT NULL, score INTEGER NOT NULL, moves INTEGER NOT NULL, top TEXT NOT NULL, nova INTEGER NOT NULL, at INTEGER NOT NULL, rules INTEGER NOT NULL, taught INTEGER NOT NULL, log TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS best ON scores(score DESC, moves, at); CREATE INDEX IF NOT EXISTS lately ON scores(at)`);
  }
  // The best games, where this phone's game stands or would stand, and its row if it was posted
  list(board, seed, score, moves) {
    const since = board === 'all' ? 0 : monday(Date.now());
    const rows = this.sql.exec('SELECT seed, name, score, moves, top, nova FROM scores WHERE at >= ? ORDER BY score DESC, moves, at LIMIT ?', since, TOP).toArray()
      .map(({ seed:x, nova, ...r }) => ({ ...r, nova:!!nova, ...(x === seed ? { me:true } : {}) }));
    const mine = this.sql.exec('SELECT name, score, moves, at FROM scores WHERE seed = ? AND at >= ?', seed, since).toArray()[0];
    const place = score > 0 ? 1 + this.sql.exec('SELECT COUNT(*) AS n FROM scores WHERE at >= ?1 AND seed <> ?2 AND (score > ?3 OR score = ?3 AND (moves < ?4 OR moves = ?4 AND at <= ?5))', since, seed, score, moves, mine?.at ?? Date.now()).one().n : 0;
    return { rows, place, posted:mine ? { name:mine.name, score:mine.score, moves:mine.moves } : null };
  }
  post(e, ip) {
    const now = Date.now(); for (const [k, v] of this.recent) if (now - v.from > WINDOW) this.recent.delete(k);
    const r = this.recent.get(ip) ?? { from:now, n:0 }; if (++r.n > POSTS) return { error:'busy' }; this.recent.set(ip, r);
    if (!e || typeof e !== 'object' || !whole(e.seed, 2 ** 32 - 1) || !whole(e.score, 1e9) || !e.score || !whole(e.moves, MOVES) || !whole(e.rules, RULES) || e.rules < OLDEST || typeof e.log !== 'string' || e.log.length > MOVES || !/^[lrudzk]+$/.test(e.log)) return { error:'game' };
    const name = tidy(e.name); if (rude(name)) return { error:'name' };
    const x = replay(e), extra = x ? e.score - x.score : -1; // the positron bonus is all that cannot be replayed
    if (!x || x.moves !== e.moves || extra < 0 || extra > x.pairs * GAMMA || extra % GAMMA) return { error:'game' };
    const top = Object.keys(N).find(k => A(k) === x.maxA);
    this.sql.exec('INSERT OR REPLACE INTO scores VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', e.seed, name, e.score, e.moves, top, +x.won, now, e.rules, +!!e.taught, e.log);
    return { name };
  }
}
