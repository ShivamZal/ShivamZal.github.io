{
/* ============ Settings ============ */
const COUNTER = {
  // Free, no account needed: https://abacus.jasoncameron.dev
  base: 'https://abacus.jasoncameron.dev',
  namespace: 'shivamzal-github-io',
  key: 'visits',
  liveHosts: ['shivamzal.github.io']
};

/* ============ Content ============ */
const TOOLS = ['AI', 'SQL', 'Python', 'AWS', 'Snowflake', 'ServiceNow', 'Power BI', 'Tableau', 'RStudio', 'Excel', 'GitHub'];

const ROLES = [
  { when: 'Nov 2026 to now', s: '2026-11', e: 'now', short: 'Capital One', logo: { dom: 'capitalone.com', mono: 'C1', col: '#004977' }, title: 'Senior Data Analyst', org: 'Capital One, via Randstad · Richmond, VA',
    text: 'On the Audit team, validating a data migration to Snowflake on AWS so migrated tables match their source, with our code reviewed on GitHub.',
    tools: ['SQL', 'Snowflake', 'AWS', 'GitHub'] },
  { when: 'Dec 2024 to Jul 2026', s: '2024-12', e: '2026-07', short: 'Bank of America', logo: { dom: 'bankofamerica.com', mono: 'BA', col: '#012169' }, title: 'Sr. Data Analyst / Data Engineer', org: 'Bank of America, via Apex Systems · Richmond, VA',
    text: 'Enterprise data governance. Built a Python bulk upload validation tool with AI checks and GitHub Actions that handled 30 to 50 requests a day, kept SQL Server report logic current, and helped move the CMDB from BMC Remedy to ServiceNow.',
    tools: ['AI', 'Python', 'SQL', 'ServiceNow', 'GitHub'] },
  { when: 'May 2024 to Oct 2024', s: '2024-05', e: '2024-10', short: 'The Oakleaf Group', logo: { dom: 'theoakleafgroup.com', mono: 'OG', col: '#2e6b3a' }, title: 'Data Analyst (Finance)', org: 'The Oakleaf Group · Bethesda, MD',
    text: 'Modeling and Analytics team, working with loan level RMBS data for litigation. Built an AI bot that answers questions straight from long legal PDFs.',
    tools: ['AI', 'SQL', 'Python', 'AWS'] },
  { when: 'May 2023 to Feb 2024', s: '2023-05', e: '2024-02', short: 'Drevol LLC', logo: { src: 'assets/logos/drevol.png', mono: 'DR', col: '#3b4b8a' }, title: 'Data Scientist Intern', org: 'Drevol LLC · Redmond, WA',
    text: 'ML ready pipelines on AWS, customer segmentation, forecasting in Python and R, and scoring models that ranked doctors by cost and quality, shown on Power BI dashboards for the client.',
    tools: ['AWS', 'SQL', 'Spark', 'Python', 'RStudio', 'Snowflake', 'Power BI'] },
  { when: 'Dec 2020 to Aug 2021', s: '2020-12', e: '2021-08', short: 'Laxmi Institute of Technology', logo: { src: 'assets/logos/laxmi.png', mono: 'LIT', col: '#8a3b2e' }, title: 'Assistant Professor, Computer Science', org: 'Laxmi Institute of Technology · India',
    text: 'Taught Big Data Analytics, Artificial Intelligence and Computer Organization.',
    tools: [] },
  { when: 'Aug 2019 to Jul 2021', s: '2019-08', e: '2021-07', short: 'RevokarmaHub', logo: { src: 'assets/logos/revokarmahub.png', mono: 'RH', col: '#6b3b8a' }, title: 'Data Analyst', org: 'RevokarmaHub Software and Services · India',
    text: 'My first data job. Started with Excel reporting and automation, then moved into machine learning algorithms and image labelling on AWS.',
    tools: ['Excel', 'Python', 'Tableau', 'AWS'] }
];

const EDU = [
  { when: 'In progress, finishing 2028', s: '2026', e: '2028', short: 'Harrisburg University', logo: { dom: 'harrisburgu.edu', mono: 'HU', col: '#7a1f2b' },
    title: 'M.S. Information Systems Engineering and Management', org: 'Harrisburg University',
    text: 'AI concentration. Taking it alongside work.' },
  { when: '2021 to 2023', s: '2021', e: '2023', short: 'Georgetown University', logo: { dom: 'georgetown.edu', mono: 'GU', col: '#041e42' },
    title: 'M.S. Data Science and Analytics', org: 'Georgetown University · Washington, DC' },
  { when: '2019', s: '2019', e: '2019', short: 'Laurentian University', logo: { dom: 'laurentian.ca', mono: 'LU', col: '#003a70' },
    title: 'Exchange semester', org: 'Laurentian University · Ontario, Canada' },
  { when: '2016 to 2020', s: '2016', e: '2020', short: 'Gujarat Technological University', logo: { dom: 'gtu.ac.in', mono: 'GTU', col: '#1f4e8a' },
    title: 'B.E. Information Technology', org: 'Gujarat Technological University · India' }
];

const TOOLBOX = [
  ['SQL', 'Home base. Window functions, query tuning, Snowflake, SQL Server'],
  ['Python', 'pandas, automation and validation scripts, scikit-learn, PyTorch'],
  ['AWS', 'S3, Redshift, SageMaker, EC2, Lambda, QuickSight'],
  ['Azure', 'Databricks, Data Factory'],
  ['Big data', 'Spark, PySpark'],
  ['R', 'RStudio for statistical models and forecasting'],
  ['BI', 'Power BI, Tableau, Excel'],
  ['Governance', 'Data quality checks, ServiceNow CMDB, Jira'],
  ['AI', 'LLM APIs, RAG, question answering bots, agents, evals'],
  ['Teamwork', 'Empathy, good team spirit, and always ready to help whoever needs it']
];

const FILTERS = [['all', 'All'], ['ai', 'Finance and AI'], ['sports', 'Sports'], ['data', 'Big data'], ['build', 'Builds'], ['content', 'Content']];

const PROJECTS = [
  { t: 'es-submission-copilot', f: ['ai'], url: 'https://github.com/ShivamZal/es-submission-copilot',
    d: 'Ask questions about insurance submission PDFs and get answers with citations. Hybrid BM25 plus dense retrieval, contradiction checks, and evals that run in CI.',
    tags: ['Python', 'RAG', 'Evals'] },
  { t: 'E&S submission triage', f: ['ai'],
    d: 'Reads ACORD forms and loss runs with a vision model, checks them against an appetite rules engine, and grades itself with an eval harness. A companion repo turns FEMA disaster declarations into state catastrophe tiers.',
    tags: ['Python', 'VLM', 'OpenFEMA'] },
  { t: 'NFL analytics dashboard', f: ['sports'], status: 'In progress',
    d: 'Stats, matchups and baseline game predictions that update through the season. NBA and a betting simulator are next.',
    tags: ['Python', 'SQL', 'Streamlit'] },
  { t: 'Sports Digest agent', f: ['sports', 'ai'],
    d: 'An AI agent that puts together a sports digest, run on a schedule with GitHub Actions.',
    tags: ['React', 'FastAPI', 'Gemini'] },
  { t: 'Crypto sentiment forecasting', f: ['data', 'ai'],
    d: 'Team project: 1.7M+ Reddit posts on Databricks and Spark, turned into sentiment signals to forecast price direction.',
    tags: ['Spark', 'Databricks', 'NLP'] },
  { t: 'SmartLoan credit risk', f: ['ai'],
    d: 'A PyTorch model that sorts loan applicants by credit risk.',
    tags: ['PyTorch', 'Python'] },
  { t: 'Stock price forecasting', f: ['data'],
    d: 'Time series models for stock market prices.',
    tags: ['Python', 'Time series'] },
  { t: 'Walmart sales dashboard', f: ['data'],
    d: 'A Power BI dashboard on Walmart sales performance, with the data prepped in SQL and Python.',
    tags: ['Power BI', 'SQL', 'Python'] },
  { t: 'Dwell', f: ['build'], url: 'https://github.com/ShivamZal/dwell',
    d: 'Reminders that fire in the right context: when you walk into the grocery store, or after 20 minutes at home at night.',
    tags: ['React', 'TypeScript'] },
  { t: 'Freelance builds', f: ['build'],
    d: 'Work for clients in India, Australia and Canada, including a website and its infrastructure for a tile company in Canada and a trading bot on the Alpaca API that trades on the client’s own strategies.',
    tags: ['Web', 'Python', 'APIs'] },
  { t: 'Brain Rush', f: ['content'], url: 'https://www.youtube.com/@itsbrainrushtime', link: 'Watch on YouTube',
    d: 'A daily trivia Shorts channel: five questions, each harder than the last. The scripts, voiceovers and episode setup run on a workflow I built with Claude skills and MCP connectors.',
    tags: ['YouTube', 'Claude skills', 'MCP', 'ElevenLabs'] }
];

const ICONS = {
  ball: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/></svg>',
  bat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M7 5c2 4 2 10 0 14M17 5c-2 4-2 10 0 14"/></svg>',
  chart: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  play: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
  chalk: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20l4-4 4 4M7 9h6M7 12h9"/></svg>',
  plane: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 16l20-8-8 12-2-6z"/></svg>',
  people: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 20c0-3 1.5-5 3-5s4 1.5 4 5"/></svg>',
  talk: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>'
};

const EXTRAS = [
  { i: 'ball', k: 'Court time', t: 'University basketball', d: 'Played for my university team at the All India University games. These days I play almost anything: basketball, soccer, cricket, tennis, table tennis.' },
  { i: 'bat', k: 'Georgetown', t: 'Baseball Analytics team', d: 'Student data analyst for Georgetown Baseball Analytics, Oct 2021 to Oct 2022. Also played intramural basketball and soccer.' },
  { i: 'chart', k: 'Genius Sports', t: 'Sports statistician', d: 'Part time, logging live game data as it happened.' },
  { i: 'play', k: 'Instagram', t: 'Reality TV stats and storytelling', d: 'A separate account from my YouTube channel. It serves spicy reality TV stats and storytelling through graphics and short posts.', stats: [['2K', 'followers'], ['300K', 'total views']] },
  { i: 'chalk', k: 'Teaching', t: 'Bootcamps and mentoring', d: 'Taught Python, R and Excel basics at Aspire Tech bootcamps. I still help friends break into data careers.' },
  { i: 'plane', k: 'Exchange', t: 'A semester in Canada', d: 'Studied at Laurentian University in Ontario in 2019.' },
  { i: 'people', k: 'Community', t: 'Conferences and IEEE', d: 'Volunteered at the Lander Analytics and R Gov conferences and at IEEE events.' },
  { i: 'talk', k: 'Languages', t: 'Hindi, Gujarati, English', d: 'French is loading. Coffee and sports talk work in every language.' }
];

/* ============ Helpers ============ */
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============ Day / night ============ */
const root = document.documentElement;
const sw = $('#modeSwitch');
const NIGHT_IDS = ['night', 'projects', 'after-hours', 'game-night'];
const DAY_IDS = ['day', 'work', 'tools', 'game-day'];

function setMode(mode, opts = {}) {
  root.dataset.mode = mode;
  sw.setAttribute('aria-checked', mode === 'night' ? 'true' : 'false');
  store.set('sz-mode', mode);
  if (opts.updateHash) { try { history.replaceState(null, '', '#' + mode); } catch (e) {} }
  if (mode === 'day') ftStop(); else ftStart();
}
function modeFromHash() {
  const h = location.hash.slice(1);
  if (NIGHT_IDS.includes(h)) return 'night';
  if (DAY_IDS.includes(h)) return 'day';
  return null;
}
sw.addEventListener('click', () => setMode(root.dataset.mode === 'night' ? 'day' : 'night', { updateHash: true }));
window.addEventListener('hashchange', () => { const m = modeFromHash(); if (m && m !== root.dataset.mode) setMode(m); });

/* sky details */
(function sky() {
  const stars = $('#stars');
  let s = '';
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * 1200, y = Math.random() * 300, r = Math.random() * 1.6 + 0.4;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" style="animation-delay:${(Math.random() * 3).toFixed(2)}s"/>`;
  }
  stars.innerHTML = s;
  const towers = [[96,320,44],[310,300,70],[470,330,90],[726,290,78],[874,340,80],[1014,310,46],[1060,370,70],[560,400,110],[210,360,100]];
  let w = '';
  towers.forEach(([x, top, width]) => {
    for (let yy = top + 14; yy < 490; yy += 22) {
      for (let xx = x + 8; xx < x + width - 10; xx += 16) {
        if (Math.random() < 0.38) w += `<rect x="${xx}" y="${yy}" width="7" height="9" rx="1"/>`;
      }
    }
  });
  $('#windows').innerHTML = w;
})();

