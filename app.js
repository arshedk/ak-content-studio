/* AK Content Studio — local-first Arabic RTL PWA
   One central data model: every video is a project (AK-0001 …) that owns its idea, hooks, script + versions,
   shots, editing instructions, dates, publication data and asset references. The library (sources, templates,
   prompts, brand, rules) is shared and projects link to it by id — nothing is copied. */

/* ================= Icons ================= */
const ICONS = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  tele: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h10M7 14h6"/>',
  more: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  spark: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
  rules: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ================= Constants ================= */
const SECTIONS = [
  { id: 'dashboard', label: 'لوحة التحكم', short: 'الرئيسية', icon: 'home', c: 'var(--blue)' },
  { id: 'projects', label: 'مشاريع الفيديو', short: 'المشاريع', icon: 'folder', c: 'var(--teal)' },
  { id: 'ideas', label: 'بنك الأفكار', short: 'الأفكار', icon: 'bulb', c: 'var(--yellow)' },
  { id: 'scripts', label: 'السكربتات والهوكات', short: 'السكربت', icon: 'doc', c: 'var(--blue)' },
  { id: 'prompts', label: 'البرومتات الذكية', short: 'البرومتات', icon: 'spark', c: 'var(--violet)' },
  { id: 'shooting', label: 'التصوير', short: 'التصوير', icon: 'camera', c: 'var(--violet)' },
  { id: 'editing', label: 'المونتاج', short: 'المونتاج', icon: 'film', c: 'var(--teal)' },
  { id: 'calendar', label: 'التقويم', short: 'التقويم', icon: 'cal', c: 'var(--teal)' },
  { id: 'teleprompter', label: 'تليبرومتر', short: 'تليبرومتر', icon: 'tele', c: 'var(--blue)' },
  { id: 'archive', label: 'الأرشيف', short: 'الأرشيف', icon: 'archive', c: 'var(--yellow)' },
  { id: 'radar', label: 'رادار الترند والجمهور', short: 'الرادار', icon: 'radar', c: 'var(--violet)' },
  { id: 'library', label: 'المكتبة الشخصية', short: 'المكتبة', icon: 'book', c: 'var(--blue)' },
  { id: 'rules', label: 'قواعد المونتاج', short: 'القواعد', icon: 'rules', c: 'var(--violet)' },
  { id: 'workspace', label: 'مساحة الفيديو', short: 'المساحة', icon: 'folder', c: 'var(--teal)', hidden: true }
];
const sec = id => SECTIONS.find(s => s.id === id) || SECTIONS[0];
const MOBILE_TABS = ['dashboard', 'ideas', 'scripts', 'teleprompter'];

const STATUSES = ['فكرة', 'سكربت', 'تصوير', 'مونتاج', 'جاهز للنشر', 'منشور'];
const STAGES = ['لم يبدأ', 'تقطيع أولي', 'ترتيب المشاهد', 'موشن جرافيك', 'صوت ومؤثرات', 'تلوين', 'مراجعة نهائية', 'جاهز'];
const TOOLS = ['ChatGPT', 'Gemini', 'Claude Code'];
const TOOL_ROLES = {
  'ChatGPT': 'البحث، التخطيط، كتابة السكربتات والتحقق من المعلومات',
  'Gemini': 'التصميم البصري، الصور ومفاهيم الأنيميشن',
  'Claude Code': 'التنفيذ البرمجي، الأمان وسير عمل المونتاج'
};
const TEMPLATE_KINDS = { hook: 'هوك', script: 'هيكل سكربت', caption: 'كابشن', other: 'أخرى' };
const BRAND_KINDS = { font: 'خط', color: 'لون', asset: 'أصل بصري' };
const ORIGINS = { ai: 'اقتراح AI', external: 'مصدر خارجي', manual: 'ملاحظة يدوية' };
const RADAR_KINDS = { trend: 'ترند', audience: 'جمهور' };
const LIB_TABS = { sources: 'المصادر', templates: 'القوالب', prompts: 'البرومتات', brand: 'الهوية والخطوط', rules: 'القواعد' };

const STORAGE_KEY = 'ak_content_studio_v1';
const nowISO = () => new Date().toISOString();

/* ================= Default data ================= */
function defaultState() {
  const t = nowISO();
  return {
    version: 2, seq: 2, section: 'dashboard', theme: 'dark', activeProjectId: 'AK-0001',
    promptFilter: 'all', radarFilter: 'all', libTab: 'sources', lastExport: '',
    tele: { speed: 3, fontSize: 32, mirror: false },
    projects: [
      {
        id: 'AK-0001', title: 'هندسة الهوك في Reels', status: 'سكربت', tag: 'صناعة محتوى',
        idea: 'فيديو قصير يشرح لماذا تحدد الجملة الأولى مصير الفيديو كله.',
        hooks: [{ id: 'h1', text: 'إذا لم تغيّر الجملة الأولى، لن يسمع أحد بقية الفيديو.' }],
        script: { hook: 'إذا لم تغيّر الجملة الأولى، لن يسمع أحد بقية الفيديو.', body: 'الجمهور يقرر خلال ثانيتين.\nابدأ بتناقض واضح أو رقم محدد.\nثم اربط المشهد البصري بالنتيجة مباشرة.\nاختم بجملة واحدة قابلة للحفظ.' },
        versions: [], sourceIds: [], promptIds: ['p1'],
        shots: [
          { id: 'sh1', text: 'لقطة افتتاحية قريبة (Close-up) للهوك', done: true },
          { id: 'sh2', text: 'لقطة متوسطة مع حركة كاميرا خفيفة', done: false },
          { id: 'sh3', text: 'لقطة ختامية ثابتة للـ CTA', done: false }
        ],
        editStage: 'تقطيع أولي', editProgress: 35, editNotes: 'قطع كل 2–4 ثوانٍ، نص عربي متحرك على الأرقام.',
        shootDate: '', publishDate: '', publishedUrl: '', views: '', resultNote: '', assets: [], trendId: '',
        createdAt: t, updatedAt: t
      },
      {
        id: 'AK-0002', title: 'سير عمل سريع بين iPhone وMacBook بدون تشتت', status: 'فكرة', tag: 'إنتاجية',
        idea: '', hooks: [], script: { hook: '', body: '' }, versions: [], sourceIds: [], promptIds: [], shots: [],
        editStage: 'لم يبدأ', editProgress: 0, editNotes: '', shootDate: '', publishDate: '', publishedUrl: '', views: '',
        resultNote: '', assets: [], trendId: '', createdAt: t, updatedAt: t
      }
    ],
    library: {
      sources: [],
      templates: [
        { id: 't1', kind: 'hook', title: 'هوك التناقض', body: 'الكل يقول [رأي شائع]… بس الحقيقة عكس هذا تماماً.' },
        { id: 't2', kind: 'script', title: 'هيكل Reel من 60 ثانية', body: 'الهوك (0–3 ث)\nالمشكلة (3–12 ث)\nالحل بخطوات (12–45 ث)\nالدليل أو المثال (45–55 ث)\nالدعوة للتفاعل (55–60 ث)' }
      ],
      prompts: [
        { id: 'p1', tool: 'ChatGPT', title: 'توليد 5 هوكات حادة', text: 'اكتب 5 هوكات عربية قصيرة لفيديو 9:16 بأسلوب مباشر دون مقدمات.' },
        { id: 'p2', tool: 'ChatGPT', title: 'تحقق من الادعاءات', text: 'راجع هذا السكربت وحدد كل ادعاء أو رقم يحتاج مصدراً. لكل واحد اذكر هل هو مؤكد، ومن أي مصدر موثوق، أو اكتب «غير مؤكد». لا تخترع أرقاماً.' },
        { id: 'p3', tool: 'Gemini', title: 'مفهوم بصري وأنيميشن', text: 'اقترح مفهوماً بصرياً لهذا الفيديو بأسلوب Liquid Glass داكن: لوحة ألوان، 3 لقطات رئيسية، وفكرة أنيميشن للنص العربي.' },
        { id: 'p4', tool: 'Claude Code', title: 'تنفيذ تعليمات المونتاج', text: 'نفّذ تعليمات المونتاج التالية لهذا الفيديو خطوة بخطوة، ولا تعدّل الملفات الأصلية، وأخبرني بأي خطوة لا يمكن تنفيذها.' }
      ],
      brand: [
        { id: 'b1', kind: 'font', name: 'Cairo', ref: 'https://fonts.google.com/specimen/Cairo', note: 'الخط العربي الافتراضي للنصوص على الشاشة' },
        { id: 'b2', kind: 'color', name: 'أزرق الهوية', ref: '#5aa9ff', note: '' },
        { id: 'b3', kind: 'color', name: 'بنفسجي الهوية', ref: '#a07bff', note: '' }
      ],
      rules: [
        { id: 'r1', text: 'إطار عمودي 9:16 مع هوامش أمان للنصوص', active: true },
        { id: 'r2', text: 'قطع كل 2–4 ثوانٍ في المقاطع التعليمية', active: true },
        { id: 'r3', text: 'طبقات زجاجية شفافة بدون خلفيات سوداء صلبة', active: true }
      ]
    },
    radar: []
  };
}

