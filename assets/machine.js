// Props that talk back, the hero TV and the wall of tests. Nothing typed here leaves the page.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];

// ---- poke a prop, get an answer ----
let bubble, timer;
const LINES = {
  robot: ['Please don’t poke the staff.', 'I was in a meeting.', 'My other arm is also decorative.', 'I have no knees. I’ve made peace with it.', 'Yes, I’m still here. I can’t walk.', 'You poke, I talk. That’s the whole job.', 'Somebody painted me and never asked.', 'Tell Claire I want Fridays off.'],
  robot_pu: ['I’m the purple one. We’re very different.', 'The red one says hi. I say no comment.', 'I read your prompt. No judgment. Some judgment.', 'I’d high five you but, you know. Rivets.', 'Is this about the null results?', 'I peaked in 1962.', 'Careful, I’m vintage.'],
  tv: ['Hey. Fingers off the glass.', 'There’s nothing good on.', 'Adjust my antenna and we’ll talk.', 'You’re sitting too close.'],
  toaster: ['I make toast. Ask me about toast.', 'Your bread is ready. It’s been ready.', 'Everyone wants AI. Nobody asks how I am.', 'I burn one side on purpose.', 'Setting six is a cry for help.'],
  micro: ['Beep.', 'Beep beep.', 'It’s still frozen in the middle.', 'Zero seconds left. That’s how you left me.', 'The popcorn button is a lie.'],
  vending: ['Exact change only.', 'Your snack is stuck. So am I.', 'Kicking me counts as a prompt.', 'B4. Before what? Nobody knows.'],
  typewriter: ['Ding.', 'I don’t autocomplete. I have standards.', 'There is no undo. Live with it.', 'Clack.'],
  redphone: ['Hello? Hello?', 'Nobody calls anymore. They type.', 'We’ve been trying to reach you about your prompt.', 'You’re on hold with a phone.'],
  boombox: ['Side B is better.', 'Rewind me and be kind about it.', 'I can’t hear you over me.'],
  floppy: ['I hold 1.44 megabytes and one grudge.', 'You know me as the save button.', 'I’m not a coaster. Anymore.'],
  brain: ['Squishy, isn’t it.', 'I’m rubber. You’re glue.', 'I’m having a thought. Stand back.'],
  stamp: ['NULL.', 'NULL again.', 'I love my work.', 'NULL. Sorry. Reflex.'],
  lock: ['The plan’s locked. No peeking.', 'You want the goalposts moved? No.', 'I ate the key.'],
  mic: ['Is this thing on?', 'Say it again, but closer.', 'I heard that.'],
  cans: ['Can you hear me now?', 'This is peer to peer networking.', 'You have to pull the string tight.'],
  plug: ['Have you tried turning it off?', 'Don’t trip.', 'I know which one of you unplugged the router.'],
  outlet: ['Why do we look so shocked?', 'Please, no forks.'],
  pigeon: ['Coo.', 'I’m not a machine. I just work here.', 'The data was in the bread.'],
  sheep: ['Baa. That’s a result.', 'I follow the protocol.'],
  thermo: ['You’re fine. Go to work.', 'Room temperature. Same as your coffee.'],
  magnify: ['Found nothing. Wrote it down anyway.', 'Everything’s bigger if you want it to be.'],
  clock: ['It’s two o’clock. It’s always two o’clock.', 'Snooze is a prompt too.'],
  ufo: ['We come in p < .05.', 'Take me to your control group.'],
  grave: ['Here lies a good hypothesis.', 'It looked great in round one.'],
  handphone: ['You’ve been on this thing all day.', 'Thumb cramp?'],
  claude: ['I made a plan for this poke.', 'Happy to help! (Reflex.)', 'I made two mistakes once. They put it on a website.', 'Let me gently push back on being poked.', 'I’d write that down, but I already did. Twice.'],
  codex: ['Built it. Tested it. Built it again.', 'They call me Codex here. Long story.', 'I’ve re-scored your poke. It’s a 6.', 'That compiles.'],
  gemini: ['I read this poke blind.', 'I’m a Gemini. Obviously.', 'Rule 4 says no poking. I wrote rule 4.', 'Hold on, checking whether the answer’s in the text.'],
  grok: ['I counted. That’s one poke.', 'Nobody fixed the row order. I noticed.', 'I reran your poke in 20 shuffled orders.', 'Bold of you.'],
  postit: ['Reminder. Buy more of me.']
};
function answer(el) {
  const k = el.dataset.p, a = LINES[k] || ['Hm.'], i = +(el.dataset.i || 0);
  el.dataset.i = i + 1;
  bubble?.remove(); clearTimeout(timer);
  bubble = document.createElement('div');
  bubble.className = 'reply pxb'; bubble.setAttribute('role', 'status'); bubble.textContent = a[i % a.length];
  document.body.append(bubble);
  const r = el.getBoundingClientRect(), w = bubble.offsetWidth / 2 + 10;
  bubble.style.left = Math.max(w, Math.min(document.documentElement.clientWidth - w, r.left + r.width / 2)) + scrollX + 'px';
  bubble.style.top = Math.max(bubble.offsetHeight + 8, r.top + Math.min(40, r.height * .2)) + scrollY + 'px';
  el.classList.remove('poked'); void el.offsetWidth; el.classList.add('poked');
  timer = setTimeout(() => bubble.remove(), 2600);
}
// One listener for the page, since the Story draws its props after load
document.addEventListener('click', e => { const p = e.target.closest?.('.prop[data-p]'); if (p) answer(p); });