/* ============ Day: experience and education timeline ============ */
// Month index. A bare year (school dates) counts from January when it starts a span and to December when it ends one.
const ym = (s, end) => { if (s === 'now') { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); } const [y, m] = String(s).split('-').map(Number); return y * 12 + (m ? m - 1 : (end ? 11 : 0)); };
const timeline = $('#timeline'), eduline = $('#eduline'), tlNote = $('#tlNote');
const logoHtml = (r) => `<span class="logo" style="--lc:${esc(r.logo.col)}" aria-hidden="true"><span class="mono">${esc(r.logo.mono)}</span>${r.logo.src || r.logo.dom ? `<img src="${r.logo.src ? esc(r.logo.src) : `https://www.google.com/s2/favicons?domain=${esc(r.logo.dom)}&amp;sz=128`}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</span>`;
const tagsHtml = (tools) => (tools.length ? `<div class="tags">${tools.map((t) => `<span class="tag" data-tool="${esc(t)}">${esc(t)}</span>`).join('')}</div>` : '');
timeline.innerHTML = ROLES.map((r, i) => `
  <li class="role" data-k="r${i}" tabindex="0" role="button" aria-pressed="false">
    <div class="role-head">${logoHtml(r)}<div>
    <div class="when">${esc(r.when)}</div>
    <h3>${esc(r.title)}</h3>
    <p class="org">${esc(r.org)}</p></div></div>
    <p>${esc(r.text)}</p>
    ${tagsHtml(r.tools)}
  </li>`).join('');
