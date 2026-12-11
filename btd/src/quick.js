/* Quick mode: turns a pasted Loom summary (or any transcript) into a lesson plan
   right in the browser. No account, no internet needed. */
window.QuickLesson = (() => {
const toSec = s => { const p = s.split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
const TIME = /^\d{1,2}:\d{2}(?::\d{2})?$/;
const LOOM = /https?:\/\/(?:www\.)?loom\.com\/share\/[a-z0-9]+/i;
const HEAD = /^#{0,4}\s*(.+?)\s*\[(\d{1,2}:\d{2}(?::\d{2})?)\]\((https?:[^)]+)\)\s*$/;
const HEAD2 = /^#{0,4}\s*(.+?)\s*[\[(](\d{1,2}:\d{2}(?::\d{2})?)[\])]\s*$/;
const BULLET = /^\s*(?:[*\-•–]|\d+[.)])\s+(.*)$/;

const PREFIX = /^(steps?|process|recommended solution|recommended architecture|recommendation|recommend|advice given|advice|suggested approach|practical suggestion|practical tip|practical|caution|concern|key challenge|goal|business model|operational implication|reiteration|emphasis|next steps?)\s*:\s*/i;
const AVOID = /\b(avoid|not recommended|caution|concern|don'?t|do not|never|lacks|experimental|risk|undercut)/i;
const DO = /^(recommend|advice|advise|suggest|use |ensure|configure|offer|provide|define|install|implement|connect|hire|reinforce|emphasi|practical|if |for |store|save|create|charge|require|reflect|consider|set up|turn |pick|start|keep|make|build|structure|split|after validation)|\bshould\b/i;
const NUMBER = /\$\s?[\d,.]+(?:\s*(?:k|m|million|thousand))?(?:\s*\/\s*(?:month|mo|year|yr))?|\b\d+(?:\.\d+)?\s?%|\b24\/7\b|\b(?:one|two|three|four|five|\d+)-(?:hour|day|week|month|year)\b/gi;

function parse(raw, opts = {}) {
  const text = raw.replace(/\r/g, '');
  const lines = text.split('\n').map(l => l.trim());
  const loomM = text.match(LOOM);
  const L = { title: opts.title || '', loom: loomM ? loomM[0] : (opts.loom || ''), summary: '', chapters: [], actions: [], next: [], kicker: 'Visual lesson · made in Quick mode' };

  // 1. find topics (headings with a time) and their bullets
  const topics = [];
  let mode = 'start', owner = null, pendingT = null, summary = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;
    if (/^#*\s*action items?:?$/i.test(l)) { mode = 'actions'; continue; }
    if (/^#*\s*summary:?$/i.test(l)) { mode = 'summary'; continue; }
    const h = l.match(HEAD) || (!BULLET.test(l) && l.length < 140 && l.match(HEAD2));
    if (h && h[1].length > 2) { topics.push({ title: tidyTitle(h[1]), t: toSec(h[2]), lines: [] }); mode = 'topic'; continue; }
    if (mode === 'actions') {
      if (TIME.test(l)) { pendingT = toSec(l); continue; }
      const b = l.match(BULLET);
      if (pendingT != null || b) { L.actions.push({ who: owner || 'Someone', what: (b ? b[1] : l), t: pendingT }); pendingT = null; continue; }
      owner = titleCase(l.replace(/\s*\(.*\)\s*$/, ''));
      continue;
    }
    if (mode === 'summary') { summary.push(l); continue; }
    if (mode === 'topic') { const b = l.match(BULLET); topics[topics.length - 1].lines.push(b ? b[1] : l); continue; }
    summary.push(l);
  }
  L.summary = summary.join(' ').trim();

  // 2. no headings? treat it as a raw transcript and cut it into chunks
  if (!topics.length) topics.push(...chunkRaw(text));
  if (!L.summary && topics.length) L.summary = topics[0].lines.slice(0, 2).join(' ');

  // 3. sort each topic's lines into steps, numbers, do, watch out, key points
  for (const tp of topics) {
    tp.items = [];
    for (const line of tp.lines) {
      const prefix = (line.match(PREFIX) || [])[1] || '';
      const body = line.replace(PREFIX, '').trim();
      const p = prefix.toLowerCase();
      if (/^next steps?$/.test(p)) { L.next = splitList(body).map(cap); continue; }
      const steps = stepsFrom(p, body);
      if (steps) { tp.items.push({ kind: 'steps', text: '', steps }); continue; }
      const nums = body.match(NUMBER);
      if (nums && /\$|%/.test(nums.join(' '))) {
        tp.items.push({ kind: 'number', num: nums.find(n => /\$|%/.test(n)).replace(/\s+/g, ''), text: cap(body) });
        // keep the rest of the sentence as advice too, when it is advice
        if (DO.test(body) || /^(recommend|advice)/.test(p)) tp.items.push({ kind: 'do', text: cap(body) });
        continue;
      }
      let kind = 'fact';
      if (/^(caution|concern|key challenge)/.test(p) || (AVOID.test(body) && !/^(recommend|advice)/.test(p) && !DO.test(body))) kind = 'avoid';
      else if (/^(recommend|advice|suggested|practical|recommended)/.test(p) || DO.test(body)) kind = 'do';
      if (/^(recommendation|advice)/.test(p) && /\bavoid\b/i.test(body)) {
        // "avoid X; do Y" -> split into a watch-out and the advice
        const parts = body.split(/;\s*/);
        parts.forEach(s => tp.items.push({ kind: /\bavoid\b/i.test(s) ? 'avoid' : 'do', text: cap(s) }));
        continue;
      }
      tp.items.push({ kind, text: cap(body), label: labelFor(p) });
    }
  }

  // 4. group related topics into a few parts, using the ideas they share
  L.chapters = topics.map(tp => ({ title: tp.title, topics: [tp] }));
  const concepts = window.LessonEngine.findConcepts({ chapters: topics.map(tp => ({ topics: [tp] })) });
  L.chapters = group(topics, concepts);
  L.concepts = concepts;
  L.chapters.forEach(ch => {
    const firstFact = ch.topics.flatMap(t => t.items).find(i => i.kind !== 'steps');
    ch.lead = firstFact ? firstFact.text : '';
    const dos = ch.topics.flatMap(t => t.items).filter(i => i.kind === 'do');
    ch.todo = dos.slice(0, 2).map(i => i.text);
  });
  if (!L.title) L.title = guessTitle(L, concepts);
  delete L.concepts; // let the engine recount ideas over the final layout
  return L;
}

function stepsFrom(p, body) {
  let list = null;
  const paren = body.match(/\b(?:two|three|four|five|\d)-step[^()]*\(([^)]+)\)/i);
  if (/^(steps?|process)$/.test(p)) list = splitList(body);
  else if (paren) list = splitList(paren[1]);
  else if (/^recommended solution$/.test(p)) list = splitList(body);
  if (!list || list.length < 2) return null;
  return list.map(s => ({ label: cap(shorten(s)), text: cap(s) }));
}
function splitList(s) {
  const out = []; let depth = 0, cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(') depth++; if (c === ')') depth = Math.max(0, depth - 1);
    if (!depth && (c === ',' || c === ';')) { out.push(cur); cur = ''; continue; }
    cur += c;
  }
  out.push(cur);
  return out.flatMap(x => x.includes('(') ? [x] : x.split(/\s+then\s+/i)).map(x => x.trim().replace(/^(and|or|then)\s+/i, '').replace(/\.$/, '')).filter(x => x.length > 2);
}
function shorten(s) {
  s = s.replace(/\s*\([^)]*\)/g, '').replace(/\s+(so that|so|to allow|for sharing|in order to)\b.*$/i, '').trim();
  const w = s.split(/\s+/);
  return w.length > 7 ? w.slice(0, 7).join(' ') + '…' : s;
}
function labelFor(p) {
  return ({ 'key challenge': 'The big question:', goal: 'The goal:', 'business model': 'How it makes money:', 'operational implication': 'What it means for your team:', caution: 'Caution:', concern: 'The worry:', reiteration: 'Remember:' })[p] || '';
}
function cap(s) { s = String(s || '').trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; }
function tidyTitle(s) { s = s.replace(/[.:]+$/, '').trim(); return cap(s); }
function titleCase(s) { return s.replace(/\b[a-z]/g, c => c.toUpperCase()); }

function chunkRaw(text) {
  // timestamps at line starts, like "12:30 Speaker: words"
  const out = []; let cur = null;
  for (const raw of text.split('\n')) {
    const l = raw.trim(); if (!l) continue;
    const m = l.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?)\]?\s*[-–:]?\s*(.*)$/);
    if (m && (!cur || toSec(m[1]) - cur.t >= 180)) { cur = { title: '', t: toSec(m[1]), lines: [] }; out.push(cur); if (m[2]) cur.lines.push(m[2]); continue; }
    if (!cur) { cur = { title: '', t: null, lines: [] }; out.push(cur); }
    cur.lines.push(m ? m[2] : l);
  }
  // break long text into sentences, about 6 per topic
  const res = [];
  for (const c of out) {
    const sentences = c.lines.join(' ').replace(/^[A-Z][\w ]{0,30}:\s*/g, '').split(/(?<=[.!?])\s+/).filter(s => s.split(' ').length > 4);
    for (let i = 0; i < sentences.length; i += 6) {
      const part = sentences.slice(i, i + 6);
      res.push({ title: shorten(part[0]).replace(/…$/, ''), t: c.t, lines: part });
    }
  }
  return res.slice(0, 24);
}