/* ================= Validation / normalisation ================= */
const S = (v, max = 20000) => (typeof v === 'string' ? v.slice(0, max) : typeof v === 'number' ? String(v).slice(0, max) : '');
const okId = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v);
const arr = v => (Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : []);
const okDate = v => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
const okUrl = v => typeof v === 'string' && /^https?:\/\/[^\s<>"']+$/i.test(v.trim());
const clamp = (n, a, b) => Math.min(b, Math.max(a, Number.isFinite(n) ? n : 0));
let uidN = 0;
const uid = p => `${p}${Date.now().toString(36)}${(uidN++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

function uniqIds(list, p) {
  const seen = new Set();
  for (const x of list) {
    if (!okId(x.id) || seen.has(x.id)) x.id = uid(p);
    seen.add(x.id);
  }
  return list;
}

function nProject(p) {
  return {
    id: okId(p.id) ? p.id : '',
    title: S(p.title, 300).trim() || 'بدون عنوان',
    status: STATUSES.includes(p.status) ? p.status : 'فكرة',
    tag: S(p.tag, 80), idea: S(p.idea),
    hooks: uniqIds(arr(p.hooks).map(h => ({ id: h.id, text: S(h.text, 1000) })).filter(h => h.text.trim()), 'h'),
    script: { hook: S(p.script?.hook, 2000), body: S(p.script?.body, 60000) },
    versions: uniqIds(arr(p.versions).slice(-50).map(v => ({ id: v.id, at: S(v.at, 40), label: S(v.label, 60), title: S(v.title, 300), hook: S(v.hook, 2000), body: S(v.body, 60000) })), 'v'),
    sourceIds: [...new Set((Array.isArray(p.sourceIds) ? p.sourceIds : []).filter(okId))],
    promptIds: [...new Set((Array.isArray(p.promptIds) ? p.promptIds : []).filter(okId))],
    shots: uniqIds(arr(p.shots).map(s => ({ id: s.id, text: S(s.text, 500), done: !!s.done })).filter(s => s.text.trim()), 'sh'),
    editStage: STAGES.includes(p.editStage) ? p.editStage : STAGES[0],
    editProgress: clamp(Math.round(+p.editProgress), 0, 100),
    editNotes: S(p.editNotes),
    shootDate: okDate(p.shootDate), publishDate: okDate(p.publishDate),
    publishedUrl: okUrl(p.publishedUrl) ? p.publishedUrl.trim() : '',
    views: S(p.views, 40), resultNote: S(p.resultNote, 2000),
    assets: uniqIds(arr(p.assets).map(a => ({ id: a.id, label: S(a.label, 200), ref: S(a.ref, 500) })).filter(a => (a.label + a.ref).trim()), 'as'),
    trendId: okId(p.trendId) ? p.trendId : '',
    createdAt: S(p.createdAt, 40) || nowISO(), updatedAt: S(p.updatedAt, 40) || nowISO()
  };
}
function nSource(s) {
  const url = okUrl(s.url) ? s.url.trim() : '';
  const date = okDate(s.date);
  return { id: s.id, title: S(s.title, 300).trim() || url || 'مصدر', url, date, note: S(s.note, 2000), status: s.status === 'verified' && url && date ? 'verified' : 'unverified' };
}
function nRadar(r) {
  const url = okUrl(r.url) ? r.url.trim() : '';
  const date = okDate(r.date);
  let status = ['verified', 'rejected'].includes(r.status) ? r.status : 'unverified';
  if (status === 'verified' && !(url && date)) status = 'unverified';
  return {
    id: r.id, title: S(r.title, 300).trim() || 'بدون عنوان',
    kind: RADAR_KINDS[r.kind] ? r.kind : 'trend', origin: ORIGINS[r.origin] ? r.origin : 'manual',
    url, date, status, note: S(r.note, 3000), createdAt: S(r.createdAt, 40) || nowISO()
  };
}
function normalize(o) {
  const d = defaultState();
  if (!o || typeof o !== 'object') return d;
  const lib = o.library && typeof o.library === 'object' ? o.library : {};
  const st = {
    version: 2,
    seq: 0,
    section: SECTIONS.some(s => s.id === o.section) ? o.section : 'dashboard',
    theme: o.theme === 'light' ? 'light' : 'dark',
    activeProjectId: okId(o.activeProjectId) ? o.activeProjectId : '',
    promptFilter: o.promptFilter === 'all' || TOOLS.includes(o.promptFilter) ? o.promptFilter : 'all',
    radarFilter: ['all', 'ai', 'external', 'manual', 'audience'].includes(o.radarFilter) ? o.radarFilter : 'all',
    libTab: LIB_TABS[o.libTab] ? o.libTab : 'sources',
    lastExport: S(o.lastExport, 40),
    tele: { speed: clamp(+o.tele?.speed || 3, 1, 8), fontSize: clamp(+o.tele?.fontSize || 32, 20, 64), mirror: !!o.tele?.mirror },
    projects: arr(o.projects).map(nProject),
    library: {
      sources: uniqIds(arr(lib.sources).map(nSource), 'src'),
      templates: uniqIds(arr(lib.templates).map(t => ({ id: t.id, kind: TEMPLATE_KINDS[t.kind] ? t.kind : 'other', title: S(t.title, 200).trim() || 'قالب', body: S(t.body, 20000) })), 't'),
      prompts: uniqIds(arr(lib.prompts).map(p => ({ id: p.id, tool: p.tool === 'Claude' ? 'Claude Code' : TOOLS.includes(p.tool) ? p.tool : 'ChatGPT', title: S(p.title, 200).trim() || 'برومت', text: S(p.text, 20000) })).filter(p => p.text.trim()), 'p'),
      brand: uniqIds(arr(lib.brand).map(b => ({ id: b.id, kind: BRAND_KINDS[b.kind] ? b.kind : 'asset', name: S(b.name, 120).trim() || 'عنصر', ref: S(b.ref, 500), note: S(b.note, 1000) })), 'b'),
      rules: uniqIds(arr(lib.rules).map(r => ({ id: r.id, text: S(r.text, 500), active: r.active !== false })).filter(r => r.text.trim()), 'r')
    },
    radar: uniqIds(arr(o.radar).map(nRadar), 'rd')
  };
  assignProjectIds(st);
  if (!st.projects.some(p => p.id === st.activeProjectId)) st.activeProjectId = st.projects[0]?.id || '';
  return st;
}
function projNum(id) { const m = /^AK-(\d+)$/.exec(id); return m ? +m[1] : 0; }
function assignProjectIds(st) {
  const seen = new Set();
  st.seq = Math.max(st.seq || 0, ...st.projects.map(p => projNum(p.id)), 0);
  for (const p of st.projects) {
    if (!p.id || seen.has(p.id)) { st.seq++; p.id = `AK-${String(st.seq).padStart(4, '0')}`; }
    seen.add(p.id);
  }
}

/* Migration from the first version (separate ideas/scripts/shots/... lists) */
function migrateV1(o) {
  const projects = [];
  const byTitle = t => projects.find(p => p.title.trim() === String(t || '').trim());
  const mk = (x) => { const p = { title: '', status: 'فكرة', ...x }; projects.push(p); return p; };
  for (const sc of arr(o.scripts)) mk({ title: S(sc.title), status: 'سكربت', script: { hook: S(sc.hook), body: S(sc.body) }, hooks: S(sc.hook).trim() ? [{ text: S(sc.hook) }] : [] });
  for (const i of arr(o.ideas)) if (!byTitle(i.title)) mk({ title: S(i.title), tag: S(i.tag), status: 'فكرة' });
  const shots = arr(o.shots);
  if (shots.length) {
    const target = projects.find(p => p.status === 'سكربت') || mk({ title: 'لقطات عامة', status: 'تصوير' });
    target.shots = shots.map(s => ({ text: S(s.text), done: !!s.done }));
  }
  for (const e of arr(o.editing)) {
    const p = byTitle(e.title) || mk({ title: S(e.title), status: 'مونتاج' });
    p.editProgress = +e.progress || 0;
    p.editNotes = e.stage ? `المرحلة: ${S(e.stage)}` : '';
  }
  for (const c of arr(o.calendar)) {
    const p = byTitle(c.title) || mk({ title: S(c.title), status: c.type === 'نشر' ? 'جاهز للنشر' : 'تصوير' });
    if (c.type === 'تصوير') p.shootDate = c.date; else p.publishDate = c.date;
  }
  for (const a of arr(o.archive)) mk({ title: S(a.title), status: 'منشور', views: S(a.views), resultNote: S(a.note) });
  const d = defaultState();
  return {
    version: 2, section: o.section === 'teleprompter' ? 'teleprompter' : 'dashboard', theme: o.theme, tele: o.tele,
    projects,
    library: { sources: [], templates: d.library.templates, brand: d.library.brand, prompts: arr(o.prompts), rules: arr(o.rules) },
    radar: []
  };
}

/* Import validation: returns list of human-readable problems (empty = OK) */
function validateImport(o) {
  const errs = [];
  if (!o || typeof o !== 'object' || Array.isArray(o)) return ['الملف لا يحتوي على كائن بيانات صالح.'];
  if (o.version === 2) {
    if (!Array.isArray(o.projects)) errs.push('حقل «projects» مفقود أو ليس قائمة.');
    else o.projects.forEach((p, i) => {
      if (!p || typeof p !== 'object') errs.push(`المشروع رقم ${i + 1} ليس كائناً صالحاً.`);
      else if (typeof p.title !== 'string') errs.push(`المشروع رقم ${i + 1} بدون عنوان نصي.`);
    });
    if (o.library != null && typeof o.library !== 'object') errs.push('حقل «library» غير صالح.');
    if (o.radar != null && !Array.isArray(o.radar)) errs.push('حقل «radar» ليس قائمة.');
  } else {
    const keys = ['ideas', 'scripts', 'prompts', 'shots', 'editing', 'calendar', 'archive', 'rules'];
    if (!keys.some(k => Array.isArray(o[k]))) errs.push('هذا ليس ملف نسخة احتياطية من AK Content Studio.');
  }
  return errs.slice(0, 8);
}

/* ================= Persistence ================= */
let storageOK = true;
let lastSavedAt = null;
let saveTimer = null;

function loadState() {
  let raw = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { storageOK = false; }
  if (!raw) return defaultState();
  let obj;
  try { obj = JSON.parse(raw); } catch { return defaultState(); }
  if (obj?.version !== 2) {
    try { localStorage.setItem(STORAGE_KEY + '_backup_v1', raw); } catch {}
    return normalize(migrateV1(obj));
  }
  return normalize(obj);
}
function save(now) {
  clearTimeout(saveTimer);
  const run = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageOK = true; lastSavedAt = new Date(); }
    catch { storageOK = false; }
    paintSave();
  };
  if (now) run(); else saveTimer = setTimeout(run, 350);
}
function paintSave() {
  const el = document.getElementById('saveInfo');
  if (!el) return;
  el.className = 'save-info' + (storageOK ? '' : ' bad');
  el.textContent = storageOK ? (lastSavedAt ? `✓ حُفظ ${fmtClock(lastSavedAt)}` : '✓ محفوظ') : '⚠ الحفظ غير متاح';
}

let state = loadState();
let teleTimer = null, clockTimer = null, teleSeconds = 0, telePlaying = false;

/* ================= Helpers ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const val = id => $(id)?.value.trim() || '';
const wordCount = t => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const secondsFor = w => Math.max(5, Math.round(w / 2.2));
const fmtClock = d => d.toLocaleTimeString('ar-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
const fmtStamp = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('ar-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }); };
function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const linkOut = (url, text) => (okUrl(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text || url)}</a>` : esc(text || ''));
const cur = () => state.projects.find(p => p.id === state.activeProjectId) || state.projects[0] || null;
const projById = id => state.projects.find(p => p.id === id);
const touch = p => { if (p) p.updatedAt = nowISO(); };

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 1900);
}
function copyText(txt, ok = 'تم النسخ إلى الحافظة') {
  try {
    const p = navigator.clipboard?.writeText(txt);
    if (p) p.then(() => toast(ok)).catch(() => toast('تعذّر النسخ — المتصفح منع الوصول للحافظة'));
    else toast('تعذّر النسخ — الحافظة غير متاحة');
  } catch { toast('تعذّر النسخ'); }
}
function spark(seed) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const y = 14 - Math.sin(i * 0.9 + seed) * 5 - i * 0.6 + Math.cos(i * 2.1 + seed) * 2;
    pts.push(`${i * 10},${Math.max(2, Math.min(24, y)).toFixed(1)}`);
  }
  return `<svg class="spark" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(' ')}"/></svg>`;
}

/* ================= Dialog (replaces alert/confirm) ================= */
let dlgResolve = null;
function ask({ title, msg = '', buttons }) {
  return new Promise(res => {
    if (dlgResolve) dlgResolve(null);
    dlgResolve = res;
    $('dlgTitle').textContent = title;
    $('dlgMsg').textContent = msg;
    const box = $('dlgBtns');
    box.innerHTML = '';
    buttons.forEach(b => {
      const el = document.createElement('button');
      el.className = 'btn ' + (b.kind || '');
      el.textContent = b.label;
      el.onclick = () => closeDialog(b.value);
      box.appendChild(el);
    });
    $('dialog').classList.add('open');
    setTimeout(() => box.querySelector('button:last-child')?.focus(), 30);
  });
}
function closeDialog(v = null) {
  $('dialog').classList.remove('open');
  const r = dlgResolve; dlgResolve = null;
  if (r) r(v);
}
const confirmDelete = what => ask({
  title: 'تأكيد الحذف النهائي',
  msg: `سيُحذف «${what}» نهائياً من هذا الجهاز ولا يمكن التراجع.\nإذا لم تصدّر نسخة احتياطية مؤخراً، صدّرها أولاً من لوحة التحكم.`,
  buttons: [{ label: 'حذف نهائي', value: true, kind: 'danger' }, { label: 'إلغاء', value: false }]
});
const info = (title, msg) => ask({ title, msg, buttons: [{ label: 'حسناً', value: true, kind: 'primary' }] });

/* ================= Theme & chrome ================= */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  $('themeBtn').innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.theme === 'dark' ? '#0e1822' : '#e9eef5');
}
function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); }

function go(section) {
  leaveScripts();
  stopTele();
  state.section = section;
  save();
  closeMore(); closeQuickSheet();
  renderChrome(); renderView();
  window.scrollTo({ top: 0 });
}
function openProject(id) { if (projById(id)) { state.activeProjectId = id; go('workspace'); } }
function setActive(id) {
  leaveScripts();
  if (projById(id)) { state.activeProjectId = id; save(); renderView(); }
}