eduline.innerHTML = EDU.map((r, i) => `
  <li class="role edu-item" data-k="e${i}" tabindex="0" role="button" aria-pressed="false">
    <div class="role-head">${logoHtml(r)}<div>
    <div class="when">${esc(r.when)}</div>
    <h3>${esc(r.title)}</h3>
    <p class="org">${esc(r.org)}</p></div></div>
    ${r.text ? `<p>${esc(r.text)}</p>` : ''}
  </li>`).join('');
// A logo that fails to load falls back to the letter badge underneath it.
document.querySelectorAll('.logo img').forEach((img) => {
  const drop = () => img.remove();
  img.addEventListener('error', drop);
  img.addEventListener('load', () => { if (img.naturalWidth < 20) drop(); else img.parentElement.classList.add('has-img'); });
});
const tlItem = (k) => (k[0] === 'r' ? ROLES : EDU)[+k.slice(1)];
const tlAll = () => [...timeline.children, ...eduline.children];
const journey = $('#journey');
let tlSel = null;
function tlClear() {
  journey.classList.remove('filtering'); tlSel = null;
  tlAll().forEach((li) => { li.classList.remove('lit', 'dim', 'sel'); li.setAttribute('aria-pressed', 'false'); li.querySelectorAll('.tag').forEach((t) => t.classList.remove('hit')); });
  tlNote.textContent = '';
}
function tlSelect(li) {
  const k = li.dataset.k;
  if (tlSel === k) { tlClear(); return; }
  tlClear(); resetChips(); tlSel = k;
  const a = tlItem(k), a0 = ym(a.s), a1 = ym(a.e, true);
  journey.classList.add('filtering');
  const hits = [];
  tlAll().forEach((o) => {
    if (o === li) { o.classList.add('sel'); o.setAttribute('aria-pressed', 'true'); return; }
    const b = tlItem(o.dataset.k), on = ym(b.s) <= a1 && ym(b.e, true) >= a0;
    o.classList.toggle('lit', on); o.classList.toggle('dim', !on);
    if (on) hits.push(b.short);
  });
  tlNote.textContent = hits.length ? `While at ${a.short}, I was also at: ${hits.join(', ')}.` : `${a.short} had my full attention.`;
}
/* Year by year: school and work on one axis, spaced by real dates, so gaps and overlaps show. */
(function yearAxis() {
  const box = $('#yearAxis'); if (!box) return;
  const items = [...ROLES.map((r, i) => ({ r, k: 'r' + i, lane: 'work' })), ...EDU.map((r, i) => ({ r, k: 'e' + i, lane: 'edu' }))];
  const y0 = 2016, y1 = new Date().getFullYear() > 2028 ? new Date().getFullYear() + 1 : 2029;
  const T0 = y0 * 12, span = (y1 - y0) * 12;
  const pct = (m) => ((m - T0) / span * 100).toFixed(3) + '%';
  const rowsFor = (lane) => {
    const rows = [];
    items.filter((it) => it.lane === lane).sort((a, b) => ym(a.r.s) - ym(b.r.s)).forEach((it) => {
      const a = ym(it.r.s), b = ym(it.r.e, true) + 1;
      let row = rows.findIndex((end) => end <= a);
      if (row < 0) { row = rows.length; rows.push(0); }
      rows[row] = b; it.row = row; it.a = a; it.b = b;
    });
    return rows.length;
  };
  const nW = rowsFor('work'), nE = rowsFor('edu');
  const bar = (it) => `<button class="ya-bar ya-${it.lane}${it.r.e === 'now' ? ' ya-now' : ''}" type="button" data-k="${it.k}" style="left:${pct(it.a)};width:calc(${pct(it.b)} - ${pct(it.a)});top:${it.row * 34}px" title="${esc(it.r.short)}: ${esc(it.r.when)}"><span>${esc(it.r.short)}</span></button>`;
  const lane = (key, label, n) => `<div class="ya-lane"><div class="ya-label">${label}</div><div class="ya-track" style="height:${n * 34}px">${items.filter((it) => it.lane === key).map(bar).join('')}</div></div>`;
  const years = []; for (let y = y0; y <= y1; y++) years.push(`<span style="left:${pct(y * 12)}">${y}</span>`);
  const nowM = ym('now');
  box.innerHTML = `<div class="ya-inner"><div class="ya-years">${years.join('')}<div class="ya-today" style="left:${pct(nowM)}"><span>Today</span></div></div>${lane('work', 'Work', nW)}${lane('edu', 'School', nE)}</div>`;
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.ya-bar'); if (!b) return;
    const li = document.querySelector(`#journey [data-k="${b.dataset.k}"]`); if (!li) return;
    tlSelect(li);
    box.querySelectorAll('.ya-bar').forEach((x) => x.classList.toggle('on', x === b && tlSel === b.dataset.k));
    if (li.scrollIntoView) li.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });
})();
[timeline, eduline].forEach((list) => {
  list.addEventListener('click', (e) => { const li = e.target.closest('.role'); if (li) tlSelect(li); });
  list.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const li = e.target.closest('.role'); if (li) { e.preventDefault(); tlSelect(li); } });
});