function group(topics, concepts) {
  const N = topics.length;
  const text = topics.map(tp => [tp.title, ...tp.lines].join(' '));
  const esc = n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const has = topics.map((tp, i) => new Set(concepts.filter(c => new RegExp('(?<![\\w])' + esc(c.name) + '(?![\\w])').test(tp.lines.join(' ')) || new RegExp('(?<![\\w])' + esc(c.name) + '(?![\\w])', 'i').test(tp.title)).map(c => c.name)));
  const df = {}; has.forEach(s => s.forEach(c => df[c] = (df[c] || 0) + 1));
  const idf = c => Math.log((N + 1) / df[c]);
  const sim = (A, B) => { let s = 0; for (const a of A) for (const b of B) for (const c of has[a]) if (has[b].has(c)) s += idf(c); return s / (A.length * B.length); };
  let clusters = topics.map((_, i) => [i]);
  const target = Math.max(3, Math.min(6, Math.round(N / 3)));
  while (clusters.length > target) {
    let best = null;
    const cap = Math.ceil(N / target) + 1; // keep parts roughly even in size
    for (let a = 0; a < clusters.length; a++) for (let b = a + 1; b < clusters.length; b++) {
      if (clusters[a].length + clusters[b].length > cap) continue;
      // nearby topics get a small nudge so parts read in order
      const gap = Math.abs(Math.min(...clusters[a]) - Math.min(...clusters[b]));
      const s = sim(clusters[a], clusters[b]) + (gap <= 1 ? 0.35 : 0);
      if (!best || s > best[0]) best = [s, a, b];
    }
    if (!best || best[0] <= 0) break;
    clusters[best[1]] = clusters[best[1]].concat(clusters[best[2]]).sort((x, y) => x - y);
    clusters.splice(best[2], 1);
  }
  clusters.sort((a, b) => (topics[a[0]].t ?? a[0]) - (topics[b[0]].t ?? b[0]));
  return clusters.map(cl => {
    const tps = cl.map(i => topics[i]);
    const score = {};
    cl.forEach(i => has[i].forEach(c => score[c] = (score[c] || 0) + idf(c)));
    const top = Object.entries(score).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 2);
    // name the part after its richest topic; the shared ideas go in the subtitle
    const main = [...tps].sort((a, b) => b.lines.length - a.lines.length)[0];
    return { title: main.title.replace(/\s*\(.*?\)\s*/g, ' ').trim(), topics: tps, ideas: top };
  });
}
function guessTitle(L, concepts) {
  const top = concepts.slice(0, 3).map(c => c.name);
  return top.length ? `What this session teaches about ${top.slice(0, -1).join(', ')}${top.length > 1 ? ' and ' : ''}${top[top.length - 1]}` : 'Your visual lesson';
}
return { parse };
})();