function renderChrome() {
  const curSec = state.section === 'workspace' ? 'projects' : state.section;
  const counts = { projects: state.projects.length, radar: state.radar.length };
  $('sidebar').innerHTML = `
    <div class="brand"><span class="avatar">AK</span><div><strong>AK Content Studio</strong><div class="muted">Liquid Glass</div></div></div>
    ${SECTIONS.filter(s => !s.hidden).map(s => `<button class="side-link ${s.id === curSec ? 'active' : ''}" onclick="go('${s.id}')">${icon(s.icon)}<span>${s.label}</span>${counts[s.id] != null ? `<span class="cnt">${counts[s.id]}</span>` : ''}</button>`).join('')}
    <div class="side-foot"><button class="btn sm" onclick="openQuickSheet()">${icon('search')} بحث شامل ⌘K</button></div>`;
  const inMore = !MOBILE_TABS.includes(curSec);
  $('bottomNav').innerHTML = MOBILE_TABS.map(id => {
    const s = sec(id);
    return `<button class="nav-btn ${curSec === id ? 'active' : ''}" onclick="go('${id}')">${icon(s.icon)}<span>${s.short}</span></button>`;
  }).join('') + `<button class="nav-btn ${inMore ? 'active' : ''}" onclick="openMore()">${icon('more')}<span>المزيد</span></button>`;
  $('quickBtn').innerHTML = icon('search');
}
function openMore() {
  $('moreGrid').innerHTML = SECTIONS.filter(s => !s.hidden).map(s =>
    `<button class="tile glass" style="--c:${s.c}" onclick="go('${s.id}')"><span class="tile-ic">${icon(s.icon)}</span>${s.label}</button>`).join('');
  $('moreSheet').classList.add('open');
}
function closeMore() { $('moreSheet').classList.remove('open'); }

/* ================= Shared UI pieces ================= */
const header = (id, sub) => `<h1 class="page-title">${sec(id).label}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}`;
const iconBtn = (onclick, ic, label, extra = '') => `<button class="btn sm ghost" onclick="${onclick}" aria-label="${label}" title="${label}" ${extra}>${icon(ic)}</button>`;
const empty = t => `<div class="empty">${t}</div>`;
const statusBadge = s => `<span class="badge ${s === 'منشور' ? 'ok' : s === 'فكرة' ? 'warn' : ''}">${esc(s)}</span>`;

function projectPicker(filter) {
  const list = filter ? state.projects.filter(filter) : state.projects;
  const p = cur();
  if (!state.projects.length) return `<div class="notice">لا توجد مشاريع بعد. أنشئ فكرة من <button class="btn sm" onclick="go('ideas')">بنك الأفكار</button></div>`;
  const opts = list.some(x => x.id === p?.id) ? list : (p ? [p, ...list] : list);
  return `<div class="row">
    <select class="field" style="margin:0;flex:1" aria-label="اختيار مشروع الفيديو" onchange="setActive(this.value)">
      ${opts.map(x => `<option value="${x.id}" ${x.id === p?.id ? 'selected' : ''}>${x.id} — ${esc(x.title)}</option>`).join('')}
    </select>
    ${p ? `<button class="btn sm" onclick="openProject('${p.id}')">${icon('folder')} المساحة</button>` : ''}
  </div>`;
}

/* Project field autosave (no re-render, keeps focus) */
function pf(field, value) {
  const p = cur(); if (!p) return;
  if (field === 'publishedUrl') { p.publishedUrl = value.trim(); }
  else p[field] = value;
  touch(p); save();
}
function pfRender(field, value) { pf(field, value); renderView(); }