const toolChips = $('#toolChips');
toolChips.innerHTML = TOOLS.map((t) => `<button class="chip" type="button" aria-pressed="false" data-tool="${esc(t)}">${esc(t)}</button>`).join('');
const resetChips = () => toolChips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
toolChips.addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  tlClear(); resetChips();
  const tool = on ? b.dataset.tool : null;
  if (on) b.setAttribute('aria-pressed', 'true');
  journey.classList.toggle('filtering', !!tool);
  timeline.querySelectorAll('.role').forEach((li) => {
    const r = tlItem(li.dataset.k);
    const has = tool && r.tools.includes(tool);
    li.classList.toggle('lit', !!has);
    li.classList.toggle('dim', !!tool && !has);
    li.querySelectorAll('.tag').forEach((t) => t.classList.toggle('hit', t.dataset.tool === tool));
  });
  eduline.querySelectorAll('.role').forEach((li) => li.classList.toggle('dim', !!tool));
  tlNote.textContent = tool ? `${timeline.querySelectorAll('.role.lit').length} roles used ${tool}.` : '';
});

$('#toolbox').innerHTML = TOOLBOX.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('');

/* ============ Night: projects ============ */
const grid = $('#projects-grid');
const filt = $('#projFilters');
filt.innerHTML = FILTERS.map(([k, v], i) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${i === 0}">${esc(v)}</button>`).join('');
function renderProjects(f) {
  const list = PROJECTS.filter((p) => f === 'all' || p.f.includes(f));
  grid.innerHTML = list.map((p) => `
    <article class="card">
      ${p.status ? `<span class="kicker">${esc(p.status)}</span>` : ''}
      <h3>${esc(p.t)}</h3>
      <p>${esc(p.d)}</p>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      ${p.url ? `<a class="go" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.link || 'See the code')} →</a>` : '<span class="soon">Happy to walk you through it.</span>'}
    </article>`).join('');
}
renderProjects('all');
filt.addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  filt.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
  renderProjects(b.dataset.f);
});