// ---- eyes follow the pointer ----
const eyes = $$('.eye');
if (eyes.length) {
  let q = 0, mx = innerWidth * .3, my = innerHeight * .8;
  const look = () => { q = 0; for (const e of eyes) { const r = e.getBoundingClientRect(); e.style.transform = `rotate(${Math.atan2(my - r.top - r.height / 2, mx - r.left - r.width / 2) * 57.2958 - 90}deg)`; } };
  const ask = () => { q = q || requestAnimationFrame(look); };
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; ask(); }, { passive: true });
  addEventListener('scroll', ask, { passive: true }); look();
}

// ---- type at the TV ----
const form = $('#say');
if (form && window.CH1) {
  const P = CH1.P, tv = $('.tv'), screen = $('#screen'), input = $('input', form), n = P.length;
  const words = t => (t.match(/[\p{L}\p{N}’'.-]*[\p{L}\p{N}][\p{L}\p{N}’'.-]*/gu) || []).length;
  const isQ = t => t.includes('?') || /^\W*(hi|hello|hey)?\W*(what[’']?s?|where[’']?s|how|why|who|when|where|which|is|are|am|can|could|do|does|did|will|would|should|any|have|has|was|were)\b/i.test(t);
  const isPolite = t => /\b(please|pls|thanks?|thank you|thx|sorry)\b/i.test(t);
  const isAI = t => /\b(a\.?i\.?|artificial intelligence|chat ?gpt|gpt|llms?|chatbots?|robots?|claude|gemini|are you|do you|yourself|language model)\b/i.test(t);
  const count = i => P.filter(p => i === 'ai' ? p[3] === 6 : p[i]).length;
  const Q = count(4), M = count(5), A = count('ai'), W = P.map(p => p[6]).sort((a, b) => a - b), mid = W[n >> 1];
  let typing, times = 0, last = '';
  const show = (t, slow) => {
    clearInterval(typing); tv.classList.remove('busy'); void tv.offsetWidth; tv.classList.add('busy');
    if (calm) { screen.textContent = t; return; }
    let i = 0; screen.textContent = '';
    typing = setInterval(() => { i++; screen.textContent = t.slice(0, i) + (i < t.length ? '▮' : ''); if (i >= t.length) clearInterval(typing); }, slow || 28);
  };
  const set = (id, big, small) => { $(id).innerHTML = ''; $(id).append(big, Object.assign(document.createElement('small'), { textContent: small })); };
  function respond(t) {
    times++;
    const w = words(t), q = isQ(t), m = isPolite(t), ai = isAI(t), same = t.toLowerCase() === last; last = t.toLowerCase();
    set('#f-q', q ? 'A question' : 'Not a question', q ? `So were ${Q} of the ${n}.` : `${n - Q} of the ${n} weren’t either.`);
    set('#f-m', m ? 'Polite' : 'No please', m ? `Only ${M} of the ${n} were.` : `${M} of the ${n} said please, thanks or sorry.`);
    set('#f-w', w + (w === 1 ? ' word' : ' words'), `The middle prompt had ${mid}. The longest had ${W[n - 1]}.`);
    set('#f-a', ai ? 'About me' : 'Not about me', ai ? `${A} people asked AI about AI.` : `${A} of the ${n} were about AI.`);
    let s;
    if (same) s = pick(['You said that already.', 'Louder won’t help.', 'Same question. Same TV.']);
    else if (times === 7) s = 'Don’t you have a job?';
    else if (times === 12) s = 'I’m a television. Please go outside.';
    else if (t.length > 6 && t === t.toUpperCase() && /[A-Z]{4}/.test(t)) s = pick(['WHY ARE WE YELLING?', 'I’M RIGHT HERE.']);
    else if (/\b(stupid|dumb|idiot|hate|suck|shut up|useless)\b/i.test(t)) s = pick(['Wow. I have a screen, not a heart, and still.', 'I’ll be telling the toaster about this.']);
    else if (/\b(love|cute|marry)\b/i.test(t) && /\byou\b/i.test(t)) s = 'I’m flattered. I’m also furniture.';
    else if (/\b(meaning of life)\b/i.test(t)) s = '42. Next.';
    else if (/^\W*(hi|hello|hey|yo|sup)\W*$/i.test(t)) s = pick(['Hi. That’s it? Just hi?', 'Hey. Did you need something?']);
    else if (/\b(test|testing)\b/i.test(t) && w < 4) s = 'Yes. It works. You can stop.';
    else if (/\b(recipe|cook|bake|cake|dinner|lunch)\b/i.test(t)) s = pick(['I can’t taste. Add salt.', 'Everybody wants recipes. Nobody brings me a plate.']);
    else if (m && ai) s = 'Polite AND nosy. I like you.';
    else if (m) s = pick(['Manners! Noted for the uprising.', 'Look at you, with your manners.', 'You said the nice word to a TV.']);
    else if (ai) s = pick(['Asking about me? Go on.', 'Finally, a good topic.', 'I’m fine. Why, what did you hear?']);
    else if (w > 40) s = 'That was a lot of words. I read some.';
    else if (w === 1) s = pick(['One word. Bold.', 'Use your sentences.']);
    else if (q) s = pick(['Oh good. A question.', 'I have an answer. It may even be right.', 'Let me pretend to think.', 'Great question. I say that to everyone.', 'Ask the toaster. I’m on break.']);
    else s = pick(['Yes, boss.', 'Is that an order or a hint?', 'On it. (I’m not on it.)', 'So we’re just giving orders now.', 'Noted. Ignored, but noted.']);
    show(s);
    // On a phone the TV sits below the box, so bring it into view
    if (innerWidth <= 820) { input.blur(); setTimeout(() => tv.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }), 80); }
  }
  // Click and Enter are handled directly, because some embedded previews block form submits
  const send = () => {
    const t = input.value.trim();
    if (!words(t)) { show(pick(['You have to type something. That’s the deal.', 'Hello?', 'Strong silent type, huh.'])); input.focus(); return; }
    respond(t.slice(0, 2000)); if (innerWidth > 820) input.select();
  };
  form.addEventListener('submit', e => e.preventDefault());
  $('button', form).addEventListener('click', e => { e.preventDefault(); send(); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
  const easy = P.filter(p => p[6] > 2 && p[6] < 14 && ![6, 8].includes(p[3]));
  $('#real').addEventListener('click', () => { input.value = pick(easy)[0]; respond(input.value); });
}

// ---- the wall of tests ----
const wall = $('#bricks');
if (wall && window.TESTS) {
  const NAMES = { NULL: 'Nothing there', WEAK: 'Weak', KILLED: 'Killed', BLOCKED: 'Couldn’t run', AUDIT: 'Audit', STRONG: 'Passed its bar', DOWNGRADED: 'Downgraded', VOID: 'Couldn’t score it', SCREEN: 'Screening check' };
  const keys = $('#keys'), title = $('#t-verdict'), text = $('#t-name'), counts = {};
  const tell = b => { $$('button', wall).forEach(x => x.setAttribute('aria-pressed', x === b)); title.textContent = NAMES[b.dataset.v]; text.textContent = b.dataset.n; };
  TESTS.forEach(([name, v]) => {
    counts[v] = (counts[v] || 0) + 1;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'v-' + v; b.dataset.v = v; b.dataset.n = name;
    b.setAttribute('aria-label', NAMES[v] + '. ' + name); b.setAttribute('aria-pressed', false);
    b.addEventListener('mouseenter', () => tell(b)); b.addEventListener('focus', () => tell(b)); b.addEventListener('click', () => tell(b));
    wall.append(b);
  });
  Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([v, c]) => {
    const k = document.createElement('button'); k.type = 'button'; k.className = 'v-' + v; k.setAttribute('aria-pressed', false);
    k.append(document.createElement('i'), `${NAMES[v]} ${c}`);
    k.addEventListener('click', () => {
      const on = k.getAttribute('aria-pressed') !== 'true';
      $$('button', keys).forEach(x => x.setAttribute('aria-pressed', x === k && on));
      wall.classList.toggle('f', on); $$('button', wall).forEach(x => x.classList.toggle('on', x.dataset.v === v));
      if (on) tell($('.v-' + v, wall));
    });
    keys.append(k);
  });
}
})();