/* ================= Views ================= */
const VIEWS = {
  dashboard() {
    const ideas = state.projects.filter(p => p.status === 'فكرة').length;
    const scripts = state.projects.filter(p => p.script.body.trim() || p.script.hook.trim()).length;
    const shots = state.projects.filter(p => p.status !== 'منشور').flatMap(p => p.shots);
    const ready = shots.length ? Math.round(shots.filter(s => s.done).length / shots.length * 100) : 0;
    const today = localDate();
    const upcoming = calendarEvents().filter(e => e.date >= today).slice(0, 4);
    const recent = [...state.projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4);
    const tiles = [['ideas', 'بنك الأفكار'], ['scripts', 'السكربتات والهوكات'], ['prompts', 'البرومتات'], ['shooting', 'التصوير والمونتاج']];
    return `
      ${header('dashboard')}
      ${storageOK ? '' : '<div class="notice warn">⚠ المتصفح يمنع الحفظ المحلي (ربما وضع التصفح الخاص). أي تعديل سيضيع عند إغلاق الصفحة — صدّر نسخة JSON الآن.</div>'}
      <div class="stats">
        <button class="kpi-card" style="--c:var(--violet)" onclick="go('ideas')"><div class="muted">الأفكار</div><div class="kpi">${ideas}</div>${spark(1)}</button>
        <button class="kpi-card" style="--c:var(--blue)" onclick="go('scripts')"><div class="muted">السكربتات</div><div class="kpi">${scripts}</div>${spark(2.4)}</button>
        <button class="kpi-card" style="--c:var(--teal)" onclick="go('shooting')"><div class="muted">جاهز للتصوير</div><div class="kpi">${ready}%</div>${spark(4)}</button>
      </div>
      <div class="sec-label">الوصول السريع</div>
      <div class="tiles">
        ${tiles.map(([id, l]) => { const s = sec(id); return `<button class="tile glass" style="--c:${s.c}" onclick="go('${id}')"><span class="tile-ic">${icon(s.icon)}</span>${l}</button>`; }).join('')}
      </div>
      <div class="grid-2">
        <div class="card glass">
          <div class="row"><h3>آخر المشاريع</h3><button class="btn sm ghost" onclick="go('projects')">الكل</button></div>
          ${recent.map(p => `<button class="item proj-row" style="width:100%;text-align:start;cursor:pointer" onclick="openProject('${p.id}')"><span><span class="pid">${p.id}</span> <strong>${esc(p.title)}</strong></span>${statusBadge(p.status)}</button>`).join('') || empty('لا توجد مشاريع')}
        </div>
        <div class="card glass">
          <div class="row"><h3>المواعيد القادمة</h3><button class="btn sm ghost" onclick="go('calendar')">الكل</button></div>
          ${upcoming.map(e => `<div class="item"><div class="row"><strong>${esc(e.p.title)}</strong><span class="chip">${e.date} • ${e.type}</span></div></div>`).join('') || empty('لا توجد مواعيد قادمة')}
        </div>
      </div>
      <div class="card glass">
        <h3>النسخ الاحتياطي والنقل بين الأجهزة</h3>
        <div class="notice warn">البيانات محفوظة في متصفح <strong>هذا الجهاز فقط</strong> (localStorage). لا توجد مزامنة تلقائية بين الآيفون والماك بوك. لنقلها: صدّر ملف JSON وانقله عبر AirDrop أو iCloud Drive ثم استورده في الجهاز الآخر.<br>آخر تصدير: ${state.lastExport ? fmtStamp(state.lastExport) : 'لم يتم بعد'}</div>
        <div class="row" style="justify-content:flex-start;margin-top:10px">
          <button class="btn sm primary" onclick="exportData()">تصدير ملف JSON</button>
          <button class="btn sm" onclick="copyBackup()">${icon('copy')} نسخ JSON</button>
          <label class="btn sm" style="cursor:pointer">استيراد ملف<input type="file" accept=".json,application/json" hidden onchange="importFile(event)" /></label>
        </div>
        <textarea class="field" id="importBox" style="margin-top:10px;min-height:64px" placeholder="أو الصق نص JSON هنا..."></textarea>
        <button class="btn sm" onclick="importPasted()">استيراد النص الملصوق</button>
      </div>`;
  },

  projects() {
    const groups = STATUSES.map(s => [s, state.projects.filter(p => p.status === s)]).filter(([, l]) => l.length);
    return `
      ${header('projects', `${state.projects.length} مشروع — لكل فيديو رقم ومساحة عمل واحدة تجمع كل شيء`)}
      <div class="card glass">
        <div class="row">
          <input class="field" style="margin:0;flex:1" id="newProjTitle" placeholder="عنوان فيديو جديد..." />
          <button class="btn primary" onclick="createProject(val('newProjTitle'))">${icon('plus')} مشروع جديد</button>
        </div>
      </div>
      ${groups.map(([s, list]) => `
        <div class="sec-label">${esc(s)} (${list.length})</div>
        <div class="grid-2">${list.map(projCard).join('')}</div>`).join('') || empty('لا توجد مشاريع')}`;
  },

  workspace() {
    const p = cur();
    if (!p) return header('workspace') + empty('لا يوجد مشروع محدد');
    const words = wordCount(p.script.hook + ' ' + p.script.body);
    const L = state.library;
    const srcs = p.sourceIds.map(id => L.sources.find(s => s.id === id)).filter(Boolean);
    const prs = p.promptIds.map(id => L.prompts.find(x => x.id === id)).filter(Boolean);
    const trend = p.trendId ? state.radar.find(r => r.id === p.trendId) : null;
    const done = p.shots.filter(s => s.done).length;
    return `
      <div class="row" style="margin-top:6px"><span class="pid" style="font-size:14px">${p.id}</span><button class="btn sm ghost" onclick="go('projects')">كل المشاريع</button></div>
      <input class="script-title" id="wsTitle" value="${esc(p.title)}" aria-label="عنوان الفيديو" oninput="pf('title', this.value.trim() || 'بدون عنوان')" onblur="renderChrome()" />
      <div class="grid-form">
        <div><label class="field-lbl" for="wsStatus">الحالة</label>
          <select class="field" id="wsStatus" onchange="pfRender('status', this.value)">${STATUSES.map(s => `<option ${s === p.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        <div><label class="field-lbl" for="wsTag">التصنيف</label><input class="field" id="wsTag" value="${esc(p.tag)}" oninput="pf('tag', this.value)" /></div>
      </div>
      <p class="muted" style="margin:-4px 2px 0">أُنشئ ${fmtStamp(p.createdAt)} • آخر تعديل ${fmtStamp(p.updatedAt)}${trend ? ` • من الرادار: ${esc(trend.title)}` : ''}</p>

      <div class="grid-2">
        <div class="card glass">
          <h3>${icon('bulb')} الفكرة</h3>
          <textarea class="field" id="wsIdea" style="min-height:90px" placeholder="وصف الفكرة، الزاوية، الجمهور المستهدف..." oninput="pf('idea', this.value)">${esc(p.idea)}</textarea>
        </div>
        <div class="card glass">
          <h3>الهوكات (${p.hooks.length})</h3>
          ${p.hooks.map(h => `<div class="item"><div>${esc(h.text)}</div><div class="row">
              <button class="btn sm ${p.script.hook === h.text ? 'primary' : ''}" onclick="useHook('${h.id}')">${p.script.hook === h.text ? 'الهوك الأساسي ✓' : 'اعتماد كهوك أساسي'}</button>
              ${iconBtn(`delHook('${h.id}')`, 'trash', 'حذف الهوك')}</div></div>`).join('') || empty('لا توجد هوكات')}
          <div class="row" style="margin-top:10px"><input class="field" style="margin:0;flex:1" id="newHook" placeholder="هوك جديد..." /><button class="btn sm primary" onclick="addHook()">إضافة</button></div>
        </div>
      </div>

      <div class="card glass">
        <div class="row"><h3>${icon('doc')} السكربت</h3><span class="muted">${words} كلمة • ${secondsFor(words)} ثانية • ${p.versions.length} نسخة محفوظة</span></div>
        <div class="muted" style="white-space:pre-line">${esc((p.script.hook + '\n' + p.script.body).trim().slice(0, 240)) || 'لم يُكتب السكربت بعد.'}</div>
        <div class="foot-actions" style="margin-top:12px">
          <button class="btn" onclick="go('scripts')">فتح المحرر</button>
          <button class="btn primary" onclick="go('teleprompter')">${icon('tele')} تليبرومتر</button>
        </div>
      </div>

      <div class="grid-2">
        <div class="card glass">
          <h3>${icon('book')} المصادر المرتبطة (${srcs.length})</h3>
          ${srcs.map(s => `<div class="item"><div class="row"><strong>${esc(s.title)}</strong>${srcBadge(s)}</div>
            <div class="row links"><span class="muted">${linkOut(s.url)}${s.date ? ' • ' + s.date : ''}</span>${iconBtn(`unlinkSource('${s.id}')`, 'trash', 'إلغاء الربط')}</div></div>`).join('') || empty('لا توجد مصادر مرتبطة')}
          ${linkSelect('wsSrcSel', L.sources.filter(s => !p.sourceIds.includes(s.id)).map(s => [s.id, s.title]), 'linkSource')}
          <details style="margin-top:8px"><summary class="btn sm">${icon('plus')} مصدر جديد</summary>
            <div style="margin-top:10px">
              <input class="field" id="wsSrcTitle" placeholder="عنوان المصدر" />
              <input class="field" id="wsSrcUrl" placeholder="https://..." inputmode="url" />
              <input class="field" id="wsSrcDate" type="date" value="${localDate()}" />
              <button class="btn sm primary" onclick="addSource('ws')">حفظ وربط</button>
            </div></details>
        </div>
        <div class="card glass">
          <h3>${icon('spark')} البرومتات المرتبطة (${prs.length})</h3>
          ${prs.map(x => `<div class="item"><div class="row"><strong>${esc(x.title)}</strong><span class="chip">${esc(x.tool)}</span></div>
            <div class="row"><button class="btn sm primary" onclick="copyPrompt('${x.id}')">${icon('copy')} نسخ</button>${iconBtn(`togglePromptLink('${x.id}')`, 'trash', 'إلغاء الربط')}</div></div>`).join('') || empty('لا توجد برومتات مرتبطة')}
          ${linkSelect('wsPrSel', L.prompts.filter(x => !p.promptIds.includes(x.id)).map(x => [x.id, `${x.tool}: ${x.title}`]), 'linkPrompt')}
        </div>
      </div>

      <div class="grid-2">
        <button class="card glass" style="text-align:start;cursor:pointer" onclick="go('shooting')">
          <div class="row"><h3 style="margin:0">${icon('camera')} اللقطات</h3><span class="muted">${done}/${p.shots.length}</span></div>
          <div class="bar" style="margin-top:12px"><i style="width:${p.shots.length ? done / p.shots.length * 100 : 0}%"></i></div>
        </button>
        <button class="card glass" style="text-align:start;cursor:pointer" onclick="go('editing')">
          <div class="row"><h3 style="margin:0">${icon('film')} المونتاج</h3><span class="muted">${esc(p.editStage)} • ${p.editProgress}%</span></div>
          <div class="bar" style="margin-top:12px"><i style="width:${p.editProgress}%"></i></div>
        </button>
      </div>

      <div class="card glass">
        <h3>${icon('cal')} التواريخ والنشر</h3>
        <div class="grid-form">
          <div><label class="field-lbl" for="wsShoot">تاريخ التصوير</label><input class="field" type="date" id="wsShoot" value="${p.shootDate}" onchange="pf('shootDate', this.value)" /></div>
          <div><label class="field-lbl" for="wsPub">تاريخ النشر</label><input class="field" type="date" id="wsPub" value="${p.publishDate}" onchange="pf('publishDate', this.value)" /></div>
          <div><label class="field-lbl" for="wsUrl">رابط الفيديو المنشور</label><input class="field" id="wsUrl" inputmode="url" value="${esc(p.publishedUrl)}" placeholder="https://..." onchange="setPublishedUrl(this)" /></div>
          <div><label class="field-lbl" for="wsViews">المشاهدات (إدخال يدوي)</label><input class="field" id="wsViews" value="${esc(p.views)}" oninput="pf('views', this.value)" /></div>
        </div>
        <label class="field-lbl" for="wsResult">ملاحظات النتيجة</label>
        <textarea class="field" id="wsResult" style="min-height:70px" oninput="pf('resultNote', this.value)">${esc(p.resultNote)}</textarea>
      </div>

      ${assetsCard(p)}

      <div class="row"><span></span><button class="btn sm danger" onclick="deleteProject('${p.id}')">${icon('trash')} حذف المشروع نهائياً</button></div>`;
  },

  ideas() {
    const list = state.projects.filter(p => p.status === 'فكرة');
    return `
      ${header('ideas', `${list.length} فكرة — كل فكرة هي مشروع فيديو برقم خاص`)}
      <div class="card glass">
        <input class="field" id="ideaTitle" placeholder="عنوان الفكرة..." />
        <input class="field" id="ideaTag" placeholder="التصنيف (مثال: تقنية، وثائقي)" />
        <textarea class="field" id="ideaText" style="min-height:70px" placeholder="تفاصيل الفكرة (اختياري)"></textarea>
        <button class="btn primary wide" onclick="addIdea()">${icon('plus')} حفظ الفكرة</button>
      </div>
      <div class="grid-2">
        ${list.map(p => `
          <div class="item">
            <div class="row"><span><span class="pid">${p.id}</span> <strong>${esc(p.title)}</strong></span>${p.tag ? `<span class="chip">${esc(p.tag)}</span>` : ''}</div>
            ${p.idea ? `<div class="muted">${esc(p.idea.slice(0, 180))}</div>` : ''}
            <div class="row">
              <div class="row">
                <button class="btn sm" onclick="openProject('${p.id}')">${icon('folder')} المساحة</button>
                <button class="btn sm primary" onclick="promote('${p.id}')">${icon('doc')} إلى سكربت</button>
              </div>
              ${iconBtn(`deleteProject('${p.id}')`, 'trash', 'حذف')}
            </div>
          </div>`).join('') || empty('لا توجد أفكار. المشاريع التي تجاوزت مرحلة الفكرة موجودة في «مشاريع الفيديو».')}
      </div>`;
  },

  scripts() {
    const p = cur();
    if (!p) return header('scripts') + projectPicker();
    const words = wordCount(p.script.hook + ' ' + p.script.body);
    const T = state.library.templates;
    return `
      ${header('scripts')}
      ${projectPicker()}
      <input class="script-title" id="scTitle" value="${esc(p.title)}" placeholder="عنوان الفيديو" oninput="scriptInput()" />
      <div class="card glass">
        <label class="lbl" for="scHook">الهوك الأساسي:</label>
        <input class="field" id="scHook" value="${esc(p.script.hook)}" placeholder="الجملة الافتتاحية..." oninput="scriptInput()" onblur="autoVersion()" />
        ${p.hooks.length ? `<div class="kv" style="margin:-4px 0 10px">${p.hooks.filter(h => h.text !== p.script.hook).slice(0, 4).map(h => `<button class="btn sm" onclick="useHook('${h.id}')">${esc(h.text.slice(0, 40))}${h.text.length > 40 ? '…' : ''}</button>`).join('')}</div>` : ''}
        <label class="lbl" for="scBody">نص السكربت:</label>
        <textarea class="field" id="scBody" style="min-height:200px" placeholder="نص السكربت..." oninput="scriptInput()" onblur="autoVersion()">${esc(p.script.body)}</textarea>
        <div class="row">
          <span class="muted" id="wordInfo">${words} كلمة • ${secondsFor(words)} ثانية • حفظ تلقائي</span>
          <div class="row">
            ${T.length ? `<select class="field" style="margin:0;width:auto" aria-label="تطبيق قالب" onchange="if(this.value){applyTemplate(this.value);this.value=''}"><option value="">قالب…</option>${T.map(t => `<option value="${t.id}">${esc(TEMPLATE_KINDS[t.kind])}: ${esc(t.title)}</option>`).join('')}</select>` : ''}
            <button class="btn sm" onclick="manualVersion()">${icon('history')} حفظ نسخة</button>
          </div>
        </div>
      </div>
      <div class="foot-actions">
        <button class="btn" onclick="copyText(cur().script.hook + '\\n\\n' + cur().script.body)">${icon('copy')} نسخ السكربت</button>
        <button class="btn primary" onclick="go('teleprompter')">${icon('tele')} تليبرومتر</button>
      </div>
      <div class="card glass">
        <h3>${icon('history')} سجل النسخ (${p.versions.length})</h3>
        <p class="muted" style="margin-top:0">تُحفظ نسخة تلقائياً عند مغادرة المحرر أو تبديل المشروع إذا تغيّر النص، ويمكنك حفظ نسخة يدوياً. آخر 50 نسخة لكل فيديو.</p>
        ${[...p.versions].reverse().map(v => `
          <div class="ver">
            <div><strong style="font-size:14px">${fmtStamp(v.at)}</strong> <span class="chip">${esc(v.label || 'نسخة')}</span>
              <div class="muted">${wordCount(v.hook + ' ' + v.body)} كلمة — ${esc((v.hook || v.body).slice(0, 70))}</div></div>
            <div class="row" style="flex-wrap:nowrap">
              <button class="btn sm" onclick="restoreVersion('${v.id}')">استرجاع</button>
              ${iconBtn(`delVersion('${v.id}')`, 'trash', 'حذف النسخة')}
            </div>
          </div>`).join('') || empty('لا توجد نسخ محفوظة بعد')}
      </div>`;
  },

  prompts() {
    return `${header('prompts')}${aiWorkflowCard()}${promptsBody()}`;
  },

  shooting() {
    const p = cur();
    const active = state.projects.filter(x => x.status !== 'منشور' && x.shots.length);
    return `
      ${header('shooting')}
      ${projectPicker()}
      ${p ? `
      <div class="card glass">
        <div class="row"><h3>قائمة اللقطات (Shot List)</h3><span class="muted">${p.shots.filter(s => s.done).length}/${p.shots.length}</span></div>
        ${p.shots.map(sh => `
          <div class="item"><div class="row">
            <label class="check ${sh.done ? 'done' : ''}"><input type="checkbox" ${sh.done ? 'checked' : ''} onchange="toggleShot('${sh.id}')" /><span>${esc(sh.text)}</span></label>
            ${iconBtn(`delShot('${sh.id}')`, 'trash', 'حذف اللقطة')}
          </div></div>`).join('') || empty('لا توجد لقطات بعد')}
        <div class="row" style="margin-top:12px">
          <input class="field" style="margin:0;flex:1" id="shotText" placeholder="أضف لقطة للتصوير..." onkeydown="if(event.key==='Enter')addShot()" />
          <button class="btn primary" onclick="addShot()">إضافة</button>
        </div>
        <label class="field-lbl" for="shDate" style="margin-top:12px">تاريخ التصوير</label>
        <input class="field" type="date" id="shDate" value="${p.shootDate}" onchange="pf('shootDate', this.value)" />
      </div>` : ''}
      <div class="card glass">
        <h3>جاهزية كل المشاريع</h3>
        ${active.map(x => { const d = x.shots.filter(s => s.done).length; const pc = Math.round(d / x.shots.length * 100); return `
          <button class="item" style="width:100%;text-align:start;cursor:pointer" onclick="setActive('${x.id}')">
            <div class="row"><span><span class="pid">${x.id}</span> ${esc(x.title)}</span><span class="muted">${pc}%</span></div>
            <div class="bar"><i style="width:${pc}%"></i></div></button>`; }).join('') || empty('لا توجد قوائم لقطات نشطة')}
      </div>
      <button class="card glass" style="text-align:start;cursor:pointer;width:100%" onclick="go('rules')">
        <h3>قواعد المونتاج المفعّلة</h3>
        ${state.library.rules.filter(r => r.active).map(r => `<div class="muted">• ${esc(r.text)}</div>`).join('') || '<div class="muted">لا توجد قواعد مفعّلة</div>'}
      </button>`;
  },

  editing() {
    const p = cur();
    return `
      ${header('editing')}
      ${projectPicker()}
      ${p ? `
      <div class="card glass">
        <div class="grid-form">
          <div><label class="field-lbl" for="edStage">المرحلة</label>
            <select class="field" id="edStage" onchange="pfRender('editStage', this.value)">${STAGES.map(s => `<option ${s === p.editStage ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
          <div><label class="field-lbl" for="edProg">التقدّم: <span id="edProgV">${p.editProgress}%</span></label>
            <input type="range" id="edProg" min="0" max="100" value="${p.editProgress}" oninput="$('edProgV').textContent=this.value+'%';pf('editProgress', +this.value)" onchange="renderView()" /></div>
        </div>
        <div class="bar" style="margin-bottom:12px"><i style="width:${p.editProgress}%"></i></div>
        <label class="lbl" for="edNotes">تعليمات المونتاج</label>
        <textarea class="field" id="edNotes" style="min-height:140px" placeholder="القطعات، الموشن، المؤثرات الصوتية، الألوان..." oninput="pf('editNotes', this.value)">${esc(p.editNotes)}</textarea>
        <button class="btn sm" onclick="copyText(cur().editNotes)">${icon('copy')} نسخ التعليمات</button>
      </div>
      ${assetsCard(p)}
      <button class="card glass" style="text-align:start;cursor:pointer;width:100%" onclick="go('rules')">
        <h3>قواعد المونتاج الثابتة</h3>
        ${state.library.rules.filter(r => r.active).map(r => `<div class="muted">• ${esc(r.text)}</div>`).join('') || '<div class="muted">لا توجد قواعد مفعّلة</div>'}
      </button>` : ''}
      <div class="card glass">
        <h3>كل المشاريع</h3>
        ${state.projects.filter(x => x.status !== 'فكرة').map(x => `
          <button class="item" style="width:100%;text-align:start;cursor:pointer" onclick="setActive('${x.id}')">
            <div class="row"><span><span class="pid">${x.id}</span> ${esc(x.title)}</span><span class="chip">${esc(x.editStage)} • ${x.editProgress}%</span></div>
            <div class="bar"><i style="width:${x.editProgress}%"></i></div></button>`).join('') || empty('لا توجد مشاريع بعد مرحلة الفكرة')}
      </div>`;
  },

  calendar() {
    const today = localDate();
    const ev = calendarEvents();
    return `
      ${header('calendar', 'المواعيد مأخوذة مباشرة من تواريخ التصوير والنشر لكل مشروع')}
      ${ev.map(e => `
        <div class="item" style="${e.date < today ? 'opacity:.55' : ''}">
          <div class="row">
            <button class="btn sm ghost" style="padding:0;min-height:0" onclick="openProject('${e.p.id}')"><span class="pid">${e.p.id}</span>&nbsp;<strong>${esc(e.p.title)}</strong></button>
            <div class="row"><span class="chip">${e.date} • ${e.type}</span>${iconBtn(`clearDate('${e.p.id}','${e.field}')`, 'trash', 'إزالة الموعد')}</div>
          </div>
        </div>`).join('') || empty('لا توجد مواعيد')}
      ${state.projects.length ? `
      <div class="card glass">
        <h3>موعد جديد</h3>
        <select class="field" id="calProj" aria-label="المشروع">${state.projects.map(p => `<option value="${p.id}" ${p.id === state.activeProjectId ? 'selected' : ''}>${p.id} — ${esc(p.title)}</option>`).join('')}</select>
        <div class="grid-form">
          <select class="field" id="calType" aria-label="النوع"><option value="shootDate">تصوير</option><option value="publishDate">نشر</option></select>
          <input class="field" type="date" id="calDate" value="${today}" aria-label="التاريخ" />
        </div>
        <button class="btn primary wide" onclick="addCal()">إضافة</button>
      </div>` : ''}`;
  },

  teleprompter() {
    const p = cur();
    const text = p && (p.script.hook || p.script.body) ? `${p.script.hook}\n\n${p.script.body}`.trim() : 'لا يوجد نص سكربت لهذا المشروع بعد.';
    const t = state.tele;
    return `
      <div class="tele-wrap">
        <div class="row">
          <select class="field" style="margin:0;flex:1" aria-label="اختيار السكربت" onchange="setActive(this.value)">
            ${state.projects.map(x => `<option value="${x.id}" ${x.id === p?.id ? 'selected' : ''}>${x.id} — ${esc(x.title)}</option>`).join('')}
          </select>
          <span class="timer" title="مؤقت الإلقاء — لا يسجّل فيديو أو صوت">${icon('clock')}<span id="teleTime">${fmtTime(teleSeconds)}</span></span>
        </div>
        <div class="tele-box" id="teleBox">
          <div class="tele-text ${t.mirror ? 'mirror' : ''}" id="teleText" style="font-size:${t.fontSize}px">${esc(text)}</div>
        </div>
        <div class="tele-panel glass">
          <span class="grab"></span>
          <label>السرعة: <span id="spdV">${t.speed}x</span>
            <input type="range" min="1" max="8" value="${t.speed}" oninput="state.tele.speed=+this.value;$('spdV').textContent=this.value+'x';save()" /></label>
          <label>حجم الخط: <span id="fsV">${t.fontSize}</span>
            <input type="range" min="20" max="64" value="${t.fontSize}" oninput="setTeleFont(+this.value)" /></label>
          <label class="switch">وضع المرآة (Mirror)<input type="checkbox" ${t.mirror ? 'checked' : ''} onchange="toggleMirror(this.checked)" /></label>
          <div class="foot-actions">
            <button class="btn" onclick="resetTele()">من البداية</button>
            <button class="btn primary" id="teleToggle" onclick="toggleTele()">${telePlaying ? icon('pause') + ' إيقاف' : icon('play') + ' تشغيل'}</button>
          </div>
          <p class="muted" style="margin:0;text-align:center">المؤقت يقيس وقت الإلقاء فقط — التطبيق لا يسجّل فيديو أو صوت.</p>
        </div>
      </div>`;
  },

  archive() {
    const list = state.projects.filter(p => p.status === 'منشور').sort((a, b) => (b.publishDate || '').localeCompare(a.publishDate || ''));
    return `
      ${header('archive', `${list.length} فيديو منشور — الأرقام تُدخل يدوياً من منصاتك`)}
      ${list.map(p => `
        <div class="item">
          <div class="row"><button class="btn sm ghost" style="padding:0;min-height:0" onclick="openProject('${p.id}')"><span class="pid">${p.id}</span>&nbsp;<strong>${esc(p.title)}</strong></button>${p.publishDate ? `<span class="chip">${p.publishDate}</span>` : ''}</div>
          ${p.publishedUrl ? `<div class="links muted">${linkOut(p.publishedUrl)}</div>` : ''}
          <div class="grid-form">
            <div><label class="field-lbl" for="av_${p.id}">المشاهدات (يدوي)</label><input class="field" id="av_${p.id}" value="${esc(p.views)}" oninput="setProjField('${p.id}','views',this.value)" /></div>
            <div><label class="field-lbl" for="an_${p.id}">ملاحظة</label><input class="field" id="an_${p.id}" value="${esc(p.resultNote)}" oninput="setProjField('${p.id}','resultNote',this.value)" /></div>
          </div>
        </div>`).join('') || empty('الأرشيف فارغ. غيّر حالة المشروع إلى «منشور» من مساحة الفيديو.')}`;
  },

  radar() {
    const f = state.radarFilter;
    const list = state.radar.filter(r => f === 'all' || (f === 'audience' ? r.kind === 'audience' : r.origin === f))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const filters = { all: 'الكل', ai: 'اقتراحات AI', external: 'مصادر خارجية', manual: 'يدوي', audience: 'الجمهور' };
    return `
      ${header('radar')}
      <div class="notice">لا توجد مصادر بيانات متصلة. الرادار <strong>لا يعرض أي بيانات ترند حية أو إحصائيات جمهور</strong> — كل عنصر هنا أدخلته أنت.
        <br>• <span class="badge ai">اقتراح AI</span> فكرة من ChatGPT/Gemini تلصقها بنفسك، تبقى «غير موثّقة» حتى تربطها بمصدر حقيقي.
        <br>• <span class="badge ok">موثّق</span> فقط إذا كان له رابط مصدر وتاريخ وتحققت منه بنفسك.</div>
      <div class="seg" role="tablist">${Object.entries(filters).map(([k, l]) => `<button class="${f === k ? 'on' : ''}" onclick="state.radarFilter='${k}';save();renderView()">${l}</button>`).join('')}</div>
      ${list.map(radarItem).join('') || empty('لا توجد عناصر في هذا التصنيف')}
      <div class="card glass">
        <h3>إضافة إلى الرادار</h3>
        <div class="grid-form">
          <div><label class="field-lbl" for="rdOrigin">المصدر</label>
            <select class="field" id="rdOrigin" onchange="$('rdSrcBox').style.display=this.value==='ai'?'none':'block'">${Object.entries(ORIGINS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></div>
          <div><label class="field-lbl" for="rdKind">النوع</label>
            <select class="field" id="rdKind">${Object.entries(RADAR_KINDS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></div>
        </div>
        <input class="field" id="rdTitle" placeholder="العنوان أو الملاحظة المختصرة" />
        <div id="rdSrcBox" style="display:none">
          <input class="field" id="rdUrl" inputmode="url" placeholder="رابط المصدر https://..." />
          <input class="field" id="rdDate" type="date" value="${localDate()}" aria-label="تاريخ المصدر" />
        </div>
        <textarea class="field" id="rdNote" style="min-height:70px" placeholder="تفاصيل (اختياري)"></textarea>
        <button class="btn primary wide" onclick="addRadar()">إضافة</button>
      </div>
      <div class="card glass">
        <h3>وضع اقتراحات AI</h3>
        <p class="muted" style="margin-top:0">انسخ هذا البرومت إلى ChatGPT، ثم أضف كل اقتراح هنا كـ «اقتراح AI». لا يتصل التطبيق بأي خدمة ذكاء اصطناعي.</p>
        <button class="btn" onclick="copyText(radarPrompt())">${icon('copy')} نسخ برومت الاقتراحات</button>
      </div>`;
  },

  library() {
    const tab = state.libTab;
    const body = { sources: sourcesBody, templates: templatesBody, prompts: () => aiWorkflowCard() + promptsBody(), brand: brandBody, rules: rulesBody }[tab]();
    return `
      ${header('library', 'مصادر البحث، القوالب، البرومتات، الهوية والقواعد — مشتركة بين كل المشاريع')}
      <div class="seg" role="tablist" style="overflow-x:auto">${Object.entries(LIB_TABS).map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="state.libTab='${k}';save();renderView()">${l}</button>`).join('')}</div>
      ${body}`;
  },

  rules() {
    const on = state.library.rules.filter(r => r.active).length;
    return `${header('rules', `${on} من ${state.library.rules.length} مفعّلة`)}${rulesBody()}`;
  }
};

function renderView() {
  if (state.section === 'workspace' && !cur()) state.section = 'projects';
  $('view').innerHTML = (VIEWS[state.section] || VIEWS.dashboard)();
}

/* ---------- Pieces used by several views ---------- */
function projCard(p) {
  const words = wordCount(p.script.hook + ' ' + p.script.body);
  return `<button class="item" style="text-align:start;cursor:pointer" onclick="openProject('${p.id}')">
    <div class="row"><span class="pid">${p.id}</span>${statusBadge(p.status)}</div>
    <strong>${esc(p.title)}</strong>
    <div class="kv muted"><span>${p.hooks.length} هوك</span>•<span>${words} كلمة</span>•<span>${p.shots.filter(s => s.done).length}/${p.shots.length} لقطة</span>•<span>مونتاج ${p.editProgress}%</span></div>
  </button>`;
}
function linkSelect(id, options, fn) {
  if (!options.length) return '';
  return `<div class="row" style="margin-top:10px"><select class="field" style="margin:0;flex:1" id="${id}" aria-label="اختيار للربط">${options.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>
    <button class="btn sm" onclick="${fn}($('${id}').value)">${icon('link')} ربط</button></div>`;
}
function assetsCard(p) {
  return `<div class="card glass">
    <h3>مراجع الأصول (${p.assets.length})</h3>
    <p class="muted" style="margin-top:0">مسار ملف على جهازك أو رابط — التطبيق يحفظ المرجع فقط، لا الملف نفسه.</p>
    ${p.assets.map(a => `<div class="item"><div class="row"><strong>${esc(a.label)}</strong>${iconBtn(`delAsset('${a.id}')`, 'trash', 'حذف المرجع')}</div>
      <div class="muted links" style="overflow-wrap:anywhere">${okUrl(a.ref) ? linkOut(a.ref) : esc(a.ref)}</div></div>`).join('') || empty('لا توجد مراجع أصول')}
    <div class="grid-form" style="margin-top:10px">
      <input class="field" id="asLabel" placeholder="الاسم (مثال: لقطة B-roll للمكتب)" />
      <input class="field" id="asRef" placeholder="المسار أو الرابط" />
    </div>
    <button class="btn sm primary" onclick="addAsset()">${icon('plus')} إضافة مرجع</button>
  </div>`;
}
function srcBadge(s) { return s.status === 'verified' ? '<span class="badge ok">موثّق</span>' : '<span class="badge warn">غير موثّق</span>'; }
function aiWorkflowCard() {
  return `<div class="card glass"><h3>سير عمل الذكاء الاصطناعي</h3>
    ${TOOLS.map(t => `<div class="row" style="padding:6px 0"><strong>${t}</strong><span class="muted" style="flex:1;text-align:end">${TOOL_ROLES[t]}</span></div>`).join('')}</div>`;
}
function promptsBody() {
  const f = state.promptFilter;
  const list = state.library.prompts.filter(p => f === 'all' || p.tool === f);
  const ap = cur();
  return `
    <div class="seg" role="tablist">${['all', ...TOOLS].map(t => `<button class="${f === t ? 'on' : ''}" onclick="state.promptFilter='${t}';save();renderView()">${t === 'all' ? 'الكل' : t}</button>`).join('')}</div>
    <div class="grid-2">
      ${list.map(p => { const linked = ap?.promptIds.includes(p.id); return `
        <div class="item">
          <div class="row"><strong>${esc(p.title)}</strong><span class="chip">${esc(p.tool)}</span></div>
          <div class="muted" style="white-space:pre-line">${esc(p.text)}</div>
          <div class="row">
            <div class="row">
              <button class="btn sm primary" onclick="copyPrompt('${p.id}')">${icon('copy')} نسخ فوري</button>
              ${ap ? `<button class="btn sm" onclick="togglePromptLink('${p.id}')">${linked ? `مرتبط بـ ${ap.id} ✓` : `ربط بـ ${ap.id}`}</button>` : ''}
            </div>
            ${iconBtn(`delLib('prompts','${p.id}')`, 'trash', 'حذف البرومت')}
          </div>
        </div>`; }).join('') || empty('لا توجد برومتات لهذه الأداة')}
    </div>
    <details class="card glass">
      <summary style="cursor:pointer;font-weight:800">${icon('plus')} إضافة برومت</summary>
      <div style="margin-top:12px">
        <select class="field" id="prTool" aria-label="الأداة">${TOOLS.map(t => `<option ${t === f ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <input class="field" id="prTitle" placeholder="اسم البرومت" />
        <textarea class="field" id="prText" placeholder="نص البرومت..."></textarea>
        <button class="btn primary wide" onclick="addPrompt()">حفظ البرومت</button>
      </div>
    </details>`;
}
function rulesBody() {
  return `<div class="card glass">
    ${state.library.rules.map(r => `
      <div class="item"><div class="row">
        <label class="check"><input type="checkbox" ${r.active ? 'checked' : ''} onchange="toggleRule('${r.id}')" /><span>${esc(r.text)}</span></label>
        ${iconBtn(`delLib('rules','${r.id}')`, 'trash', 'حذف القاعدة')}
      </div></div>`).join('') || empty('لا توجد قواعد')}
    <div class="row" style="margin-top:12px">
      <input class="field" style="margin:0;flex:1" id="ruleText" placeholder="أضف قاعدة مونتاج..." onkeydown="if(event.key==='Enter')addRule()" />
      <button class="btn primary" onclick="addRule()">إضافة</button>
    </div></div>`;
}
function sourcesBody() {
  const S_ = state.library.sources;
  const uses = id => state.projects.filter(p => p.sourceIds.includes(id)).length;
  return `
    <div class="notice">«موثّق» يعني أنك فتحت المصدر وتحققت منه بنفسك. لا يمكن توثيق مصدر بدون رابط وتاريخ.</div>
    ${S_.map(s => `
      <div class="item">
        <div class="row"><strong>${esc(s.title)}</strong>${srcBadge(s)}</div>
        <div class="links muted">${linkOut(s.url) || 'بدون رابط'}${s.date ? ' • ' + s.date : ''} • مستخدم في ${uses(s.id)} مشروع</div>
        ${s.note ? `<div class="muted">${esc(s.note)}</div>` : ''}
        <div class="row">
          <div class="row">
            ${s.status === 'verified'
              ? `<button class="btn sm" onclick="setSourceStatus('${s.id}','unverified')">إلغاء التوثيق</button>`
              : `<button class="btn sm" ${s.url && s.date ? '' : 'disabled title="يلزم رابط وتاريخ"'} onclick="setSourceStatus('${s.id}','verified')">تم التحقق ✓</button>`}
            ${cur() && !cur().sourceIds.includes(s.id) ? `<button class="btn sm" onclick="linkSource('${s.id}')">${icon('link')} ربط بـ ${cur().id}</button>` : ''}
          </div>
          ${iconBtn(`delLib('sources','${s.id}')`, 'trash', 'حذف المصدر')}
        </div>
      </div>`).join('') || empty('لا توجد مصادر بعد')}
    <div class="card glass">
      <h3>مصدر بحث جديد</h3>
      <input class="field" id="libSrcTitle" placeholder="عنوان المصدر" />
      <input class="field" id="libSrcUrl" inputmode="url" placeholder="https://..." />
      <input class="field" id="libSrcDate" type="date" value="${localDate()}" aria-label="تاريخ المصدر" />
      <textarea class="field" id="libSrcNote" style="min-height:60px" placeholder="ملاحظة (اختياري)"></textarea>
      <button class="btn primary wide" onclick="addSource('lib')">حفظ المصدر</button>
    </div>`;
}
function templatesBody() {
  const T = state.library.templates;
  return `
    ${T.map(t => `
      <div class="item">
        <div class="row"><strong>${esc(t.title)}</strong><span class="chip">${TEMPLATE_KINDS[t.kind]}</span></div>
        <div class="muted" style="white-space:pre-line">${esc(t.body)}</div>
        <div class="row">
          <div class="row">
            <button class="btn sm" onclick="copyText(state.library.templates.find(x=>x.id==='${t.id}')?.body||'')">${icon('copy')} نسخ</button>
            ${cur() ? `<button class="btn sm primary" onclick="applyTemplate('${t.id}', true)">استخدام في ${cur().id}</button>` : ''}
          </div>
          ${iconBtn(`delLib('templates','${t.id}')`, 'trash', 'حذف القالب')}
        </div>
      </div>`).join('') || empty('لا توجد قوالب')}
    <div class="card glass">
      <h3>قالب جديد</h3>
      <select class="field" id="tpKind" aria-label="نوع القالب">${Object.entries(TEMPLATE_KINDS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
      <input class="field" id="tpTitle" placeholder="اسم القالب" />
      <textarea class="field" id="tpBody" placeholder="نص القالب..."></textarea>
      <button class="btn primary wide" onclick="addTemplate()">حفظ القالب</button>
    </div>`;
}
function brandBody() {
  const B = state.library.brand;
  const safeFont = n => n.replace(/[^\w\s؀-ۿ-]/g, '');
  return `
    ${B.map(b => `
      <div class="item">
        <div class="row">
          <span class="row" style="flex-wrap:nowrap">${b.kind === 'color' && /^#[0-9a-f]{3,8}$/i.test(b.ref) ? `<span class="swatch" style="background:${b.ref}"></span>` : ''}
            <strong style="${b.kind === 'font' ? `font-family:'${safeFont(b.name)}',sans-serif` : ''}">${esc(b.name)}</strong></span>
          <span class="chip">${BRAND_KINDS[b.kind]}</span>
        </div>
        ${b.ref ? `<div class="links muted" style="overflow-wrap:anywhere">${okUrl(b.ref) ? linkOut(b.ref) : esc(b.ref)}</div>` : ''}
        ${b.note ? `<div class="muted">${esc(b.note)}</div>` : ''}
        <div class="row"><button class="btn sm" onclick="copyText(state.library.brand.find(x=>x.id==='${b.id}')?.ref||'')" ${b.ref ? '' : 'disabled'}>${icon('copy')} نسخ المرجع</button>${iconBtn(`delLib('brand','${b.id}')`, 'trash', 'حذف')}</div>
      </div>`).join('') || empty('لا توجد عناصر هوية')}
    <div class="card glass">
      <h3>عنصر هوية جديد</h3>
      <select class="field" id="brKind" aria-label="النوع">${Object.entries(BRAND_KINDS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
      <input class="field" id="brName" placeholder="الاسم (مثال: Cairo، شعار AK الذهبي)" />
      <input class="field" id="brRef" placeholder="مرجع: رابط، مسار ملف، أو كود لون #5aa9ff" />
      <input class="field" id="brNote" placeholder="ملاحظة (اختياري)" />
      <button class="btn primary wide" onclick="addBrand()">حفظ</button>
    </div>`;
}
function radarItem(r) {
  const originBadge = r.origin === 'ai' ? '<span class="badge ai">اقتراح AI</span>' : `<span class="badge">${ORIGINS[r.origin]}</span>`;
  const st = r.status === 'verified' ? '<span class="badge ok">موثّق</span>' : r.status === 'rejected' ? '<span class="badge bad">مرفوض</span>' : '<span class="badge warn">غير موثّق</span>';
  const canVerify = okUrl(r.url) && okDate(r.date);
  const linked = state.projects.find(p => p.trendId === r.id);
  return `<div class="item">
    <div class="row"><strong>${esc(r.title)}</strong><span class="kv">${originBadge}<span class="chip">${RADAR_KINDS[r.kind]}</span>${st}</span></div>
    ${r.note ? `<div class="muted" style="white-space:pre-line">${esc(r.note)}</div>` : ''}
    <div class="grid-form">
      <input class="field" id="ru_${r.id}" inputmode="url" value="${esc(r.url)}" placeholder="رابط المصدر https://..." aria-label="رابط المصدر" onchange="setRadarSource('${r.id}')" />
      <input class="field" id="rd_${r.id}" type="date" value="${r.date}" aria-label="تاريخ المصدر" onchange="setRadarSource('${r.id}')" />
    </div>
    ${r.url && okUrl(r.url) ? `<div class="links muted">${linkOut(r.url)}</div>` : ''}
    <div class="row">
      <div class="row">
        ${r.status !== 'verified' ? `<button class="btn sm" ${canVerify ? '' : 'disabled title="أضف رابطاً وتاريخاً أولاً"'} onclick="setRadarStatus('${r.id}','verified')">تحققت من المصدر ✓</button>` : `<button class="btn sm" onclick="setRadarStatus('${r.id}','unverified')">إلغاء التوثيق</button>`}
        ${r.status !== 'rejected' ? `<button class="btn sm" onclick="setRadarStatus('${r.id}','rejected')">رفض</button>` : ''}
        ${linked ? `<button class="btn sm" onclick="openProject('${linked.id}')">${linked.id}</button>` : `<button class="btn sm primary" onclick="radarToProject('${r.id}')">تحويل إلى فيديو</button>`}
      </div>
      ${iconBtn(`delRadar('${r.id}')`, 'trash', 'حذف')}
    </div>
  </div>`;
}
function radarPrompt() {
  return 'أنا صانع محتوى عربي (Reels/TikTok/YouTube). اقترح 10 أفكار فيديو حول [الموضوع]. لكل فكرة: عنوان قصير، لماذا قد تهم الجمهور، وإن وُجد مصدر حقيقي يمكن التحقق منه فاذكر رابطه وتاريخه. إذا لم يوجد مصدر فاكتب «بدون مصدر — اقتراح فقط». لا تخترع أرقاماً أو إحصائيات أو ترندات.';
}

/* ================= Actions ================= */
function newProject(fields) {
  state.seq++;
  const p = nProject({ ...fields, id: `AK-${String(state.seq).padStart(4, '0')}` });
  state.projects.unshift(p);
  state.activeProjectId = p.id;
  return p;
}
function createProject(title) {
  if (!title) return toast('اكتب عنوان الفيديو أولاً');
  const p = newProject({ title, status: 'فكرة' });
  save(); renderChrome(); openProject(p.id);
}
async function deleteProject(id) {
  const p = projById(id); if (!p) return;
  if (!(await confirmDelete(`${p.id} — ${p.title}`))) return;
  state.projects = state.projects.filter(x => x.id !== id);
  if (state.activeProjectId === id) state.activeProjectId = state.projects[0]?.id || '';
  save(); toast('تم حذف المشروع');
  if (state.section === 'workspace') go('projects'); else { renderChrome(); renderView(); }
}
function setProjField(id, f, v) { const p = projById(id); if (p) { p[f] = v; touch(p); save(); } }
function setPublishedUrl(el) {
  const v = el.value.trim();
  if (v && !okUrl(v)) { toast('الرابط يجب أن يبدأ بـ https://'); el.value = cur()?.publishedUrl || ''; return; }
  pf('publishedUrl', v);
}
function addIdea() {
  const title = val('ideaTitle');
  if (!title) return toast('اكتب عنوان الفكرة');
  const p = newProject({ title, tag: val('ideaTag'), idea: $('ideaText').value, status: 'فكرة' });
  save(); renderChrome(); renderView(); toast(`تم إنشاء ${p.id}`);
}
function promote(id) {
  const p = projById(id); if (!p) return;
  p.status = 'سكربت'; touch(p); state.activeProjectId = id; save(); go('scripts');
}
function addHook() {
  const p = cur(), text = val('newHook'); if (!p || !text) return;
  p.hooks.push({ id: uid('h'), text }); touch(p); save(); renderView();
}
function useHook(hid) {
  const p = cur(), h = p?.hooks.find(x => x.id === hid); if (!h) return;
  p.script.hook = h.text; touch(p); save(); renderView(); toast('تم اعتماد الهوك');
}
async function delHook(hid) {
  const p = cur(), h = p?.hooks.find(x => x.id === hid); if (!h) return;
  if (!(await confirmDelete(h.text.slice(0, 60)))) return;
  p.hooks = p.hooks.filter(x => x.id !== hid); touch(p); save(); renderView();
}

/* Script + versions */
function scriptInput() {
  const p = cur(); if (!p) return;
  p.title = $('scTitle').value.trim() || p.title;
  p.script.hook = $('scHook').value;
  p.script.body = $('scBody').value;
  touch(p); save();
  const w = wordCount(p.script.hook + ' ' + p.script.body);
  $('wordInfo').textContent = `${w} كلمة • ${secondsFor(w)} ثانية • حفظ تلقائي`;
}
function snapshotVersion(p, label) {
  if (!p || !(p.script.hook.trim() || p.script.body.trim())) return false;
  const last = p.versions[p.versions.length - 1];
  if (last && last.hook === p.script.hook && last.body === p.script.body && last.title === p.title) return false;
  p.versions.push({ id: uid('v'), at: nowISO(), label, title: p.title, hook: p.script.hook, body: p.script.body });
  if (p.versions.length > 50) p.versions.splice(0, p.versions.length - 50);
  save();
  return true;
}
function autoVersion() {
  const p = cur(); if (!p) return;
  const last = p.versions[p.versions.length - 1];
  if (!last || Date.now() - new Date(last.at).getTime() > 3 * 60 * 1000) snapshotVersion(p, 'تلقائي');
}
function leaveScripts() { if (state.section === 'scripts') snapshotVersion(cur(), 'تلقائي'); }
function manualVersion() {
  const ok = snapshotVersion(cur(), 'يدوي');
  toast(ok ? 'تم حفظ نسخة' : 'لا تغيير منذ آخر نسخة');
  if (ok) renderView();
}
async function restoreVersion(vid) {
  const p = cur(), v = p?.versions.find(x => x.id === vid); if (!v) return;
  const ok = await ask({ title: 'استرجاع نسخة', msg: `استرجاع نسخة ${fmtStamp(v.at)}؟\nسيُحفظ النص الحالي كنسخة أولاً حتى لا يضيع.`, buttons: [{ label: 'استرجاع', value: true, kind: 'primary' }, { label: 'إلغاء', value: false }] });
  if (!ok) return;
  snapshotVersion(p, 'قبل الاسترجاع');
  p.script.hook = v.hook; p.script.body = v.body; if (v.title) p.title = v.title;
  touch(p); save(); renderView(); toast('تم الاسترجاع');
}
async function delVersion(vid) {
  const p = cur(), v = p?.versions.find(x => x.id === vid); if (!v) return;
  if (!(await confirmDelete(`نسخة ${fmtStamp(v.at)}`))) return;
  p.versions = p.versions.filter(x => x.id !== vid); save(); renderView();
}
function applyTemplate(tid, fromLib) {
  const p = cur(), t = state.library.templates.find(x => x.id === tid); if (!p || !t) return;
  if (t.kind === 'hook') p.hooks.push({ id: uid('h'), text: t.body });
  else if (t.kind === 'caption') p.resultNote = (p.resultNote ? p.resultNote + '\n\n' : '') + t.body;
  else p.script.body = p.script.body.trim() ? p.script.body + '\n\n' + t.body : t.body;
  touch(p); save();
  toast(t.kind === 'hook' ? `أُضيف كهوك في ${p.id}` : t.kind === 'caption' ? `أُضيف إلى ملاحظات ${p.id}` : `أُضيف إلى سكربت ${p.id}`);
  if (fromLib) renderView(); else renderView();
}

/* Links to library */
function linkSource(id) { const p = cur(); if (p && id && !p.sourceIds.includes(id)) { p.sourceIds.push(id); touch(p); save(); renderView(); toast(`رُبط بـ ${p.id}`); } }
function unlinkSource(id) { const p = cur(); if (p) { p.sourceIds = p.sourceIds.filter(x => x !== id); touch(p); save(); renderView(); } }
function linkPrompt(id) { togglePromptLink(id); }
function togglePromptLink(id) {
  const p = cur(); if (!p || !id) return;
  p.promptIds = p.promptIds.includes(id) ? p.promptIds.filter(x => x !== id) : [...p.promptIds, id];
  touch(p); save(); renderView();
}
function copyPrompt(id) { const p = state.library.prompts.find(x => x.id === id); if (p) copyText(p.text); }

/* Shots / assets / dates */
function addShot() { const p = cur(), t = val('shotText'); if (!p || !t) return; p.shots.push({ id: uid('sh'), text: t, done: false }); touch(p); save(); renderView(); $('shotText')?.focus(); }
function toggleShot(id) { const s = cur()?.shots.find(x => x.id === id); if (s) { s.done = !s.done; touch(cur()); save(); renderView(); } }
async function delShot(id) {
  const p = cur(), s = p?.shots.find(x => x.id === id); if (!s) return;
  if (!(await confirmDelete(s.text))) return;
  p.shots = p.shots.filter(x => x.id !== id); touch(p); save(); renderView();
}
function addAsset() {
  const p = cur(), label = val('asLabel'), ref = val('asRef'); if (!p || !(label || ref)) return;
  p.assets.push({ id: uid('as'), label: label || ref, ref }); touch(p); save(); renderView();
}
async function delAsset(id) {
  const p = cur(), a = p?.assets.find(x => x.id === id); if (!a) return;
  if (!(await confirmDelete(a.label))) return;
  p.assets = p.assets.filter(x => x.id !== id); touch(p); save(); renderView();
}
function calendarEvents() {
  return state.projects.flatMap(p => [
    p.shootDate && { p, date: p.shootDate, type: 'تصوير', field: 'shootDate' },
    p.publishDate && { p, date: p.publishDate, type: 'نشر', field: 'publishDate' }
  ].filter(Boolean)).sort((a, b) => a.date.localeCompare(b.date));
}
function addCal() {
  const p = projById($('calProj').value), f = $('calType').value, d = okDate($('calDate').value);
  if (!p || !d) return toast('اختر مشروعاً وتاريخاً');
  p[f] = d; touch(p); save(); renderView(); toast('تمت إضافة الموعد');
}
async function clearDate(id, f) {
  const p = projById(id); if (!p) return;
  if (!(await confirmDelete(`موعد ${f === 'shootDate' ? 'التصوير' : 'النشر'} لـ ${p.id}`))) return;
  p[f] = ''; touch(p); save(); renderView();
}

/* Library */
function addSource(from) {
  const pre = from === 'ws' ? 'wsSrc' : 'libSrc';
  const url = val(pre + 'Url'), title = val(pre + 'Title');
  if (!title && !url) return toast('اكتب عنوان المصدر أو رابطه');
  if (url && !okUrl(url)) return toast('الرابط يجب أن يبدأ بـ https://');
  const s = nSource({ id: uid('src'), title, url, date: val(pre + 'Date'), note: from === 'lib' ? $('libSrcNote').value : '', status: 'unverified' });
  state.library.sources.unshift(s);
  if (from === 'ws') { const p = cur(); p.sourceIds.push(s.id); touch(p); }
  save(); renderView(); toast('تم حفظ المصدر — غير موثّق حتى تتحقق منه');
}
function setSourceStatus(id, st) {
  const s = state.library.sources.find(x => x.id === id); if (!s) return;
  if (st === 'verified' && !(s.url && s.date)) return toast('يلزم رابط وتاريخ للتوثيق');
  s.status = st; save(); renderView();
}
function addPrompt() {
  const title = val('prTitle'), text = val('prText');
  if (!title || !text) return toast('اكتب اسم البرومت ونصه');
  state.library.prompts.unshift({ id: uid('p'), tool: $('prTool').value, title, text });
  save(); renderView(); toast('تم حفظ البرومت');
}
function addTemplate() {
  const title = val('tpTitle'), body = val('tpBody');
  if (!title || !body) return toast('اكتب اسم القالب ونصه');
  state.library.templates.unshift({ id: uid('t'), kind: $('tpKind').value, title, body });
  save(); renderView();
}
function addBrand() {
  const name = val('brName'); if (!name) return toast('اكتب الاسم');
  state.library.brand.push({ id: uid('b'), kind: $('brKind').value, name, ref: val('brRef'), note: val('brNote') });
  save(); renderView();
}
function addRule() {
  const text = val('ruleText'); if (!text) return;
  state.library.rules.push({ id: uid('r'), text, active: true }); save(); renderView();
}
function toggleRule(id) { const r = state.library.rules.find(x => x.id === id); if (r) { r.active = !r.active; save(); renderView(); } }
async function delLib(kind, id) {
  const item = state.library[kind].find(x => x.id === id); if (!item) return;
  const used = kind === 'sources' ? state.projects.filter(p => p.sourceIds.includes(id)).length : kind === 'prompts' ? state.projects.filter(p => p.promptIds.includes(id)).length : 0;
  const name = item.title || item.name || item.text || '';
  if (!(await confirmDelete(name.slice(0, 60) + (used ? ` (مرتبط بـ ${used} مشروع وسيُزال الربط)` : '')))) return;
  state.library[kind] = state.library[kind].filter(x => x.id !== id);
  for (const p of state.projects) { p.sourceIds = p.sourceIds.filter(x => x !== id); p.promptIds = p.promptIds.filter(x => x !== id); }
  save(); renderView();
}

/* Radar */
function addRadar() {
  const title = val('rdTitle'); if (!title) return toast('اكتب العنوان');
  const origin = $('rdOrigin').value;
  const url = origin === 'ai' ? '' : val('rdUrl');
  if (url && !okUrl(url)) return toast('الرابط يجب أن يبدأ بـ https://');
  if (origin === 'external' && !url) return toast('المصدر الخارجي يحتاج رابطاً');
  state.radar.unshift(nRadar({ id: uid('rd'), title, origin, kind: $('rdKind').value, url, date: url ? val('rdDate') : '', note: $('rdNote').value, status: 'unverified' }));
  save(); renderChrome(); renderView();
}
function setRadarSource(id) {
  const r = state.radar.find(x => x.id === id); if (!r) return;
  const url = $('ru_' + id).value.trim(), date = $('rd_' + id).value;
  if (url && !okUrl(url)) { toast('الرابط يجب أن يبدأ بـ https://'); $('ru_' + id).value = r.url; return; }
  r.url = url; r.date = okDate(date);
  if (r.status === 'verified' && !(r.url && r.date)) r.status = 'unverified';
  save(); renderView();
}
function setRadarStatus(id, st) {
  const r = state.radar.find(x => x.id === id); if (!r) return;
  if (st === 'verified' && !(okUrl(r.url) && okDate(r.date))) return toast('أضف رابط المصدر وتاريخه أولاً');
  r.status = st; save(); renderView();
}
function radarToProject(id) {
  const r = state.radar.find(x => x.id === id); if (!r) return;
  const p = newProject({ title: r.title, status: 'فكرة', idea: r.note, trendId: r.id });
  if (r.url) {
    const s = nSource({ id: uid('src'), title: r.title, url: r.url, date: r.date, status: r.status === 'verified' ? 'verified' : 'unverified', note: 'من رادار الترند' });
    state.library.sources.unshift(s); p.sourceIds.push(s.id);
  }
  save(); renderChrome(); openProject(p.id); toast(`تم إنشاء ${p.id}`);
}
async function delRadar(id) {
  const r = state.radar.find(x => x.id === id); if (!r) return;
  if (!(await confirmDelete(r.title))) return;
  state.radar = state.radar.filter(x => x.id !== id);
  for (const p of state.projects) if (p.trendId === id) p.trendId = '';
  save(); renderChrome(); renderView();
}

/* ================= Teleprompter ================= */
function fmtTime(s) { return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function setTeleFont(px) {
  state.tele.fontSize = px; save();
  const el = $('teleText'); if (el) el.style.fontSize = px + 'px';
  const v = $('fsV'); if (v) v.textContent = px;
}
function toggleMirror(on) { state.tele.mirror = on; save(); $('teleText')?.classList.toggle('mirror', on); }
function stopTele() { telePlaying = false; clearInterval(teleTimer); clearInterval(clockTimer); }
function resetTele() { stopTele(); teleSeconds = 0; renderView(); const b = $('teleBox'); if (b) b.scrollTop = 0; }
function toggleTele() {
  telePlaying = !telePlaying;
  clearInterval(teleTimer); clearInterval(clockTimer);
  const btn = $('teleToggle');
  if (btn) btn.innerHTML = telePlaying ? icon('pause') + ' إيقاف' : icon('play') + ' تشغيل';
  if (!telePlaying) return;
  teleTimer = setInterval(() => {
    const box = $('teleBox'); if (!box) return;
    box.scrollTop += state.tele.speed * 0.6;
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 1) toggleTele();
  }, 40);
  clockTimer = setInterval(() => { teleSeconds++; const el = $('teleTime'); if (el) el.textContent = fmtTime(teleSeconds); }, 1000);
}

/* ================= Global search ================= */
function searchIndex() {
  const out = [];
  const L = state.library;
  for (const p of state.projects) {
    out.push({ t: 'مشروع', label: `${p.id} — ${p.title}`, text: [p.id, p.title, p.tag, p.idea, p.editNotes, p.resultNote].join(' '), act: () => openProject(p.id) });
    if (p.script.hook || p.script.body) out.push({ t: 'سكربت', label: `${p.id} — ${p.title}`, text: p.script.hook + ' ' + p.script.body, act: () => { state.activeProjectId = p.id; go('scripts'); } });
    for (const h of p.hooks) out.push({ t: 'هوك', label: h.text, text: h.text, act: () => openProject(p.id) });
    for (const s of p.shots) out.push({ t: 'لقطة', label: `${p.id}: ${s.text}`, text: s.text, act: () => { state.activeProjectId = p.id; go('shooting'); } });
    for (const a of p.assets) out.push({ t: 'أصل', label: `${p.id}: ${a.label}`, text: a.label + ' ' + a.ref, act: () => openProject(p.id) });
  }
  const lib = tab => () => { state.libTab = tab; go('library'); };
  for (const s of L.sources) out.push({ t: 'مصدر', label: s.title, text: s.title + ' ' + s.url + ' ' + s.note, act: lib('sources') });
  for (const x of L.templates) out.push({ t: 'قالب', label: x.title, text: x.title + ' ' + x.body, act: lib('templates') });
  for (const x of L.prompts) out.push({ t: `نسخ برومت ${x.tool}`, label: x.title, text: x.title + ' ' + x.text + ' ' + x.tool, act: () => { copyPrompt(x.id); closeQuickSheet(); } });
  for (const x of L.brand) out.push({ t: 'هوية', label: x.name, text: x.name + ' ' + x.ref + ' ' + x.note, act: lib('brand') });
  for (const x of L.rules) out.push({ t: 'قاعدة', label: x.text, text: x.text, act: () => go('rules') });
  for (const r of state.radar) out.push({ t: 'رادار', label: r.title, text: r.title + ' ' + r.note + ' ' + r.url, act: () => go('radar') });
  return out;
}
function openQuickSheet() {
  $('quickSheet').classList.add('open');
  const q = $('quickSearch'); q.value = '';
  renderQuickResults();
  setTimeout(() => q.focus(), 50);
}
function closeQuickSheet() { $('quickSheet').classList.remove('open'); }
function renderQuickResults() {
  const q = ($('quickSearch').value || '').trim().toLowerCase();
  const all = searchIndex();
  const rows = q ? all.filter(r => (r.label + ' ' + r.text).toLowerCase().includes(q)).slice(0, 25)
    : all.filter(r => r.t === 'مشروع' || r.t.startsWith('نسخ برومت')).slice(0, 12);
  const box = $('quickResults');
  box.innerHTML = '';
  for (const r of rows) {
    const b = document.createElement('button');
    b.className = 'btn quick-row';
    const chip = document.createElement('span'); chip.className = 'chip'; chip.textContent = r.t;
    const lab = document.createElement('span'); lab.textContent = r.label.length > 90 ? r.label.slice(0, 90) + '…' : r.label;
    lab.style.cssText = 'text-align:start;font-weight:600';
    b.append(chip, lab);
    b.onclick = () => { closeQuickSheet(); r.act(); };
    box.appendChild(b);
  }
  if (!rows.length) box.innerHTML = empty('لا توجد نتائج');
}

/* ================= Backup: export / import ================= */
function exportJSON() { return JSON.stringify({ ...state, exportedAt: nowISO(), app: 'AK Content Studio' }, null, 2); }
function exportData() {
  leaveScripts();
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportJSON()], { type: 'application/json' }));
    a.download = `ak-content-studio-${localDate()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    state.lastExport = nowISO(); save(); renderView();
    toast('تم تصدير ملف JSON');
  } catch { copyBackup(); }
}
function copyBackup() {
  try {
    navigator.clipboard.writeText(exportJSON()).then(() => { state.lastExport = nowISO(); save(); renderView(); toast('تم نسخ البيانات — الصقها في الجهاز الآخر'); })
      .catch(() => toast('تعذّر النسخ — استخدم «تصدير ملف JSON»'));
  } catch { toast('تعذّر النسخ — استخدم «تصدير ملف JSON»'); }
}
function importFile(ev) {
  const f = ev.target.files?.[0];
  ev.target.value = '';
  if (!f) return;
  if (f.size > 15 * 1024 * 1024) return info('ملف كبير جداً', 'حجم الملف أكبر من 15MB.');
  f.text().then(handleImport);
}
function importPasted() { const t = val('importBox'); if (t) handleImport(t); }

const dupKey = {
  projects: p => [p.id, 't:' + p.title.trim().toLowerCase()],
  sources: s => [s.id, 'u:' + (s.url || s.title).trim().toLowerCase()],
  templates: t => [t.id, 'b:' + t.title.trim().toLowerCase() + '|' + t.body.trim()],
  prompts: p => [p.id, 'x:' + p.text.trim()],
  brand: b => [b.id, 'n:' + b.kind + '|' + b.name.trim().toLowerCase()],
  rules: r => [r.id, 'r:' + r.text.trim()],
  radar: r => [r.id, 'r:' + r.title.trim().toLowerCase() + '|' + r.url]
};
function findMatch(list, item, keyFn) {
  const keys = keyFn(item);
  return list.find(x => keyFn(x).some(k => keys.includes(k)));
}
async function handleImport(text) {
  let obj;
  try { obj = JSON.parse(text); } catch { return info('ملف غير صالح', 'النص ليس بصيغة JSON صحيحة. لم يتغير شيء.'); }
  const errs = validateImport(obj);
  if (errs.length) return info('فشل التحقق من الملف', errs.join('\n') + '\n\nلم يتغير شيء.');
  const inc = normalize(obj.version === 2 ? obj : migrateV1(obj));
  const libKinds = ['sources', 'templates', 'prompts', 'brand', 'rules'];
  const count = (cur, list, k) => list.filter(x => findMatch(cur, x, dupKey[k])).length;
  const dP = count(state.projects, inc.projects, 'projects');
  const dL = libKinds.reduce((n, k) => n + count(state.library[k], inc.library[k], k), 0);
  const dR = count(state.radar, inc.radar, 'radar');
  const totalL = libKinds.reduce((n, k) => n + inc.library[k].length, 0);
  const choice = await ask({
    title: 'استيراد البيانات',
    msg: `الملف صالح.\n• المشاريع: ${inc.projects.length} (مكرر: ${dP})\n• عناصر المكتبة: ${totalL} (مكرر: ${dL})\n• الرادار: ${inc.radar.length} (مكرر: ${dR})\n\nالمكرر = نفس الرقم/المعرّف أو نفس العنوان/النص.`,
    buttons: [
      { label: 'دمج وتخطّي المكرر', value: 'merge', kind: 'primary' },
      { label: 'استبدال كل البيانات الحالية', value: 'replace', kind: 'danger' },
      { label: 'إلغاء', value: null }
    ]
  });
  if (!choice) return;
  try { localStorage.setItem(STORAGE_KEY + '_before_import', JSON.stringify(state)); } catch {}
  if (choice === 'replace') {
    const sure = await ask({ title: 'استبدال كل البيانات؟', msg: 'ستُحذف بياناتك الحالية على هذا الجهاز وتحل محلها بيانات الملف.\n(تُحفظ نسخة واحدة من البيانات الحالية داخلياً قبل الاستبدال.)', buttons: [{ label: 'استبدال', value: true, kind: 'danger' }, { label: 'إلغاء', value: false }] });
    if (!sure) return;
    const keep = { section: 'dashboard', theme: state.theme };
    state = normalize({ ...inc, ...keep });
    save(true); applyTheme(); renderChrome(); renderView();
    return toast('تم استبدال البيانات');
  }
  // merge
  const idMap = {};
  let added = 0;
  for (const k of libKinds) {
    for (const item of inc.library[k]) {
      const m = findMatch(state.library[k], item, dupKey[k]);
      if (m) { idMap[item.id] = m.id; continue; }
      if (state.library[k].some(x => x.id === item.id)) { const nid = uid(k.slice(0, 2)); idMap[item.id] = nid; item.id = nid; }
      state.library[k].push(item); added++;
    }
  }
  for (const r of inc.radar) {
    const m = findMatch(state.radar, r, dupKey.radar);
    if (m) { idMap[r.id] = m.id; continue; }
    state.radar.push(r); added++;
  }
  const remap = id => idMap[id] || id;
  let addedP = 0;
  for (const p of inc.projects) {
    if (findMatch(state.projects, p, dupKey.projects)) continue;
    p.sourceIds = p.sourceIds.map(remap); p.promptIds = p.promptIds.map(remap); p.trendId = p.trendId ? remap(p.trendId) : '';
    state.projects.push(p); addedP++;
  }
  assignProjectIds(state);
  save(true); renderChrome(); renderView();
  info('تم الدمج', `أُضيف ${addedP} مشروع و${added} عنصر مكتبة/رادار.\nتم تخطي المكرر.`);
}

/* ================= Boot ================= */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeQuickSheet(); closeMore(); if ($('dialog').classList.contains('open')) closeDialog(null); }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openQuickSheet(); }
});
$('dialog').addEventListener('click', e => { if (e.target.id === 'dialog') closeDialog(null); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { leaveScripts(); save(true); } });
window.addEventListener('pagehide', () => { leaveScripts(); save(true); });
window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY && e.newValue) { try { state = normalize(JSON.parse(e.newValue)); renderChrome(); renderView(); } catch {} }
});

applyTheme();
renderChrome();
renderView();
save(true);

/* Keep typed text across a page reload in the Claude artifact viewer */
{
  const hot = self.claude?.hot;
  const fields = () => [...document.querySelectorAll('#view input[id]:not([type=file]):not([type=checkbox]):not([type=range]), #view textarea[id]')];
  hot?.snapshot?.(() => ({ f: Object.fromEntries(fields().map(e => [e.id, e.value])) }));
  hot?.ready?.(d => {
    for (const [k, v] of Object.entries(d?.f || {})) {
      const e = $(k);
      if (e && typeof v === 'string' && e.value !== v) e.value = v;
    }
  });
}

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  try { navigator.serviceWorker.register('service-worker.js').catch(() => {}); } catch {}
}