$('#extras').innerHTML = EXTRAS.map((x) => `
  <article class="card">
    ${ICONS[x.i]}
    <span class="kicker">${esc(x.k)}</span>
    <h3>${esc(x.t)}</h3>
    <p>${esc(x.d)}</p>
    ${x.stats ? `<div class="stat-row">${x.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
  </article>`).join('');

/* ============ Day game: read the chart ============ */
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const SVGNS = 'http://www.w3.org/2000/svg';
const VZ_ROUNDS = 6;
const vz = { round: 0, score: 0, order: [], cur: null, done: false };
const chart = $('#vzChart'), vzQ = $('#vzQ'), vzMsg = $('#vzMsg'), vzCtl = $('#vzControls');
const vzSlider = $('#vzSlider'), vzVal = $('#vzVal'), vzLock = $('#vzLock'), vzNext = $('#vzNext');
const CW = 600, CH = 320, PAD = { l: 48, r: 20, t: 18, b: 36 };

function el(tag, attrs, parent) {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}
function scale(d0, d1, r0, r1) { return (v) => r0 + (v - d0) / (d1 - d0) * (r1 - r0); }
function niceRange(vals, padFrac = 0.12) {
  const lo = Math.min(...vals), hi = Math.max(...vals), p = (hi - lo) * padFrac || 1;
  return [Math.floor(lo - p), Math.ceil(hi + p)];
}
function axes(xLabels, y0, y1, yFmt) {
  chart.innerHTML = '';
  const g = el('g', { class: 'vz-axes' }, chart);
  const sy = scale(y0, y1, CH - PAD.b, PAD.t);
  for (let i = 0; i <= 4; i++) {
    const v = y0 + (y1 - y0) * i / 4, y = sy(v);
    el('line', { x1: PAD.l, x2: CW - PAD.r, y1: y, y2: y, class: 'grid' }, g);
    el('text', { x: PAD.l - 8, y: y + 4, class: 'tick', 'text-anchor': 'end' }, g).textContent = yFmt(v);
  }
  const sx = scale(0, xLabels.length - 1, PAD.l + 14, CW - PAD.r - 14);
  xLabels.forEach((t, i) => { if (t) el('text', { x: sx(i), y: CH - 12, class: 'tick', 'text-anchor': 'middle' }, g).textContent = t; });
  return { sx, sy };
}
const k = (v) => (Math.abs(v) >= 1000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v));

/* round type 1: spot the anomaly */
function roundOutlier() {
  const n = 14, base = rnd(2000, 6000), slope = rnd(-40, 60);
  const vals = Array.from({ length: n }, (_, i) => base + slope * i + gauss() * base * 0.035);
  const at = rnd(2, n - 3), dir = Math.random() < 0.5 ? -1 : 1;
  vals[at] = vals[at] * (1 + dir * (0.22 + Math.random() * 0.14));
  const [y0, y1] = niceRange(vals, 0.25);
  const { sx, sy } = axes(vals.map((_, i) => (i % 2 ? '' : 'D' + (i + 1))), y0, y1, k);
  el('path', { d: vals.map((v, i) => (i ? 'L' : 'M') + sx(i) + ' ' + sy(v)).join(' '), class: 'vz-line' }, chart);
  vals.forEach((v, i) => {
    const pt = el('g', { class: 'vz-pt', tabindex: 0, role: 'button', 'aria-label': `Day ${i + 1}, ${Math.round(v)} transactions`, 'data-i': i }, chart);
    el('circle', { cx: sx(i), cy: sy(v), r: 18, class: 'hit' }, pt);
    el('circle', { cx: sx(i), cy: sy(v), r: 6, class: 'dot' }, pt);
  });
  vzQ.textContent = 'Daily card transactions for two weeks. One day broke the pattern. Tap it.';
  vzCtl.hidden = true;
  return { type: 'outlier', at, pick: (i) => {
    const ok = i === at, pts = ok ? 20 : 0;
    chart.querySelectorAll('.vz-pt').forEach((p) => {
      const j = +p.dataset.i;
      p.classList.toggle('right', j === at);
      p.classList.toggle('wrong', j === i && !ok);
    });
    return { pts, msg: ok ? `Yes, day ${at + 1} is the odd one out. +20` : `Not that one. Day ${at + 1} was the ${dir > 0 ? 'spike' : 'dip'}.` };
  } };
}

/* round type 2: guess the correlation */
function roundCorr() {
  let target = (Math.random() * 1.8 - 0.9);
  if (Math.abs(target) < 0.08) target = 0.08 * Math.sign(target || 1);
  const n = 45, xs = [], ys = [];
  for (let i = 0; i < n; i++) { const x = gauss(), e = gauss(); xs.push(x); ys.push(target * x + Math.sqrt(1 - target * target) * e); }
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0, sxx = 0, syy = 0;
  xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; syy += (ys[i] - my) ** 2; });
  const r = sxy / Math.sqrt(sxx * syy);
  const [y0, y1] = niceRange(ys.map((y) => y * 10), 0.1);
  const [x0, x1] = niceRange(xs, 0.1);
  const { sy } = axes([], y0, y1, () => '');
  const sx = scale(x0, x1, PAD.l + 6, CW - PAD.r - 6);
  xs.forEach((x, i) => el('circle', { cx: sx(x), cy: sy(ys[i] * 10), r: 5, class: 'vz-scatter' }, chart));
  vzQ.textContent = 'Ad spend versus new accounts across 45 branches. How strong is the link? Slide from -1 to 1.';
  vzSlider.min = -1; vzSlider.max = 1; vzSlider.step = 0.05; vzSlider.value = 0;
  vzSlider.setAttribute('aria-label', 'Your correlation guess');
  const show = () => { vzVal.textContent = (+vzSlider.value).toFixed(2); };
  show(); vzSlider.oninput = show; vzCtl.hidden = false;
  return { type: 'corr', lock: () => {
    const g = +vzSlider.value, off = Math.abs(g - r), pts = Math.max(0, Math.round(20 - off * 40));
    return { pts, msg: `Actual r = ${r.toFixed(2)}, you said ${g.toFixed(2)}. +${pts}` };
  } };
}

/* round type 3: call the next point */
function roundForecast() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const n = 11, base = rnd(300, 900), slope = rnd(-25, 45) || 12, amp = Math.random() < 0.5 ? 0 : base * 0.08;
  const f = (i) => base + slope * i + amp * Math.sin(i * Math.PI / 3);
  const vals = Array.from({ length: n + 1 }, (_, i) => f(i) + gauss() * base * 0.03);
  const actual = vals[n];
  const [y0, y1] = niceRange(vals, 0.35);
  const { sx, sy } = axes(months.slice(0, n + 1), y0, y1, k);
  el('path', { d: vals.slice(0, n).map((v, i) => (i ? 'L' : 'M') + sx(i) + ' ' + sy(v)).join(' '), class: 'vz-line' }, chart);
  vals.slice(0, n).forEach((v, i) => el('circle', { cx: sx(i), cy: sy(v), r: 4.5, class: 'dot static' }, chart));
  el('line', { x1: sx(n), x2: sx(n), y1: PAD.t, y2: CH - PAD.b, class: 'vz-guide' }, chart);
  const link = el('line', { class: 'vz-guess-link' }, chart);
  const ghost = el('circle', { r: 8, class: 'vz-ghost', cx: sx(n) }, chart);
  vzQ.textContent = 'Monthly sign ups through November. Where does December land? Slide to place your forecast.';
  vzSlider.min = y0; vzSlider.max = y1; vzSlider.step = 1; vzSlider.value = Math.round(vals[n - 1]);
  vzSlider.setAttribute('aria-label', 'Your December forecast');
  const show = () => {
    const v = +vzSlider.value; vzVal.textContent = Math.round(v);
    ghost.setAttribute('cy', sy(v));
    link.setAttribute('x1', sx(n - 1)); link.setAttribute('y1', sy(vals[n - 1])); link.setAttribute('x2', sx(n)); link.setAttribute('y2', sy(v));
  };
  show(); vzSlider.oninput = show; vzCtl.hidden = false;
  return { type: 'forecast', lock: () => {
    const g = +vzSlider.value, err = Math.abs(g - actual) / (y1 - y0);
    const pts = Math.max(0, Math.round(20 - err * 100));
    el('circle', { cx: sx(n), cy: sy(actual), r: 7, class: 'vz-actual' }, chart);
    return { pts, msg: `December came in at ${Math.round(actual)}. You called ${Math.round(g)}. +${pts}` };
  } };
}

const VZ_TYPES = { outlier: roundOutlier, corr: roundCorr, forecast: roundForecast };
function vzStartRound() {
  vz.done = false; vzMsg.textContent = ''; vzNext.hidden = true; vzLock.hidden = false; vzSlider.disabled = false;
  $('#vzRound').textContent = vz.round + 1;
  vz.cur = VZ_TYPES[vz.order[vz.round]]();
  if (vz.cur.type === 'outlier') vzLock.hidden = true;
}
function vzFinish(res) {
  if (vz.done) return;
  vz.done = true; vz.score += res.pts;
  $('#vzScore').textContent = vz.score;
  vzMsg.textContent = res.msg; vzLock.hidden = true; vzSlider.disabled = true;
  if (vz.round < VZ_ROUNDS - 1) { vzNext.hidden = false; vzNext.focus({ preventScroll: true }); return; }
  const best = +(store.get('sz-viz-best') || 0);
  if (vz.score > best) store.set('sz-viz-best', vz.score);
  $('#vzBest').textContent = Math.max(best, vz.score) + ' of 120';
  const verdict = vz.score >= 100 ? 'Senior analyst instincts.' : vz.score >= 70 ? 'Solid read on the data.' : 'The data won this time.';
  vzMsg.textContent += ` Final: ${vz.score} of 120. ${verdict}`;
}
function vzNewGame() {
  vz.round = 0; vz.score = 0; $('#vzScore').textContent = 0;
  vz.order = [...shuffle(['outlier', 'corr', 'forecast']), ...shuffle(['outlier', 'corr', 'forecast'])];
  vzStartRound();
}
chart.addEventListener('click', (e) => {
  const p = e.target.closest('.vz-pt');
  if (p && vz.cur && vz.cur.type === 'outlier' && !vz.done) vzFinish(vz.cur.pick(+p.dataset.i));
});
chart.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const p = e.target.closest('.vz-pt');
  if (p && vz.cur && vz.cur.type === 'outlier' && !vz.done) { e.preventDefault(); vzFinish(vz.cur.pick(+p.dataset.i)); }
});
vzLock.addEventListener('click', () => { if (vz.cur && vz.cur.lock) vzFinish(vz.cur.lock()); });
vzNext.addEventListener('click', () => { vz.round += 1; vzStartRound(); });
$('#vzRestart').addEventListener('click', vzNewGame);
{ const b = store.get('sz-viz-best'); if (b) $('#vzBest').textContent = b + ' of 120'; }
vzNewGame();

/* ============ Night game: beat the buzzer ============ */
const bbCanvas = $('#bbCanvas'), bbCtx = bbCanvas.getContext ? bbCanvas.getContext('2d') : null;
const BW = 640, BH = 400, FLOOR = 362, BR = 13, GRAV = 1100, ARC_X = 300, GAME_SECS = 45;
const HOOP = { x: 546, front: 521, back: 571, board: 584 };
const bb = { running: false, visible: true, raf: 0, last: 0, state: 'ready', time: GAME_SECS, score: 0, shots: 0, makes: 0,
  threes: 0, threeTries: 0, swishes: 0, streak: 0, bestStreak: 0, ball: null, drag: null, pops: [], hy: 160, hDir: 1, net: 0,
  kb: { on: false, ang: -0.95, pow: 820 }, wait: 0 };
const crowd = Array.from({ length: 150 }, () => ({ x: Math.random() * BW, y: 40 + Math.random() * 120, c: ['#ff6b3d', '#6ee7c8', '#b9a6ff', '#ffd36b', '#e8ecff'][rnd(0, 4)], r: 1.5 + Math.random() * 2 }));

function bbSpawn() {
  const x = rnd(60, 430);
  bb.ball = { x, y: FLOOR - BR, vx: 0, vy: 0, live: false, touched: false, scored: false, done: false, three: x < ARC_X, t: 0, spin: 0 };
}
function bbHud() {
  $('#bbTime').textContent = Math.ceil(bb.time);
  $('#bbScore').textContent = bb.score;
  $('#bbStreak').textContent = bb.streak >= 3 ? bb.streak + ' on fire' : bb.streak;
}
function bbPop(text, x, y, color) { bb.pops.push({ text, x, y, color, t: 0 }); }
function bbLaunch(vx, vy) {
  const b = bb.ball; if (!b || b.live || bb.state === 'over' || bb.state === 'buzzer') return;
  const sp = Math.hypot(vx, vy); if (sp < 160) return;
  const k = Math.min(1, 1150 / sp); b.vx = vx * k; b.vy = vy * k; b.live = true;
  bb.shots += 1; if (b.three) bb.threeTries += 1;
  if (bb.state === 'ready') { bb.state = 'play'; $('#bbMsg').textContent = 'Clock is running. A shot in the air at the buzzer still counts.'; }
}
function bbMake(b) {
  b.scored = true;
  const fire = bb.streak + 1 >= 3;
  let pts = b.three ? 3 : 2;
  const swish = !b.touched;
  if (swish) { pts += 1; bb.swishes += 1; bb.time = Math.min(GAME_SECS + 15, bb.time + 2); }
  if (fire) pts *= 2;
  bb.streak += 1; bb.bestStreak = Math.max(bb.bestStreak, bb.streak);
  bb.makes += 1; if (b.three) bb.threes += 1;
  bb.score += pts; bb.net = 1;
  bbPop(`+${pts}${swish ? ' Swish! +2s' : ''}${fire ? ' On fire' : ''}`, HOOP.x, bb.hy - 40, fire ? '#ff6b3d' : '#6ee7c8');
  if (bb.makes === 6) bbPop('The hoop starts moving', BW / 2, 120, '#ffd36b');
}
function bbEndShot(b) {
  if (b.done) return; b.done = true;
  if (!b.scored) { bb.streak = 0; bbPop(b.touched ? 'Rim out' : 'Airball', b.x < BW - 40 ? Math.max(60, b.x) : BW - 80, 200, '#ff8a80'); }
  bbHud();
  bb.wait = 0.35;
}
function bbCollidePoint(b, px, py) {
  const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy), min = BR + 3;
  if (d >= min || d === 0) return;
  const nx = dx / d, ny = dy / d; b.x = px + nx * min; b.y = py + ny * min;
  const vn = b.vx * nx + b.vy * ny;
  if (vn < 0) { b.vx -= 1.6 * vn * nx; b.vy -= 1.6 * vn * ny; }
  b.touched = true;
}
function bbPhysics(b, dt) {
  const py = b.y;
  b.vy += GRAV * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.spin += b.vx * dt / BR;
  const hy = bb.hy;
  bbCollidePoint(b, HOOP.front, hy); bbCollidePoint(b, HOOP.back, hy);
  if (b.vx > 0 && b.x + BR > HOOP.board && b.x - BR < HOOP.board + 8 && b.y > hy - 82 && b.y < hy + 12) { b.x = HOOP.board - BR; b.vx = -b.vx * 0.55; b.touched = true; }
  if (!b.scored && py < hy && b.y >= hy && b.x > HOOP.front + 2 && b.x < HOOP.back - 2 && b.vy > 0) bbMake(b);
  if (b.y + BR > FLOOR) { b.y = FLOOR - BR; b.vy = -b.vy * 0.5; b.vx *= 0.8; if (Math.abs(b.vy) < 140) bbEndShot(b); }
  if (b.x < -60 || b.x > BW + 60) bbEndShot(b);
}
function bbStep(dt) {
  if (bb.state === 'play') {
    bb.time -= dt;
    if (bb.time <= 0) {
      bb.time = 0;
      if (bb.ball && bb.ball.live && !bb.ball.done) { bb.state = 'buzzer'; bbPop('Buzzer! Ball is still live', BW / 2, 110, '#ffd36b'); }
      else bbGameOver();
    }
  }
  if (bb.makes >= 6) { bb.hy += bb.hDir * 38 * dt; if (bb.hy > 200) { bb.hy = 200; bb.hDir = -1; } if (bb.hy < 118) { bb.hy = 118; bb.hDir = 1; } }
  const b = bb.ball;
  if (b && b.live && !b.done) {
    b.t += dt; const n = 4;
    for (let i = 0; i < n && !b.done; i++) bbPhysics(b, dt / n);
    if (b.t > 5) bbEndShot(b);
  }
  if (b && b.done) {
    bb.wait -= dt;
    if (bb.state === 'buzzer') bbGameOver();
    else if (bb.wait <= 0 && bb.state !== 'over') bbSpawn();
  }
  bb.net = Math.max(0, bb.net - dt * 2.5);
  bb.pops = bb.pops.filter((p) => (p.t += dt) < 1.4);
  bbHud();
}
function bbGameOver() {
  if (bb.state === 'over') return;
  bb.state = 'over'; bb.ball = null;
  const pct = bb.shots ? Math.round(bb.makes / bb.shots * 100) : 0;
  const best = +(store.get('sz-bb-best') || 0);
  if (bb.score > best) store.set('sz-bb-best', bb.score);
  $('#bbBest').textContent = Math.max(best, bb.score) + ' points';
  $('#bbMsg').textContent = `Final: ${bb.score} points. FG ${bb.makes} of ${bb.shots} (${pct}%), threes ${bb.threes} of ${bb.threeTries}, ${bb.swishes} swish${bb.swishes === 1 ? '' : 'es'}, best streak ${bb.bestStreak}.`;
  $('#bbBox').hidden = false;
  $('#bbBox').innerHTML = [['PTS', bb.score], ['FG%', pct + '%'], ['3PT', `${bb.threes}/${bb.threeTries}`], ['Swish', bb.swishes], ['Streak', bb.bestStreak]]
    .map(([k, v]) => `<div><b>${esc(v)}</b><span>${k}</span></div>`).join('');
  bbHud();
}
function bbNewGame() {
  Object.assign(bb, { state: 'ready', time: GAME_SECS, score: 0, shots: 0, makes: 0, threes: 0, threeTries: 0, swishes: 0, streak: 0, bestStreak: 0, pops: [], hy: 160, hDir: 1, drag: null });
  $('#bbBox').hidden = true;
  $('#bbMsg').textContent = 'Drag back from the ball and let go to shoot. The clock starts on your first shot.';
  bbSpawn(); bbHud();
}
function bbAimVec() {
  if (bb.drag) return { vx: (bb.drag.sx - bb.drag.cx) * 5.4, vy: (bb.drag.sy - bb.drag.cy) * 5.4 };
  if (bb.kb.on) return { vx: Math.cos(bb.kb.ang) * bb.kb.pow, vy: Math.sin(bb.kb.ang) * bb.kb.pow };
  return null;
}

/* drawing */
function bbDraw() {
  const c = bbCtx; if (!c) return;
  const sky = c.createLinearGradient(0, 0, 0, FLOOR);
  sky.addColorStop(0, '#05081a'); sky.addColorStop(1, '#1a2152');
  c.fillStyle = sky; c.fillRect(0, 0, BW, BH);
  [[110, 0], [320, 0], [530, 0]].forEach(([x]) => {
    const g = c.createRadialGradient(x, 0, 0, x, 0, 160);
    g.addColorStop(0, 'rgba(255,240,200,.28)'); g.addColorStop(1, 'rgba(255,240,200,0)');
    c.fillStyle = g; c.fillRect(x - 160, 0, 320, 170);
  });
  crowd.forEach((p) => { c.globalAlpha = 0.55; c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); });
  c.globalAlpha = 1;
  const wood = c.createLinearGradient(0, FLOOR, 0, BH);
  wood.addColorStop(0, '#6b4224'); wood.addColorStop(1, '#3a2312');
  c.fillStyle = wood; c.fillRect(0, FLOOR, BW, BH - FLOOR);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1;
  for (let x = 0; x < BW; x += 46) { c.beginPath(); c.moveTo(x, FLOOR); c.lineTo(x - 20, BH); c.stroke(); }
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5;
  c.beginPath(); c.ellipse(HOOP.x, FLOOR + 22, HOOP.x - ARC_X, 22, 0, Math.PI, 2 * Math.PI); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.75)'; c.font = '700 12px Inter, sans-serif'; c.fillText('3PT', ARC_X - 34, FLOOR + 16);
  const hy = bb.hy;
  c.fillStyle = '#9aa3c7'; c.fillRect(HOOP.board + 34, hy - 50, 7, FLOOR - hy + 50); c.fillRect(HOOP.board + 6, hy - 46, 34, 6);
  c.fillStyle = 'rgba(244,246,255,.92)'; c.fillRect(HOOP.board, hy - 82, 7, 94);
  c.strokeStyle = '#ff6b3d'; c.lineWidth = 2; c.strokeRect(HOOP.board - 1, hy - 34, 8, 26);
  const sway = Math.sin(bb.net * 12) * 5 * bb.net, nd = 38 + bb.net * 8;
  c.strokeStyle = 'rgba(232,236,255,.85)'; c.lineWidth = 1.3;
  for (let i = 0; i <= 4; i++) {
    const tx = HOOP.front + (HOOP.back - HOOP.front) * i / 4, bx = HOOP.front + 10 + (HOOP.back - HOOP.front - 20) * i / 4 + sway;
    c.beginPath(); c.moveTo(tx, hy); c.lineTo(bx, hy + nd); c.stroke();
  }
  for (let j = 1; j <= 3; j++) {
    const y = hy + nd * j / 3, inset = 10 * j / 3;
    c.beginPath(); c.moveTo(HOOP.front + inset + sway * j / 3, y); c.lineTo(HOOP.back - inset + sway * j / 3, y); c.stroke();
  }
  c.strokeStyle = '#ff6b3d'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(HOOP.front, hy); c.lineTo(HOOP.back + 10, hy); c.stroke();
  const b = bb.ball;
  if (b) {
    const aim = !b.live && bbAimVec();
    if (aim) {
      const k = Math.min(1, 1150 / Math.hypot(aim.vx, aim.vy || 1));
      let x = b.x, y = b.y, vx = aim.vx * k, vy = aim.vy * k;
      c.fillStyle = '#ffd36b';
      for (let i = 1; i <= 9; i++) { const t = 0.055; vy += GRAV * t; x += vx * t; y += vy * t; c.globalAlpha = 1 - i / 11; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    }
    c.save(); c.translate(b.x, b.y); c.rotate(b.spin);
    const bg = c.createRadialGradient(-4, -5, 2, 0, 0, BR);
    bg.addColorStop(0, '#ffb070'); bg.addColorStop(1, '#e8641c');
    c.fillStyle = bg; c.beginPath(); c.arc(0, 0, BR, 0, 7); c.fill();
    c.strokeStyle = '#5a2208'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-BR, 0); c.lineTo(BR, 0); c.moveTo(0, -BR); c.lineTo(0, BR); c.stroke();
    c.beginPath(); c.arc(-BR * 1.15, 0, BR * 0.85, -0.9, 0.9); c.stroke();
    c.beginPath(); c.arc(BR * 1.15, 0, BR * 0.85, Math.PI - 0.9, Math.PI + 0.9); c.stroke();
    c.restore();
    if (!b.live && bb.state !== 'over') {
      c.fillStyle = 'rgba(255,255,255,.8)'; c.font = '600 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText(b.three ? 'three point try' : 'two point try', b.x, FLOOR + 30); c.textAlign = 'left';
    }
  }
  bb.pops.forEach((p) => {
    c.globalAlpha = Math.max(0, 1 - p.t / 1.4); c.fillStyle = p.color; c.font = '800 22px Archivo, sans-serif'; c.textAlign = 'center';
    c.fillText(p.text, Math.min(BW - 120, Math.max(120, p.x)), p.y - p.t * 40); c.textAlign = 'left';
  });
  c.globalAlpha = 1;
  if (bb.state === 'ready' && b && !b.live && !bb.drag) {
    c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '700 18px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('Drag back from the ball, then let go', BW / 2, 230); c.textAlign = 'left';
  }
  if (bb.state === 'over') {
    c.fillStyle = 'rgba(5,8,26,.6)'; c.fillRect(0, 0, BW, BH);
    c.fillStyle = '#6ee7c8'; c.font = '800 40px Archivo, sans-serif'; c.textAlign = 'center';
    c.fillText(`${bb.score} points`, BW / 2, 190);
    c.fillStyle = '#e8ecff'; c.font = '600 16px Inter, sans-serif'; c.fillText('Tap Play again for another 45 seconds', BW / 2, 224); c.textAlign = 'left';
  }
}
function bbLoop(t) {
  if (!bb.running) return;
  const dt = bb.last ? Math.min(0.05, (t - bb.last) / 1000) : 0; bb.last = t;
  if (bb.visible) bbStep(dt);
  bbDraw();
  bb.raf = requestAnimationFrame(bbLoop);
}
function ftStart() { if (bb.running) return; bb.running = true; bb.last = 0; bb.raf = requestAnimationFrame(bbLoop); }
function ftStop() { bb.running = false; cancelAnimationFrame(bb.raf); }
function bbSize() {
  if (!bbCtx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  bbCanvas.width = BW * dpr; bbCanvas.height = BH * dpr; bbCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function bbPoint(e) {
  const r = bbCanvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * BW / r.width, y: (e.clientY - r.top) * BH / r.height };
}
bbCanvas.addEventListener('pointerdown', (e) => {
  const b = bb.ball; if (!b || b.live || bb.state === 'over' || bb.state === 'buzzer') return;
  const p = bbPoint(e);
  if (Math.hypot(p.x - b.x, p.y - b.y) > 90) return;
  bb.drag = { sx: p.x, sy: p.y, cx: p.x, cy: p.y };
  try { bbCanvas.setPointerCapture(e.pointerId); } catch (err) {}
  e.preventDefault();
});
bbCanvas.addEventListener('pointermove', (e) => { if (!bb.drag) return; const p = bbPoint(e); bb.drag.cx = p.x; bb.drag.cy = p.y; });
const bbRelease = () => { if (!bb.drag) return; const v = bbAimVec(); bb.drag = null; if (v) bbLaunch(v.vx, v.vy); };
bbCanvas.addEventListener('pointerup', bbRelease);
bbCanvas.addEventListener('pointercancel', () => { bb.drag = null; });
bbCanvas.addEventListener('focus', () => { bb.kb.on = true; });
bbCanvas.addEventListener('blur', () => { bb.kb.on = false; });
bbCanvas.addEventListener('keydown', (e) => {
  const kb = bb.kb; let used = true;
  if (e.key === 'ArrowLeft') kb.ang = Math.max(-1.5, kb.ang - 0.03);
  else if (e.key === 'ArrowRight') kb.ang = Math.min(-0.2, kb.ang + 0.03);
  else if (e.key === 'ArrowUp') kb.pow = Math.min(1150, kb.pow + 15);
  else if (e.key === 'ArrowDown') kb.pow = Math.max(300, kb.pow - 15);
  else if (e.key === ' ' || e.key === 'Enter') bbLaunch(Math.cos(kb.ang) * kb.pow, Math.sin(kb.ang) * kb.pow);
  else used = false;
  if (used) e.preventDefault();
});
$('#bbRestart').addEventListener('click', bbNewGame);
new IntersectionObserver((ents) => { bb.visible = ents[0].isIntersecting; }, { threshold: 0.25 }).observe(bbCanvas);
{ const b = store.get('sz-bb-best'); if (b) $('#bbBest').textContent = b + ' points'; }
bbSize(); bbNewGame();
if (location.search.includes('bbtest')) window.__bb = { bb, bbLaunch, bbStep, HOOP };

/* ============ Visitor counter ============ */
(async function counter() {
  const num = $('#visitNum'), note = $('#visitNote');
  const live = COUNTER.liveHosts.includes(location.hostname);
  if (!live) {
    num.textContent = '#1';
    note.textContent = 'Preview copy. The real count starts once this is live on shivamzal.github.io.';
    return;
  }
  let counted = false;
  try { counted = sessionStorage.getItem('sz-counted') === '1'; } catch (e) {}
  const path = counted ? 'get' : 'hit';
  try {
    const res = await fetch(`${COUNTER.base}/${path}/${COUNTER.namespace}/${COUNTER.key}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    const n = Number(data.value);
    if (!Number.isFinite(n)) throw new Error('bad value');
    try { sessionStorage.setItem('sz-counted', '1'); } catch (e) {}
    const target = n, t0 = performance.now(), dur = reduceMotion ? 1 : 900;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      num.textContent = '#' + Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    note.textContent = 'Thanks for stopping by.';
  } catch (e) {
    num.textContent = 'Hi!';
    note.textContent = 'The counter is taking a break, but thanks for stopping by.';
  }
})();

/* ============ Start ============ */
setMode(modeFromHash() || store.get('sz-mode') || 'day');
}
