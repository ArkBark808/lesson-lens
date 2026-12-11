/* Claude mode: asks Claude to read the transcript and write the lesson plan.
   Your key stays in this browser and is only sent to Anthropic. */
window.ClaudeLesson = (() => {
const MODEL = 'claude-opus-5-5';
const SYSTEM = `You turn a meeting or video transcript into a visual lesson that TEACHES the content, for a busy non-technical business owner.
Do not describe who spoke when. Explain the processes, how ideas connect, and what to do.

Return ONLY one JSON object, no prose, in exactly this shape:
{
 "title": "one sentence that names the single idea tying the session together",
 "kicker": "Series or meeting name · date if known",
 "summary": "2-3 plain sentences: what this teaches",
 "thread": "one sentence: how the parts connect, in order",
 "chapters": [            // 3 to 6 parts that build on each other, like floors of a building, bottom first
  {"title": "short plain title (max 6 words)",
   "lead": "1-2 sentences teaching the core idea of this part",
   "topics": [
     {"title": "sub-topic heading", "t": seconds_into_recording_or_null,
      "items": [
        {"kind": "steps", "text": "optional one-line intro", "steps": [{"label": "max 6 words", "text": "one sentence"}]},
        {"kind": "number", "num": "$45,000", "text": "what the number means"},
        {"kind": "do", "label": "optional 2-4 words", "text": "one clear sentence"},
        {"kind": "avoid", "label": "optional 2-4 words", "text": "one clear sentence"},
        {"kind": "fact", "label": "2-5 word headline", "text": "one or two sentences"}
      ]}
   ],
   "todo": ["one concrete action the reader can take this week"]}
 ],
 "actions": [{"who": "Name", "what": "commitment", "t": seconds_or_null}],
 "next": ["learning or action path step 1", "step 2", "..."]
}
Rules: use every important fact from the transcript. Prefer "steps" whenever something is a process or how-to. Use "number" for every price, cost, percentage or duration that matters. Use "avoid" for warnings and mistakes. Plain words, no jargon; if a term is unavoidable, explain it in the same sentence. Timestamps: convert mm:ss or h:mm:ss to seconds. Never invent facts.`;

async function make(transcript, key, opts = {}) {
  const body = {
    model: MODEL, max_tokens: 16000,
    output_config: { effort: 'high' },
    system: SYSTEM,
    messages: [{ role: 'user', content: (opts.loom ? `Recording link: ${opts.loom}\n\n` : '') + `Transcript:\n\n${transcript}` }],
  };
  const call = async (withFallback) => fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2026-10-21',
      'anthropic-dangerous-direct-browser-access': 'true',
      ...(withFallback ? { 'anthropic-beta': 'server-side-fallback-2026-07-01' } : {}),
    },
    body: JSON.stringify(withFallback ? { ...body, fallbacks: 'default' } : body),
  });
  let res = await call(true);
  if (res.status === 400) res = await call(false); // older setups may not accept the fallback option
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data.error && data.error.message) || `Claude said no (error ${res.status}).`);
  if (data.stop_reason === 'refusal') throw new Error('Claude declined to process this transcript.');
  const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  const json = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  let L;
  try { L = JSON.parse(json); } catch { throw new Error('Claude replied, but not in the lesson format. Try again.'); }
  if (!L.chapters || !L.chapters.length) throw new Error('Claude returned an empty lesson. Try again.');
  L.loom = L.loom || opts.loom || '';
  L.chapters.forEach(ch => (ch.topics || (ch.topics = [])).forEach(tp => (tp.items || (tp.items = [])).forEach(it => { if (it.kind === 'steps' && !Array.isArray(it.steps)) it.steps = []; })));
  L.kicker = (L.kicker ? L.kicker + ' · ' : '') + 'made in Claude mode';
  return L;
}
return { make, MODEL };
})();
