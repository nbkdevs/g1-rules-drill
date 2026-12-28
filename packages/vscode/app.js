/* G1 Rules of the Road Drill: pick a topic, drill its questions, track mastery per topic. */
(function () {
  'use strict';
  const B = G1Bank;
  const app = document.getElementById('app');
  const STORE = 'g1-rules-drill-v1';
  const RULES = B.bySection('rules');
  const TOPICS = B.topics('rules');
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let mem = null;
  function load() { if (!mem) { try { mem = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { mem = {}; } mem.q = mem.q || {}; mem.log = mem.log || []; } return mem; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(mem)); } catch {} }
  // Mastery per topic: share of that topic's questions answered correctly on the most recent attempt.
  function topicStats(topic) {
    const qs = RULES.filter(q => q.topic === topic);
    let attempted = 0, right = 0;
    for (const q of qs) { const s = load().q[q.id]; if (s) { attempted++; if (s.last) right++; } }
    return { topic, total: qs.length, attempted, right, mastery: attempted ? Math.round(right / qs.length * 100) : 0 };
  }
  function record(id, ok) { const s = load().q[id] || { tries: 0, correct: 0 }; s.tries++; if (ok) s.correct++; s.last = ok; load().q[id] = s; save(); }

  function home() {
    const all = TOPICS.map(topicStats);
    const weakest = all.filter(t => t.attempted).sort((a, b) => a.mastery - b.mastery)[0];
    const attempted = all.reduce((a, t) => a + t.attempted, 0);
    app.innerHTML = '<div class="card"><h2>Drill the rules of the road by topic</h2>' +
      '<p class="muted">Choose a topic, answer its questions and read the explanation after each one. Your mastery shows how many of the topic\'s questions you got right on your latest try. ' + RULES.length + ' original rules questions across ' + TOPICS.length + ' topics.</p>' +
      '<div class="row"><button class="btn primary" id="mixed">Mixed drill (10 questions)</button>' +
      (weakest ? '<button class="btn" id="weak">Drill weakest topic: ' + esc(weakest.topic) + '</button>' : '') +
      '<span class="small muted">' + attempted + ' / ' + RULES.length + ' questions attempted</span></div></div>' +
      '<div class="card"><h3 style="margin-top:0">Topics</h3><div class="topics">' + all.map(t =>
        '<button class="topic" data-t="' + esc(t.topic) + '"><b>' + esc(t.topic) + '</b><span class="small muted">' + t.total + ' questions</span>' +
        '<div class="bar slim"><i class="' + (t.mastery < 80 ? 'low' : '') + '" style="width:' + t.mastery + '%"></i></div>' +
        '<span class="small muted">' + (t.attempted ? 'Mastery ' + t.mastery + '% · ' + t.attempted + ' attempted' : 'Not started') + '</span></button>').join('') + '</div></div>' +
      (load().log.length ? '<div class="card"><h3 style="margin-top:0">Recent drills</h3><table><tr><th>Date</th><th>Drill</th><th>Score</th></tr>' + load().log.slice(-6).reverse().map(l => '<tr><td>' + esc(l.date) + '</td><td>' + esc(l.topic) + '</td><td>' + l.right + ' / ' + l.n + '</td></tr>').join('') + '</table>' +
        '<div class="row" style="margin-top:10px"><button class="btn small" id="reset">Reset progress</button></div></div>' : '') +
      disclaimer();
    document.getElementById('mixed').onclick = () => start('Mixed topics', B.shuffle(RULES, B.rng(Date.now() & 0xffffffff)).slice(0, 10));
    const w = document.getElementById('weak'); if (w) w.onclick = () => startTopic(weakest.topic);
    app.querySelectorAll('.topic').forEach(b => b.onclick = () => startTopic(b.dataset.t));
    const r = document.getElementById('reset'); if (r) r.onclick = () => { if (confirm('Reset drill progress?')) { mem = { q: {}, log: [] }; save(); home(); } };
  }
  const disclaimer = () => '<p class="disclaimer">Study aid only. Not affiliated with, or endorsed by, the MTO, DriveTest or ServiceOntario. Questions are original.</p>';
  function startTopic(topic) {
    const rand = B.rng(Date.now() & 0xffffffff);
    // unseen and previously missed questions first
    const qs = RULES.filter(q => q.topic === topic);
    const rank = (q) => { const s = load().q[q.id]; return !s ? 0 : s.last ? 2 : 1; };
    start(topic, B.shuffle(qs, rand).sort((a, b) => rank(a) - rank(b)));
  }
  let D = null;
  function start(topic, qs) {
    const rand = B.rng((Date.now() >> 3) & 0xffffffff);
    D = { topic, set: qs.map(q => B.shuffleChoices(q, rand)), i: 0, answers: [], locked: false };
    show();
  }
  function show() {
    const q = D.set[D.i];
    D.locked = false;
    app.innerHTML = '<div class="card"><div class="meta"><span>Question ' + (D.i + 1) + ' of ' + D.set.length + '</span><span class="tag rules">' + esc(q.topic) + '</span></div>' +
      '<div class="progress"><i style="width:' + (D.i / D.set.length * 100) + '%"></i></div>' +
      '<div class="prompt">' + esc(q.prompt) + '</div>' +
      '<div class="choices">' + q.choices.map((c, k) => '<button class="choice" data-k="' + k + '"><span class="k">' + 'ABCD'[k] + '</span><span>' + esc(c) + '</span></button>').join('') + '</div>' +
      '<div id="fb"></div><div class="nav"><button class="btn" id="quit">End drill</button><button class="btn primary hidden" id="next">' + (D.i + 1 === D.set.length ? 'See results' : 'Next') + '</button></div></div>';
    app.querySelectorAll('.choice').forEach(b => b.onclick = () => answer(+b.dataset.k));
    document.getElementById('next').onclick = next;
    document.getElementById('quit').onclick = () => D.answers.length ? results() : home();
  }
  function answer(k) {
    if (D.locked) return;
    D.locked = true;
    const q = D.set[D.i], ok = k === q.answer;
    D.answers.push(k);
    record(q.id, ok);
    app.querySelectorAll('.choice').forEach(b => { const j = +b.dataset.k; b.disabled = true; if (j === q.answer) b.classList.add('correct'); else if (j === k) b.classList.add('wrong'); });
    document.getElementById('fb').innerHTML = '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Correct' : 'Not quite. The answer is ' + 'ABCD'[q.answer] + ': ' + esc(q.choices[q.answer])) + '</b>' + esc(q.explanation) + '</div>';
    const n = document.getElementById('next'); n.classList.remove('hidden'); n.focus();
  }
  function next() { if (!D.locked) return; if (D.i + 1 < D.set.length) { D.i++; show(); } else results(); }
  function results() {
    const answeredSet = D.set.slice(0, D.answers.length);
    const r = B.scoreSet(answeredSet, D.answers);
    load().log.push({ date: new Date().toLocaleDateString('en-CA'), topic: D.topic, right: r.correct, n: answeredSet.length }); save();
    const missed = r.misses.map(m => answeredSet[m.index]);
    const ts = D.topic === 'Mixed topics' ? null : topicStats(D.topic);
    app.innerHTML = '<div class="card"><h2>' + esc(D.topic) + ': drill results</h2>' +
      '<p><span class="verdict ' + (r.percent >= 80 ? 'pass' : 'fail') + '">' + r.correct + ' / ' + answeredSet.length + ' correct · ' + r.percent + '%</span></p>' +
      (ts ? '<p class="muted">Topic mastery now ' + ts.mastery + '% (' + ts.right + ' of ' + ts.total + ' questions correct on the latest try).</p>' : '') +
      (r.weakTopics.length && D.topic === 'Mixed topics' ? '<h3>Topics missed</h3><p>' + r.weakTopics.map(t => esc(t.topic) + ' (' + t.missed + ')').join(', ') + '</p>' : '') +
      (missed.length ? '<h3>Review</h3>' + r.misses.map(m => { const q = answeredSet[m.index]; return '<div class="review"><p><b>' + esc(q.prompt) + '</b></p><p class="ans-bad">Your answer: ' + esc(q.choices[m.chosen]) + '</p><p class="ans-ok">Correct: ' + esc(q.choices[q.answer]) + '</p><p class="small">' + esc(q.explanation) + '</p></div>'; }).join('') : '<p>All correct. Try another topic.</p>') +
      '<div class="row" style="margin-top:16px">' + (missed.length ? '<button class="btn primary" id="retry">Retry missed (' + missed.length + ')</button>' : '') +
      (D.topic !== 'Mixed topics' ? '<button class="btn" id="again">Drill this topic again</button>' : '') + '<button class="btn" id="home">All topics</button></div></div>' + disclaimer();
    const rt = document.getElementById('retry'); if (rt) rt.onclick = () => start(D.topic, missed.map(q => B.QUESTIONS.find(x => x.id === q.id)));
    const ag = document.getElementById('again'); if (ag) ag.onclick = () => startTopic(D.topic);
    document.getElementById('home').onclick = home;
    window.scrollTo(0, 0);
  }
  document.addEventListener('keydown', (e) => {
    if (!D || !document.getElementById('next')) return;
    const k = 'ABCD'.indexOf(e.key.toUpperCase());
    if (k >= 0) answer(k); else if (e.key === 'Enter' && D.locked) { e.preventDefault(); next(); }
  });
  window.RulesDrill = { topicStats, home };
  home();
})();
