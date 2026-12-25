import config from './config.js';
import seed from './seed.js';

const GOVS = ['بغداد','البصرة','نينوى','أربيل','السليمانية','دهوك','حلبجة','كركوك','صلاح الدين','ديالى','الأنبار','بابل','كربلاء','النجف','القادسية','واسط','ميسان','ذي قار','المثنى'];
const DEMO = !config.apiKey;
// صور قناني قسم 60 مل (أزرق، بنفسجي، أخضر)
const BOTTLES60 = [
  'data:image/jpeg;base64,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',
  'data:image/jpeg;base64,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',
  'data:image/jpeg;base64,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',
];
// لون ثابت لكل عطر، لا يتغير عند تعديل القائمة
const photo = p => p.img ? p.img : Number(section(p.s)?.size) === 60 ? BOTTLES60[[...p.id].reduce((t, c) => t + c.charCodeAt(0), 0) % BOTTLES60.length] : 'bottle.jpg';
const view = document.getElementById('view');

// ---------- تثبيت التطبيق ----------
let installPrompt = null, installHelp = false;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; });
window.addEventListener('appinstalled', () => { installPrompt = null; installHelp = false; toast('تم تثبيت التطبيق على هاتفك'); setTimeout(() => countInstall(true), 1500); });
const shareIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>';
function installBox() {
  if (installed()) return '';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const steps = ios
    ? ['افتح المتجر في متصفح <b>Safari</b>', 'اضغط زر المشاركة ' + shareIcon, 'اختر <b>«إضافة إلى الشاشة الرئيسية»</b>', 'اضغط <b>«إضافة»</b>']
    : ['افتح المتجر في متصفح <b>Chrome</b>', 'اضغط النقاط الثلاث <b style="font-size:22px">⋮</b>', 'اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>', 'اضغط <b>«تثبيت»</b>'];
  return `<button data-act="install">📲 ثبّت التطبيق على هاتفك</button>
    ${installHelp ? `<div class="panel">${steps.map((t, i) => `<div><b>${i + 1}.</b> ${t}</div>`).join('')}<p class="muted">إذا فتحت الرابط من داخل فيسبوك أو إنستغرام، انسخه وافتحه في المتصفح.</p></div>` : ''}`;
}
const banner = document.getElementById('banner');

const store = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

let catalog = null, user = null, fb = null;
// (الدوال المساعدة للبحث تأتي بعد تعريف nz)
let cart = store.get('cart') || {};
let favs = store.get('fav') || [];
const form = { name: '', phone: '', zone: '', gov: '', area: '', near: '', branch: '', ...store.get('me') };
if (form.address && !form.area) form.area = form.address;
form.phone = String(form.phone || '').replace(/^0+/, '');
const siteUrl = () => location.origin + location.pathname;
async function shareOut(title, text, url) {
  const full = url ? text + '\n' + url : text;
  try { if (navigator.share) { await navigator.share(url ? { title, text, url } : { title, text }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
  window.open('https://wa.me/?text=' + encodeURIComponent(full), '_blank', 'noopener');
}
// كود الإحالة: مشتق من رقم الهاتف مع رمز تحقق بسيط
const fnv = str => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
const refChk = body => (fnv('chk|' + body + '|ahm') % 36).toString(36).toUpperCase();
const refCode = d => { const body = fnv('AHMED|' + d).toString(36).toUpperCase().padStart(6, '0').slice(-4); return 'AH' + body + refChk(body); };
const refOk = c => /^AH[0-9A-Z]{5}$/.test(c) && refChk(c.slice(2, 6)) === c[6];
const refBox = phone => {
  const pct = Number(catalog.settings.refPct) || 0, d = normPhone(phone); if (!pct || !d) return '';
  const c = refCode(d);
  return `<div class="note">🎁 <b>كود الإحالة الخاص بك: <span dir="ltr">${c}</span></b><br>شاركه مع أصدقائك فيحصلون على خصم ${pct}% على طلبهم. وإذا اشتروا بكودك تواصل معنا لنكافئك.<br><button class="gold" data-act="shareRef" data-id="${c}">📤 شارك الكود</button></div>`;
};
const normPhone = raw => String(raw || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '').replace(/^964/, '').replace(/^0+/, '');
const ui = { noIng: false, adI: 0, favOnly: false, code: null, codeMsg: '', q: '', tier: '', limit: 18, error: '', done: null, aq: '', atier: '', alimit: 30, confirm: '', sending: false, oq: '', olimit: 30, edit: null };
const STATUS = { new: 'جديد', shipped: 'قيد التوصيل', delivered: 'تم التسليم', returned: 'مُرجَع', cancelled: 'ملغى' };
let orders = null, ordersError = false, stopOrders = null, month = null, recent = null, stopMonth = null;
const tracking = { n: store.get('lastOrder') || '', result: '' };

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const money = n => Number(n).toLocaleString('en-US') + ' د.ع';
const section = id => catalog.sections.find(s => s.id === id);
const product = id => catalog.products.find(p => p.id === id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clone = v => JSON.parse(JSON.stringify(v));
const options = (list, sel) => list.map(([v, t]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(t)}</option>`).join('');

function toast(text, bad) {
  const t = document.getElementById('toast');
  t.textContent = text; t.className = bad ? 'bad' : ''; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.hidden = true, 3500);
}

// ---------- البيانات ----------
async function start() {
  if (DEMO) {
    catalog = clone(seed);
    banner.textContent = 'وضع التجربة: لم تُربط قاعدة البيانات بعد، والتعديلات لا تُحفظ.';
    banner.hidden = false;
    return render();
  }
  try { const c = JSON.parse(localStorage.getItem('catCache') || 'null'); if (c && Array.isArray(c.products) && !/^#admin/.test(location.hash)) { catalog = c; render(); } } catch {}
  try {
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const [app, fs, au] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-firestore.js'), import(base + 'firebase-auth.js')]);
    const instance = app.initializeApp({ ...config, messagingSenderId: config.messagingSenderId || String(config.appId).split(':')[1] });
    const db = fs.getFirestore(instance);
    fb = { app: instance, fs, au, db, auth: au.getAuth(instance), ref: fs.doc(db, 'shop', 'catalog') };
    au.onAuthStateChanged(fb.auth, u => { user = u; paintAi(); codes = null; ideas = null; revs = null; blocked = null; instN = null; watchChats(); watchOrders(); watchMonth(); if (catalog && location.hash === '#admin') render(); });
    fs.onSnapshot(fb.ref, snap => {
      // قبل أول حفظ من الإدارة تُعرض القائمة الأصلية
      catalog = snap.exists() ? snap.data() : clone(seed);
      try { localStorage.setItem('catCache', JSON.stringify(catalog)); } catch {}
      // لا نعيد رسم الصفحة والزبون يكتب
      if (!document.activeElement?.matches('input,textarea,select')) render();
    }, fail);
  } catch (e) { fail(e); }
}

function fail(e) {
  console.error(e);
  view.innerHTML = `<div class="panel center"><p>تعذر تحميل العطور. تأكد من الإنترنت ثم أعد المحاولة.</p>
    <button class="primary" data-act="reload">إعادة المحاولة</button>
    <a class="btn green" href="https://wa.me/9647902798047">الفرع الأول (أحمد)</a> <a class="btn green" href="https://wa.me/9647808650755">الفرع الثاني (راجي)</a></div>`;
}

// كل تعديل من الإدارة يمر من هنا
async function save(change, message) {
  try {
    if (DEMO) { change(catalog); }
    else {
      await fb.fs.runTransaction(fb.db, async tx => {
        const snap = await tx.get(fb.ref);
        const next = snap.exists() ? snap.data() : clone(seed);
        change(next);
        const bytes = new Blob([JSON.stringify(next)]).size;
        if (bytes > 1040000) { const er = new Error('catalog too large: ' + bytes); er.code = 'too-large'; er.bytes = bytes; throw er; }
        tx.set(fb.ref, next);
      });
    }
    ui.confirm = '';
    render();
    toast(message + (DEMO ? ' (تجربة، لم يُحفظ)' : ''));
    return true;
  } catch (e) {
    console.error(e);
    const c = e?.code || '', m = String(e?.message || '');
    const why = c === 'too-large' || c === 'invalid-argument' || /exceeds|too large|size/i.test(m)
      ? '⚠️ حجم بيانات المتجر وصل الحد الأقصى' + (e.bytes ? ' (' + Math.round(e.bytes / 1024) + ' ك.ب من 1024)' : '') + '. اضغط «🗜️ ضغط صور العطور» في الإدارة، أو احذف بعض الصور أو العطور غير اللازمة.'
      : c === 'permission-denied' || c === 'unauthenticated' ? 'انتهت صلاحية الدخول أو الحساب ليس حساب الإدارة. اضغط «خروج» ثم سجّل الدخول من جديد.'
      : c === 'unavailable' || c === 'deadline-exceeded' || !navigator.onLine ? 'لا يوجد اتصال بالإنترنت، أعد المحاولة.'
      : 'لم يُحفظ التعديل' + (c ? ' (رمز: ' + c + ')' : '') + '. أرسل لي هذا الرمز.';
    toast(why, true);
    return false;
  }
}

// ---------- خلطتي الخاصة ----------
// سعر الخلطة حسب أغلى عطر فيها: سعر قسمه لكل 30 مل، ويتضاعف لحجم 60
const BLEND_MAX = 3;
const blend = { size: 30, ids: [], q: '', note: '', sec: 'all', limit: 15 };
const unit = p => { const s = section(p.s); return s.price * 30 / s.size; };
const usable = id => { const p = product(id); return p && !p.out && section(p.s) ? p : null; };
const blendPrice = (ids, size) => Math.max(0, ...ids.map(id => unit(product(id)))) * size / 30;
const tierName = p => unit(p) > 10000 ? 'VIP مميز' : unit(p) > 5000 ? 'VIP' : 'عادي';
function blendLine(key, qty) {
  try {
    const [size, ids, note] = JSON.parse(key.slice(2));
    if (!ids.every(usable)) return null;
    return { id: key, qty, name: 'خلطة خاصة: ' + ids.map(id => product(id).n).join(' + '), sec: size + ' مل' + (note ? '، ملاحظة: ' + note : ''), total: blendPrice(ids, size) * qty };
  } catch { return null; }
}
const unitKind = u => { const n = catalog.sections.filter(x => x.price * 30 / x.size === u).map(x => x.name).join(' '); return /سوبر/.test(n) ? 'super' : /vip/i.test(n) ? 'vip' : 'basic'; };
const unitTxt = u => (u % 1000 === 0 ? u / 1000 + ' آلاف' : money(u)) + (unitKind(u) === 'super' ? ' · VIP سوبر' : unitKind(u) === 'vip' ? ' · VIP' : '');
function blendResults() {
  const q = blend.q.trim().toLowerCase(), seen = new Set();
  const found = ordered(catalog.products).filter(p => usable(p.id) && !blend.ids.includes(p.id) && (blend.sec === 'all' || String(unit(p)) === blend.sec) && pmatch(p, q)).filter(p => { const k = nz(p.n) + '|' + unit(p); if (seen.has(k) || blend.ids.some(id => nz(product(id).n) === nz(p.n) && unit(product(id)) === unit(p))) return false; seen.add(k); return true; });
  const rows = found.slice(0, blend.limit).map(p => `<div class="brow k-${unitKind(unit(p))}"><div class="grow"><b>${esc(p.n)}</b><div class="muted">${unitTxt(unit(p))} · الخلطة ${money(blendPrice([...blend.ids, p.id], blend.size))}</div></div>
    <button class="primary" data-act="bpick" data-id="${esc(p.id)}">＋ أضف</button></div>`).join('');
  return `<div class="muted">${found.length} خيار متوفر</div>${rows || '<p class="muted">لا يوجد عطر بهذا الاسم.</p>'}
    ${found.length > blend.limit ? '<button data-act="bmore">عرض المزيد</button>' : ''}`;
}
function blendPage() {
  blend.ids = blend.ids.filter(usable);
  const size = z => `<button class="bsz ${blend.size === z ? 'on' : ''}" data-act="bsize" data-id="${z}" aria-pressed="${blend.size === z}"><b>${z} مل</b><span>${z === 30 ? 'حجم صغير' : 'ضعف الكمية'}</span></button>`;
  const picked = blend.ids.map(id => `<div class="bpk k-${unitKind(unit(product(id)))}"><span><b>${esc(product(id).n)}</b><small>${unitTxt(unit(product(id)))}</small></span><button type="button" data-act="bdrop" data-id="${esc(id)}" aria-label="إزالة">✕</button></div>`).join('');
  const us = [...new Set(catalog.sections.map(x => x.price * 30 / x.size))].sort((a, b) => a - b);
  const tiers = [{ id: 'all', t: 'الكل', k: '' }, ...us.map(u => ({ id: String(u), t: unitTxt(u), k: unitKind(u) }))].map(c => `<button type="button" class="bch ${c.k ? 'k-' + c.k : ''} ${blend.sec === c.id ? 'on' : ''}" data-act="bsec" data-id="${esc(c.id)}" aria-pressed="${blend.sec === c.id}">${esc(c.t)}</button>`).join('');
  return `<section class="panel bpage"><h1>✨ خلطتي الخاصة</h1>
    <p class="muted">اختر عطرين أو ثلاثة نخلطها لك. السعر حسب أغلى عطر في الخلطة.</p>
    <div class="bstep"><i>1</i> اختر الحجم</div><div class="bsizes">${size(30)}${size(60)}</div>
    <div class="bstep"><i>2</i> عطورك <small>(${blend.ids.length} من ${BLEND_MAX})</small></div>
    <div class="bpicked">${picked || '<p class="muted">لم تختر بعد، اختر من القائمة بالأسفل.</p>'}</div>
    ${blend.ids.length < BLEND_MAX ? `<div class="bchips">${tiers}</div>
    <input type="search" id="bq" aria-label="ابحث بالاسم" placeholder="🔍 ابحث باسم العطر…" value="${esc(blend.q)}"><div id="blist">${blendResults()}</div>` : '<p class="note">اخترت ثلاثة عطور. أزل واحداً إذا أردت تغييره.</p>'}
    <div class="bstep"><i>3</i> ملاحظة <small>(اختياري)</small></div>
    <input data-blend="note" maxlength="100" placeholder="مثلاً: أريد الرائحة ثقيلة" value="${esc(blend.note)}" aria-label="ملاحظة">
    <div class="total big"><span>سعر الخلطة</span><span>${blend.ids.length ? money(blendPrice(blend.ids, blend.size)) : '—'}</span></div>
    <button class="primary" data-act="badd">🛒 أضف الخلطة إلى السلة</button></section>`;
}

// ---------- السلة ----------
function lines() {
  return Object.entries(cart).map(([id, qty]) => {
    if (id.startsWith('b:')) return blendLine(id, qty);
    const p = product(id), s = p && section(p.s);
    return p && s && !p.out ? { id, qty, name: p.n, sec: s.name, total: s.price * qty } : null;
  }).filter(Boolean);
}
function totals() {
  const L = lines(), sub = L.reduce((t, l) => t + l.total, 0), units = L.reduce((t, l) => t + l.qty, 0);
  const st = catalog.settings, bn = Number(st.bundle?.n) || 0, bp = Number(st.bundle?.pct) || 0;
  const bdisc = bn > 1 && bp > 0 && units >= bn ? Math.round(sub * bp / 100 / 250) * 250 : 0;
  const cdisc = ui.code ? Math.round((sub - bdisc) * ui.code.pct / 100 / 250) * 250 : 0;
  const disc = bdisc + cdisc, after = sub - disc;
  const free = Number(st.freeFrom) > 0 && after >= Number(st.freeFrom);
  const inCity = form.zone === 'in' && !!sub && !free;
  const fee = !form.zone || !sub || free || form.zone === 'in' ? 0 : st.outsideFee;
  return { sub, disc, bdisc, cdisc, units, fee, free, inCity, all: after + fee };
}
function changeQty(id, d) {
  const pr = product(id);
  if (d > 0 && pr && pr.q != null && (cart[id] || 0) + d > pr.q) return toast('المتوفر من هذا العطر ' + pr.q + ' فقط.', true);
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  store.set('cartAt', Date.now());
  store.set('cart', cart);
  render();
}

// ---------- صفحة المتجر ----------
const NK = new WeakMap(), nkey = p => { let k = NK.get(p); if (k === undefined) { k = nz(p.n); NK.set(p, k); } return k; };
let GM = null, GMp = null, GMn = -1;
const groupOf = p => {
  if (GMp !== catalog.products || GMn !== catalog.products.length) { GMp = catalog.products; GMn = GMp.length; GM = new Map(); GMp.forEach(x => { if (!section(x.s)) return; const k = nkey(x); (GM.get(k) || GM.set(k, []).get(k)).push(x); }); }
  return [...(GM.get(nkey(p)) || [])].sort((a, b) => section(a.s).size - section(b.s).size || section(a.s).price - section(b.s).price);
};
const dedupe = list => { const seen = new Set(); return list.filter(p => { const k = nkey(p); if (seen.has(k)) return false; seen.add(k); return true; }); };
const card = p => { const g = groupOf(p); return g.length > 1 ? cardGroup(g) : cardOne(g[0] || p); };
function cardGroup(g) {
  const lead = g.find(x => favs.includes(x.id)) || g.find(x => x.img) || g[0], av = g.filter(x => !x.out), pr = (av.length ? av : g).map(x => section(x.s).price), lo = Math.min(...pr), hi = Math.max(...pr);
  const inCart = g.reduce((t, x) => t + (cart[x.id] || 0), 0), insp = g.find(x => x.insp), ing = g.find(x => x.ing);
  return `<article class="card"><button class="heart" data-act="fav" data-id="${esc(lead.id)}" aria-label="المفضلة" aria-pressed="${favs.includes(lead.id)}">${favs.includes(lead.id) ? '❤️' : '🤍'}</button><a href="#p/${esc(lead.id)}" style="display:block"><img src="${esc(photo(lead))}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='bottle.jpg'"></a><h3><a href="#p/${esc(lead.id)}" style="color:inherit;text-decoration:none">${g.some(x => x.hot) ? '⭐ ' : ''}${esc(lead.n)}</a></h3>${ing ? `<button class="link" data-act="ing" data-id="${esc(ing.id)}">🧪 مكونات العطر</button>` : ''}${insp ? `<div class="insp">مستوحى من ${esc(insp.insp)}</div>` : ''}
    <div class="muted">${g.length} خيارات للحجم والسعر</div><div><b>${lo === hi ? money(lo) : 'من ' + money(lo)}</b></div>${inCart ? `<div class="accent">🛒 ${inCart} في السلة</div>` : ''}
    ${av.length ? `<a class="btn primary" href="#p/${esc(lead.id)}">اختر الحجم والسعر</a>` : '<button class="primary" disabled>غير متوفر</button>'}</article>`;
}
const cardOne = p => {
  const s = section(p.s);
  return `<article class="card"><button class="heart" data-act="fav" data-id="${esc(p.id)}" aria-label="المفضلة" aria-pressed="${favs.includes(p.id)}">${favs.includes(p.id) ? '❤️' : '🤍'}</button><a href="#p/${esc(p.id)}" style="display:block"><img src="${esc(photo(p))}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='bottle.jpg'"></a><h3><a href="#p/${esc(p.id)}" style="color:inherit;text-decoration:none">${p.hot ? '⭐ ' : ''}${esc(p.n)}</a></h3>${p.ing ? `<button class="link" data-act="ing" data-id="${esc(p.id)}">🧪 مكونات العطر</button>` : ''}${p.insp ? `<div class="insp">مستوحى من ${esc(p.insp)}</div>` : ''}
    <div class="accent">${esc(s.name)}</div><div class="muted">${esc(s.size)} مل · <b>${money(s.price)}</b></div>${!p.out && p.q != null && p.q <= 3 ? `<div class="accent">بقي ${p.q} فقط</div>` : ''}
    ${cart[p.id] && !p.out ? `<div class="qtyrow"><button data-act="sub" data-id="${esc(p.id)}" aria-label="إلغاء إضافة واحدة">−</button><span><b>🛒 ${cart[p.id]}</b></span><button class="primary" data-act="add" data-id="${esc(p.id)}" aria-label="إضافة أخرى">+</button></div>`
      : `<button class="primary" data-act="add" data-id="${esc(p.id)}"${p.out ? ' disabled' : ''}>${p.out ? 'غير متوفر' : 'أضف إلى السلة'}</button>`}</article>`;
};
function shopList() {
  const q = ui.q.trim().toLowerCase();
  const all = dedupe(ordered(catalog.products).filter(p => (!ui.tier || (ui.tier === '__new' ? p.nw : ui.tier === '__hot' ? p.hot : p.s === ui.tier)) && (!ui.favOnly || favs.includes(p.id)) && pmatch(p, q) && section(p.s)));
  const hot = !ui.tier && !q && !ui.favOnly ? dedupe(catalog.products.filter(p => p.hot && !p.out && section(p.s))) : [];
  const nw = !ui.tier && !q && !ui.favOnly ? dedupe(catalog.products.filter(p => p.nw && !p.out && section(p.s))) : [];
  return `${nw.length ? `<div class="rowh"><h2>🆕 وصلت حديثاً</h2><button class="all" data-act="tier" data-id="__new">عرض الكل</button></div><div class="hscroll">${nw.map(card).join('')}</div>` : ''}${hot.length ? `<div class="rowh"><h2>⭐ الأكثر طلباً</h2><button class="all" data-act="tier" data-id="__hot">عرض الكل</button></div><div class="hscroll">${hot.map(card).join('')}</div>` : ''}${nw.length || hot.length ? '<h2>كل العطور</h2>' : ''}
    <div class="grid">${all.slice(0, ui.limit).map(card).join('')}</div>
    ${all.length ? '' : `<p class="muted center">${ui.favOnly ? 'لم تضف عطوراً للمفضلة بعد. اضغط 🤍 على أي عطر.' : 'لا يوجد عطر يطابق البحث.'}</p>`}
    ${all.length > ui.limit ? `<button class="more" data-act="more"><span class="more-ic" aria-hidden="true">✨</span><span>عرض المزيد من العطور</span><span class="more-n">${all.length - ui.limit}</span><span class="more-ar" aria-hidden="true">⌄</span></button>` : ''}`;
}
function tiersBar() {
  const st = catalog.settings, has = k => catalog.products.some(p => p[k] && section(p.s));
  const pill = (id, label, extra = '') => `<button class="${ui.tier === id ? 'primary' : ''}" data-act="tier" data-id="${id}" aria-pressed="${ui.tier === id}">${label}</button>`;
  const top = [pill('', 'الكل'), ...(has('nw') ? [pill('__new', '🆕 جديد الأسبوع')] : []), ...(has('hot') ? [pill('__hot', '⭐ الأكثر طلباً')] : []),
    `<button class="${ui.favOnly ? 'primary' : ''}" data-act="favOnly" aria-pressed="${ui.favOnly}">❤️ المفضلة${favs.length ? ' (' + favs.length + ')' : ''}</button>`,
    ...(ui.favOnly && favs.length ? ['<button class="gold" data-act="shareFav">📤 شارك مفضلتي</button>'] : [])].join('');
  return `<div class="pills">${top}</div>`;
}
function shopPage() {
  const st = catalog.settings;
  const has = k => catalog.products.some(p => p[k] && section(p.s));
  const chips = [{ id: '', name: 'الكل' }, ...(has('nw') ? [{ id: '__new', name: '🆕 جديد الأسبوع' }] : []), ...(has('hot') ? [{ id: '__hot', name: '⭐ الأكثر طلباً' }] : []), ...catalog.sections].map(s =>
    `<button class="${ui.tier === s.id ? 'primary' : ''}" data-act="tier" data-id="${esc(s.id)}" aria-pressed="${ui.tier === s.id}">${esc(s.name)}</button>`).join('');
  return `<div class="qrow"><div class="qwrap"><input type="search" id="q" aria-label="ابحث باسم العطر" placeholder="ابحث باسم عطرك هنا…" value="${esc(ui.q)}">${SR ? '<button type="button" class="mic" data-act="voice" aria-label="تحدّث للبحث">🎤</button>' : ''}</div><button type="button" class="qgo" data-act="goSearch" aria-label="بحث">🔍</button></div>
    <p class="muted center" id="vmsg" hidden></p>
    <div class="center"><h1>عطور مركزة تعبئة</h1><div class="accent">منذ 2003 · صلاح الدين، قضاء بلد</div>
    <div class="muted">عطور تعبئة مستوحاة من أشهر البراندات العالمية، وخدمة خلط عطور مخصصة إلك حتى تطلع بريحتك الخاصة</div>
    <div class="muted">التوصيل داخل بلد ${money(st.insideFee)}، وباقي المناطق والمحافظات ${money(st.outsideFee)} · الدفع عند الاستلام</div></div>
    ${(() => { const sn = seasonActive(), nt = st.notice || (sn ? '🎉 ' + sn.name + (sn.notice ? ' — ' + sn.notice : '') : ''); return nt ? `<div class="note" role="status">📢 ${esc(nt)}</div>` : ''; })()}
    ${(() => { const k = Object.keys(cart).length, at = Number(store.get('cartAt')) || 0; return k && at && Date.now() - at > 3600e3 ? `<div class="note" role="status">👋 أهلاً بعودتك! عطورك ما زالت في السلة بانتظارك. <button class="primary" data-act="goCart">أكمل طلبك</button></div>` : ''; })()}
    ${closedNote()}
    ${adsBanner()}
    ${(() => { const d = product(st.pick); return d && !d.out && section(d.s) ? `<h2>🌟 عطر اليوم</h2><div class="pick">${card(d)}</div>` : ''; })()}
    ${(() => { const lc = store.get('lastCart'); return lc && Object.keys(lc).length && !Object.keys(cart).length ? '<button class="gold" data-act="reorder">🔁 اطلب مثل المرة السابقة</button>' : ''; })()}
    <div class="row"><a class="btn gold grow" href="#blend">✨ اصنع خلطتك الخاصة</a><a class="btn grow" href="#track">تتبع طلبك</a></div>
    ${pushBox()}
    ${installBox()}
    <button data-act="share">📤 شارك المتجر مع أصدقائك</button>
    <div class="row">${waButtons('واتساب', chat)}</div>
    ${tiersBar()}
    <p class="muted center brandnote">ℹ️ جميع العطور مستوحاة من براندات عالمية، وليست البراند نفسه.</p>
    <div id="list">${shopList()}</div>
    <div class="row"><a class="btn grow" href="#chat">💬 خدمة العملاء (دردشة)</a><a class="btn grow" href="#help">🎬 فيديوهات تعليمية</a></div>
    <button class="gold" data-act="goBranches">📍 زيارة فروعنا</button>
    ${branchesPanel()}
    ${DEMO ? '' : `<form class="panel" id="idea"><h2>💡 اطرح فكرتك لتطوير المتجر</h2><div class="muted">فكرة أو اقتراح أو عطر تتمنى أن نوفره؟ نقرأ كل الأفكار.</div>
      <input name="name" maxlength="60" placeholder="اسمك (اختياري)" value="${esc(form.name || '')}">
      <textarea name="text" rows="3" maxlength="500" required placeholder="اكتب فكرتك هنا…"></textarea>
      <button class="primary">إرسال الفكرة</button></form>`}
    ${faqList(st).length ? `<h2>أسئلة شائعة</h2>${faqList(st).map(([q, a]) => `<details class="note"><summary><b>${esc(q)}</b></summary><p>${esc(a)}</p></details>`).join('')}` : ''}
    ${(st.reviews || []).length ? `<h2>قالوا عن عطورنا</h2>${st.reviews.map(r => `<blockquote class="note">${r.s ? '<div>' + '⭐'.repeat(Math.min(5, Number(r.s))) + '</div>' : ''}“${esc(r.t)}”<div class="accent">— ${esc(r.n)}</div></blockquote>`).join('')}` : ''}
    <p class="muted center privacy">🔒 نستخدم اسمك وهاتفك وعنوانك لتوصيل طلبك فقط، ولا نشاركها مع أحد.</p>`;
}

// ---------- السلة والطلب ----------
// رقما الواتساب للزبائن. الثاني يمكن تغييره أو تركه فارغاً من الإدارة
const second = () => catalog.settings.whatsapp2 ?? '9647902798047';
// الفرع الأول (أحمد) هو الرقم الثاني في الإعدادات، والفرع الثاني (راجي) هو الأساسي
const branches = () => [['الفرع الأول (أحمد)', second()], ['الفرع الثاني (راجي)', catalog.settings.whatsapp]].filter(b => b[1]);
const BR_MAP = ['https://maps.app.goo.gl/YEjNromZPDKzsogS8?g_st=ac', 'https://maps.app.goo.gl/cCQirsqwNQaFPn1a6?g_st=ac'];
const BR_ADDR = ['بلد - شارع بنت الحسن', 'مقابل أسواق العائلة السعيدة'];
const branchInfo = () => [['الفرع الأول (أحمد)', second(), 1], ['الفرع الثاني (راجي)', catalog.settings.whatsapp, 2]].filter(b => b[1]).map(([name, n, i]) => {
  const st = catalog.settings, addr = st['addr' + i] ?? BR_ADDR[i - 1], map = st['map' + i] ?? BR_MAP[i - 1];
  return { i, name, n, addr, url: map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('عطور أحمد المركزة ' + addr) };
});
const branchesPanel = () => `<div id="branches" class="panel"><h2>📍 زيارة فروعنا</h2>${branchInfo().map(b => `<div class="branch"><b>${esc(b.name)}</b>
  <div>${esc(b.addr)}</div><div class="muted" dir="ltr">${esc('0' + b.n.slice(3))}</div>
  <div class="row"><a class="btn gold grow" href="${esc(b.url)}" target="_blank" rel="noopener">🧭 الاتجاهات على الخريطة</a><a class="btn grow" href="tel:+${esc(b.n)}">📞 اتصال</a></div></div>`).join('')}</div>`;
const local = n => '0' + n.slice(3);
const waButtons = (label, link) => branches().map(([name, n]) => `<a class="btn green grow" href="${esc(link(n))}" target="_blank" rel="noopener"><span>${label} ${name}<br><span dir="ltr">${esc(local(n))}</span></span></a>`).join('');
const chat = n => 'https://wa.me/' + encodeURIComponent(n);

// ---------- أوقات الدوام ----------
// الحالة: open مفتوح دائماً، closed مغلق، auto حسب الساعات بتوقيت بغداد
const hours = () => ({ mode: catalog.settings.store || 'open', from: catalog.settings.from || '10:00', to: catalog.settings.to || '22:00' });
function isOpen() {
  const { mode, from, to } = hours();
  if (mode !== 'auto') return mode === 'open';
  const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Baghdad', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  return from <= to ? now >= from && now < to : now >= from || now < to;
}
const clock = t => { const [h, m] = t.split(':').map(Number); return (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' صباحاً' : h < 16 ? ' ظهراً' : ' مساءً'); };
const closedNote = () => isOpen() ? '' : `<div class="note" role="status"><b>المتجر مغلق الآن.</b> ${hours().mode === 'auto' ? 'نستقبل الطلبات من ' + clock(hours().from) + ' إلى ' + clock(hours().to) + '.' : 'سنعود لاستقبال الطلبات قريباً.'} يمكنك تصفح العطور.</div>`;
function hoursPanel() {
  const h = hours(), open = isOpen();
  const mode = (m, label) => `<button class="grow ${h.mode === m ? 'primary' : ''}" data-act="store" data-id="${m}" aria-pressed="${h.mode === m}">${label}</button>`;
  return `<form class="panel" id="hours"><h2>حالة المتجر: ${open ? '🟢 مفتوح' : '🔴 مغلق'}</h2>
    <div class="row">${mode('open', 'فتح')}${mode('closed', 'إغلاق')}${mode('auto', 'حسب الدوام')}</div>
    <div class="row"><label class="grow">يفتح<input type="time" name="from" required value="${esc(h.from)}"></label><label class="grow">يغلق<input type="time" name="to" required value="${esc(h.to)}"></label></div>
    <button>حفظ أوقات الدوام</button></form>`;
}
let wasOpen = true;
setInterval(() => { if (catalog && isOpen() !== wasOpen && !document.activeElement?.matches('input,textarea,select')) render(); }, 30000);

// ---------- موقع الزبون ----------
const mapLink = /https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.com|(www\.)?google\.(com|iq)\/maps)[^\s<"]*/;
const locUrl = () => (form.loc || '').match(mapLink)?.[0] || '';
const BALAD = [34.0167, 44.1467];
// داخل بلد: أجرة التوصيل لا تُجمع على المبلغ، بل يدفعها الزبون للمندوب عند الاستلام
const inCity = o => o.place === 'داخل بلد' && !Number(o.fee) && !o.free;
const brShort = name => (String(name).match(/\((.*?)\)/) || [, name])[1];
const brOf = o => (String(o.address || '').match(/🏬 الفرع: (.+)/) || [])[1] || '';
function ntfyOrder(o) {
  try {
    const st = catalog.settings, topic = String(st['ntfy' + o.branch] || '').replace(/[^\w-]/g, '').slice(0, 60);
    if (!topic || !o.n) return;
    const msg = '🔔 طلب جديد #' + o.n + ' · ' + money(o.all) + (inCity(o) ? ' (عدا التوصيل)' : '') + ' · ' + o.place + ' · ' + brShort((branchInfo().find(b => String(b.i) === String(o.branch)) || {}).name || '');
    fetch('https://ntfy.sh/', { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ topic, title: 'عطور أحمد المركزة', message: msg, priority: 4, tags: ['bell'] }) }).catch(() => {});
  } catch {}
}
const inFeeTxt = () => 'تُدفع للمندوب عند الاستلام (داخل بلد ' + money(catalog.settings.insideFee) + ' تقريباً)';
const cityKm = () => { const v = catalog.settings.cityKm; return v == null ? 5 : Math.max(0, Number(v) || 0); };
const locXY = () => { const m = (form.loc || '').match(/[?&]q=(-?[\d.]+),(-?[\d.]+)$/); return m ? [Number(m[1]), Number(m[2])] : null; };
const distKm = ([a, b]) => { const r = x => x * Math.PI / 180, dA = r(a - BALAD[0]), dB = r(b - BALAD[1]), h = Math.sin(dA / 2) ** 2 + Math.cos(r(BALAD[0])) * Math.cos(r(a)) * Math.sin(dB / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
// إن كان الموقع المحدد خارج حدود المدينة يُحوَّل الطلب تلقائياً إلى أجرة الأطراف
function zoneCheck() {
  const xy = locXY(), lim = cityKm();
  if (form.zone !== 'in' || !lim || !xy) return true;
  const d = distKm(xy);
  if (d <= lim) return true;
  form.zone = 'out'; ui.error = '📍 موقعك يبعد نحو ' + d.toFixed(1) + ' كم عن مركز بلد، وهو خارج حدود المدينة. صارت المنطقة «أطراف بلد والمحافظات» بأجرة ' + money(catalog.settings.outsideFee) + '.';
  return false;
}
function locationBox() {
  const coords = locUrl().match(/[?&]q=(-?[\d.]+),(-?[\d.]+)$/);
  return `<div><b>موقعك على خريطة Google (اختياري)</b>
    <div class="row"><button type="button" class="grow" data-act="locate">📍 حدد موقعي الحالي</button><a class="btn grow" href="https://www.google.com/maps" target="_blank" rel="noopener">افتح الخريطة</a></div></div>
    ${coords ? `<iframe title="موقعك على الخريطة" src="https://maps.google.com/maps?q=${coords[1]},${coords[2]}&z=16&output=embed" style="width:100%;height:220px;border:0;border-radius:10px" loading="lazy"></iframe>` : ''}
    <label>رابط الموقع (أو الصقه من خرائط Google)<input data-field="loc" dir="ltr" placeholder="https://maps.app.goo.gl/…" value="${esc(form.loc || '')}"></label>
    ${locUrl() ? '<div class="muted">✓ سيُرسل الموقع مع طلبك</div>' : ''}`;
}
const linked = text => esc(text).replace(/https:\/\/[^\s<&]+(&amp;[^\s<&]+)*/g, u => `<a href="${u}" target="_blank" rel="noopener">افتح الموقع على الخريطة</a>`);

function waLink(order, number) {
  // الطلب المسجَّل في النظام هو المعتمد: الرسالة قصيرة (رقم الطلب فقط)، فلا يفيد تعديلها
  if (order.n) return chat(number) + '?text=' + encodeURIComponent(['طلب رقم ' + order.n + ' - عطور أحمد المركزة', 'الاسم: ' + order.name, 'الهاتف: ' + order.phone,
    '', 'تفاصيل الطلب محفوظة في نظام المتجر. أرجو تأكيد الطلب وتوصيله.'].join('\n'));
  const msg = ['طلب جديد' + (order.n ? ' رقم ' + order.n : '') + ' - عطور أحمد المركزة', 'الاسم: ' + order.name, 'الهاتف: ' + order.phone, 'المنطقة: ' + order.place, 'العنوان: ' + order.address, '',
    ...order.lines.map(l => `- ${l.name} (${l.sec}) × ${l.qty} = ${money(l.total)}`), '',
    'العطور: ' + money(order.sub), ...(order.disc ? ['خصم ' + order.code + ': -' + money(order.disc)] : []), 'التوصيل: ' + (inCity(order) ? inFeeTxt() : money(order.fee) + (order.free ? ' (مجاني)' : '')), (inCity(order) ? 'المجموع (عدا أجور التوصيل): ' : 'المجموع: ') + money(order.all)].join('\n');
  return chat(number) + '?text=' + encodeURIComponent(msg + '\n\n' + branches().map(([name, n]) => name + ': ' + local(n)).join('\n'));
}
function cartPage() {
  if (ui.done) {
    const o = ui.done;
    return `<div class="panel center"><h1>شكراً ${esc(o.name)}</h1>${o.n ? `<div class="total big" style="justify-content:center">رقم طلبك: ${o.n}</div>` : ''}<div>طلبك إلى ${esc(o.place)} بمبلغ ${money(o.all)}، والدفع عند الاستلام.</div>
      <div>${o.lines.map(l => `<div>- ${esc(l.name)} (${esc(l.sec)}) × ${l.qty} = ${money(l.total)}</div>`).join('')}${o.disc ? `<div>خصم ${esc(o.code)}: -${money(o.disc)}</div>` : ''}<div>التوصيل: ${o.free ? 'مجاني' : inCity(o) ? inFeeTxt() : money(o.fee)}</div></div>
      ${o.n ? (() => { const b = branchInfo().find(x => String(x.i) === String(o.branch)) || branchInfo()[0]; return `<div class="note">✅ وصل طلبك إلى <b>${esc(b.name)}</b> وسنتواصل معك قريباً لتأكيده. لا تحتاج إلى فعل شيء آخر.</div>
      <a class="btn green" href="${esc(waLink(o, b.n))}" target="_blank" rel="noopener">📲 أرسل نسخة إلى واتساب (اختياري)</a>`; })() : `<div class="note">لم نستطع تسجيل طلبك في النظام. اختر <b>أحد الفرعين</b> أدناه وسيفتح واتساب، ثم اضغط <b>إرسال</b> هناك حتى نتواصل معك.</div>
      <p>أرسل طلبك إلى <b>أحد</b> الفرعين:</p><div class="row">${waButtons('إرسال إلى', n => waLink(o, n))}</div>`}
      ${o.n ? refBox(o.phone) : ''}
      <button data-act="finish">${o.n ? 'العودة للمتجر' : 'أرسلت الطلب، أفرغ السلة'}</button></div>`;
  }
  const t = totals(), st = catalog.settings;
  const rows = lines().map(l => `<div class="row line"><div class="grow"><b>${esc(l.name)}</b><div class="muted">${esc(l.sec)} · ${money(l.total)}</div></div>
    <button data-act="dec" data-id="${esc(l.id)}" aria-label="إنقاص الكمية">−</button><b>${l.qty}</b><button data-act="add" data-id="${esc(l.id)}" aria-label="زيادة الكمية">+</button></div>`).join('');
  const zone = (z, label) => `<button type="button" class="grow ${form.zone === z ? 'primary' : ''}" data-act="zone" data-id="${z}" aria-pressed="${form.zone === z}">${label}</button>`;
  return `<div class="cols"><section class="panel"><h1>سلتك</h1>${rows || '<p class="muted">السلة فارغة.</p>'}
    <div class="total"><span>مجموع العطور</span><span>${money(t.sub)}</span></div>
    ${t.bdisc ? `<div class="total"><span>🎁 عرض ${Number(st.bundle.n)} عطور (${Number(st.bundle.pct)}%)</span><span>-${money(t.bdisc)}</span></div>` : ''}
    ${t.cdisc ? `<div class="total"><span>خصم ${esc(ui.code.code)} (${ui.code.pct}%)</span><span>-${money(t.cdisc)}</span></div>` : ''}
    ${Number(st.bundle?.n) > 1 && Number(st.bundle?.pct) > 0 && t.sub && t.units < Number(st.bundle.n) ? `<div class="note">🎁 أضف ${Number(st.bundle.n) - t.units} عطراً آخر لتحصل على خصم ${Number(st.bundle.pct)}% على الطلب كله</div>` : ''}
    <div class="total"><span>أجور التوصيل</span><span>${t.free ? 'مجاني 🎉' : t.inCity ? 'تُدفع للمندوب عند الاستلام (داخل بلد ' + money(st.insideFee) + ' تقريباً)' : form.zone ? money(t.fee) : 'حسب المنطقة'}</span></div>
    ${Number(st.freeFrom) > 0 && !t.free && t.sub ? `<div class="note">🚚 أضف ${money(Number(st.freeFrom) - (t.sub - t.disc))} ليصير التوصيل مجاني<div style="height:8px;border-radius:6px;background:#0002;overflow:hidden;margin-top:6px"><i style="display:block;height:100%;width:${Math.max(4, Math.min(100, Math.round((t.sub - t.disc) * 100 / Number(st.freeFrom))))}%;background:#96691F"></i></div></div>` : ''}
    <div class="row"><input class="grow" id="code" dir="ltr" placeholder="كود الخصم" autocomplete="off" value="${esc(ui.code?.code || ui.codeInput || '')}"><button data-act="applyCode">${ui.code ? 'إلغاء الكود' : 'تطبيق'}</button></div>
    ${ui.codeMsg ? `<div class="muted" role="status">${esc(ui.codeMsg)}</div>` : ''}
    <div class="total big"><span>${t.inCity ? 'المجموع (عدا أجور التوصيل)' : 'المجموع الكلي'}</span><span>${money(t.all)}</span></div></section>
    <section class="panel"><h2>معلومات التوصيل</h2>
    <label>الاسم الكامل<input data-field="name" value="${esc(form.name)}" autocomplete="name"></label>
    <label>رقم الهاتف<div class="phone" dir="ltr"><span>🇮🇶 +964</span><input data-field="phone" type="tel" inputmode="numeric" placeholder="7XXXXXXXXX" maxlength="14" value="${esc(form.phone)}" autocomplete="tel-national"></div></label>
    <div class="muted">اكتب رقمك بدون الصفر، مثال: 7701234567</div>
    <div><b>منطقة التوصيل</b><div class="row">${zone('in', 'داخل بلد')}${zone('out', `أطراف بلد والمحافظات (${money(st.outsideFee)})`)}</div>${form.zone === 'in' ? `<div class="note">🚚 أجور التوصيل داخل بلد (${money(st.insideFee)} تقريباً) تُدفع للمندوب عند الاستلام ولا تدخل في مجموع الطلب. للمساعدة اضغط «حدد موقعي» بالأسفل.</div>` : ''}</div>
    <label>المحافظة<select data-field="gov">${options([['', 'اختر المحافظة'], ...GOVS.map(g => [g, g])], form.gov)}</select></label>
    <label>المنطقة والحي<input data-field="area" maxlength="150" placeholder="مثال: حي الجمهورية" value="${esc(form.area)}"></label>
    <label>أقرب نقطة دالة<input data-field="near" maxlength="120" placeholder="مثال: قرب جامع الرحمن / مقابل صيدلية…" value="${esc(form.near)}"></label>
    ${locationBox()}
    ${(() => { const B = branchInfo(); if (B.length === 1) form.branch = String(B[0].i); return B.length > 1 ? `<div><b>اختر الفرع الذي سيجهّز طلبك</b><div class="row">${B.map(b => `<button type="button" class="grow bsel ${String(form.branch) === String(b.i) ? 'primary' : ''}" data-act="branchPick" data-id="${b.i}" aria-pressed="${String(form.branch) === String(b.i)}"><b>${esc(b.name)}</b><small>${esc(b.addr || '')}</small></button>`).join('')}</div></div>` : ''; })()}
    ${ui.error ? `<div class="error" role="alert">${esc(ui.error)}</div>` : ''}
    ${store.get('me') ? '<button data-act="forget">امسح معلوماتي المحفوظة</button>' : '<p class="muted">نحفظ معلوماتك على هاتفك فقط لتسهيل طلبك القادم.</p>'}
    ${closedNote()}
    <p class="muted center privacy">ℹ️ جميع العطور مستوحاة من براندات عالمية، وليست البراند نفسه.</p>
    <p class="muted center privacy">🔒 نستخدم اسمك وهاتفك وعنوانك لتوصيل طلبك فقط، ولا نشاركها مع أحد.</p>
    <button class="primary" data-act="order"${ui.sending || !isOpen() ? ' disabled' : ''}>${ui.sending ? 'جارٍ الإرسال…' : 'تأكيد الطلب'}</button></section></div>`;
}
async function order() {
  if (ui.sending) return;
  if (!isOpen()) return render();
  const t = totals();
  const digits = normPhone(form.phone), phone = '0' + digits;
  ui.error = !t.sub ? 'السلة فارغة.' : !form.name.trim() ? 'اكتب اسمك.' : !/^7\d{9}$/.test(digits) ? 'اكتب رقم الهاتف بعد +964 (10 أرقام تبدأ بـ 7، بدون صفر).'
    : !form.zone ? 'اختر منطقة التوصيل.' : !form.gov ? 'اختر المحافظة.' : !form.area.trim() ? 'اكتب المنطقة والحي.' : !form.near.trim() ? 'اكتب أقرب نقطة دالة.' : !form.branch ? 'اختر الفرع الذي سيجهّز طلبك.'
    : form.loc?.trim() && !locUrl() ? 'رابط الموقع ليس من خرائط Google. صححه أو امسحه.' : '';
  if (!ui.error && !zoneCheck()) return render();
  if (ui.error) return render();
  store.set('me', { ...form, phone });
  store.set('lastCart', { ...cart });
  const done = { name: form.name.trim(), phone, place: form.zone === 'in' ? 'داخل بلد' : 'محافظة ' + form.gov, address: (form.gov + ' - ' + form.area.trim().slice(0, 150) + '\nأقرب نقطة دالة: ' + form.near.trim().slice(0, 120)) + (locUrl() ? '\n📍 ' + locUrl() : '') + (locXY() ? '\n📏 يبعد ' + distKm(locXY()).toFixed(1) + ' كم عن مركز بلد' : '') + '\n🏬 الفرع: ' + brShort((branchInfo().find(b => String(b.i) === String(form.branch)) || {}).name || ''), branch: form.branch, lines: lines(), ...t, code: [ui.code?.code, t.bdisc ? 'عرض الباقة' : ''].filter(Boolean).join(' + ') };
  if (!DEMO) {
    ui.sending = true; render();
    try { done.n = await recordOrder(done); store.set('lastOrder', done.n); if (ui.code?.ref) store.set('refUsed', 1); ntfyOrder(done); tracking.n = done.n; tracking.result = ''; cart = {}; store.set('cart', cart); ui.code = null; ui.codeMsg = ''; }
    catch (e) {
      console.error(e); // يبقى الطلب عبر واتساب ممكناً حتى لو تعذر تسجيله
      if (e?.code === 'permission-denied') { ui.sending = false; ui.error = 'تعذّر قبول طلبك حالياً. يرجى التواصل مع المتجر.'; return render(); }
    }
    ui.sending = false;
  }
  ui.done = done;
  render();
}

// ---------- الطلبات ----------
// يأخذ رقماً متسلسلاً ويحفظ الطلب في عملية واحدة
function recordOrder(o) {
  const counter = fb.fs.doc(fb.db, 'shop', 'counter');
  const items = o.lines.map(l => ({ id: l.id, name: l.name, sec: l.sec, price: l.total / l.qty, qty: l.qty }));
  const write = fb.fs.runTransaction(fb.db, async tx => {
    const snap = await tx.get(counter);
    const n = snap.exists() ? snap.data().n + 1 : 1001;
    tx.set(counter, { n });
    tx.set(fb.fs.doc(fb.db, 'orders', String(n)), { n, name: o.name.slice(0, 100), phone: o.phone, place: o.place, address: o.address.slice(0, 500), items, fee: o.fee, ...(o.disc ? { disc: o.disc, code: o.code } : {}), status: 'new', at: fb.fs.serverTimestamp() });
    return n;
  });
  return Promise.race([write, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
}

function watchOrders() {
  if (stopOrders) stopOrders();
  stopOrders = null; orders = null; ordersError = false; ui.edit = null;
  if (!user) return;
  const q = fb.fs.query(fb.fs.collection(fb.db, 'orders'), fb.fs.orderBy('n', 'desc'), fb.fs.limit(ui.olimit));
  let ready = false;
  stopOrders = fb.fs.onSnapshot(q, snap => {
    orders = snap.docs.map(d => d.data());
    if (ready) snap.docChanges().filter(c => c.type === 'added').forEach(c => alertOrder(c.doc.data()));
    ready = true; paintOrders();
  },
    e => { console.error(e); ordersError = true; paintOrders(); });
}
// تنبيه صوتي عند وصول طلب جديد (يعمل ما دامت صفحة الإدارة مفتوحة)
let audio = null;
const unlockAudio = () => { try { audio ||= new AudioContext(); audio.resume(); } catch {} };
document.addEventListener('click', unlockAudio);
let alarmTimer = null, unseen = 0, wake = null, watching = false;
function bannerHtml() {
  return `${unseen ? `<div class="error" role="alert"><b>🔔 ${unseen} طلب جديد لم تراجعه</b><div><button class="primary" data-act="ack">✅ تم الاطلاع (إيقاف الصوت)</button></div></div>` : ''}
    <button type="button" data-act="watchMode" class="${watching ? 'primary' : ''}">👁️ وضع المراقبة ${watching ? 'يعمل ✓ (اضغط للإيقاف)' : '— يُبقي الشاشة مفتوحة وينبّه بصوت متكرر'}</button>${watching ? '<div class="muted">اترك هذه الصفحة مفتوحة على شاشة الهاتف ولا تُغلق المتصفح.</div>' : ''}`;
}
const paintBanner = () => { const e = document.getElementById('obanner'); if (e) e.innerHTML = bannerHtml(); };
function stopAlarm() { clearInterval(alarmTimer); alarmTimer = null; unseen = 0; document.title = 'عطور أحمد المركزة'; paintBanner(); }
async function wakeOn() { try { wake = await navigator.wakeLock?.request('screen'); } catch { wake = null; } }
document.addEventListener('visibilitychange', () => { if (watching && document.visibilityState === 'visible') wakeOn(); });
function sysNote(o) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    navigator.serviceWorker?.ready.then(r => r.showNotification('🔔 طلب جديد #' + o.n, { body: o.name + ' · ' + (o.place || ''), tag: 'order', renotify: true, requireInteraction: true, vibrate: [300, 150, 300], icon: 'icon-192.png', dir: 'rtl', lang: 'ar' }));
  } catch {}
}
function alertOrder(o) {
  unseen++;
  toast('🔔 طلب جديد رقم ' + o.n + ' من ' + o.name);
  document.title = '(' + unseen + ') 🔔 طلب جديد';
  chime(); sysNote(o); paintBanner();
  if (!alarmTimer) alarmTimer = setInterval(() => { if (unseen) chime(); else stopAlarm(); }, 6000);
}
function chime() {
  try { navigator.vibrate?.([300, 150, 300]); } catch {}
  try {
    if (!audio) return;
    [0, 0.25, 0.5].forEach(t => {
      const osc = audio.createOscillator(), g = audio.createGain();
      osc.frequency.value = t === 0.5 ? 1175 : 880; g.gain.value = 0.3;
      osc.connect(g); g.connect(audio.destination); osc.start(audio.currentTime + t); osc.stop(audio.currentTime + t + 0.18);
    });
  } catch {}
}
window.addEventListener('focus', () => { document.title = 'عطور أحمد المركزة'; });
function paintOrders() {
  const el = document.getElementById('olist');
  if (el && !el.contains(document.activeElement?.closest('input,textarea,select'))) el.innerHTML = orderList();
  const br = document.getElementById('obr'); if (br) br.innerHTML = obrChips();
}
const sum = o => o.items.reduce((t, i) => t + i.price * i.qty, 0) - (o.disc || 0);
const when = at => at?.toDate ? at.toDate().toLocaleString('ar-IQ-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }) : '';

// رسالة واتساب جاهزة للزبون حسب حالة الطلب
function notifyLink(o) {
  const phone = o.phone.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '').replace(/^0/, '964');
  const total = money(sum(o) + o.fee);
  const text = {
    new: 'استلمنا طلبك رقم ' + o.n + ' وهو قيد التجهيز.\n' + o.items.map(i => '- ' + i.name + ' (' + i.sec + ') × ' + i.qty).join('\n') + '\nالمبلغ مع التوصيل: ' + total,
    shipped: 'طلبك رقم ' + o.n + ' خرج للتوصيل.\nالمبلغ المطلوب عند الاستلام: ' + total,
    delivered: 'تم تسليم طلبك رقم ' + o.n + '. شكراً لثقتك، ونتمنى أن يعجبك العطر 🌸',
    returned: 'تم تسجيل طلبك رقم ' + o.n + ' كطلب مُرجَع. راسلنا إذا عندك أي ملاحظة.',
    cancelled: 'تم إلغاء طلبك رقم ' + o.n + '. نتشرف بخدمتك في أي وقت.'
  }[o.status];
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent('مرحباً ' + o.name + '، معك عطور أحمد المركزة.\n' + text);
}

function obrChips() {
  const B = branchInfo(), cur = ui.obranch || 'all', cnt = k => (orders || []).filter(o => o.status === 'new' && (k === 'all' || brShort((B.find(b => String(b.i) === k) || {}).name || '') === brOf(o))).length;
  return [['all', 'كل الفروع'], ...B.map(b => [String(b.i), brShort(b.name)])].map(([k, n]) => `<button type="button" data-act="obr" data-id="${k}" class="${cur === k ? 'primary' : ''}" aria-pressed="${cur === k}">${esc(n)}${cnt(k) ? ' 🔔' + cnt(k) : ''}</button>`).join('');
}
function orderList() {
  if (DEMO) return '<p class="muted">الطلبات تظهر بعد ربط قاعدة البيانات.</p>';
  if (ordersError) return '<p class="error">تعذر تحميل الطلبات. تأكد من نشر القواعد الجديدة في Firebase.</p>';
  if (!orders) return '<p class="muted">جارٍ تحميل الطلبات…</p>';
  const q = ui.oq.trim();
  const bsel = ui.obranch && ui.obranch !== 'all' ? brShort((branchInfo().find(b => String(b.i) === ui.obranch) || {}).name || '') : '';
  const list = orders.filter(o => (!bsel || brOf(o) === bsel) && (!q || String(o.n).includes(q) || o.phone.includes(q) || o.name.includes(q)));
  const cards = list.map(o => ui.edit?.n === o.n ? orderEditor() : `<div class="panel" data-order="${o.n}">
    <div class="row"><b class="grow">طلب رقم ${o.n}${brOf(o) ? ' · 🏬 ' + esc(brOf(o)) : ''}</b><span class="note">${STATUS[o.status] || ''}</span></div>
    <div class="muted">${esc(when(o.at))}</div>
    <div><b>${esc(o.name)}</b> · <a href="tel:${esc(o.phone)}" dir="ltr">${esc(o.phone)}</a><br>${esc(o.place)} · ${linked(o.address)}</div>
    <div>${o.items.map(i => `<div>- ${esc(i.name)} (${esc(i.sec)}) × ${i.qty} = ${money(i.price * i.qty)}</div>`).join('')}</div>
    <div class="total"><span>${o.disc ? `خصم ${esc(o.code)}: ${money(o.disc)} · ` : ''}التوصيل ${inCity(o) ? 'عند الاستلام' : money(o.fee)}</span><b>المجموع ${inCity(o) ? '(عدا التوصيل) ' : ''}${money(sum(o) + o.fee)}</b></div>
    ${branchInfo().length > 1 ? `<button data-act="moveBr" data-id="${o.n}">🔁 نقل إلى الفرع الآخر</button> ` : ''}<button data-act="printOrder" data-id="${o.n}">🖨️ طباعة الوصل</button> <button data-act="labelOrder" data-id="${o.n}">🏷️ ملصق شحن</button>
    <button class="danger" data-act="blockPhone" data-id="${o.n}">${ui.confirm === 'b' + o.n ? 'اضغط للتأكيد: حظر ' + esc(o.phone) : '🚫 حظر هذا الرقم'}</button>
    <a class="btn green" href="${esc(notifyLink(o))}" target="_blank" rel="noopener">أبلغ الزبون بالواتساب</a>
    <div class="row"><button class="primary" data-act="editOrder" data-id="${o.n}">تعديل</button>
      ${Object.keys(STATUS).filter(k => k !== o.status).map(k => `<button data-act="status" data-id="${o.n}:${k}">${{ new: 'إعادة إلى جديد', shipped: 'قيد التوصيل', delivered: 'تم التسليم', returned: 'إرجاع', cancelled: 'إلغاء' }[k]}</button>`).join('')}
      <button class="danger" data-act="delOrder" data-id="${o.n}">${ui.confirm === 'o' + o.n ? 'اضغط للتأكيد' : 'حذف'}</button></div></div>`).join('');
  return `${list.length ? cards : '<p class="muted">لا توجد طلبات.</p>'}${orders.length >= ui.olimit ? '<button data-act="omore">عرض طلبات أقدم</button>' : ''}`;
}
function orderEditor() {
  const e = ui.edit;
  const rows = e.items.map((i, x) => `<div class="row line"><div class="grow"><b>${esc(i.name)}</b><div class="muted">${esc(i.sec)} · ${money(i.price * i.qty)}</div></div>
    <button data-act="qty" data-id="${x}:-1" aria-label="إنقاص">−</button><b>${i.qty}</b><button data-act="qty" data-id="${x}:1" aria-label="زيادة">+</button></div>`).join('');
  const names = catalog.products.filter(p => !p.out && section(p.s)).map(p => `<option value="${esc(p.n + ' | ' + section(p.s).name)}">`).join('');
  return `<div class="panel" data-order="${e.n}"><b>تعديل الطلب رقم ${e.n}</b>
    <label>الاسم<input data-o="name" value="${esc(e.name)}"></label>
    <label>الهاتف<input data-o="phone" type="tel" dir="ltr" value="${esc(e.phone)}"></label>
    <label>المنطقة<input data-o="place" value="${esc(e.place)}"></label>
    <label>العنوان<textarea data-o="address" rows="2">${esc(e.address)}</textarea></label>
    <label>أجور التوصيل<input data-o="fee" type="number" min="0" value="${esc(e.fee)}"></label>
    ${rows}
    <label>إضافة عطر<input id="oadd" list="perfumes" placeholder="اكتب اسم العطر واختره"></label><datalist id="perfumes">${names}</datalist>
    <button data-act="addItem">أضف العطر للطلب</button>
    <div class="total big"><span>المجموع</span><span>${money(sum(e) + Number(e.fee))}</span></div>
    <div class="row"><button class="primary" data-act="saveOrder">حفظ التعديل</button><button data-act="closeOrder">تراجع</button></div></div>`;
}
const redrawOrders = () => { document.getElementById('olist').innerHTML = orderList(); const br = document.getElementById('obr'); if (br) br.innerHTML = obrChips(); };
async function updateOrder(n, data, message) {
  try {
    await fb.fs.updateDoc(fb.fs.doc(fb.db, 'orders', String(n)), data);
    toast(message);
    return true;
  } catch (e) {
    console.error(e);
    toast('لم يُحفظ. تأكد من الإنترنت.', true);
    return false;
  }
}

// ---------- تتبع الطلب ----------
const TRACK = { new: 'استلمنا طلبك وهو قيد التجهيز.', shipped: 'طلبك خرج للتوصيل.', delivered: 'تم تسليم طلبك. شكراً لك!', returned: 'الطلب مُرجَع.', cancelled: 'الطلب ملغى.', deleted: 'لا يوجد طلب بهذا الرقم.' };
function trackPage() {
  return `<section class="panel"><h1>تتبع طلبك</h1>
    <label>رقم الطلب<input id="tn" inputmode="numeric" dir="ltr" placeholder="مثلاً 1001" value="${esc(tracking.n)}"></label>
    <button class="primary" data-act="track">اعرض حالة الطلب</button>
    ${tracking.result ? `<div class="note" role="status">${esc(tracking.result)}</div>` : ''}
    ${tracking.rate && !store.get('rated' + tracking.rate) ? `<div class="panel"><b>⭐ قيّم تجربتك مع طلبك ${tracking.rate}</b>
      <div class="chips">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-act="rateStar" data-id="${i}" aria-pressed="${(tracking.stars || 5) === i}" style="font-size:22px">${i <= (tracking.stars || 5) ? '⭐' : '☆'}</button>`).join('')}</div>
      <label>اسمك<input id="rn" maxlength="60" value="${esc(tracking.rn ?? store.get('me')?.name ?? '')}"></label>
      <label>رأيك بجملة قصيرة<textarea id="rt" rows="2" maxlength="200">${esc(tracking.rt || '')}</textarea></label>
      <button class="primary" data-act="rateSend">إرسال التقييم</button></div>` : ''}
    ${(() => { const lc = store.get('lastCart'); return lc && Object.keys(lc).length ? '<button class="gold" data-act="reorder">🔁 اطلب نفس طلبي السابق</button>' : ''; })()}
    ${refBox(store.get('me')?.phone)}
    <div class="row">${waButtons('استفسر من', chat)}</div></section>`
}
async function track() {
  const n = Number(String(tracking.n).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const show = text => { tracking.result = text; render(); };
  if (!Number.isInteger(n) || n < 1001) return show('اكتب رقم الطلب كما ظهر لك، مثلاً 1001.');
  if (DEMO) return show('التتبع يعمل بعد ربط قاعدة البيانات.');
  try {
    const last = await fb.fs.getDoc(fb.fs.doc(fb.db, 'shop', 'counter'));
    if (!last.exists() || n > last.data().n) return show('لا يوجد طلب بهذا الرقم.');
    const st = await fb.fs.getDoc(fb.fs.doc(fb.db, 'status', String(n)));
    const stt = st.exists() ? st.data().status : 'new';
    tracking.rate = stt === 'delivered' ? n : null;
    show('طلب رقم ' + n + ': ' + TRACK[stt]);
  } catch (e) { console.error(e); show('تعذر معرفة الحالة الآن. حاول لاحقاً أو راسلنا على واتساب.'); }
}

// ---------- ملخص المبيعات ----------
// الملغى والمُرجَع لا يدخلان في المبيعات، وأجور التوصيل لا تُحسب
function summary() {
  if (!month) return '';
  const sold = month.filter(o => o.status !== 'cancelled' && o.status !== 'returned');
  const today = new Date().toDateString();
  const day = sold.filter(o => o.at?.toDate?.().toDateString() === today);
  const count = {};
  sold.forEach(o => o.items.forEach(i => { const name = String(i.id).startsWith('b:') ? 'خلطة خاصة' : i.name + ' (' + i.sec + ')'; count[name] = (count[name] || 0) + i.qty; }));
  const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const box = (label, list) => `<div class="total"><span>${label}: ${list.length} طلب</span><b>${money(list.reduce((t, o) => t + sum(o), 0))}</b></div>`;
  return box('اليوم', day) + box('هذا الشهر', sold) +
    `<div><b>الأكثر طلباً هذا الشهر</b>${top.map(([n, q], i) => `<div>${i + 1}. ${esc(n)} × ${q}</div>`).join('') || '<p class="muted">لا توجد مبيعات بعد.</p>'}</div><button data-act="autoHot">⭐ اجعل هذه العطور هي قسم «الأكثر طلباً» تلقائياً</button>`;
}
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function reportBody() {
  if (DEMO) return '<p class="muted">التقرير يعمل بعد ربط قاعدة البيانات.</p>';
  if (!recent) return '<p class="muted">جارٍ الحساب…</p>';
  const now = new Date(), ms = new Date(now.getFullYear(), now.getMonth(), 1), pm = new Date(now.getFullYear(), now.getMonth() - 1, 1), rp = ui.rp || '7';
  const from = rp === '7' ? new Date(now - 7 * 864e5) : rp === '30' ? new Date(now - 30 * 864e5) : rp === 'm' ? ms : pm, to = rp === 'pm' ? ms : new Date(8.64e15);
  const all = recent.filter(o => { const d = o.at?.toDate?.(); return d && d >= from && d < to; });
  const sold = all.filter(o => o.status !== 'cancelled' && o.status !== 'returned');
  if (!all.length) return '<p class="muted">لا توجد طلبات في هذه الفترة.</p>';
  const rev = sold.reduce((t, o) => t + sum(o), 0), fees = sold.reduce((t, o) => t + (Number(o.fee) || 0), 0);
  const day = Array(7).fill(0), band = { 'الصباح (5–12)': 0, 'الظهر والعصر (12–5)': 0, 'المساء (5–9)': 0, 'الليل (9–5)': 0 }, sec = {};
  sold.forEach(o => { const d = o.at.toDate(), h = d.getHours(); day[d.getDay()]++; band[h >= 5 && h < 12 ? 'الصباح (5–12)' : h >= 12 && h < 17 ? 'الظهر والعصر (12–5)' : h >= 17 && h < 21 ? 'المساء (5–9)' : 'الليل (9–5)']++; o.items.forEach(i => { const k = String(i.id).startsWith('b:') ? 'خلطة خاصة' : i.sec; sec[k] = (sec[k] || 0) + i.price * i.qty; }); });
  const bars = (pairs, fmt = v => v) => { const mx = Math.max(1, ...pairs.map(x => x[1])); return pairs.map(([k, v]) => `<div class="row" style="gap:8px;flex-wrap:nowrap;align-items:center"><span style="min-width:96px;font-size:14px">${esc(k)}</span><span class="grow" style="background:#0001;border-radius:6px;height:14px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(v * 100 / mx)}%;background:#96691F"></i></span><b style="min-width:76px;text-align:left;font-size:13px;white-space:nowrap">${fmt(v)}</b></div>`).join(''); };
  const bestDay = day.indexOf(Math.max(...day));
  return `<div class="total"><span>الطلبات المُباعة (من ${all.length})</span><b>${sold.length}</b></div>
    <div class="total"><span>قيمة العطور</span><b>${money(rev)}</b></div>
    <div class="total"><span>متوسط الطلب</span><b>${sold.length ? money(Math.round(rev / sold.length)) : '—'}</b></div>
    <div class="total"><span>أجور التوصيل المحصّلة</span><b>${money(fees)}</b></div>
    <div class="total"><span>ملغى / مُرجَع</span><b>${all.length - sold.length}</b></div>
    <b>المبيعات حسب القسم</b>${bars(Object.entries(sec).sort((a, b) => b[1] - a[1]).slice(0, 8), money)}
    <b>الطلبات حسب اليوم</b>${bars(DAYS.map((n, i) => [n, day[i]]))}
    <b>الطلبات حسب الوقت</b>${bars(Object.entries(band))}
    ${sold.length ? `<p class="muted">أنشط يوم: ${DAYS[bestDay]}.</p>` : ''}`;
}
function watchMonth() {
  if (stopMonth) stopMonth();
  stopMonth = null; month = null; recent = null;
  if (!user) return;
  const now = new Date();
  const ms = new Date(now.getFullYear(), now.getMonth(), 1);
  const q = fb.fs.query(fb.fs.collection(fb.db, 'orders'), fb.fs.where('at', '>=', new Date(now.getFullYear(), now.getMonth() - 1, 1)));
  stopMonth = fb.fs.onSnapshot(q, snap => {
    recent = snap.docs.map(d => d.data());
    month = recent.filter(o => { const d = o.at?.toDate?.(); return d && d >= ms; });
    const el = document.getElementById('sales');
    if (el) el.innerHTML = summary();
    const r = document.getElementById('report'); if (r) r.innerHTML = reportBody();
  }, e => console.error(e));
}

// ---------- الإشعارات ----------
// المفتاح العام (VAPID) من Firebase → Project settings → Cloud Messaging → Web Push certificates
const VAPID = 'BBarFwS9BNRmPOOWpEsygwGpEcW9x4ddQUwAdgzLklUto1sBXD5dNUV34oXjxIGJCp18oYd-lTq7oDRu6ZfNoCw';
const pushOk = () => 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window && !DEMO && VAPID;
const pushBox = () => pushOk() && Notification.permission === 'default'
  ? (installed() && !store.get('pushAsked')
    ? `<div class="panel center"><h2>🔔 الإشعارات</h2><p>هل تريد السماح لتطبيق <b>عطور أحمد المركزة</b> بإرسال إشعارات إليك بالعروض والأخبار الجديدة؟</p>
      <div class="row"><button class="primary grow" data-act="pushYes">نعم، اسمح</button><button class="grow" data-act="pushLater">لاحقاً</button></div></div>`
    : '<button data-act="pushYes">🔔 فعّل إشعارات العروض</button>')
  : '';
async function enablePush() {
  try {
    store.set('pushAsked', 1);
    if (await Notification.requestPermission() !== 'granted') return render();
    const mod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js');
    const reg = await navigator.serviceWorker.ready;
    const token = await mod.getToken(mod.getMessaging(fb.app), { vapidKey: VAPID, serviceWorkerRegistration: reg });
    toast(token ? 'تم تفعيل الإشعارات 🔔' : 'تعذر تفعيل الإشعارات.', !token);
    if (token) mod.onMessage(mod.getMessaging(fb.app), m => toast('🔔 ' + (m.notification?.title || '') + ' ' + (m.notification?.body || '')));
  } catch (e) { console.error(e); toast('تعذر تفعيل الإشعارات.', true); }
  render();
}

// ---------- الدردشة ----------
let cm = [], stopCm = null, cmFor = '';
const cid = () => { let c = store.get('cid'); if (!c || c.length < 20) { c = [...crypto.getRandomValues(new Uint8Array(24))].map(x => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join(''); store.set('cid', c); } return c; };
const hhmm = m => { const d = m.at?.toDate?.(); return d ? d.toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' }) : ''; };
const bubbles = (list, mine) => list.map(m => `<div class="bub ${m.f === mine ? 'me' : 'other'}"><div>${esc(m.t)}</div><small>${hhmm(m)}</small></div>`).join('') || '<p class="muted center">اكتب رسالتك وسنرد عليك بأقرب وقت.</p>';
const ingCache = {};
async function showIng(id) {
  const box = document.createElement('div'); box.className = 'ingbox'; box.setAttribute('role', 'dialog');
  box.innerHTML = '<div class="ingin"><button class="primary" aria-label="إغلاق">إغلاق ✕</button><div class="muted ingmsg">جارٍ التحميل…</div></div>';
  const close = () => { box.remove(); document.removeEventListener('keydown', esc2); };
  const esc2 = e => { if (e.key === 'Escape') close(); };
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('button')) close(); });
  document.addEventListener('keydown', esc2); document.body.appendChild(box);
  try {
    if (!ingCache[id]) { const d = await fb.fs.getDoc(fb.fs.doc(fb.db, 'notes', id)); ingCache[id] = d.exists() ? d.data().d : ''; }
    const inn = box.querySelector('.ingin'), msg = inn.querySelector('.ingmsg');
    if (ingCache[id]) { const im = new Image(); im.alt = 'مكونات العطر'; im.src = ingCache[id]; msg.replaceWith(im); } else msg.textContent = 'لا توجد صورة مكونات لهذا العطر.';
  } catch (e) { console.error(e); const m = box.querySelector('.ingmsg'); if (m) m.textContent = 'تعذر التحميل. حاول لاحقاً.'; }
}
// ---------- الإعلانات المتحركة ----------
const AD_COLORS = { gold: 'ذهبي', red: 'أحمر', purple: 'بنفسجي', green: 'أخضر', blue: 'أزرق', pink: 'وردي' };
const liveAds = () => (catalog.settings.ads || []).filter(a => a.on && a.t);
function adsBanner() {
  const list = liveAds(); if (!list.length) return '';
  if (ui.adI >= list.length) ui.adI = 0;
  return `<div class="ads" aria-roledescription="carousel" aria-label="عروض المتجر"><div class="ads-track" style="transform:translateX(${ui.adI * 100}%)">
    ${list.map((a, i) => `<div class="ad c-${esc(a.c || 'gold')}${a.img ? ' has-img' : ''}" ${a.to ? `data-act="adGo" data-id="${i}" role="button" tabindex="0"` : ''} ${a.img ? `style="background-image:linear-gradient(90deg,#000a,#0003),url('${esc(a.img)}')"` : ''}>
      <b>${esc(a.t)}</b>${a.s ? `<span>${esc(a.s)}</span>` : ''}</div>`).join('')}</div>
    ${list.length > 1 ? `<div class="ads-dots">${list.map((_, i) => `<button class="${i === ui.adI ? 'on' : ''}" data-act="adDot" data-id="${i}" aria-label="إعلان ${i + 1}"></button>`).join('')}</div>` : ''}</div>`;
}
function adShow(i) {
  const list = liveAds(); ui.adI = list.length ? ((i % list.length) + list.length) % list.length : 0;
  const tr = document.querySelector('.ads-track'); if (tr) tr.style.transform = `translateX(${ui.adI * 100}%)`;
  document.querySelectorAll('.ads-dots button').forEach((d, k) => d.classList.toggle('on', k === ui.adI));
}
setInterval(() => { if (document.hidden || Date.now() < (ui.adPause || 0) || !document.querySelector('.ads-track')) return; adShow(ui.adI + 1); }, 4000);
function adGo(a) {
  const to = a.to || '';
  if (to === 'wa') return window.open(chat(catalog.settings.whatsapp2 ?? second()), '_blank', 'noopener');
  if (to.startsWith('s:')) { ui.tier = to.slice(2); ui.q = ''; ui.limit = 18; render(); return document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' }); }
  if (to.startsWith('p:')) { const p = product(to.slice(2)); if (p) { ui.q = p.n; ui.tier = ''; render(); return document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' }); } return; }
  if (to.startsWith('https://')) window.open(to, '_blank', 'noopener');
}
function adsAdmin() {
  const list = catalog.settings.ads || [], secs = catalog.sections.map(x => ['s:' + x.id, 'قسم: ' + x.name]);
  const dest = [['', 'بدون وجهة'], ['wa', 'واتساب'], ...secs];
  const row = a => `<div class="panel" data-row="${esc(a.id)}">
    <input data-edit="t" maxlength="60" placeholder="عنوان الإعلان (مثال: خصم 10%)" value="${esc(a.t)}">
    <input data-edit="s" maxlength="90" placeholder="سطر صغير (اختياري)" value="${esc(a.s || '')}">
    <div class="row"><select class="grow" data-edit="c">${options(Object.entries(AD_COLORS), a.c || 'gold')}</select>
      <select class="grow" data-edit="to">${options(dest, a.to && !a.to.startsWith('https://') && !a.to.startsWith('p:') ? a.to : a.to ? 'x' : '')}${a.to?.startsWith('https://') || a.to?.startsWith('p:') ? `<option value="x" selected>${a.to.startsWith('p:') ? 'عطر محدد' : 'رابط'} (محفوظ)</option>` : ''}</select></div>
    <input data-edit="url" dir="ltr" placeholder="أو رابط https (اختياري، يتجاوز الوجهة)" value="${esc(a.to?.startsWith('https://') ? a.to : '')}">
    <div class="row"><label class="btn pic">📷 ${a.img ? 'تغيير الصورة' : 'صورة (اختياري)'}<input type="file" accept="image/*" hidden data-edit="adfile"></label>
      ${a.img ? '<button data-act="adNoPic">🗑️ حذف الصورة</button>' : ''}
      <label class="grow"><input type="checkbox" data-edit="on"${a.on ? ' checked' : ''}> مفعّل</label></div>
    <div class="row"><button class="primary grow" data-act="adSave">حفظ</button><button class="danger grow" data-act="adDel">حذف</button></div></div>`;
  return `<section class="panel"><h2>📢 الإعلانات المتحركة</h2><div class="muted">تتبدّل في أعلى المتجر كل 4 ثوانٍ (حتى 6 إعلانات، ويفضّل ألا تزيد الصور عن 3).</div>
    ${list.map(row).join('') || '<p class="muted">لا توجد إعلانات.</p>'}${list.length < 6 ? '<button class="primary" data-act="adAdd">+ إعلان جديد</button>' : ''}</section>`;
}
// ---------- مساعد الإدارة ----------
// ---------- بحث مرن (يتسامح مع اختلاف الإملاء والنطق) ----------
const SK_MAP = { ث: 'س', ص: 'س', ظ: 'ز', ذ: 'ز', ط: 'ت', ق: 'ك' };
const skel = s => nz(s).replace(/[اويءئؤ]/g, '').replace(/[ثصظذطق]/g, c => SK_MAP[c]).replace(/(.)\1+/g, '$1');
const pkeys = new WeakMap();
function pinfo(p) { let i = pkeys.get(p); if (!i) { const key = nz(p.n + ' ' + (p.insp || '')); const sk = skel(key); i = { key, sk, skn: sk.replace(/ /g, ''), words: key.split(' ').map(skel).filter(Boolean) }; pkeys.set(p, i); } return i; }
function lev(a, b) { const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; }
function pmatch(p, q) {
  const toks = nz(q).split(' ').filter(Boolean); if (!toks.length) return true;
  const info = pinfo(p);
  return toks.every(tk => [tk, tk.replace(/^ال(?=.{3,})/, '')].some(t2 => {
    if (info.key.includes(t2)) return true;
    const sk = skel(t2); if (sk.length < 2) return false;
    if (sk.length < 3) return info.words.includes(sk);
    if (info.sk.includes(sk) || info.skn.includes(sk)) return true;
    return sk.length >= 5 && info.words.some(w => Math.abs(w.length - sk.length) <= 1 && lev(w, sk) <= (sk.length >= 8 ? 2 : 1));
  }));
}
let themePrev = null;
const THEMES = [
  ['كريمي ذهبي', '#FBF6EE', '#FFFDF9', '#96691F', '#0C0A0B', '#2B1D12'],
  ['أسود وذهبي', '#14110F', '#1F1A15', '#B8862B', '#000000', '#F3E9D7'],
  ['أخضر زيتوني', '#F3F6EE', '#FFFFFF', '#3F5B45', '#1F2E22', '#1E2A20'],
  ['وردي ناعم', '#FFF3F6', '#FFFFFF', '#B03A63', '#3A1424', '#3A1F2A'],
  ['أزرق ملكي', '#EEF3FB', '#FFFFFF', '#1F4E9C', '#0E1B33', '#1A2538'],
  ['بنفسجي', '#F5F0FA', '#FFFFFF', '#6B3C85', '#24102F', '#2A1B33'],
  ['عنابي', '#FAF1F1', '#FFFFFF', '#7A1F3D', '#2A0A14', '#2F1A1E'],
  ['تركوازي', '#EEF8F7', '#FFFFFF', '#11807A', '#0B2B2A', '#17302F'],
  ['برتقالي دافئ', '#FFF5EB', '#FFFFFF', '#B8520F', '#2B1608', '#33200F'],
  ['رمادي أنيق', '#F3F4F6', '#FFFFFF', '#374151', '#111827', '#1F2937'],
  ['ليلي أزرق', '#0F172A', '#1E293B', '#0E7490', '#020617', '#E2E8F0'],
  ['الأزرق السماوي', '#D9ECFB', '#EEF7FF', '#2E1A2B', '#0C0A0B', '#241620'],
];
const THKEYS = ['bg', 'card', 'main', 'head', 'text'];
const themeOf = () => themePrev || catalog?.settings?.theme || {};
function applyTheme() {
  const sn = seasonActive(), sp = sn && THEMES[Number(sn.preset)], seasonT = sp ? { bg: sp[1], card: sp[2], main: sp[3], head: sp[4], text: sp[5] } : null;
  const t = themePrev || seasonT || catalog?.settings?.theme || {}, ok = v => /^#[0-9a-f]{6}$/i.test(v || '');
  let el = document.getElementById('thm');
  if (!el) { el = document.createElement('style'); el.id = 'thm'; document.head.appendChild(el); }
  const lum = h => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
  let css = '';
  if (ok(t.bg)) css += `body{background:${t.bg}!important}`;
  if (ok(t.card)) css += `.card,.panel{background:${t.card}!important}`;
  if (ok(t.main)) css += `.tcard.on{outline-color:${t.main}!important}.primary{background:${t.main}!important;border-color:${t.main}!important;color:#fff!important}`;
  if (ok(t.head)) css += `header{background:${t.head}!important}`;
  if (ok(t.text)) css += `body{color:${t.text}!important}`;
  if (ok(t.bg) && lum(t.bg) < 0.4) css += `.muted{color:#B9B0A4!important}.accent{color:#E3B04B!important}.line{border-color:#ffffff22!important}#bnav{background:${ok(t.card) ? t.card : '#1F1A15'}!important;border-color:#ffffff22!important}#bnav a{color:#CFC6B8!important}#bnav a.on{color:#fff!important}#aibox{background:#FFFDF9!important;color:#2B1D12!important}#aibox .muted{color:#6B5966!important}`;
  el.textContent = css;
  const m = document.querySelector('meta[name=theme-color]'); if (m && ok(t.head)) m.content = t.head;
}
function themeAdmin() {
  const t = { bg: '#FBF6EE', card: '#FFFDF9', main: '#96691F', head: '#0C0A0B', text: '#2B1D12', ...themeOf() };
  const lab = { bg: 'الخلفية', card: 'البطاقات', main: 'الأزرار', head: 'الشريط العلوي', text: 'النصوص' };
  return `<section class="panel"><h2>🎨 ألوان المتجر</h2>
    <p class="muted">اضغط على مظهر لتجربته فوراً، ثم اضغط «حفظ الألوان» ليراه الزبائن.</p>
    <div class="chips">${THEMES.map((x, i) => `<button type="button" data-act="thPick" data-id="${i}" style="min-height:64px;flex-direction:column;gap:4px;padding:6px 10px;background:${x[1]};border-color:${x[3]};color:${x[5]}"><span style="display:flex;gap:3px"><i style="width:18px;height:18px;border-radius:50%;background:${x[2]};display:block"></i><i style="width:18px;height:18px;border-radius:50%;background:${x[4]};display:block"></i><i style="width:18px;height:18px;border-radius:50%;background:${x[5]};display:block"></i></span><span style="font-size:13px">${x[0]}</span></button>`).join('')}</div>
    <h3 style="margin-top:12px">أو اختر ألوانك بنفسك</h3>
    <div class="chips">${THKEYS.map(k => `<label style="align-items:center;font-size:14px">${lab[k]}<input type="color" data-th="${k}" value="${t[k]}" style="width:64px;min-height:44px;padding:2px"></label>`).join('')}</div>
    <div class="chips" style="margin-top:10px"><button type="button" class="primary" data-act="thSave">💾 حفظ الألوان</button><button type="button" data-act="thReset">↩️ الألوان الأصلية</button></div></section>`;
}
const nz = t => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/(\d)[,،](?=\d)/g, '$1').replace(/[.,،؟?!:؛]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const AI_COLORS = [['ازرق فاتح', '#CFE8FF'], ['ازرق', '#BBDEFB'], ['سماوي', '#D0F4F8'], ['اخضر فاتح', '#DDF3E4'], ['اخضر', '#C8E6C9'], ['وردي', '#FCE4EC'], ['بنفسجي فاتح', '#EADCF4'], ['بنفسجي', '#D9C3EE'],
  ['اصفر فاتح', '#FFF6C9'], ['اصفر', '#FFF0A8'], ['ذهبي', '#F6E3B0'], ['برتقالي', '#FFE5CC'], ['احمر فاتح', '#FADBD8'], ['احمر', '#F5B7B1'], ['بيج', '#F3EBDD'], ['كريمي', '#FFF8E7'], ['رمادي', '#ECEFF1'], ['ابيض', '#FFFFFF']]
  .sort((a, b) => b[0].length - a[0].length);
const aiLog = Array.isArray(store.get('ailog')) ? store.get('ailog').slice(-50) : [];
const aiSave = () => store.set('ailog', aiLog.slice(-50));
const aiNum = t => { let m = t.match(/(\d+)\s*(?:الف|الاف)/); if (m) return Number(m[1]) * 1000; if (/الفين/.test(t)) return 2000; if (/(^| )الف( |$)/.test(t)) return 1000; m = t.match(/\d[\d,]*/); return m ? Number(m[0].replace(/,/g, '')) : null; };
const AI_HELP = 'يفهم صيغاً كثيرة وباللهجة العراقية أيضاً، ومنها أسئلة: «كم طلب جديد؟» · «كم مبيعات اليوم؟» · «شكد عطر غير متوفر؟» · «كم ثبّت التطبيق؟» · «ما أكثر عطر مبيعاً؟» · «شنو حالة المتجر؟» · «شكد التوصيل؟». وأوامر: «أضف عطر اسمه إلى قسم 30 مل 5 آلاف» · «أضف عطور إلى قسم 5 آلاف: فهرنهايت، سيجار» · «كرر عطور 30 مل في 60 مل» · «عدّل سعر عطر X إلى 10000» · «عدّل سعر قسم 5 آلاف إلى 6000» · «انقل عطر X إلى قسم VIP 30 مل 10 آلاف» · «خلي عطر X كمية 20» · «خلي كل عطور قسم 5 آلاف كمية 50» · «اظهر العطور التي بلا صورة مكونات». «احذف العطور المكررة» (يطلب تأكيداً) · «روح للصفحة الرئيسية» · «اجعل عطر X عطر اليوم» · «الدوام من 10 صباحاً إلى 11 مساءً» · «ما حالة الطلب 1005» · «اجعل الطلب 1005 مشحون» · «أضف كود خصم SAVE10 بنسبة 10» · «اعرض العطور غير المتوفرة». وأوامر أخرى: ' + 'أمثلة: «غيّر لون الخلفية إلى أخضر فاتح» · «لون البطاقات وردي» · «ارجع الألوان الأصلية» · «أغلق المتجر» / «افتح المتجر» · «أجور التوصيل داخل بلد 3000» · «أجور التوصيل للمحافظات 5000» · «توصيل مجاني من 50000» · «انشر إعلان: خصم 10%» · «احذف الإعلان» · «فعّل الإعلان 2» · «أوقف الإعلان 1» · «عطر X جديد الأسبوع» · «عطر X غير متوفر» · «عطر X من الأكثر طلباً» · «ابدأ أسبوعاً جديداً» · «حدّث الأكثر طلباً». · نسخ/نقل: «انسخ عطور قسم 30 مل 5 آلاف إلى قسم 60 مل 10 آلاف» · «انقل عطور قسم … إلى قسم …» · حذف: «احذف عطر ساوفاج» · «احذف كل عطور قسم …» · «احذف قسم …» · أقسام: «أضف قسم 30 مل 7 آلاف» · «غيّر اسم قسم … إلى …» · «ارفع أسعار قسم … 10%» · «اجعل كل عطور قسم … غير متوفرة» · تعديل: «غيّر اسم عطر س إلى ص» · «عطر س مستوحى من …» · بحث: «ابحث عن ساوفاج» · «كم عطر في قسم 30 مل 5 آلاف؟» (الأوامر الخطرة تطلب منك كتابة «نعم»)';
const AI_SYN = [
  ['الجديد|الجديده|جديده', 'جديد'], ['المكرر|المكرره|المكررات|مكرره|مكررات', 'مكرر'], ['المتوفره|المتوفر|متوفره', 'متوفر'], ['الناقصه|ناقصه', 'ناقص'], ['المنتهيه|منتهيه', 'منتهي'],
  ['زرقاء|زرقا', 'ازرق'], ['خضراء|خضرا', 'اخضر'], ['حمراء|حمرا', 'احمر'], ['صفراء|صفرا', 'اصفر'], ['بيضاء|بيضا', 'ابيض'],
  ['الفاتحه|فاتحه|الفاتح', 'فاتح'], ['سمائي|سمايي|لبني', 'ازرق فاتح'], ['زهري|روز', 'وردي'], ['تركوازي|تركواز|فيروزي', 'سماوي'],
  ['رصاصي|فضي', 'رمادي'], ['ليلكي|لافندر|موف', 'بنفسجي فاتح'], ['كريم', 'كريمي'], ['بيجي', 'بيج'], ['ثلجي|ناصع', 'ابيض'], ['ليموني', 'اصفر فاتح'],
  ['لو سمحت|من فضلك|رجاء|ممكن|تكدر|تقدر|يا مساعد|مساعد|الان|هسه|هسا|حالا|فورا|بسرعه|ابي|اريد|ابغي|حبيبي|عزيزي|شكرا', ''],
].map(([src, to]) => [new RegExp('(^| )(?:' + src + ')(?= |$)', 'g'), '$1' + to]);
const STORE_W = /(متجر|محل|دكان|موقع|تطبيق|مكتبه)/;
function aiPre(raw) { let t = nz(raw); for (const [re, to] of AI_SYN) t = t.replace(re, to); return t.replace(/\s+/g, ' ').trim(); }
function aiTop() {
  const count = {};
  (month || []).filter(o => o.status !== 'cancelled' && o.status !== 'returned').forEach(o => o.items.forEach(i => { const k = String(i.id).startsWith('b:') ? 'خلطة خاصة' : i.name; count[k] = (count[k] || 0) + i.qty; }));
  return Object.entries(count).sort((a, b) => b[1] - a[1]);
}
const AI_NW = { واحد: 1, واحده: 1, اثنين: 2, اثنان: 2, ثلاثه: 3, ثلاث: 3, اربعه: 4, اربع: 4, خمسه: 5, خمس: 5, سته: 6, ست: 6, سبعه: 7, سبع: 7, ثمانيه: 8, ثمان: 8, تسعه: 9, تسع: 9, عشره: 10, عشر: 10, عشرين: 20, ثلاثين: 30, اربعين: 40, خمسين: 50, ستين: 60, سبعين: 70, ثمانين: 80, تسعين: 90, مئه: 100, ميه: 100, مايه: 100, مئتين: 200, ميتين: 200 };
const AI_QSTOP = new Set('عطر عطور العطر خلي خليه اجعل اجعله ضع حدد عدل غير ثبت سوي وفر كميه عدد مخزون رصيد حبه حبات قطعه قطع مثلا ليكون وليكن يكون فقط الي الى في من قسم الكميه العدد بدون الغ شيل ازل مفتوح بلا'.split(' '));
function aiQty(tk) {
  const key = tk.findIndex(w => /^(كميه|الكميه|عدد|العدد|مخزون|رصيد)$/.test(w));
  const at = i => { const w = tk[i]; if (w == null) return null; if (/^\d+$/.test(w)) return { n: Number(w), i, len: 1 }; if (AI_NW[w] != null) { const nx = tk[i + 1]; if (nx && /^(الف|الاف|الفا)$/.test(nx)) return { n: AI_NW[w] * 1000, i, len: 2 }; return { n: AI_NW[w], i, len: 1 }; } return null; };
  let hit = null;
  if (key >= 0) for (let i = key + 1; i < Math.min(tk.length, key + 4) && !hit; i++) hit = at(i);
  if (!hit) for (let i = 0; i < tk.length && !hit; i++) if (/^(حبه|حبات|قطعه|قطع|وحده)$/.test(tk[i + 1] || '')) hit = at(i);
  if (!hit) for (let i = tk.length - 1; i >= 0 && !hit; i--) hit = at(i);
  if (!hit) return { n: null, skip: new Set() };
  const skip = new Set(); for (let k = 0; k < hit.len; k++) skip.add(hit.i + k);
  return { n: hit.n, skip };
}
function aiSection(text) {
  const t = nz(text), S = catalog.sections;
  const byName = S.filter(s => t.length > 2 && nz(s.name) === t); if (byName.length === 1) return { sec: byName[0] };
  const vip = /vip|في اي بي|فيب|مميز/.test(t); let size = null, price = null; const bare = [];
  for (const m of t.matchAll(/(\d+)\s*(مل|ml|الف|الاف|الفا|دينار)?/g)) {
    const v = Number(m[1]), u = m[2];
    if (u === 'مل' || u === 'ml') size = v; else if (u && /الف/.test(u)) price = v * 1000; else if (v >= 1000) price = v; else bare.push(v);
  }
  if (size == null && price != null) { const b = bare.find(v => v === 30 || v === 60); if (b) size = b; }
  else if (size == null && price == null && bare.length) { if (bare.length > 1 && (bare[0] === 30 || bare[0] === 60)) { size = bare[0]; price = bare[1] * 1000; } else if (bare[0] === 30 || bare[0] === 60) size = bare[0]; else price = bare[0] * 1000; }
  else if (size != null && price == null && bare.length) price = bare[0] * 1000;
  if (size == null && price == null && !vip) return { none: true };
  const hit = S.filter(s => (price == null || s.price === price) && (size == null || s.size === size) && (!vip || /vip/i.test(s.name)));
  if (hit.length === 1) return { sec: hit[0] };
  return hit.length ? { many: hit } : { none: true };
}
const aiSecMsg = (r, q) => (r.many ? 'وجدت أكثر من قسم: ' + r.many.map(s => s.name).join(' · ') + '. حدّد أكثر.' : q + ' الأقسام: ' + catalog.sections.map(s => s.name).join(' · '));
let aiPending = null;
function aiParse(raw) {
  const t = aiPre(raw), has = re => re.test(t), n = aiNum(t), P = catalog.products, st = catalog.settings;
  if (!t) return { msg: 'لم أسمع أمراً.' };
  if (aiPending) {
    const pend = aiPending; aiPending = null;
    if (/^(نعم|ايوه|ايه|اي|اكيد|تاكيد|اكد|نفذ|موافق|تمام|اوك|ok|احذف|احذفها|امسح)( |$)/.test(t)) return pend.go();
    if (/^(لا|الغ|الغاء|تراجع|لا تحذف|كلا)( |$)/.test(t)) return { msg: 'تم الإلغاء، لم يتغير شيء.' };
  }
  // ---------- التنقل ----------
  if (has(/(روح|اذهب|انتقل|خذني|وديني|ودني|رجعني|رجع|ارجع|افتح|اعرض|ورني|سير|توجه)/) && has(/(صفحه|الرئيسيه|رئيسيه|البدايه|الهوم|الاداره|لوحه|السله|التتبع|تتبع|الخلطه|فيديو|فيديوهات|الدردشه|خدمه العملاء|الفروع|للمتجر|الى المتجر|الي المتجر|الواجهه)/) && !has(/(الوان|لون|خلفيه)/)) {
    const to = has(/(الاداره|لوحه)/) ? ['#admin', 'لوحة الإدارة'] : has(/السله/) ? ['#cart', 'السلة'] : has(/تتبع/) ? ['#track', 'تتبع الطلب'] : has(/الخلطه/) ? ['#blend', 'الخلطة'] : has(/فيديو/) ? ['#help', 'الفيديوهات'] : has(/(الدردشه|خدمه العملاء)/) ? ['#chat', 'الدردشة'] : has(/الفروع/) ? ['#branches', 'الفروع'] : ['#', 'الصفحة الرئيسية'];
    return { msg: 'تم، ذهبت إلى ' + to[1], run: () => { aiOpen(false); if (to[0] === '#branches') { location.hash = '#'; setTimeout(() => document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' }), 300); } else { location.hash = to[0] === '#' ? '' : to[0]; if (to[0] === '#') render(); } scrollTo(0, 0); } };
  }
  if (has(/^(مرحبا|اهلا|هلا|السلام عليكم|سلام|صباح الخير|مساء الخير|هلو|شلونك|شخبارك)/)) return { msg: 'أهلاً بك! أنا مساعد الإدارة. اكتب «مساعدة» لأرى ما أستطيع فعله.' };
  if (has(/^(مشكور|يسلمو|تسلم|ممتاز|حلو|زين|اوكي|ok)$/)) return { msg: 'عفواً، في خدمتك 🌹' };
  if (has(/مساعده|اوامر|ماذا تستطيع|ايش تسوي|شنو تسوي|شنو تكدر|كيف استخدمك|ساعدني|تعليمات/)) return { msg: AI_HELP };
  // ---------- أوامر موسعة: نسخ/نقل بين الأقسام ----------
  {
    const t2 = aiPre(String(raw).replace(/(\d)[.,،](?=\d{3}(?!\d))/g, '$1')), tk = t2.split(' ');
    const vi = tk.findIndex(w => /^(انسخ|انسخه|انسخها|انسخهم|استنسخ|استنسخه|استنسخها|استنسخهم|نسخ|كرر|كرره|كررها|كرري|انقل|انقله|انقلها|انقلهم|نقل|حول|حوله|حولها)$/.test(w));
    if (vi >= 0 && /(عطر|عطور|قسم|اقسام)/.test(t2) && /(^| )(الي|الى|في|لقسم)( |$)/.test(t2)) {
      const move = /^(انقل|نقل|حول)/.test(tk[vi]), PREP = /^(الي|الى|في|لقسم)$/;
      const cleanS = s => s.replace(/(^| )(اي|كل|جميع|الكل|عطر|عطور|العطور|موجود|موجوده|الموجوده|الموجود|في|قسم|اقسام|الاقسام|التي|الذي|الي|الى|من|هذا|هذه)(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
      const cleanT = s => s.replace(/(^| )\d+ (الي|الى|حتي) (?=\d+ مل)/g, ' ').replace(/(^| )(قسم|اقسام|الي|الى|في|لقسم|د ع|دع|دينار|عراقي|عطور|العطور|عطر|كل|جميع)(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
      const before = tk.slice(0, vi).join(' '), after = tk.slice(vi + 1);
      let src, tgt;
      if (/\d|قسم|vip/.test(before)) { src = before; tgt = after.join(' '); }
      else { const pi = after.findIndex(w => PREP.test(w)); if (pi < 0) src = null; else { src = after.slice(0, pi).join(' '); tgt = after.slice(pi + 1).join(' '); } }
      if (src != null) {
        const rs = aiSection(cleanS(src));
        if (rs.sec || rs.many) {
          const A = (rs.sec ? [rs.sec] : rs.many).slice().sort((a, b) => a.price - b.price), rt = aiSection(cleanT(tgt || ''));
          if (!rt.sec && !rt.many) return { msg: aiSecMsg(rt, 'إلى أي قسم؟ مثال: انسخ عطور قسم 30 مل 5 آلاف إلى قسم 50 إلى 60 مل 10 آلاف.') };
          let pairs;
          if (rt.sec) pairs = A.filter(a => a.id !== rt.sec.id).map(a => [a, rt.sec]);
          else { const B = rt.many.slice().sort((a, b) => a.price - b.price); if (A.length !== B.length) return { msg: 'وجدت ' + A.length + ' أقسام مصدر و' + B.length + ' أقسام هدف (' + B.map(s => s.name).join(' · ') + '). حدّد القسم الهدف بالسعر، مثال: …إلى قسم 60 مل 10 آلاف.' }; pairs = A.map((a, i) => [a, B[i]]).filter(([a, b]) => a.id !== b.id); }
          if (!pairs.length) return { msg: 'القسم المصدر والهدف هما نفسه.' };
          const plan = [], adds = [], mv = [], rm = [], seen = {};
          pairs.forEach(([a, b]) => {
            const have = seen[b.id] ||= new Set(P.filter(p => p.s === b.id).map(p => nz(p.n))); let k = 0;
            P.filter(p => p.s === a.id).forEach(p => { const key = nz(p.n); if (have.has(key)) { if (move) rm.push(p.id); return; } have.add(key); k++; if (move) mv.push([p.id, b.id]); else adds.push({ n: p.n, s: b.id, insp: p.insp, out: p.out, img: p.img && String(p.img).length < 400 ? p.img : undefined }); });
            plan.push(a.name + ' ← ' + b.name + ': ' + k);
          });
          const cnt = move ? mv.length : adds.length;
          if (!cnt && !rm.length) return { msg: 'لا يوجد ما أنقله، العطور موجودة أصلاً في القسم الهدف أو القسم المصدر فارغ 👌' };
          aiPending = { go: () => ({ msg: move ? 'تم نقل ' + mv.length + ' عطر' + (rm.length ? ' وحذف ' + rm.length + ' مكرر' : '') : 'تم نسخ ' + adds.length + ' عطر', change: c => {
            if (move) { const M = new Map(mv), R = new Set(rm); c.products = c.products.filter(p => !R.has(p.id)); c.products.forEach(p => { if (M.has(p.id)) p.s = M.get(p.id); }); }
            else adds.forEach(a => { const o = { id: 'p' + uid(), n: a.n, s: a.s }; if (a.insp) o.insp = a.insp; if (a.out) o.out = a.out; if (a.img) o.img = a.img; c.products.push(o); }); } }) };
          return { msg: '⚠️ سأ' + (move ? 'نقل ' : 'نسخ ') + cnt + ' عطراً (دون المكرر): ' + plan.join(' · ') + '. للتأكيد اكتب «نعم».' };
        }
      }
    }
  }
  // ---------- أوامر موسعة: حذف/تسمية/أقسام/أسعار/بحث ----------
  {
    const stopP = new Set('عطر عطور العطر العطور قسم اقسام الاقسام اسم الي الى في من احذف امسح ازل شيل ابحث دور فتش عن يخص'.split(' '));
    const findP = txt => {
      const toks = nz(txt).split(' ').filter(w => w && !stopP.has(w));
      if (!toks.length) return { msg: 'ما اسم العطر؟' };
      let hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.every(w => nm.includes(w)); });
      const ex = hits.filter(p => nz(p.n) === toks.join(' ')); if (hits.length > 1 && ex.length) hits = ex;
      if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '».' };
      if (hits.length > 1 && !hits.every(p => nz(p.n) === nz(hits[0].n))) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 6).map(p => p.n).join(' · ') };
      return { hits };
    };
    const secOf = p => (section(p.s) || {}).name || '؟';
    const del = /^(احذف|امسح|ازل|شيل)( |$)/.test(t);
    // بحث
    if (has(/(^| )(ابحث|دور|فتش|بحث)( |$)/) && !has(/اعلان|كود/)) {
      const toks = t.split(' ').filter(w => w && !stopP.has(w) && !/^(ابحث|دور|فتش|بحث)$/.test(w));
      if (!toks.length) return { msg: 'عن ماذا أبحث؟ مثال: ابحث عن ساوفاج' };
      const hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.every(w => nm.includes(w)); });
      if (!hits.length) return { msg: 'لم أجد شيئاً باسم «' + toks.join(' ') + '».' };
      return { msg: 'وجدت ' + hits.length + ': ' + hits.slice(0, 10).map(p => p.n + ' (' + secOf(p) + (p.out ? '، غير متوفر' : '') + ')').join(' · ') + (hits.length > 10 ? ' …' : '') };
    }
    // كم عطر في قسم
    if (has(/^(كم|شكد|عدد)/) && has(/عطر|عطور/) && has(/(في|بقسم|قسم)/) && /\d|vip/.test(t)) {
      const r = aiSection(t.replace(/^.*?قسم/, ''));
      if (r.sec || r.many) { const L = r.sec ? [r.sec] : r.many; return { msg: L.map(s => s.name + ': ' + P.filter(p => p.s === s.id).length + ' عطر').join(' · ') }; }
    }
    // إضافة قسم
    if (has(/(اضف|ضيف|انشئ|سوي|اعمل|اضافه)/) && has(/(^| )قسم( |$)/) && !has(/عطر|عطور|اعلان/)) {
      const m = t.match(/(\d+)\s*مل/); if (!m) return { msg: 'اكتب الحجم والسعر، مثال: أضف قسم 30 مل 7 آلاف' };
      const size = Number(m[1]), price = aiNum(t.replace(m[0], ' ')), vip = /vip|فيب|مميز/.test(t);
      if (!price || price < 500) return { msg: 'ما سعر القسم؟ مثال: أضف قسم 30 مل 7 آلاف' };
      if (catalog.sections.some(s => s.size === size && s.price === price && /vip/i.test(s.name) === vip)) return { msg: 'يوجد قسم بنفس الحجم والسعر من قبل.' };
      const name = size + ' مل · ' + (price % 1000 === 0 ? price / 1000 + ' آلاف' : money(price)) + (vip ? ' · VIP' : ''), id = 's' + uid();
      return { msg: 'تمت إضافة قسم «' + name + '». الآن أضف إليه عطوراً أو انسخ إليه.', change: c => { c.sections.push({ id, name, price, size }); } };
    }
    // تسمية قسم
    if (has(/(غير|بدل|عدل|سمي|حدث)/) && has(/اسم/) && has(/(^| )قسم( |$)/) && !has(/عطر|عطور|متجر|تطبيق/)) {
      const m = String(raw).match(/قسم\s+(.+?)\s+(?:إلى|الى|الي|إلي|ليصير|ليكون)\s+(.+)$/);
      if (m) { const r = aiSection(m[1]), nm = m[2].replace(/\s+/g, ' ').trim().slice(0, 40); if (!r.sec) return { msg: aiSecMsg(r, 'أي قسم؟') }; const sid = r.sec.id; return { msg: 'تم تغيير اسم القسم «' + r.sec.name + '» إلى «' + nm + '»', change: c => { const s = c.sections.find(x => x.id === sid); if (s) s.name = nm; } }; }
    }
    // حذف قسم
    if (del && has(/(^| )قسم( |$)/) && !has(/عطر|عطور|اعلان/)) {
      const rest = t.replace(/^\S+\s+/, ''); let r = aiSection(rest); if (!r.sec) r = aiSection(rest.replace(/(^| )قسم(?= |$)/g, ' '));
      if (!r.sec) return { msg: aiSecMsg(r, 'أي قسم تريد حذفه؟') };
      const sid = r.sec.id, k = P.filter(p => p.s === sid).length;
      aiPending = { go: () => ({ msg: 'تم حذف قسم «' + r.sec.name + '»' + (k ? ' وعطوره (' + k + ')' : ''), change: c => { c.sections = c.sections.filter(s => s.id !== sid); c.products = c.products.filter(p => p.s !== sid); } }) };
      return { msg: '⚠️ سأحذف قسم «' + r.sec.name + '»' + (k ? ' مع ' + k + ' عطر فيه' : ' (فارغ)') + '. للتأكيد اكتب «نعم».' };
    }
    // تغيير الأسعار بنسبة
    if (has(/(ارفع|رفع|زود|زيد|انقص|نزل|خفض|قلل|خصم)/) && has(/(اسعار|الاسعار|سعر)/) && /%|مئه|مايه|المية/.test(t) && !has(/توصيل|عطر |كود/)) {
      const m = t.match(/(\d+(?:\.\d+)?)\s*(?:%|بالمئه|بالمايه|بالمية|في المئه)/); if (!m) return { msg: 'ما النسبة؟ مثال: ارفع أسعار قسم 30 مل 10%' };
      const pc = Number(m[1]), down = has(/(انقص|نزل|خفض|قلل|خصم)/), all = has(/(كل|جميع|الكل) ?(ال)?(اقسام|اسعار)|الاقسام كلها|كل شي/) || !/\d|vip/.test(t.replace(m[0], ''));
      let L; if (all) L = catalog.sections; else { const r = aiSection(t.replace(m[0], ' ').replace(/^.*?قسم/, '')); if (!(r.sec || r.many)) return { msg: aiSecMsg(r, 'أي قسم؟') }; L = r.sec ? [r.sec] : r.many; }
      if (!L.length || pc <= 0 || pc > 90) return { msg: 'نسبة غير صالحة.' };
      const nw = new Map(L.map(s => [s.id, Math.max(250, Math.round(s.price * (down ? 1 - pc / 100 : 1 + pc / 100) / 250) * 250)]));
      aiPending = { go: () => ({ msg: 'تم ' + (down ? 'خفض' : 'رفع') + ' أسعار ' + L.length + ' قسم بنسبة ' + pc + '%', change: c => { c.sections.forEach(s => { if (nw.has(s.id)) s.price = nw.get(s.id); }); } }) };
      return { msg: '⚠️ سأ' + (down ? 'خفض' : 'رفع') + ' أسعار ' + L.length + ' قسم ' + pc + '%: ' + L.slice(0, 8).map(s => money(s.price) + '←' + money(nw.get(s.id))).join(' · ') + (L.length > 8 ? ' …' : '') + '. أسماء الأقسام لا تتغير. للتأكيد اكتب «نعم».' };
    }
    // توفر كل عطور قسم
    if (has(/(كل|جميع)/) && has(/(^| )قسم( |$)/) && has(/عطور/) && !has(/كميه|عدد/) && (has(/غير متوفر|ناقص|خلص|نفذ|نفد|ماكو/) || has(/(^| )(متوفر|متوفره|وفر|رجع)( |$)/)) && !del) {
      const out = has(/غير متوفر|ناقص|خلص|نفذ|نفد|ماكو/), r = aiSection(t.replace(/^.*?قسم/, ''));
      if (!(r.sec || r.many)) return { msg: aiSecMsg(r, 'أي قسم؟') };
      const L = r.sec ? [r.sec] : r.many, ids = new Set(L.map(s => s.id)), k = P.filter(p => ids.has(p.s)).length;
      aiPending = { go: () => ({ msg: 'تم: ' + k + ' عطر ← ' + (out ? 'غير متوفر' : 'متوفر'), change: c => { c.products.filter(p => ids.has(p.s)).forEach(p => { if (out) p.out = true; else delete p.out; }); } }) };
      return { msg: '⚠️ سأجعل ' + k + ' عطر في ' + L.map(s => s.name).join(' + ') + ' «' + (out ? 'غير متوفرة' : 'متوفرة') + '». للتأكيد اكتب «نعم».' };
    }
    // حذف عطور
    if (del && has(/عطر|عطور/) && !has(/مكرر|مكرره|اعلان|مكونات|صوره|صور|كود|اكواد|اليوم|جديد|طلبا|طلب|مضاعف/)) {
      if (has(/(كل|جميع)/) && has(/(^| )قسم( |$)/)) {
        const r = aiSection(t.replace(/^.*?قسم/, '')); if (!(r.sec || r.many)) return { msg: aiSecMsg(r, 'أي قسم؟') };
        const L = r.sec ? [r.sec] : r.many, ids = new Set(L.map(s => s.id)), k = P.filter(p => ids.has(p.s)).length;
        if (!k) return { msg: 'القسم فارغ أصلاً.' };
        aiPending = { go: () => ({ msg: 'تم حذف ' + k + ' عطر من ' + L.map(s => s.name).join(' + '), change: c => { c.products = c.products.filter(p => !ids.has(p.s)); } }) };
        return { msg: '⚠️ سأحذف كل عطور ' + L.map(s => s.name).join(' + ') + ' (' + k + ' عطر). للتأكيد اكتب «نعم».' };
      }
      const f = findP(t); if (!f.hits) return f;
      const ids = new Set(f.hits.map(p => p.id)), h = f.hits[0];
      aiPending = { go: () => ({ msg: 'تم حذف «' + h.n + '»' + (ids.size > 1 ? ' (' + ids.size + ' نسخ)' : ''), change: c => { c.products = c.products.filter(p => !ids.has(p.id)); } }) };
      return { msg: '⚠️ سأحذف «' + h.n + '» من: ' + f.hits.map(secOf).join(' + ') + '. للتأكيد اكتب «نعم».' };
    }
    // تسمية عطر
    if (has(/(غير|بدل|عدل|سمي|سمه|حدث)/) && has(/اسم/) && has(/عطر/) && !has(/قسم|متجر|تطبيق|توصيل/)) {
      const m = String(raw).match(/عطر(?:اً|ا)?\s+(.+?)\s+(?:إلى|الى|الي|إلي|ليصير|ليكون|يصير)\s+(.+)$/);
      if (!m) return { msg: 'اكتب هكذا: غيّر اسم عطر ساوفاج إلى ديور ساوفاج' };
      const f = findP(m[1]); if (!f.hits) return f;
      const nm = m[2].replace(/\s+/g, ' ').trim().slice(0, 80), ids = f.hits.map(p => p.id);
      return { msg: 'تم: «' + f.hits[0].n + '» ← «' + nm + '»', change: c => { c.products.filter(p => ids.includes(p.id)).forEach(p => { p.n = nm; }); } };
    }
    // مستوحى من
    if (has(/عطر/) && /مستوح[ىي]\s+(?:من|عن)|ملهم\s+(?:من|عن)/.test(String(raw)) && !has(/اضف|ضيف/)) {
      const m = String(raw).match(/عطر(?:اً|ا)?\s+(.+?)\s+(?:مستوح[ىي]|ملهم)\s+(?:من|عن)\s+(.+)$/);
      if (m) { const f = findP(m[1]); if (!f.hits) return f; const v = m[2].replace(/\s+/g, ' ').trim().slice(0, 80), ids = f.hits.map(p => p.id); return { msg: 'تم: «' + f.hits[0].n + '» مستوحى من ' + v, change: c => { c.products.filter(p => ids.includes(p.id)).forEach(p => { p.insp = v; }); } }; }
    }
  }
  // ---------- نسخ عطور 30 مل إلى 60 مل ----------
  if (/^(كرر|انسخ|نسخ|كرري)( |$)/.test(t) && has(/30/) && has(/(50|60)/) && has(/(عطور|اقسام|الاقسام|قسم)/)) {
    const by = z => catalog.sections.filter(s => s.size === z).sort((a, b) => a.price - b.price);
    const A = by(30), B = by(60);
    if (!A.length || A.length !== B.length) return { msg: 'لا أستطيع ربط أقسام 30 مل بأقسام 60 مل تلقائياً (عددها مختلف).' };
    const plan = [], adds = [];
    A.forEach((a, i) => {
      const b = B[i], have = new Set(catalog.products.filter(p => p.s === b.id).map(p => nz(p.n)));
      let k = 0; catalog.products.filter(p => p.s === a.id).forEach(p => { const key = nz(p.n); if (have.has(key)) return; have.add(key); k++; adds.push({ n: p.n, s: b.id, insp: p.insp, out: p.out, img: p.img && String(p.img).length < 400 ? p.img : undefined }); });
      plan.push(a.name + ' ← ' + b.name + ': ' + k + ' عطر');
    });
    if (!adds.length) return { msg: 'كل عطور أقسام 30 مل موجودة أصلاً في أقسام 60 مل 👌' };
    aiPending = { go: () => ({ msg: 'تم نسخ ' + adds.length + ' عطر إلى أقسام 60 مل', change: c => { adds.forEach(a => { const o = { id: 'p' + uid(), n: a.n, s: a.s }; if (a.insp) o.insp = a.insp; if (a.out) o.out = a.out; if (a.img) o.img = a.img; c.products.push(o); }); } }) };
    return { msg: '⚠️ سأنسخ ' + adds.length + ' عطراً (دون المكرر الموجود): ' + plan.join(' · ') + '. للتأكيد اكتب «نعم».' };
  }
  // ---------- حذف المكرر ----------
  if (has(/مكرر|مكرره|مكررات|اكثر من مره|نفس الاسم|تكرار|مضاعف/)) {
    const g = {}; catalog.products.forEach(p => { const k = p.s + '|' + nz(p.n); (g[k] ||= []).push(p); });
    const rank = p => (p.ing ? 4 : 0) + (p.img ? 2 : 0) + (p.q != null ? 1 : 0);
    const del = [], names = [];
    Object.values(g).filter(a => a.length > 1).forEach(a => { const keep = [...a].sort((x, y) => rank(y) - rank(x))[0]; names.push(keep.n); a.forEach(p => { if (p !== keep) del.push(p.id); }); });
    if (!del.length) return { msg: 'لا توجد عطور مكررة في الأقسام 👌' };
    if (!has(/(احذف|امسح|ازل|شيل|نظف|الغ|خلص|رتب)/)) return { msg: 'عندك ' + del.length + ' عطر مكرر (في ' + names.length + ' اسم)، مثل: ' + names.slice(0, 6).join(' · ') + '. لحذفها قل: احذف العطور المكررة' };
    const ids = new Set(del);
    aiPending = { go: () => ({ msg: 'تم حذف ' + ids.size + ' عطر مكرر وبقي عطر واحد من كل اسم', change: c => { c.products = c.products.filter(p => !ids.has(p.id)); } }) };
    return { msg: '⚠️ سأحذف ' + del.length + ' عطراً مكرراً (في ' + names.length + ' اسم) وأُبقي واحداً من كل اسم، مفضّلاً الذي له صورة. أمثلة: ' + names.slice(0, 6).join(' · ') + '. للتأكيد اكتب «نعم» (أي كلمة أخرى تلغي الأمر).' };
  }
  // ---------- عطر اليوم ----------
  if (has(/عطر اليوم/) && has(/(اجعل|خلي|ضع|حدد|اختر|غير|بدل|الغ|شيل|امسح)/)) {
    if (has(/(الغ|شيل|امسح|بدون|ازل)/)) return { msg: 'تم إلغاء عطر اليوم', change: c => { c.settings = { ...c.settings, pick: '' }; } };
    const stopD = new Set('عطر اليوم اجعل اجعله خلي خليه ضع حدد اختر غير بدل هو ك يكون العطر الى الي'.split(' '));
    const toks = t.split(' ').filter(w => w && !stopD.has(w)); if (!toks.length) return { msg: 'ما اسم العطر؟ مثال: اجعل عطر ساوفاج عطر اليوم' };
    const hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.every(w => nm.includes(w)); });
    const ex = hits.filter(p => nz(p.n) === toks.join(' ')), one = hits.length === 1 ? hits[0] : ex.length >= 1 ? ex[0] : null;
    if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '».' };
    if (!one) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 5).map(p => p.n).join(' · ') };
    return { msg: 'عطر اليوم الآن: ' + one.n, change: c => { c.settings = { ...c.settings, pick: one.id }; } };
  }
  // ---------- الدوام ----------
  if (has(/(دوام|اوقات|ساعات|الدوام)/) && has(/(من).*(الي|الى|حتي|لغايه)/) && !has(/توصيل/)) {
    const tm = [...t.matchAll(/(\d{1,2})\s*(صباحا|مساء|ظهرا|ليلا|عصرا|ص|م)?/g)];
    if (tm.length >= 2) {
      const cv = m => { let h = Number(m[1]); const u = m[2] || ''; if (/مساء|عصرا|^م$/.test(u) && h < 12) h += 12; else if (/ليلا/.test(u)) h = h === 12 ? 0 : (h < 12 && h >= 6 ? h + 12 : h); else if (/ظهرا/.test(u) && h < 7) h += 12; else if (/صباحا|^ص$/.test(u) && h === 12) h = 0; return h; };
      const a = cv(tm[0]), b = cv(tm[1]); if (a > 23 || b > 23) return { msg: 'الساعة غير صحيحة.' };
      const f2 = x => String(x).padStart(2, '0') + ':00';
      return { msg: 'تم ضبط الدوام من ' + f2(a) + ' إلى ' + f2(b), change: c => { c.settings = { ...c.settings, from: f2(a), to: f2(b) }; } };
    }
    return { msg: 'اكتب الوقتين، مثال: الدوام من 10 صباحاً إلى 11 مساءً' };
  }
  // ---------- حالة الطلب ----------
  { const on = t.match(/(?:طلب|الطلب|طلبيه|اوردر)\s*(?:رقم)?\s*(\d{4,})/);
    if (on) {
      const num = Number(on[1]), o = (orders || []).find(x => x.n === num);
      const stt = has(/(ملغي|الغ|الغاء|يلغي|كنسل)/) ? 'cancelled' : has(/(مرتجع|ارجاع|رجع|يرجع|راجع)/) ? 'returned' : has(/(مسلم|سلم|تسليم|وصل|توصل|تم التوصيل|تم التسليم|استلم)/) ? 'delivered' : has(/(مشحون|اشحن|شحن|ارسل|ارسال|قيد التوصيل|خرج)/) ? 'shipped' : has(/(جديد|اعد|ارجع الى جديد)/) ? 'new' : '';
      const verb = has(/(اجعل|خلي|غير|حول|بدل|سلم|اشحن|الغ|ارسل|ضع|حدث|سوي|اعتبر|خليه|اجعله)/);
      if (!o) return { msg: orders ? 'لم أجد الطلب ' + num + ' ضمن الطلبات المحمّلة. افتح لوحة الإدارة وتأكد من الرقم.' : 'الطلبات لم تُحمّل بعد، أعد المحاولة بعد لحظة.' };
      if (stt && verb) return { msg: 'جارٍ تغيير الطلب ' + num + ' إلى «' + STATUS[stt] + '»…', run: () => actions.status(num + ':' + stt) };
      return { msg: 'الطلب ' + num + ': ' + STATUS[o.status] + ' · ' + o.name + ' · ' + o.place + ' · المجموع ' + money(sum(o) + (o.fee || 0)) };
    } }
  // ---------- أكواد الخصم ----------
  if (has(/(كود|اكواد|رمز|كوبون)/) && has(/(خصم|كود|اكواد)/)) {
    const m = String(raw).match(/[A-Za-z][A-Za-z0-9_-]{2,19}/), code = m ? m[0].toUpperCase() : '';
    if (has(/(اضف|انشئ|سوي|اعمل|ضيف|جديد)/) && !has(/(اعرض|كم|ما هي)/)) {
      const rest = nz(String(raw).replace(code, ' ')), pn = rest.match(/(\d{1,3})/);
      if (!code) return { msg: 'اكتب الكود بالإنجليزية، مثال: أضف كود خصم SAVE10 بنسبة 10' };
      if (!pn || Number(pn[1]) < 1 || Number(pn[1]) > 100) return { msg: 'ما نسبة الخصم (1 إلى 100)؟ مثال: أضف كود خصم ' + code + ' بنسبة 10' };
      const pct = Number(pn[1]);
      return { msg: 'تمت إضافة كود الخصم ' + code + ' بنسبة ' + pct + '%', run: () => codeWrite(code, () => fb.fs.setDoc(fb.fs.doc(fb.db, 'codes', code), { pct, on: true }), 'تمت إضافة الكود ' + code) };
    }
    if (has(/(عطل|اوقف|وقف|الغ|فعل|شغل)/) && code) {
      const c = (codes || []).find(x => x.code === code); if (!c) return { msg: codes ? 'لا يوجد كود باسم ' + code : 'افتح لوحة الإدارة أولاً ليُحمَّل قسم الأكواد ثم أعد الأمر.' };
      const on = has(/(فعل|شغل)/);
      return { msg: (on ? 'تم تفعيل الكود ' : 'تم إيقاف الكود ') + code, run: () => codeWrite(code, () => fb.fs.setDoc(fb.fs.doc(fb.db, 'codes', code), { pct: c.pct, on }), on ? 'تم تفعيل الكود' : 'تم إيقاف الكود') };
    }
    if (has(/(احذف|امسح|ازل|شيل)/) && code) return { msg: 'حذف الأكواد من لوحة «أكواد الخصم» بزر الحذف، لا أحذفها من هنا.' };
    if (has(/(اعرض|كم|ما هي|اظهر|قائمه|عدد)/)) return { msg: codes ? (codes.length ? 'أكواد الخصم: ' + codes.map(c => c.code + ' (' + c.pct + '%' + (c.on ? '' : ' موقوف') + ')').join(' · ') : 'لا توجد أكواد خصم.') : 'افتح لوحة الإدارة أولاً ليُحمَّل قسم الأكواد ثم أعد السؤال.' };
  }
  // ---------- قوائم ----------
  if (has(/(اعرض|اظهر|اذكر|اسماء|اسم|قائمه|ورني|وين|شنو|ما هي|ما هو)/) && has(/عطر|عطور/)) {
    const list = (arr, title) => ({ msg: arr.length ? title + ' (' + arr.length + '): ' + arr.slice(0, 15).map(p => p.n).join(' · ') + (arr.length > 15 ? ' …' : '') : title + ': لا يوجد.' });
    if (has(/غير متوفر|ناقص|خلص|نفذ|نفد|ماكو/)) return list(P.filter(p => p.out), 'العطور غير المتوفرة');
    if (has(/جديد/)) return list(P.filter(p => p.nw), 'عطور الأسبوع الجديدة');
    if (has(/اكثر طلبا|رائج|مطلوب/)) return list(P.filter(p => p.hot), 'الأكثر طلباً');
    if (has(/(بدون|بلا|ما فيها|ماكو|ناقص).*صوره|صوره.*(ناقصه|مفقوده)/) && !has(/مكونات/)) return list(P.filter(p => !p.img), 'العطور بلا صورة');
    if (has(/(كميه|مخزون).*(قليل|منخفض|ينفذ|اقل)|قليله الكميه|على وشك/)) return list(P.filter(p => p.q != null && p.q <= 3 && !p.out), 'العطور التي كميتها قليلة (3 أو أقل)');
  }
  // ---------- إضافة عدة عطور ----------
  if (has(/(اضف|ضيف|زيد|اضافه|ادخل)/) && has(/عطور/) && /[:：\n]/.test(String(raw))) {
    const m = String(raw).match(/^[\s\S]*?(?:إلى|الى|الي|إلي|في|ضمن|لقسم|بقسم)\s*(?:قسم\s*)?([^:：\n]+?)\s*[:：\n]\s*([\s\S]+)$/);
    if (!m) return { msg: 'اكتب هكذا: أضف عطور إلى قسم 30 مل 5 آلاف: فهرنهايت، سيجار، كوبرا' };
    const r = aiSection(m[1]); if (!r.sec) return { msg: aiSecMsg(r, 'أي قسم؟') };
    const have = new Set(P.filter(p => p.s === r.sec.id).map(p => nz(p.n))), out = [];
    m[2].split(/[\n،,؛;]+/).map(x => x.replace(/\s+/g, ' ').trim().slice(0, 80)).filter(Boolean).slice(0, 300).forEach(n => { const k = nz(n); if (!have.has(k)) { have.add(k); out.push(n); } });
    if (!out.length) return { msg: 'كل هذه العطور موجودة في القسم من قبل.' };
    const sid = r.sec.id;
    return { msg: 'تمت إضافة ' + out.length + ' عطر إلى قسم ' + r.sec.name, change: c => { out.forEach(n => c.products.push({ id: 'p' + uid(), n, s: sid })); } };
  }
  // ---------- إضافة عطر / سعر / كمية / مكونات ----------
  if (has(/(اضف|ضيف|زيد|اضافه|انشئ|اعمل|سوي|اضيف|ادخل)/) && has(/عطر/) && has(/(الي|الى|في|ضمن|لقسم|بقسم|قسم)/) && !has(/اعلان|متجر/)) {
    const m = String(raw).match(/عطر(?:اً|ا)?(?:\s+جديد)?\s+(.+?)\s+(?:إلى|الى|الي|إلي|في|ضمن|لقسم|بقسم)\s*(?:قسم\s*)?(.+)$/);
    if (m) {
      const name = m[1].replace(/\s+/g, ' ').trim().slice(0, 80), r = aiSection(m[2]);
      if (!name) return { msg: 'ما اسم العطر الجديد؟' };
      if (r.sec) {
        if (P.some(p => p.n.trim() === name && p.s === r.sec.id)) return { msg: 'العطر «' + name + '» موجود في هذا القسم من قبل.' };
        const id = 'p' + uid(), sid = r.sec.id;
        return { msg: 'تمت إضافة العطر «' + name + '» إلى قسم ' + r.sec.name, change: c => { c.products.push({ id, n: name, s: sid }); } };
      }
      return { msg: aiSecMsg(r, 'أي قسم؟') };
    }
    return { msg: 'اكتب الأمر هكذا: أضف عطر اسم العطر إلى قسم 30 مل 5 آلاف' };
  }
  if (has(/سعر/) && !has(/توصيل|اعلان|متجر/) && (has(/(عدل|غير|بدل|حدث|اجعل|خلي|ضع|حدد|رفع|نزل)/))) {
    const m = String(raw).match(/سعر\s+(.+?)\s+(?:إلى|الى|الي|إلي|ل|لـ|ليكون|يصير|بـ|ب)\s*(.+)$/);
    const target = m ? nz(m[1]) : t, nn = m ? aiNum(nz(m[2])) : n;
    if (nn == null || nn <= 0) return { msg: 'ما السعر الجديد؟ مثال: عدّل سعر قسم 30 مل 5 آلاف إلى 6000' };
    if (has(/عطر/)) {
      const stopP = new Set('عطر عطور العطر قسم سعر'.split(' '));
      const toks = target.split(' ').filter(w => w && !stopP.has(w) && !/^\d+$/.test(w));
      const hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.length && toks.every(w => nm.includes(w)); });
      if (!toks.length) return { msg: 'ما اسم العطر؟ مثال: عدّل سعر عطر ساوفاج إلى 10000' };
      if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '».' };
      const ex = hits.filter(p => nz(p.n) === toks.join(' ')); const one = hits.length === 1 ? hits : ex.length === 1 ? ex : null;
      if (!one) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 5).map(p => p.n).join(' · ') };
      const h = one[0], cur = section(h.s), cand = catalog.sections.filter(s => s.price === nn && (!cur || s.size === cur.size));
      const note = 'سعر العطر يتبع قسمه. ';
      if (cand.length === 1) return { msg: note + 'نقلت «' + h.n + '» إلى قسم ' + cand[0].name + ' (' + money(nn) + ')', change: c => { const p = c.products.find(x => x.id === h.id); if (p) p.s = cand[0].id; } };
      return { msg: note + (cand.length ? 'يوجد أكثر من قسم بهذا السعر: ' + cand.map(s => s.name).join(' · ') + '. اذكر القسم: انقل عطر ' + h.n + ' إلى قسم …' : 'لا يوجد قسم بسعر ' + money(nn) + (cur ? ' بنفس الحجم' : '') + '. الأقسام: ' + catalog.sections.map(s => s.name + ' = ' + money(s.price)).join(' · ') + '. يمكنك تغيير سعر قسم كامل: عدّل سعر قسم … إلى …') };
    }
    const r = aiSection(target);
    if (!r.sec) return { msg: aiSecMsg(r, 'أي قسم؟ مثال: عدّل سعر قسم 30 مل 5 آلاف إلى 6000') };
    const sid = r.sec.id;
    return { msg: 'تم تغيير سعر قسم «' + r.sec.name + '» إلى ' + money(nn) + ' (اسم القسم بقي كما هو، عدّله من «الأقسام والأسعار» إن أردت)', change: c => { const s2 = c.sections.find(x => x.id === sid); if (s2) s2.price = nn; } };
  }
  if (has(/(انقل|حول|ارجع|غير|بدل|اجعل|ضع)/) && has(/عطر/) && has(/(الي|الى) قسم|لقسم|بقسم/)) {
    const m = String(raw).match(/عطر(?:اً|ا)?\s+(.+?)\s+(?:إلى|الى|الي|إلي|لـ?|ل|ب)\s*(?:قسم\s*)?(.+)$/);
    if (m && /قسم/.test(raw)) {
      const toks = nz(m[1]).split(' ').filter(w => w && !['عطر', 'من', 'قسم'].includes(w));
      const hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.length && toks.every(w => nm.includes(w)); });
      const ex = hits.filter(p => nz(p.n) === toks.join(' ')), one = hits.length === 1 ? hits : ex.length === 1 ? ex : null;
      if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '».' };
      if (!one) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 5).map(p => p.n).join(' · ') };
      const r = aiSection(m[2]);
      if (!r.sec) return { msg: aiSecMsg(r, 'إلى أي قسم؟') };
      const id = one[0].id, sid = r.sec.id;
      return { msg: 'نقلت «' + one[0].n + '» إلى قسم ' + r.sec.name + ' (' + money(r.sec.price) + ')', change: c => { const p = c.products.find(x => x.id === id); if (p) p.s = sid; } };
    }
  }
  if (has(/(كميه|عدد|مخزون|رصيد|حبه|حبات|قطعه|قطع)/) && has(/(خلي|اجعل|ضع|حدد|عدل|غير|ثبت|سوي|خليه|وفر)/) && !has(/توصيل|اعلان/)) {
    if (has(/(بدون|الغ|شيل|ازل|مفتوح|بلا)/) && !has(/\d/) ) {
      const toks = t.split(' ').filter(w => w && !AI_QSTOP.has(w));
      const hits = P.filter(p => { const nm = nz(p.n); return toks.length && toks.every(w => nm.includes(w)); });
      if (hits.length === 1) { const id = hits[0].id; return { msg: 'تم: ' + hits[0].n + ' ← بدون حد للكمية', change: c => { const p = c.products.find(x => x.id === id); if (p) delete p.q; } }; }
    }
    const tk = t.split(' '), q = aiQty(tk);
    if (q.n == null) return { msg: 'ما الكمية؟ مثال: خلي عطر ساوفاج كمية 20' };
    const apply = (p, N) => { p.q = N; if (N > 0) delete p.out; else p.out = true; };
    if (has(/(كل|جميع|كافه)/) && has(/قسم/)) {
      const segm = t.replace(/^.*?قسم\s*/, '').replace(/\s*(كميه|عدد|مخزون|رصيد|حبه|حبات|قطعه|قطع)\b.*$/, ''), r = aiSection(segm);
      if (!r.sec) return { msg: aiSecMsg(r, 'أي قسم؟') };
      const sid = r.sec.id, cnt = P.filter(p => p.s === sid).length;
      return { msg: 'تم: كمية كل عطور قسم ' + r.sec.name + ' (' + cnt + ' عطر) ← ' + q.n, change: c => { c.products.filter(p => p.s === sid).forEach(p => apply(p, q.n)); } };
    }
    const toks = tk.filter((w, i) => w && !q.skip.has(i) && !AI_QSTOP.has(w));
    if (!toks.length) return { msg: 'ما اسم العطر؟ مثال: خلي عطر ساوفاج كمية 20' };
    const hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.every(w => nm.includes(w)); });
    const ex = hits.filter(p => nz(p.n) === toks.join(' ')), one = hits.length === 1 ? hits : ex.length === 1 ? ex : (hits.length > 1 && hits.every(p => nz(p.n) === nz(hits[0].n)) ? hits : null);
    if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '».' };
    if (!one) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 5).map(p => p.n).join(' · ') };
    const ids = one.map(x => x.id);
    return { msg: 'تم: ' + one[0].n + ' ← الكمية ' + q.n, change: c => { c.products.filter(p => ids.includes(p.id)).forEach(p => apply(p, q.n)); } };
  }
  if (has(/مكونات|مكون/) && has(/(بدون|ما فيه|مابي|ما بي|ماله|بلا|ناقص|غير موجود|ماكو|ما عندها|ما عنده|لا يوجد|ليس|مفقود|لم)/) || has(/(اظهر|اعرض|وين|دلني|جيب).*(بدون|ناقص).*مكونات|مكونات.*(ناقصه|مفقوده)/)) {
    const k = P.filter(p => !p.ing).length;
    return { msg: k ? 'عدد العطور التي لا تملك صورة مكونات: ' + k + '. عرضتها لك في قائمة «العطور» أسفل الصفحة، وتستطيع رفع الصورة لكل عطر منها.' : 'كل العطور لها صورة مكونات 🎉', run: () => { ui.noIng = !!k; ui.atier = ''; ui.aq = ''; ui.alimit = 30; render(); setTimeout(() => document.getElementById('alist')?.scrollIntoView({ behavior: 'smooth' }), 200); } };
  }
  // ---------- أسئلة (قراءة فقط) ----------
  if (has(/^(كم|شكد|عدد|ما|ماهو|ماهي|شنو|ايش|وين|هل|اعرض|اظهر|اخبرني|قلي|جيب)/) || has(/كم |شكد |عدد /)) {
    if (has(/ثبت|نزل|حمل|تثبيت/) && has(/تطبيق|هاتف|شخص|زبون|عميل|احد|ناس|مره/)) return { msg: instN == null || instN === '…' ? 'جارٍ تحميل العدد، أعد السؤال بعد لحظة.' : 'عدد الهواتف التي ثبّتت التطبيق: ' + instN };
    if (has(/اكثر|اعلي|افضل/) && has(/مبيع|طلب|عطر|يباع/) && !has(/غير|ضع|اجعل/)) { const top = aiTop().slice(0, 5); return { msg: top.length ? 'الأكثر طلباً هذا الشهر: ' + top.map(([a, b], i) => (i + 1) + '. ' + a + ' × ' + b).join(' · ') : 'لا توجد مبيعات هذا الشهر بعد.' }; }
    if (has(/مبيعات|ايراد|دخل|ارباح|ربح|حصيله/)) {
      if (!month) return { msg: 'بيانات المبيعات لم تُحمّل بعد، أعد السؤال بعد لحظة.' };
      const sold = month.filter(o => o.status !== 'cancelled' && o.status !== 'returned'), today = new Date().toDateString();
      const list = has(/اليوم|يومنا/) ? sold.filter(o => o.at?.toDate?.().toDateString() === today) : sold;
      return { msg: (has(/اليوم|يومنا/) ? 'مبيعات اليوم: ' : 'مبيعات هذا الشهر: ') + money(list.reduce((a, o) => a + sum(o), 0)) + ' من ' + list.length + ' طلب' };
    }
    if (has(/طلب|طلبيه|طلبات|اوردر/)) {
      if (!orders) return { msg: 'الطلبات لم تُحمّل بعد، أعد السؤال بعد لحظة.' };
      if (has(/جديد|ينتظر|معلق|لم تُشحن|غير مشحون/)) return { msg: 'عدد الطلبات الجديدة: ' + orders.filter(o => o.status === 'new').length };
      if (has(/اليوم|يومنا/)) { const today = new Date().toDateString(); return { msg: 'طلبات اليوم: ' + (month || orders).filter(o => o.at?.toDate?.().toDateString() === today).length }; }
      if (has(/شهر/)) return { msg: 'طلبات هذا الشهر: ' + (month || []).length };
      return { msg: 'آخر ما حُمّل من الطلبات: ' + orders.length + ' طلب، منها ' + orders.filter(o => o.status === 'new').length + ' جديد.' };
    }
    if (has(/عطر|عطور|منتج|منتجات|صنف/)) {
      if (has(/غير متوفر|ناقص|خلص|نفذ|نفد|ماكو/)) return { msg: 'العطور غير المتوفرة: ' + P.filter(p => p.out).length };
      if (has(/جديد/)) return { msg: 'عطور الأسبوع الجديدة: ' + P.filter(p => p.nw).length };
      if (has(/اكثر طلبا|رائج/)) return { msg: 'عدد العطور في قسم الأكثر طلباً: ' + P.filter(p => p.hot).length };
      return { msg: 'عدد العطور في المتجر: ' + P.length + '، منها ' + P.filter(p => p.out).length + ' غير متوفر.' };
    }
    if (has(/قسم|اقسام|فئه|فئات/)) return { msg: 'الأقسام: ' + catalog.sections.map(s => s.name).join('، ') };
    if (has(/توصيل|اجور|اجره|كلفه|تكلفه|سعر/)) return { msg: 'التوصيل داخل بلد ' + money(st.insideFee) + '، وللمحافظات ' + money(st.outsideFee) + (Number(st.freeFrom) > 0 ? '، ومجاني فوق ' + money(st.freeFrom) : '، والتوصيل المجاني غير مفعّل') };
    if (has(STORE_W) || has(/حاله|مفتوح|مغلق|دوام/)) return { msg: 'حالة المتجر الآن: ' + (isOpen() ? 'مفتوح' : 'مغلق') + ' (الوضع: ' + ({ open: 'مفتوح دائماً', closed: 'مغلق', auto: 'حسب الدوام' }[st.store] || 'حسب الدوام') + ')' };
    if (has(/اعلان|اعلانات/)) { const l = st.ads || []; return { msg: 'الإعلانات المتحركة: ' + l.length + (l.length ? ' (' + l.map((a, i) => (i + 1) + '. ' + a.t + (a.on ? ' ✔' : ' ✖')).join(' · ') + ')' : '') + (st.notice ? ' · الإعلان الثابت: ' + st.notice : '') }; }
  }
  // ---------- الألوان ----------
  if (has(/(رجع|استرجع|ارجع|اعاده|اعد|الغ|امسح).*(الوان|لون|خلفيه|مظهر|ثيم|تصميم|شكل)|(لون|خلفيه|مظهر).*(اصلي|الاصلي|القديم|افتراضي|الافتراضي)|الوان اصليه|الوان افتراضيه|اللون الاصلي|اللون الافتراضي/)) return { msg: 'تمت إعادة الألوان الأصلية', change: c => { const { theme, ...rest } = c.settings; c.settings = rest; } };
  if (has(/لون|خلفيه|بطاقات|كروت|مظهر|ثيم|تصميم|شكل|صبغ|غير|بدل|حول/) && !has(/اعلان|توصيل|عطر|متجر/) || (has(/لون|خلفيه/) && AI_COLORS.some(([k]) => t.includes(k)))) {
    if (has(/اسود|غامق|داكن|كحلي|ليلي|ظلام/)) return { msg: 'الألوان الغامقة تُخفي النص في التطبيق. اختر لوناً فاتحاً مثل أزرق فاتح أو أخضر فاتح أو وردي.' };
    const col = AI_COLORS.find(([k]) => t.includes(k));
    if (!col) return { msg: 'لم أعرف اللون. الألوان المتاحة: ' + [...AI_COLORS].reverse().map(x => x[0]).join('، ') + '.' };
    const key = has(/بطاقات|كروت|مربعات|العطور|بطاقه/) ? 'card' : 'bg';
    return { msg: (key === 'bg' ? 'تم تغيير لون الخلفية إلى ' : 'تم تغيير لون البطاقات إلى ') + col[0], change: c => { c.settings = { ...c.settings, theme: { ...(c.settings.theme || {}), [key]: col[1] } }; } };
  }
  // ---------- المتجر ----------
  if (has(STORE_W) && has(/تلقائي|حسب الدوام|اوقات الدوام|حسب الوقت|اتوماتيك/)) return { msg: 'المتجر يعمل حسب أوقات الدوام', change: c => { c.settings = { ...c.settings, store: 'auto' }; } };
  if (has(STORE_W) && has(/افتح|فتح|شغل|اشتغل|استقبل|ابدا|ابدء|نفتح|مفتوح/) && !has(/اغلق|سكر|قفل|اقفل|وقف|اوقف|سد/)) return { msg: 'المتجر مفتوح', change: c => { c.settings = { ...c.settings, store: 'open' }; } };
  if (has(STORE_W) && has(/اغلق|سكر|قفل|اقفل|وقف|اوقف|سد|نغلق|مغلق|مسكر|استراحه|اجازه|عطله/)) return { msg: 'المتجر مغلق', change: c => { c.settings = { ...c.settings, store: 'closed' }; } };
  // ---------- التوصيل ----------
  if (has(/توصيل|اجور|اجره|ايصال|دليفري|delivery/) && has(/مجاني|مجانا|ببلاش|فري|free/)) {
    if (has(/الغ|ايقاف|اوقف|بدون|عطل|الغاء|شيل|امسح|لا /)) return { msg: 'تم إيقاف التوصيل المجاني', change: c => { c.settings = { ...c.settings, freeFrom: 0 }; } };
    if (n != null) return { msg: 'التوصيل مجاني للطلبات فوق ' + money(n), change: c => { c.settings = { ...c.settings, freeFrom: n }; } };
    return { msg: 'كم المبلغ؟ مثال: توصيل مجاني من 50000' };
  }
  if (has(/توصيل|اجور|اجره|ايصال|دليفري|delivery/) && n != null && !has(/اعلان/)) {
    if (has(/خارج|محافظات|محافظه|اطراف|بعيد|خارجي|باقي المناطق/)) return { msg: 'أجور التوصيل للمحافظات والأطراف: ' + money(n), change: c => { c.settings = { ...c.settings, outsideFee: n }; } };
    if (has(/داخل|بلد|داخلي|المدينه|قريب/)) return { msg: 'أجور التوصيل داخل بلد: ' + money(n), change: c => { c.settings = { ...c.settings, insideFee: n }; } };
    return { msg: 'داخل بلد أم المحافظات؟ مثال: أجور التوصيل داخل بلد 3000' };
  }
  // ---------- الإعلانات ----------
  const ad = t.match(/(فعل|شغل|اوقف|عطل|اطفي|اطفئ|وقف|افتح|اخف|اظهر).*اعلان\D*(\d+)|اعلان\D*(\d+).*(فعل|شغل|اوقف|عطل|اطفي|اطفئ|وقف|اخف|اظهر)/);
  if (ad) {
    const on = /فعل|شغل|افتح|اظهر/.test(ad[1] || ad[4]), i = Number(ad[2] || ad[3]) - 1, a = (st.ads || [])[i];
    if (!a) return { msg: 'لا يوجد إعلان متحرك برقم ' + (i + 1) + '. عندك ' + (st.ads || []).length + ' إعلان.' };
    return { msg: (on ? 'تم تفعيل' : 'تم إيقاف') + ' الإعلان ' + (i + 1) + ': ' + a.t, change: c => { const x = c.settings.ads[i]; if (x) x.on = on; } };
  }
  if (has(/(احذف|امسح|اخف|الغ|ازل|شيل|اوقف|عطل|نظف).*(اعلان|اشعار|تنويه)/)) return { msg: 'تم إخفاء الإعلان أعلى المتجر', change: c => { c.settings = { ...c.settings, notice: '' }; } };
  if (has(/(انشر|اكتب|ضع|اعلن|اضف|اظهر|حط|خلي|اجعل).*(اعلان|اشعار|تنويه)/)) {
    const txt = String(raw).replace(/^.*?(إعلان|اعلان|إشعار|اشعار|تنويه)\s*(?:التالي|جديد|هو)?\s*[:：،-]?\s*/, '').trim().slice(0, 200);
    if (!txt) return { msg: 'اكتب نص الإعلان بعد النقطتين. مثال: انشر إعلان: خصم 10%' };
    return { msg: 'تم نشر الإعلان أعلى المتجر', change: c => { c.settings = { ...c.settings, notice: txt }; } };
  }
  // ---------- الأسبوع / الأكثر طلباً ----------
  if (has(/(ابدا|ابدء|بدايه|ابتدي|افتح).*اسبوع|^(امسح|الغ|ازل|شيل|نظف|صفر|احذف) (كل |جميع )?(علامه )?(ال)?جديد( الاسبوع)?( عن الجميع| للجميع| كلها| كله)?$|مسح جديد الاسبوع|اسبوع جديد/)) return { msg: 'بدأ أسبوع جديد: مُسحت علامة «جديد الأسبوع» عن الجميع', change: c => { c.products.forEach(p => { delete p.nw; }); } };
  if (has(/(حدث|تحديث|جدد|حدّث|رتب|احسب|اختر).*(اكثر طلبا|اكثر مبيعا|رائج)/)) { actions.autoHot(); return { msg: 'جارٍ تحديث قسم الأكثر طلباً من مبيعات هذا الشهر…' }; }
  // ---------- العطور ----------
  const neg = has(/(^| )(الغ|الغاء|شيل|ازل|احذف|امسح|ليس|مو|لا تجعل|مش|بدون)( |$)/);
  const op = has(/غير متوفر|مو متوفر|مش متوفر|ناقص|خلص|خلصان|خالص|نفذ|نفد|انتهي|ماكو|مافي|مخلص|نافذ|نفاذ/) ? 'out'
    : has(/(^| )(متوفر|توفر|رجع|رجع|موجود|وفر|وفرت|وصل)/) && !has(/جديد/) ? 'in'
    : has(/جديد|حديث|وصل حديثا|احدث/) ? (neg ? 'nwOff' : 'nwOn')
    : has(/اكثر طلبا|اكثر مبيعا|رائج|مطلوب|الاكثر|اشهر/) ? (neg ? 'hotOff' : 'hotOn') : '';
  if (op) {
    const stop = new Set('عطر عطور العطر اجعل اجعله اجعلها ضع ضعه اضف اضافه الى الي في من قسم جديد الجديد حديث احدث وصل حديثا الاسبوع الاسبوعي الاكثر اكثر طلبا مبيعا رائج مطلوب اشهر غير مو مش متوفر نفذ نفد خلص خلصان خالص انتهي ماكو مافي مخلص توفر رجع موجود وفر الغ الغاء شيل ازل احذف امسح ليس لا تجعل هذا هذه هاي هذا ال على علي عن ضمن ك'.split(' '));
    const toks = t.split(' ').filter(w => w && !stop.has(w));
    if (!toks.length) return { msg: 'ما اسم العطر؟ مثال: عطر ساوفاج جديد الأسبوع' };
    let hits = P.filter(p => { const nm = nz(p.n + ' ' + (p.insp || '')); return toks.every(w => nm.includes(w)); });
    const exact = hits.filter(p => nz(p.n) === toks.join(' '));
    if (hits.length > 1 && exact.length === 1) hits = exact;
    const same = hits.length > 1 && hits.every(p => nz(p.n) === nz(hits[0].n));
    if (!hits.length) return { msg: 'لم أجد عطراً باسم «' + toks.join(' ') + '». جرّب كتابة جزء آخر من الاسم.' };
    if (hits.length > 1 && !same) return { msg: 'وجدت ' + hits.length + ' عطور تطابق الاسم، حدّد أكثر: ' + hits.slice(0, 5).map(p => p.n).join(' · ') + (hits.length > 5 ? ' …' : '') };
    const h = hits[0], ids = hits.map(x => x.id), txt = { out: 'غير متوفر', in: 'متوفر', nwOn: 'من جديد الأسبوع', nwOff: 'ليس من جديد الأسبوع', hotOn: 'من الأكثر طلباً', hotOff: 'ليس من الأكثر طلباً' }[op];
    return { msg: 'تم: ' + h.n + ' ← ' + txt, change: c => { c.products.filter(x => ids.includes(x.id)).forEach(p => { if (op === 'out') p.out = true; else if (op === 'in') delete p.out; else if (op === 'nwOn') p.nw = true; else if (op === 'nwOff') delete p.nw; else if (op === 'hotOn') p.hot = true; else delete p.hot; }); } };
  }
  return { msg: 'لم أفهم الأمر، ولم أنفذ شيئاً. اكتب «مساعدة» لأرى الأمثلة.' };
}
function aiShow() { const el = document.getElementById('aiout'); if (el) { el.innerHTML = aiOut(); el.scrollTop = el.scrollHeight; } }
const aiOut = () => aiLog.slice(-30).map(l => `<div class="${l[0] === 'u' ? 'aiu' : 'aib'}">${l[0] === 'u' ? '🗣️ ' : '🤖 '}${esc(l.slice(1))}</div>`).join('');
async function aiRun(raw) {
  raw = String(raw || '').trim();
  if (!raw) return;
  aiLog.push('u' + raw.slice(0, 300));
  let r; try { r = aiParse(raw); } catch (e) { console.error(e); r = { msg: 'حدث خطأ في فهم الأمر.' }; }
  if (r.run) r.run();
  if (r.change) { const ok = await save(r.change, r.msg); aiLog.push('b' + (ok ? '✅ ' + r.msg : '⚠️ لم يُحفظ التعديل، تأكد من الإنترنت.')); }
  else aiLog.push('b' + r.msg);
  aiSave(); aiShow();
}
let arec = null;
function aiListen() {
  if (!SR) return toast('المتصفح لا يدعم الأوامر الصوتية.', true);
  if (arec) { try { arec.stop(); } catch {} return; }
  arec = new SR(); arec.lang = 'ar-IQ'; arec.interimResults = false; arec.maxAlternatives = 1;
  const b = () => document.querySelector('.aimic');
  arec.onstart = () => { b()?.classList.add('on'); toast('🎤 تحدّث الآن بالأمر…'); };
  arec.onresult = e => aiRun(e.results[0][0].transcript);
  arec.onerror = e => toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'اسمح للمتصفح باستخدام المايكروفون.' : 'لم أسمع جيداً. حاول مرة أخرى.', true);
  arec.onend = () => { arec = null; b()?.classList.remove('on'); };
  try { arec.start(); } catch { arec = null; }
}
const aiPanel = () => `<section class="panel"><div class="row"><h2 class="grow">🤖 مساعد الإدارة</h2><button type="button" data-act="aiClose" aria-label="إغلاق">✖</button></div>
  <div class="muted">اكتب أو قل أمراً فينفذه مباشرة. هذا المساعد داخل لوحتك فقط ولا يراه أحد غيرك. اكتب «مساعدة» لرؤية الأمثلة.</div>
  <form id="aiform" class="row"><input class="grow" name="cmd" placeholder="مثال: غيّر لون الخلفية إلى أخضر فاتح" autocomplete="off" aria-label="الأمر">${SR ? '<button type="button" class="aimic" data-act="aiVoice" aria-label="تحدّث بالأمر">🎤</button>' : ''}<button class="primary">نفّذ</button></form>
  <div id="aiout" class="aiout">${aiOut()}</div>
  <button type="button" class="danger" data-act="aiClear">🗑️ حذف الأسئلة والأجوبة</button></section>`;
const aiBox = document.createElement('div'); aiBox.id = 'aibox'; aiBox.hidden = true; document.body.appendChild(aiBox);
const aiBtn = document.createElement('button'); aiBtn.id = 'aibtn'; aiBtn.type = 'button'; aiBtn.className = 'btn ghost'; aiBtn.hidden = true; aiBtn.textContent = '🤖'; aiBtn.setAttribute('aria-label', 'مساعد الإدارة');
document.querySelector('header nav')?.prepend(aiBtn);
function aiOpen(on) { if (on == null) on = aiBox.hidden; if (on) { aiBox.innerHTML = aiPanel(); aiBox.hidden = false; aiShow(); setTimeout(() => aiBox.querySelector('[name=cmd]')?.focus(), 50); } else aiBox.hidden = true; }
function paintAi() { const show = !!user || (DEMO && location.hash === '#admin'); aiBtn.hidden = !show; if (!show) aiBox.hidden = true; }
aiBtn.addEventListener('click', () => aiOpen());
aiBox.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset.id, null); });
aiBox.addEventListener('submit', e => { e.preventDefault(); const f = e.target, v = f.elements.cmd.value; f.elements.cmd.value = ''; aiRun(v); });
// ---------- التحكم الصوتي ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
const VCMD = [
  [/سلة|السلة|سله|طلبي/, '#cart'], [/تتبع|تتبّع|وين طلبي|حالة الطلب/, '#track'], [/خلطة|خلطتي|اصنع/, '#blend'],
  [/فيديو|فيديوهات|تعليم|مساعدة/, '#help'], [/دردشة|خدمة العملاء|كلمني|محادثة/, '#chat'],
];
function vmsg(t) { const m = document.getElementById('vmsg'); if (m) { m.textContent = t; m.hidden = !t; } }
function voiceDo(text, alts = []) {
  const t = text.trim().replace(/[.،؟?!]/g, '');
  if (!t) return vmsg('لم أسمع شيئاً. حاول مرة أخرى.');
  if (/^(ال)?(مفضل|مفضلة|المفضلة)/.test(t)) { ui.favOnly = true; ui.q = ''; render(); return vmsg('🎤 «' + t + '» ← المفضلة'); }
  if (/فرع|فروع|عنوان|موقع/.test(t)) { location.hash = '#'; setTimeout(() => document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' }), 250); return; }
  for (const [re, h] of VCMD) if (re.test(t) && t.split(/\s+/).length <= 4) { location.hash = h; return; }
  const clean = x => { let y = String(x).trim().replace(/[.،؟?!]/g, ''), z; do { z = y; y = y.replace(/^(ابحث عن|ابحث|دور على|أريد|اريد|اعطني|أعطني|عطر|عطور|العطر)\s+/, ''); } while (y !== z); return y; };
  const cands = [t, ...alts.filter(a => a && a !== t)].map(clean).filter(Boolean);
  ui.q = cands.find(c => catalog.products.some(p => section(p.s) && pmatch(p, c))) || cands[0] || t; ui.favOnly = false; ui.tier = ''; ui.limit = 18; render();
  const n = document.querySelectorAll('#list .card').length;
  vmsg('🎤 «' + ui.q + '» — ' + (n ? 'وجدت ' + n + (n >= 18 ? '+' : '') + ' نتيجة' : 'لا توجد نتائج، جرّب اسماً آخر'));
}
function startVoice() {
  if (!SR) return toast('المتصفح لا يدعم الأوامر الصوتية.', true);
  if (rec) { try { rec.stop(); } catch {} return; }
  const btn = () => document.querySelector('.mic');
  rec = new SR(); rec.lang = 'ar-IQ'; rec.interimResults = false; rec.maxAlternatives = 5;
  let got = false;
  rec.onstart = () => { btn()?.classList.add('on'); vmsg('🎤 أنا أستمع… قل اسم العطر'); };
  rec.onresult = e => { got = true; const r0 = e.results[0]; voiceDo(r0[0].transcript, [...r0].slice(1).map(a => a.transcript)); };
  rec.onerror = e => { got = true; vmsg(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'اسمح للمتصفح باستخدام المايكروفون ثم أعد المحاولة.' : e.error === 'no-speech' ? 'لم أسمع شيئاً. حاول مرة أخرى.' : 'تعذّر التعرّف على الصوت. تأكد من الإنترنت.'); };
  rec.onend = () => { rec = null; btn()?.classList.remove('on'); if (!got) vmsg(''); };
  try { rec.start(); } catch { rec = null; }
}
function helpPage() {
  const v = (t, src) => `<div class="panel"><h2>${t}</h2><video controls playsinline preload="metadata" src="${src}#t=0.4" style="width:100%;max-height:70vh;border-radius:12px;background:#000"></video></div>`;
  return `<div class="row"><h1 class="grow">🎬 فيديوهات تعليمية</h1><a class="btn" href="#">رجوع</a></div>
    ${v('كيف أطلب لأول مرة؟', 'order-first.mp4')}${v('كيف أثبّت التطبيق على هاتفي؟', 'install.mp4')}`;
}
function chatPage() {
  if (DEMO) return '<div class="panel center"><h1>خدمة العملاء</h1><p class="muted">الدردشة تعمل بعد ربط قاعدة البيانات.</p><a class="btn" href="#">رجوع</a></div>';
  const name = store.get('chatName') || form.name || '';
  return `<div class="panel"><div class="row"><h1 class="grow">💬 خدمة العملاء</h1><a class="btn" href="#">رجوع</a></div>
    <div class="muted">نرد عليك داخل هذه الصفحة. للأمور المستعجلة تواصل معنا على واتساب. لا تشارك رابط الصفحة مع أحد.</div>
    <div id="msgs" class="msgs" aria-live="polite">${bubbles(cm, 'c')}</div>
    <form id="chatform"><input name="name" placeholder="اسمك" maxlength="60" value="${esc(name)}" ${name ? 'hidden' : 'required'}>
      <div class="row"><input class="grow" name="text" id="ctext" maxlength="500" autocomplete="off" placeholder="اكتب رسالتك…" required><button class="primary">إرسال</button></div></form></div>`;
}
function startChat() {
  const box = document.getElementById('msgs'); if (box) box.scrollTop = box.scrollHeight;
  if (stopCm || DEMO || !fb) return;
  cmFor = cid();
  stopCm = fb.fs.onSnapshot(fb.fs.query(fb.fs.collection(fb.db, 'chats', cmFor, 'm'), fb.fs.orderBy('at')), snap => {
    cm = snap.docs.map(d => d.data());
    const el = document.getElementById('msgs');
    if (el) { el.innerHTML = bubbles(cm, 'c'); el.scrollTop = el.scrollHeight; }
  }, e => console.error(e));
}
function stopChat() { if (stopCm) { stopCm(); stopCm = null; cm = []; } }
async function sendChat(data) {
  const t = String(data.text || '').trim().slice(0, 500), name = String(data.name || store.get('chatName') || form.name || 'زبون').trim().slice(0, 60);
  if (!t) return;
  store.set('chatName', name);
  const c = cid(), b = fb.fs.writeBatch(fb.db);
  b.set(fb.fs.doc(fb.fs.collection(fb.db, 'chats', c, 'm')), { f: 'c', t, at: fb.fs.serverTimestamp() });
  b.set(fb.fs.doc(fb.db, 'chats', c), { name, last: t.slice(0, 100), at: fb.fs.serverTimestamp(), new: true });
  try { await b.commit(); } catch (e) { console.error(e); toast('تعذر الإرسال. تأكد من الإنترنت.', true); }
}
// الإدارة: قائمة المحادثات + محادثة مفتوحة
let chats = null, stopChats = null, am = [], stopAm = null, chatsReady = false;
function watchChats() {
  if (stopChats) stopChats();
  stopChats = null; chats = null; chatsReady = false; closeAdminChat();
  if (!user || DEMO) return;
  stopChats = fb.fs.onSnapshot(fb.fs.query(fb.fs.collection(fb.db, 'chats'), fb.fs.orderBy('at', 'desc'), fb.fs.limit(40)), snap => {
    chats = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (chatsReady) snap.docChanges().filter(c => c.type !== 'removed' && c.doc.data().new && c.doc.id !== ui.chatOpen).forEach(c => { toast('💬 رسالة جديدة من ' + c.doc.data().name); chime(); });
    chatsReady = true; paintChats();
  }, e => { console.error(e); chats = []; paintChats(); });
}
function closeAdminChat() { if (stopAm) stopAm(); stopAm = null; am = []; ui.chatOpen = ''; }
function chatPanel() {
  if (DEMO) return '<p class="muted">الدردشة تعمل بعد ربط قاعدة البيانات.</p>';
  if (ui.chatOpen) {
    const c = (chats || []).find(x => x.id === ui.chatOpen);
    return `<div class="row"><button data-act="chatBack">← المحادثات</button><b class="grow">${esc(c?.name || 'زبون')}</b><button class="danger" data-act="chatDel">${ui.confirm === 'chat' ? 'اضغط للتأكيد' : 'حذف'}</button></div>
      <div id="amsgs" class="msgs">${bubbles(am, 'a')}</div>
      <form id="achat"><div class="row"><input class="grow" name="text" maxlength="500" autocomplete="off" placeholder="اكتب ردك…" required><button class="primary">رد</button></div></form>`;
  }
  if (!chats) return '<p class="muted">جارٍ التحميل…</p>';
  return chats.map(c => `<div class="row line" data-chat="${esc(c.id)}"><div class="grow"><b>${c.new ? '🔴 ' : ''}${esc(c.name)}</b><div class="muted">${esc(c.last)}</div></div><button data-act="chatOpen" data-id="${esc(c.id)}">فتح</button></div>`).join('') || '<p class="muted">لا توجد محادثات.</p>';
}
function paintChats() {
  const el = document.getElementById('chatbox'); if (!el || (ui.chatOpen && document.activeElement?.closest('#achat'))) return;
  el.innerHTML = chatPanel(); const m = document.getElementById('amsgs'); if (m) m.scrollTop = m.scrollHeight;
}
function openAdminChat(id) {
  closeAdminChat(); ui.chatOpen = id; ui.confirm = '';
  stopAm = fb.fs.onSnapshot(fb.fs.query(fb.fs.collection(fb.db, 'chats', id, 'm'), fb.fs.orderBy('at')), snap => {
    am = snap.docs.map(d => d.data()); const el = document.getElementById('amsgs');
    if (el) { el.innerHTML = bubbles(am, 'a'); el.scrollTop = el.scrollHeight; }
  }, e => console.error(e));
  fb.fs.updateDoc(fb.fs.doc(fb.db, 'chats', id), { new: false }).catch(console.error);
  paintChats();
}

// ---------- النسخ الاحتياطي ----------
let restoring = null;
function download(name, type, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
const stamp = () => new Date().toISOString().slice(0, 10);
async function allOrders() {
  if (DEMO) return [];
  const snap = await fb.fs.getDocs(fb.fs.query(fb.fs.collection(fb.db, 'orders'), fb.fs.orderBy('n', 'desc')));
  return snap.docs.map(d => { const o = d.data(); return { ...o, at: o.at?.toDate ? o.at.toDate().toISOString() : '' }; });
}
// الخلية التي تبدأ برمز معادلة تُسبق بفاصلة عليا حتى لا ينفذها إكسل
const cell = v => '"' + String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""') + '"';
async function exportData(kind) {
  try {
    if (kind === 'json') { download('backup-perfumes-' + stamp() + '.json', 'application/json', JSON.stringify({ catalog })); toast('تم تنزيل نسخة العطور (بدون بيانات الزبائن)'); return; }
    const list = await allOrders();
    if (kind === 'csv') {
      const rows = [['رقم الطلب', 'التاريخ', 'الاسم', 'الهاتف', 'المنطقة', 'العنوان', 'العطور', 'التوصيل', 'المجموع', 'الحالة'],
        ...list.map(o => [o.n, o.at.slice(0, 10), o.name, o.phone, o.place, o.address, o.items.map(i => i.name + ' (' + i.sec + ') × ' + i.qty).join(' | '), o.fee, sum(o) + o.fee, STATUS[o.status] || o.status])];
      download('orders-' + stamp() + '.csv', 'text/csv;charset=utf-8', '\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n'));
    } else download('backup-' + stamp() + '.json', 'application/json', JSON.stringify({ catalog, orders: list }));
    toast('تم تنزيل الملف إلى «التنزيلات»');
  } catch (e) { console.error(e); toast('تعذر إنشاء الملف. تأكد من الإنترنت.', true); }
}
async function readBackup(file) {
  try {
    const c = JSON.parse(await file.text()).catalog;
    const ok = Array.isArray(c?.sections) && Array.isArray(c.products) && c.products.length && c.settings?.whatsapp
      && c.sections.every(x => x.id && x.name && x.price > 0 && x.size > 0) && c.products.every(x => x.id && x.n && x.s);
    if (!ok) throw new Error('bad file');
    restoring = c;
  } catch (e) { console.error(e); restoring = null; toast('هذا ليس ملف نسخة احتياطية صالحاً.', true); }
  render();
}
// ترتيب أبجدي عربي (يتجاهل «ال» التعريف) ما لم تختر الإدارة الترتيب اليدوي
const AR = new Intl.Collator('ar', { sensitivity: 'base', numeric: true });
const nameKey = n => String(n).trim().replace(/^ال(?=\S)/, '');
const ordered = list => catalog.settings.sort === 'manual' ? list : [...list].sort((a, b) => AR.compare(nameKey(a.n), nameKey(b.n)));
const FAQ = st => [
  ['كم مدة التوصيل؟', 'داخل بلد خلال يوم واحد غالباً، وللمحافظات من يومين إلى 4 أيام حسب المنطقة.'],
  ['هل العطور هي البراند الأصلي؟', 'لا، جميع عطورنا مستوحاة من براندات عالمية وليست البراند نفسه. وهي عطور مركزة تعبئة بجودة عالية، ونعمل منذ 2003 في بلد، صلاح الدين.'],
  ['كم أجور التوصيل؟', 'داخل بلد ' + money(st.insideFee) + '، وباقي المناطق والمحافظات ' + money(st.outsideFee) + '.'],
  ['كيف الدفع؟', 'الدفع نقداً عند الاستلام.'],
  ['هل أستطيع التعديل أو الإلغاء؟', 'نعم، تواصل معنا على واتساب برقم طلبك قبل خروج الطلب للتوصيل.']];
const faqList = st => (st.faq ?? FAQ(st)).map(x => Array.isArray(x) ? x : [x.q, x.a]);
const intl = ph => { let d = String(ph).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''); if (d.startsWith('0')) d = '964' + d.slice(1); return d; };
let custs = null;
async function loadCusts() {
  try {
    const by = {};
    (await allOrders()).filter(o => o.status !== 'cancelled' && o.status !== 'returned').forEach(o => {
      const k = intl(o.phone), c = by[k] || (by[k] = { k, name: o.name, n: 0, t: 0, last: '' });
      c.n++; c.t += sum(o) + o.fee; if (o.at > c.last) { c.last = o.at; c.name = o.name; }
    });
    custs = Object.values(by).sort((a, b) => b.n - a.n || b.t - a.t);
  } catch (e) { console.error(e); custs = []; toast('تعذر تحميل الزبائن.', true); }
  const el = document.getElementById('custs'); if (el) el.innerHTML = custList();
}
function custList() {
  if (DEMO) return '<p class="muted">القائمة تعمل بعد ربط قاعدة البيانات.</p>';
  if (!custs) return '<button data-act="custs">عرض الزبائن</button>';
  return `<p class="muted">${custs.length} زبون · الأوفى أولاً</p>` + custs.slice(0, 40).map(c => `<div class="row line"><div class="grow"><b>${esc(c.name)}</b>${c.n > 1 ? ' ⭐' : ''}
    <div class="muted" dir="ltr">${esc(c.k)}</div><div class="muted">${c.n} طلب · ${money(c.t)} · آخر طلب ${esc(c.last.slice(0, 10))}</div></div>
    <a class="btn green" target="_blank" rel="noopener" href="https://wa.me/${esc(c.k)}?text=${encodeURIComponent('مرحباً ' + c.name + '، معك عطور أحمد المركزة. شكراً لثقتك بنا، ولك علينا خصم خاص في طلبك القادم!')}">واتساب</a></div>`).join('') || '<p class="muted">لا يوجد زبائن بعد.</p>';
}
const backupPanel = () => `<section class="panel"><h2>النسخ الاحتياطي</h2>
  <button class="primary" data-act="backup">تنزيل نسخة العطور والإعدادات (آمنة)</button>
  <div class="muted">🔒 هذه النسخة لا تحتوي أي هاتف أو عنوان أو اسم زبون، ويمكنك رفعها أو حفظها بأمان.</div>
  <button data-act="csv">تنزيل الطلبات (ملف إكسل)</button>
  <div class="muted">⚠️ ملف الطلبات فيه هواتف الزبائن وعناوينهم. احفظه لنفسك فقط ولا ترفعه إلى GitHub أو أي موقع.</div>
  <label>استرجاع العطور من نسخة<input type="file" id="restore" accept=".json,application/json"></label>
  ${restoring ? `<div class="note">النسخة فيها ${restoring.products.length} عطر و${restoring.sections.length} قسم. ستحل محل العطور والأقسام الحالية، والطلبات لا تتغير.</div>
    <div class="row"><button class="danger" data-act="restore">نعم، استرجع</button><button data-act="noRestore">تراجع</button></div>` : ''}</section>`;

// ---------- أكواد الخصم ----------
let blocked = null;
async function loadBlocked() {
  if (DEMO || !user) return;
  try { blocked = (await fb.fs.getDocs(fb.fs.collection(fb.db, 'blocked'))).docs.map(d => ({ id: d.id, ...d.data() })); }
  catch (e) { console.error(e); blocked = []; toast('تعذر تحميل المحظورين. انشر القواعد الجديدة.', true); }
  const el = document.getElementById('blocked'); if (el) el.innerHTML = blockedList();
}
function blockedList() {
  if (DEMO) return '<p class="muted">الحظر يعمل بعد ربط قاعدة البيانات.</p>';
  if (!blocked) return '<p class="muted">جارٍ التحميل…</p>';
  return blocked.map(b => `<div class="row line" data-row data-id="${esc(b.id)}"><div class="grow"><b dir="ltr">${esc(b.id)}</b> <span class="muted">${esc(b.name || '')}</span></div><button data-act="unblock">إلغاء الحظر</button></div>`).join('') || '<p class="muted">لا يوجد أرقام محظورة.</p>';
}
async function countInstall(force) {
  try {
    if (DEMO || !fb || store.get('instSent') || (!force && !installed())) return;
    await fb.fs.setDoc(fb.fs.doc(fb.db, 'installs', cid()), { at: fb.fs.serverTimestamp() });
    store.set('instSent', 1);
  } catch (e) { console.error(e); }
}
let instN = null;
async function loadInstalls() {
  if (DEMO || !user) return;
  instN = '…';
  try { instN = (await fb.fs.getDocs(fb.fs.collection(fb.db, 'installs'))).docs.length; }
  catch (e) { console.error(e); instN = 'تعذر التحميل (انشر القواعد الجديدة)'; }
  const el = document.getElementById('instn'); if (el) el.textContent = instN;
}
let revs = null;
async function loadRevs() {
  if (DEMO || !user) return;
  try { revs = (await fb.fs.getDocs(fb.fs.query(fb.fs.collection(fb.db, 'reviews'), fb.fs.orderBy('at', 'desc'), fb.fs.limit(40)))).docs.map(d => ({ id: d.id, ...d.data() })); }
  catch (e) { console.error(e); revs = []; toast('تعذر تحميل التقييمات. انشر القواعد الجديدة.', true); }
  const el = document.getElementById('revs'); if (el) el.innerHTML = revsList();
}
function revsList() {
  if (DEMO) return '<p class="muted">التقييمات تعمل بعد ربط قاعدة البيانات.</p>';
  if (!revs) return '<p class="muted">جارٍ التحميل…</p>';
  if (!revs.length) return '<p class="muted">لا توجد تقييمات بعد. تظهر هنا بعد أن يقيّم الزبون طلبه المُسلَّم من صفحة التتبع.</p>';
  return revs.map(r => `<div class="row line"><div class="grow">${'⭐'.repeat(Math.min(5, Number(r.stars) || 0))} <b>${esc(r.name)}</b> <span class="muted">طلب ${esc(r.n)}</span><div>${esc(r.t)}</div></div>
    ${r.ok ? '<span class="note">معروض ✔</span>' : `<button class="primary" data-act="revOk" data-id="${esc(r.id)}">✅ اعتماد</button>`}<button class="danger" data-act="revDel" data-id="${esc(r.id)}">🗑️</button></div>`).join('');
}
let ideas = null;
async function loadIdeas() {
  if (DEMO || !user) return;
  try {
    ideas = (await fb.fs.getDocs(fb.fs.query(fb.fs.collection(fb.db, 'ideas'), fb.fs.orderBy('at', 'desc'), fb.fs.limit(50)))).docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) { console.error(e); ideas = []; toast('تعذر تحميل الأفكار. انشر القواعد الجديدة.', true); }
  const el = document.getElementById('ideas'); if (el) el.innerHTML = ideasList();
}
function ideasList() {
  if (DEMO) return '<p class="muted">الأفكار تعمل بعد ربط قاعدة البيانات.</p>';
  if (!ideas) return '<p class="muted">جارٍ التحميل…</p>';
  return '<button data-act="ideasRefresh">🔄 تحديث</button>' + (ideas.map(i => `<div class="row line" data-row data-id="${esc(i.id)}"><div class="grow"><b>${esc(i.name || 'زبون')}</b> <span class="muted">${esc(i.at?.toDate?.().toLocaleDateString('ar-IQ') || '')}</span><div>${esc(i.t)}</div></div><button class="danger" data-act="ideaDel">حذف</button></div>`).join('') || '<p class="muted">لا توجد أفكار بعد.</p>');
}
let codes = null;
async function loadCodes() {
  if (DEMO || !user) return;
  try { codes = (await fb.fs.getDocs(fb.fs.collection(fb.db, 'codes'))).docs.map(d => ({ code: d.id, ...d.data() })); }
  catch (e) { console.error(e); codes = []; toast('تعذر تحميل الأكواد. انشر القواعد الجديدة.', true); }
  const el = document.getElementById('codes'); if (el) el.innerHTML = codesList();
}
function codesList() {
  if (DEMO) return '<p class="muted">الأكواد تعمل بعد ربط قاعدة البيانات.</p>';
  if (!codes) return '<p class="muted">جارٍ التحميل…</p>';
  return codes.map(c => `<div class="row line" data-row data-code="${esc(c.code)}"><b class="grow" dir="ltr">${esc(c.code)} · ${c.pct}%</b>
    <button data-act="codeOn">${c.on ? '🟢 مفعّل' : '⚪ موقوف'}</button><button class="danger" data-act="codeDel">حذف</button></div>`).join('') || '<p class="muted">لا توجد أكواد.</p>';
}
const codeWrite = async (code, fn, msg) => {
  try { await fn(); toast(msg); await loadCodes(); } catch (e) { console.error(e); toast('لم يُحفظ. تأكد من الإنترنت ومن القواعد.', true); }
};

// ---------- الإدارة ----------
function moveProduct(id, d) {
  const list = adminFiltered(), i = list.findIndex(p => p.id === id), other = list[i + d];
  if (!other) return;
  save(c => { const a = c.products.findIndex(x => x.id === id), b = c.products.findIndex(x => x.id === other.id); if (a >= 0 && b >= 0) [c.products[a], c.products[b]] = [c.products[b], c.products[a]]; }, 'تم تغيير الترتيب');
}
function moveSection(id, d) {
  const i = catalog.sections.findIndex(x => x.id === id), other = catalog.sections[i + d];
  if (!other) return;
  save(c => { const a = c.sections.findIndex(x => x.id === id), b = c.sections.findIndex(x => x.id === other.id); if (a >= 0 && b >= 0) [c.sections[a], c.sections[b]] = [c.sections[b], c.sections[a]]; }, 'تم تغيير الترتيب');
}
const adminFiltered = () => { const q = ui.aq.trim().toLowerCase(); return catalog.products.filter(p => (!ui.atier || p.s === ui.atier) && (!ui.noIng || !p.ing) && pmatch(p, q)); };
const KEEP = 'صورة من الهاتف ✔';
// يصغّر الصورة المختارة ويحفظها ضمن بيانات المتجر (مناسبة لعدد محدود من العطور)
async function shrink(file, max = 320, q = 0.72) {
  const bmp = await createImageBitmap(file), k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', q);
}
document.addEventListener('change', async e => {
  const el = e.target; if (!el.matches?.('[data-edit=file],[data-edit=ingfile],[data-edit=adfile]') || !el.files[0]) return;
  const row = el.closest('[data-row]');
  if (el.dataset.edit === 'adfile') {
    try { row.dataset.pic = await shrink(el.files[0], 480, 0.7); toast('تم تجهيز الصورة. اضغط «حفظ» أسفل الإعلان.'); }
    catch (err) { console.error(err); toast('تعذر قراءة الصورة.', true); }
    return;
  }
  if (el.dataset.edit === 'ingfile') {
    try { row.dataset.ing = await shrink(el.files[0], 900, 0.78); toast('تم تجهيز صورة المكونات. اضغط «حفظ» بجانب العطر.'); }
    catch (err) { console.error(err); toast('تعذر قراءة الصورة. جرّب صورة أخرى.', true); }
    return;
  }
  try {
    row.dataset.pic = await shrink(el.files[0]);
    row.querySelector('[data-edit=img]').value = KEEP + ' (اضغط حفظ)';
    toast('تم تجهيز الصورة. اضغط «حفظ» بجانب العطر.');
  } catch (err) { console.error(err); toast('تعذر قراءة الصورة. جرّب صورة أخرى.', true); }
});
function adminList() {
  const all = adminFiltered();
  const secs = catalog.sections.map(s => [s.id, s.name]);
  const rows = all.slice(0, ui.alimit).map(p => `<div class="row line" data-row="${esc(p.id)}">
    <input class="grow" data-edit="n" value="${esc(p.n)}" aria-label="اسم العطر">
    <input class="grow" data-edit="insp" maxlength="60" placeholder="مستوحى من… (اختياري)" value="${esc(p.insp || '')}" aria-label="مستوحى من">
    <label class="btn pic">📷 ${p.img ? 'تغيير الصورة' : 'اختر صورة'}<input type="file" accept="image/*" hidden data-edit="file"></label>
    <button data-act="delPic">🗑️ حذف الصورة</button>
    <label class="btn pic">🧪 ${p.ing ? 'تغيير صورة المكونات ✔' : 'صورة المكونات'}<input type="file" accept="image/*" hidden data-edit="ingfile"></label>
    ${p.ing ? '<button data-act="delIng">🗑️ حذف المكونات</button>' : ''}
    <input class="grow" data-edit="img" dir="ltr" placeholder="أو مسار/رابط الصورة" value="${esc(p.img?.startsWith('data:') ? KEEP : p.img || '')}" aria-label="صورة العطر">
    <select class="grow" data-edit="s" aria-label="القسم">${options(secs, p.s)}</select>
    <input data-edit="q" type="number" min="0" inputmode="numeric" style="width:90px" placeholder="الكمية" value="${p.q != null ? p.q : ''}" aria-label="الكمية المتوفرة (فارغ = غير محدد)">
    <button data-act="pUp" aria-label="أعلى">▲</button><button data-act="pDown" aria-label="أسفل">▼</button><button data-act="pTop" aria-label="إلى المقدمة">⏫</button>
    <button class="primary" data-act="saveProduct">حفظ</button>
    <button data-act="stock">${p.out ? 'غير متوفر' : 'متوفر'}</button>
    <button data-act="hot" aria-pressed="${!!p.hot}">${p.hot ? '⭐ أكثر طلباً' : '☆ عادي'}</button>
    <button data-act="nw" aria-pressed="${!!p.nw}">${p.nw ? '🆕 جديد الأسبوع' : '▫️ ليس جديداً'}</button>
    <button class="danger" data-act="delProduct">${ui.confirm === p.id ? 'اضغط للتأكيد' : 'حذف'}</button></div>`).join('');
  return `${ui.noIng ? `<div class="note">🧪 يعرض العطور التي لا تملك صورة مكونات (${all.length}) <button data-act="noIngOff">إلغاء الفلتر</button></div>` : ''}<p class="muted">${all.length} عطر</p><button data-act="clearNew">${ui.confirm === 'cn' ? 'اضغط للتأكيد: إلغاء «جديد الأسبوع» عن الجميع' : '🧹 بدء أسبوع جديد (مسح علامة «جديد»)'}</button>${rows}${all.length > ui.alimit ? '<button data-act="amore">عرض المزيد</button>' : ''}`;
}
function productPage() {
  const id = decodeURIComponent(location.hash.slice(3)), p = product(id);
  if (!p || !section(p.s)) return `<section class="panel center"><h1>لم نجد هذا العطر</h1><p class="muted">ربما حُذف أو تغيّر اسمه.</p><a class="btn primary" href="#">تصفّح العطور</a></section>`;
  const key = nz(p.n), group = catalog.products.filter(x => nz(x.n) === key && section(x.s)).sort((a, b) => section(a.s).size - section(b.s).size || section(a.s).price - section(b.s).price);
  const lead = group.find(x => x.img) || group[0] || p, ing = group.find(x => x.ing), kind = x => /سوبر/.test(x.name) ? 'super' : /vip/i.test(x.name) ? 'vip' : 'basic', tg = { super: 'VIP سوبر', vip: 'VIP', basic: '' };
  const rows = group.map(x => { const sc = section(x.s), k = kind(x); return `<div class="vopt t-${k}${x.out ? ' vout' : ''}"><div class="vi">${tg[k] ? `<small>${tg[k]}</small>` : ''}<b class="pr">${money(sc.price)}</b><span>${esc(sc.size)} مل${x.out ? ' · غير متوفر' : ''}</span></div>${cart[x.id] && !x.out ? `<div class="vq"><button class="vb" data-act="sub" data-id="${esc(x.id)}" aria-label="إنقاص">−</button><b>${cart[x.id]}</b><button class="vb" data-act="add" data-id="${esc(x.id)}" aria-label="زيادة">+</button></div>` : `<button class="vb" data-act="add" data-id="${esc(x.id)}"${x.out ? ' disabled' : ''}>${x.out ? 'غير متوفر' : 'أضف للسلة'}</button>`}</div>`; }).join('');
  return `<section class="panel center"><div style="text-align:right"><a href="#">← كل العطور</a></div>
    <img src="${esc(photo(lead))}" alt="" style="max-height:240px;width:auto;max-width:70%;object-fit:contain;margin:8px auto;display:block" onerror="this.onerror=null;this.src='bottle.jpg'">
    <h1>${group.some(x => x.hot) ? '⭐ ' : ''}${esc(p.n)}</h1>
    ${group.find(x => x.insp) ? `<div class="insp">مستوحى من ${esc(group.find(x => x.insp).insp)}</div>` : ''}
    ${ing ? `<button class="link" data-act="ing" data-id="${esc(ing.id)}">🧪 مكونات العطر</button>` : ''}
    <h2 style="margin:14px 0 4px;text-align:right">اختر الحجم والسعر</h2>
    <div style="text-align:right">${rows}</div>
    <div class="row"><button class="gold grow" data-act="shareP" data-id="${esc(p.id)}">📤 شارك هذا العطر</button><a class="btn grow" href="#cart">🛒 السلة</a></div>
    <a class="btn primary" style="display:flex;margin-top:10px" href="#">🔎 اختر عطراً آخر لمتابعة الإضافة إلى السلة</a></section>`;
}
function sharedPage() {
  const ids = location.hash.slice(3).split('.').map(decodeURIComponent).filter(Boolean).slice(0, 40), list = dedupe(ids.map(product).filter(x => x && section(x.s)));
  return `<section class="panel center"><div style="text-align:right"><a href="#">← المتجر</a></div><h1>🎁 عطور مختارة لك</h1>${list.length ? `<button class="primary" data-act="addShared">أضف الكل إلى السلة</button>` : '<p class="muted">لم نجد عطوراً في هذه القائمة.</p>'}</section><div class="grid">${list.map(card).join('')}</div>`;
}
const refCodeOf = o => { const m = String(o.code || '').match(/AH[0-9A-Z]{5}/); return m && refOk(m[0]) ? m[0] : ''; };
function refAdmin() {
  const pct = Number(catalog.settings.refPct) || 0, all = new Map();
  [...(recent || []), ...(orders || [])].forEach(o => all.set(o.n, o));
  const list = [...all.values()], owner = {}, g = {};
  list.forEach(o => { const d = normPhone(o.phone); if (d) owner[refCode(d)] = o.name + ' · ' + o.phone; });
  list.filter(o => o.status !== 'cancelled' && o.status !== 'returned').forEach(o => { const c = refCodeOf(o); if (c) { const e = g[c] ||= { n: 0, v: 0 }; e.n++; e.v += sum(o); } });
  const rows = Object.entries(g).sort((a, b) => b[1].n - a[1].n).map(([c, e]) => `<div class="row line"><div class="grow"><b dir="ltr">${c}</b> <span class="muted">${esc(owner[c] || 'صاحب الكود غير ظاهر ضمن الطلبات المحمّلة')}</span></div><span>${e.n} طلب · ${money(e.v)}</span></div>`).join('');
  return `<section class="panel"><h2>🎁 الإحالات</h2>
    <p class="muted">${pct ? 'خصم الصديق الحالي ' + pct + '%. كل زبون يحصل على كود بعد طلبه، وعندما يشتري صديقه به تظهر الإحالة هنا لتكافئه بنفسك (كود خصم أو هدية).' : 'الإحالة متوقفة. فعّلها بكتابة نسبة خصم في «التوصيل والواتساب» ← كود الإحالة.'}</p>
    ${rows || '<p class="muted">لا توجد طلبات بأكواد إحالة بعد (من آخر شهرين).</p>'}</section>`;
}
function backupRemind() {
  const lb = Number(store.get('lastBackup')) || 0, days = lb ? Math.floor((Date.now() - lb) / 864e5) : null;
  if (days !== null && days < 7) return `<p class="muted">💾 آخر نسخة احتياطية من هذا الجهاز: قبل ${days ? days + ' يوم' : 'اليوم'}.</p>`;
  return `<section class="panel"><h2>💾 تذكير النسخة الاحتياطية</h2><p>${days === null ? 'لم تأخذ نسخة احتياطية من هذا الجهاز بعد.' : 'مضى ' + days + ' يوماً على آخر نسخة احتياطية.'} النسخة تحفظ العطور والأقسام والإعدادات ولا تحتوي بيانات الزبائن.</p><button class="primary" data-act="backup">⬇️ نزّل نسخة الآن</button></section>`;
}
let priceBlob = null, priceUrl = '';
async function priceImage(dark) {
  const W = 1080, P = 60, CW = (W - 2 * P - 24) / 2, CH = 170, G = 24;
  const kind = x => /سوبر/.test(x.name) ? 'super' : /vip/i.test(x.name) ? 'vip' : 'basic', tag = { super: 'VIP سوبر', vip: 'VIP', basic: '' };
  const bucket = x => x.size <= 40 ? 'a' : x.size <= 65 ? 'b' : 'c' + x.size, label = k => k === 'a' ? 'عطور 30 مل' : k === 'b' ? 'عطور 50 إلى 60 مل' : 'عطور ' + k.slice(1) + ' مل';
  const groups = {}; catalog.sections.forEach(x => (groups[bucket(x)] ||= []).push(x));
  const keys = Object.keys(groups).sort(), st = catalog.settings;
  const rowsOf = n => Math.ceil(n / 2);
  const bodyH = keys.reduce((t, k) => t + 90 + rowsOf(groups[k].length) * (CH + G) + 20, 0);
  const H = 400 + bodyH + 330, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const C = dark ? { bg: '#14110F', bg2: '#1F1A15', text: '#F3E9D7', mute: '#B9AE9C', gold: '#D4A64A', line: '#4A3A22' } : { bg: '#FBF6EE', bg2: '#F3E9D7', text: '#2B1D12', mute: '#6B5966', gold: '#96691F', line: '#D8C39A' };
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rr = (a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  const T = (t, a, b, size, color, weight = 700) => { x.font = `${weight} ${size}px Tahoma, "Noto Sans Arabic", sans-serif`; x.fillStyle = color; x.textAlign = 'center'; x.direction = 'rtl'; x.textBaseline = 'middle'; x.fillText(t, a, b); };
  // الرأس
  x.fillStyle = C.gold; x.fillRect(0, 0, W, 14);
  try { const im = new Image(); im.src = 'icon-512.png'; await new Promise((ok, no) => { im.onload = ok; im.onerror = no; }); x.save(); rr(W / 2 - 90, 50, 180, 180, 36); x.clip(); x.drawImage(im, W / 2 - 90, 50, 180, 180); x.restore(); } catch (e) { /* بدون شعار */ }
  T('عطور أحمد المركزة', W / 2, 285, 68, C.text, 800);
  T('قائمة الأسعار', W / 2, 350, 38, C.gold, 700);
  let y = 400;
  keys.forEach(k => {
    T(label(k), W / 2, y + 36, 44, C.text, 800); x.fillStyle = C.line; x.fillRect(P, y + 36, 150, 2); x.fillRect(W - P - 150, y + 36, 150, 2); y += 90;
    const list = groups[k];
    list.forEach((sec, i) => {
      const last = i === list.length - 1 && list.length % 2 === 1, w = last ? W - 2 * P : CW, col = i % 2, a = last ? P : (col === 0 ? W - P - CW : P), b = y + Math.floor(i / 2) * (CH + G), kd = kind(sec);
      rr(a, b, w, CH, 30);
      if (kd === 'vip') { const gr = x.createLinearGradient(a, b, a + w, b + CH); gr.addColorStop(0, '#F6E4AE'); gr.addColorStop(1, '#C9962D'); x.fillStyle = gr; }
      else if (kd === 'super') { const gr = x.createLinearGradient(a, b, a + w, b + CH); gr.addColorStop(0, '#3B2A1A'); gr.addColorStop(1, '#120A0B'); x.fillStyle = gr; }
      else x.fillStyle = dark ? '#251F19' : '#FFFDF9';
      x.fill(); x.lineWidth = 3; x.strokeStyle = kd === 'basic' ? C.line : '#B8893B'; x.stroke();
      const fg = kd === 'super' ? '#F6E4AE' : kd === 'vip' ? '#2B1D12' : C.text;
      if (tag[kd]) T(tag[kd], a + w / 2, b + 38, 30, fg, 700);
      T(money(sec.price), a + w / 2, b + (tag[kd] ? 92 : 76), 54, fg, 800);
      T(sec.size + ' مل', a + w / 2, b + CH - 30, 28, fg, 500);
    });
    y += rowsOf(list.length) * (CH + G) + 20;
  });
  // الذيل
  const num = n => { const d = String(n || '').replace(/\D/g, ''); return d.startsWith('964') ? '0' + d.slice(3) : d; };
  rr(P, y + 10, W - 2 * P, 230, 30); x.fillStyle = dark ? '#251F19' : '#FFFFFF'; x.fill(); x.lineWidth = 2; x.strokeStyle = C.line; x.stroke();
  T('🚚 التوصيل: داخل بلد ' + money(st.insideFee) + ' · المحافظات ' + money(st.outsideFee), W / 2, y + 60, 32, C.text, 700);
  if (Number(st.freeFrom) > 0) T('توصيل مجاني للطلبات فوق ' + money(st.freeFrom), W / 2, y + 112, 30, C.gold, 700);
  T('📞 ' + [num(st.whatsapp2), num(st.whatsapp)].filter(Boolean).join('  ·  '), W / 2, y + 170, 36, C.text, 800);
  T(siteUrl().replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, y + 215, 26, C.mute, 500);
  T('جميع العطور مستوحاة من براندات عالمية، وليست البراند نفسه.', W / 2, y + 290, 24, C.mute, 500);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
function priceAdmin() {
  return `<section class="panel"><h2>🖼️ قائمة الأسعار كصورة</h2>
    <p class="muted">تصنع صورة أنيقة بأقسامك وأسعارك وأجور التوصيل وأرقامك، جاهزة لترسلها في واتساب أو تنشرها حالة.</p>
    <div class="chips"><button class="primary" data-act="priceMake" data-id="l">☀️ نسخة فاتحة</button><button data-act="priceMake" data-id="d">🌙 نسخة داكنة</button></div>
    <div id="pricebox" style="margin-top:10px"></div></section>`;
}
const lowLimit = () => { const v = catalog.settings.lowQ; return v == null ? 3 : Number(v) || 0; };
function lowPanel() {
  const lim = lowLimit(); if (lim <= 0) return '';
  const low = catalog.products.filter(p => p.q != null && Number(p.q) <= lim && !p.out && section(p.s));
  if (!low.length) return '';
  return `<section class="panel"><h2>⚠️ عطور قاربت على النفاد (${low.length})</h2>${low.slice(0, 25).map(p => `<div class="row line"><span class="grow">${esc(p.n)} <span class="muted">${esc(section(p.s).name)}</span></span><b>${Number(p.q) <= 0 ? 'نفدت' : 'باقي ' + p.q}</b></div>`).join('')}${low.length > 25 ? '<p class="muted">…والمزيد.</p>' : ''}<p class="muted">يمكنك تغيير حدّ التنبيه من «التوصيل والواتساب».</p></section>`;
}
function seasonActive() {
  const sn = catalog?.settings?.season; if (!sn || !sn.on || !sn.from || !sn.to) return null;
  const t = new Date().toLocaleDateString('sv');
  return sn.from <= t && t <= sn.to ? sn : null;
}
function seasonAdmin() {
  const sn = catalog.settings.season || {};
  return `<form class="panel" id="season"><h2>🌙 موسم المناسبات</h2>
    <p class="muted">يغيّر ألوان المتجر وينشر إعلاناً تلقائياً بين تاريخين، ثم يعود كل شيء لوضعه الطبيعي.</p>
    <label>اسم المناسبة<input name="name" maxlength="40" placeholder="مثلاً: رمضان كريم" value="${esc(sn.name || '')}"></label>
    <label>من تاريخ<input name="from" type="date" value="${esc(sn.from || '')}"></label>
    <label>إلى تاريخ<input name="to" type="date" value="${esc(sn.to || '')}"></label>
    <label>المظهر<select name="preset">${THEMES.map((x, i) => `<option value="${i}"${Number(sn.preset) === i ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></label>
    <label>نص الإعلان (اختياري)<input name="notice" maxlength="150" placeholder="مثلاً: خصم 10% طوال الشهر" value="${esc(sn.notice || '')}"></label>
    <label class="row"><input name="on" type="checkbox" style="width:auto;min-height:0"${sn.on ? ' checked' : ''}> تفعيل الموسم</label>
    <p class="muted">${seasonActive() ? '✅ الموسم يعمل الآن.' : sn.on ? '⏳ مفعّل، لكنه خارج التواريخ حالياً.' : 'غير مفعّل.'}</p>
    <button class="primary">حفظ الموسم</button></form>`;
}
function bulkAdmin() {
  return `<form class="panel" id="bulk"><h2>➕ إضافة عطور دفعة واحدة</h2>
    <label>القسم<select name="s">${catalog.sections.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label>
    <label>أسماء العطور (كل اسم في سطر، أو افصل بفاصلة)<textarea name="names" rows="6" placeholder="فهرنهايت&#10;سيجار&#10;كوبرا"></textarea></label>
    <p class="muted">الموجود في القسم نفسه لا يُكرَّر.</p>
    <button class="primary">أضف العطور</button></form>`;
}
const catBytes = () => { try { return new Blob([JSON.stringify(catalog)]).size; } catch { return JSON.stringify(catalog).length; } };
function sizeAdmin() {
  const b = catBytes(), pc = Math.min(100, Math.round(b * 100 / 1048576)), pics = catalog.products.filter(p => String(p.img || '').startsWith('data:')).length;
  return `<section class="panel"><h2>🗜️ حجم الكتالوج وسرعة المتجر</h2>
    <div class="total"><span>حجم بيانات المتجر</span><b>${Math.round(b / 1024)} ك.ب من 1024</b></div>
    <div style="height:10px;border-radius:6px;background:#0002;overflow:hidden"><i style="display:block;height:100%;width:${pc}%;background:${pc > 85 ? '#C62828' : '#96691F'}"></i></div>
    <p class="muted">الصور المحفوظة داخل الكتالوج: ${pics}. كلما صغر الحجم فُتح المتجر أسرع.</p>
    <button data-act="compress">${ui.confirm === 'cmp' ? 'اضغط للتأكيد: ضغط الصور' : '🗜️ ضغط صور العطور'}</button>
    ${ui.confirm === 'cmp' ? '<p class="muted">سيُعاد ضغط الصور بجودة أقل قليلاً ولا يمكن التراجع، فخذ نسخة احتياطية أولاً.</p>' : ''}</section>`;
}
function adminPage() {
  if (!DEMO && !user) {
    return `<form class="panel" id="login"><h1>دخول الإدارة</h1>
      <label>البريد الإلكتروني<input name="email" type="email" dir="ltr" required autocomplete="username"></label>
      <label>كلمة السر<input name="password" type="password" dir="ltr" required autocomplete="current-password"></label>
      <button class="primary">دخول</button></form>`;
  }
  const secs = catalog.sections.map(s => [s.id, s.name]);
  const st = catalog.settings;
  const secRows = catalog.sections.map(s => `<div class="row line" data-row="${esc(s.id)}">
    <label class="grow">الاسم<input data-edit="name" value="${esc(s.name)}"></label>
    <label>السعر<input data-edit="price" type="number" min="0" value="${esc(s.price)}"></label>
    <label>الحجم (مل)<input data-edit="size" type="number" min="0" value="${esc(s.size)}"></label>
    <button data-act="sUp" aria-label="أعلى">▲</button><button data-act="sDown" aria-label="أسفل">▼</button>
    <button class="primary" data-act="saveSection">حفظ</button>
    <button class="danger" data-act="delSection">${ui.confirm === s.id ? 'اضغط للتأكيد' : 'حذف'}</button></div>`).join('');
  return `<div class="row"><h1 class="grow">إدارة المتجر</h1>${DEMO ? '' : '<button data-act="logout">خروج</button>'}</div>
    <section class="panel"><h2>💬 الدردشة مع الزبائن</h2><div id="chatbox">${chatPanel()}</div></section>
    ${backupRemind()}
    ${lowPanel()}
    ${hoursPanel()}
    <section class="panel"><h2>ملخص المبيعات</h2><div id="sales">${summary() || '<p class="muted">جارٍ الحساب…</p>'}</div></section>
    <section class="panel"><h2>📊 تقرير المبيعات</h2>
      <div class="chips">${[['7', 'آخر 7 أيام'], ['30', 'آخر 30 يوماً'], ['m', 'هذا الشهر'], ['pm', 'الشهر الماضي']].map(([k, n]) => `<button data-act="rp" data-id="${k}" class="${(ui.rp || '7') === k ? 'primary' : ''}">${n}</button>`).join('')}</div>
      <div id="report">${reportBody()}</div></section>
    <section class="panel"><h2>⭐ تقييمات الزبائن</h2><div id="revs">${revsList()}</div></section>
    <section class="panel"><h2>الطلبات</h2>
      <div id="obanner">${bannerHtml()}</div>
      <div class="chips" id="obr">${obrChips()}</div>
      <input type="search" id="oq" placeholder="ابحث برقم الطلب أو الاسم أو الهاتف" aria-label="ابحث في الطلبات" value="${esc(ui.oq)}">
      <div id="olist">${orderList()}</div></section>
    <form class="panel" id="addProduct"><h2>إضافة عطر</h2>
      <label>اسم العطر<input name="n" required></label><label>القسم<select name="s">${options(secs, ui.atier)}</select></label>
      <button class="primary">إضافة</button></form>
    <section class="panel"><h2>العطور</h2>
      <div class="row"><input class="grow" type="search" id="aq" placeholder="ابحث باسم عطرك هنا…" aria-label="ابحث" value="${esc(ui.aq)}">
      <select class="grow" id="atier" aria-label="تصفية حسب القسم">${options([['', 'كل الأقسام'], ...secs], ui.atier)}</select></div>
      <div id="alist">${adminList()}</div></section>
    <section class="panel"><h2>الأقسام والأسعار</h2>${secRows}<button data-act="addSection">+ قسم جديد</button></section>
    <form class="panel" id="faq"><h2>الأسئلة الشائعة</h2>
      <label>كل سؤال في سطر بالشكل: السؤال | الجواب (اتركه فارغاً لإخفاء القسم)<textarea name="faq" rows="7">${esc(faqList(st).map(x => x.join(' | ')).join('\n'))}</textarea></label>
      <button class="primary">حفظ</button></form>
    <form class="panel" id="reviews"><h2>آراء الزبائن</h2>
      <label>كل رأي في سطر بالشكل: الاسم | النص (اتركه فارغاً لإخفاء القسم)<textarea name="reviews" rows="5" placeholder="علي | عطر ثابت وريحته حلوة">${esc((st.reviews || []).map(r => r.n + ' | ' + r.t).join('\n'))}</textarea></label>
      <button class="primary">حفظ</button></form>
    <form class="panel" id="pick"><h2>عطر اليوم</h2>
      <label>اكتب اسم العطر واختره من القائمة (اتركه فارغاً لإخفائه)<input name="pick" list="pickList" autocomplete="off" value="${esc(product(st.pick) ? product(st.pick).n + ' | ' + (section(product(st.pick).s)?.name || '') : '')}"></label>
      <datalist id="pickList">${catalog.products.filter(p => section(p.s)).map(p => `<option value="${esc(p.n + ' | ' + section(p.s).name)}">`).join('')}</datalist>
      <button class="primary">حفظ</button></form>
    ${refAdmin()}
    ${priceAdmin()}
    ${themeAdmin()}
    ${seasonAdmin()}
    ${bulkAdmin()}
    ${sizeAdmin()}
    ${adsAdmin()}
    <form class="panel" id="notice"><h2>الإعلان أعلى المتجر</h2>
      <label>النص (اتركه فارغاً لإخفائه)<textarea name="notice" rows="2" maxlength="200" placeholder="مثلاً: توصيل مجاني هذا الأسبوع">${esc(st.notice || '')}</textarea></label>
      <button class="primary">حفظ الإعلان</button></form>
    <section class="panel"><h2>أكواد الخصم</h2>
      <form class="row" id="addCode"><input class="grow" name="code" dir="ltr" placeholder="الكود مثل AHMED10" required pattern="[A-Za-z0-9_\\-]{3,20}"><input name="pct" type="number" min="1" max="100" placeholder="النسبة %" required style="width:110px"><button class="primary">إضافة</button></form>
      <div id="codes">${codesList()}</div></section>
    <form class="panel" id="settings"><h2>التوصيل والواتساب</h2>
      <label>ترتيب العطور للزبائن<select name="sort"><option value="alpha"${st.sort !== 'manual' ? ' selected' : ''}>أبجدي (أ، ب، ت…)</option><option value="manual"${st.sort === 'manual' ? ' selected' : ''}>يدوي (حسب أزرار ▲ ▼)</option></select></label>
      <label>توصيل مجاني للطلبات فوق (0 = غير مفعّل)<input name="freeFrom" type="number" min="0" step="1000" value="${esc(st.freeFrom || 0)}"></label>
      <label>عرض الباقة: عدد العطور المطلوب (0 = غير مفعّل)<input name="bn" type="number" min="0" max="10" value="${esc(st.bundle?.n || 0)}"></label>
      <label>عرض الباقة: نسبة الخصم %<input name="bp" type="number" min="0" max="50" value="${esc(st.bundle?.pct || 0)}"></label>
      <label>كود الإحالة: نسبة خصم الصديق % (0 = إيقاف)<input name="refPct" type="number" min="0" max="50" value="${esc(st.refPct || 0)}"></label>
      <label>نبّهني عندما تقل كمية العطر عن (0 = إيقاف)<input name="lowQ" type="number" min="0" value="${esc(st.lowQ == null ? 3 : st.lowQ)}"></label>
      <label>أجور داخل بلد<input name="insideFee" type="number" min="0" required value="${esc(st.insideFee)}"></label>
      <label>قناة تنبيه الفرع الأول (أحمد) في تطبيق ntfy، حروف إنجليزية وأرقام فقط<input name="ntfy1" dir="ltr" maxlength="60" placeholder="مثال: ahp-k7x2m9" value="${esc(st.ntfy1 || '')}"></label>
      <label>قناة تنبيه الفرع الثاني (راجي)<input name="ntfy2" dir="ltr" maxlength="60" placeholder="مثال: ahp-q4w8z1" value="${esc(st.ntfy2 || '')}"></label>
      <button type="button" data-act="ntfyTest">🔔 أرسل تنبيهاً تجريبياً للفرعين (بعد الحفظ)</button>
      <label>أجور الأطراف والمحافظات<input name="outsideFee" type="number" min="0" required value="${esc(st.outsideFee)}"></label>
      <label>حدود مدينة بلد بالكيلومتر (من مركز المدينة). من يختار «داخل بلد» يجب أن يحدد موقعه، وإن كان أبعد من هذا الرقم تُحسب عليه أجرة الأطراف. (0 = إيقاف التحقق)<input name="cityKm" type="number" min="0" max="50" step="0.5" value="${esc(st.cityKm == null ? 5 : st.cityKm)}"></label>
      <label>واتساب الفرع الثاني (راجي) بالصيغة الدولية<input name="whatsapp" dir="ltr" required pattern="964[0-9]{10}" value="${esc(st.whatsapp)}"></label>
      <label>عنوان الفرع الأول<input name="addr1" maxlength="150" value="${esc(st.addr1 ?? BR_ADDR[0])}"></label>
      <label>رابط خريطة الفرع الأول (اختياري، رابط Google Maps)<input name="map1" dir="ltr" placeholder="https://maps.app.goo.gl/…" value="${esc(st.map1 ?? BR_MAP[0])}"></label>
      <label>عنوان الفرع الثاني<input name="addr2" maxlength="150" value="${esc(st.addr2 ?? BR_ADDR[1])}"></label>
      <label>رابط خريطة الفرع الثاني (اختياري)<input name="map2" dir="ltr" placeholder="https://maps.app.goo.gl/…" value="${esc(st.map2 ?? BR_MAP[1])}"></label>
      <label>واتساب الفرع الأول (أحمد)<input name="whatsapp2" dir="ltr" pattern="964[0-9]{10}" value="${esc(second())}"></label>
      <button class="primary">حفظ</button></form>
    <section class="panel"><h2>🚫 الأرقام المحظورة</h2><div class="muted">الرقم المحظور لا يستطيع إرسال طلبات. تحظره من بطاقة طلبه.</div><div id="blocked">${blockedList()}</div></section>
    <section class="panel"><h2>📲 من ثبّتوا التطبيق</h2><div class="total"><span>عدد الهواتف</span><b id="instn">${esc(instN ?? '…')}</b></div><div class="muted">يُحسب كل هاتف مرة واحدة عندما يفتح التطبيق المثبّت. الأعداد قبل هذا التحديث لا تُحتسب إلا بعد فتح الزبون للتطبيق.</div></section>
    <section class="panel"><h2>💡 أفكار الزبائن</h2><div id="ideas">${ideasList()}</div></section>
    <section class="panel"><h2>الزبائن</h2><div id="custs">${custList()}</div></section>
    ${backupPanel()}`;
}

// ---------- العرض والأحداث ----------
function render() {
  if (!catalog) return;
  if (!/^#admin/.test(location.hash)) themePrev = null;
  applyTheme(); paintAi();
  if (location.hash === '#admin' && user && !codes) loadCodes();
  if (location.hash === '#admin' && user && !ideas) loadIdeas();
  if (location.hash === '#admin' && user && instN === null) loadInstalls();
  if (location.hash === '#admin' && user && revs === null) loadRevs();
  if (location.hash === '#admin' && user && !blocked) loadBlocked();
  wasOpen = isOpen();
  view.innerHTML = /^#p\//.test(location.hash) ? productPage() : /^#f\//.test(location.hash) ? sharedPage() : location.hash === '#admin' ? adminPage() : location.hash === '#cart' ? cartPage() : location.hash === '#blend' ? blendPage() : location.hash === '#track' ? trackPage() : location.hash === '#chat' ? chatPage() : location.hash === '#help' ? helpPage() : shopPage();
  if (location.hash === '#chat') startChat(); else stopChat();
  const n = lines().reduce((a, l) => a + l.qty, 0);
  document.getElementById('count').textContent = n;
  const bar = document.getElementById('cartbar'), show = n > 0 && !['#cart', '#admin', '#chat'].includes(location.hash);
  bar.hidden = !show; document.body.classList.toggle('hascart', show);
  const bn = document.getElementById('bnav'), hh = location.hash || '#';
  if (bn) { bn.hidden = hh === '#admin'; document.body.classList.toggle('hasnav', hh !== '#admin'); bn.querySelectorAll('a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === hh)); const bc = document.getElementById('bcn'); bc.textContent = n; bc.hidden = !n; }
  if (show) { document.getElementById('cbn').textContent = n; document.getElementById('cbt').textContent = money(lines().reduce((t, l) => t + l.total, 0)); }
}

const actions = {
  priceMake: async id => {
    const box = document.getElementById('pricebox'); if (!box) return; box.innerHTML = '<p class="muted">جارٍ إنشاء الصورة…</p>';
    try {
      priceBlob = await priceImage(id === 'd'); if (priceUrl) URL.revokeObjectURL(priceUrl); priceUrl = URL.createObjectURL(priceBlob);
      box.innerHTML = `<img src="${priceUrl}" alt="قائمة الأسعار" style="width:100%;border-radius:14px;border:1px solid #0002"><div class="chips" style="margin-top:8px"><button class="primary" data-act="priceShare">📤 مشاركة</button><button data-act="priceSave">⬇️ حفظ في الهاتف</button></div>`;
    } catch (e) { console.error(e); box.innerHTML = '<p class="muted">تعذّر إنشاء الصورة.</p>'; }
  },
  priceSave: () => { if (!priceBlob) return; const a = document.createElement('a'); a.href = priceUrl; a.download = 'اسعار-عطور-احمد.png'; document.body.append(a); a.click(); a.remove(); },
  priceShare: async () => {
    if (!priceBlob) return; const f = new File([priceBlob], 'اسعار-عطور-احمد.png', { type: 'image/png' });
    try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: 'قائمة أسعار عطور أحمد المركزة' }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
    actions.priceSave(); toast('تم حفظ الصورة، أرسلها من المعرض.');
  },
  shareP: id => { const p = product(id); if (!p) return; shareOut(p.n, 'عطر ' + p.n + ' من عطور أحمد المركزة 🌹', siteUrl() + '#p/' + encodeURIComponent(id)); },
  shareFav: () => { const ids = favs.filter(usable); if (!ids.length) return toast('لا توجد عطور متوفرة في مفضلتك.', true); shareOut('عطوري المفضلة', 'هذه عطوري المفضلة من عطور أحمد المركزة 🌹', siteUrl() + '#f/' + ids.slice(0, 40).map(encodeURIComponent).join('.')); },
  shareRef: c => { const pct = Number(catalog.settings.refPct) || 0; shareOut('خصم من عطور أحمد المركزة', 'استخدم كود ' + c + ' في متجر عطور أحمد المركزة واحصل على خصم ' + pct + '% على طلبك 🌹', siteUrl()); },
  addShared: () => {
    const ids = location.hash.slice(3).split('.').map(decodeURIComponent).filter(x => usable(x)); if (!ids.length) return toast('هذه العطور غير متوفرة حالياً.', true);
    ids.forEach(id => { cart[id] = Math.min((cart[id] || 0) + 1, 20); }); store.set('cart', cart); store.set('cartAt', Date.now()); toast('أُضيف ' + ids.length + ' عطر إلى السلة'); location.hash = '#cart';
  },
  goCart: () => { location.hash = '#cart'; },
  rp: id => { ui.rp = id; render(); },
  rateStar: id => { tracking.stars = Number(id); render(); },
  rateSend: async () => {
    const n = tracking.rate, stars = tracking.stars || 5, t = (document.getElementById('rt')?.value || '').trim().slice(0, 200), name = ((document.getElementById('rn')?.value || '').trim() || 'زبون').slice(0, 60);
    if (!n) return; if (!t) return toast('اكتب رأيك بجملة قصيرة.', true);
    try { await fb.fs.setDoc(fb.fs.doc(fb.db, 'reviews', String(n)), { n, name, stars, t, at: fb.fs.serverTimestamp() }); store.set('rated' + n, 1); tracking.rate = null; tracking.rt = ''; tracking.result = 'شكراً لتقييمك 🌹 سيظهر بعد مراجعة الإدارة.'; render(); }
    catch (e) { console.error(e); toast('تعذّر الإرسال، أو أن هذا الطلب قُيِّم من قبل.', true); }
  },
  revOk: async id => {
    const r = (revs || []).find(x => x.id === id); if (!r) return;
    const ok = await save(c => { c.settings = { ...c.settings, reviews: [...(c.settings.reviews || []), { n: r.name, t: r.t, s: Number(r.stars) || 5 }].slice(-12) }; }, 'تم اعتماد التقييم وظهر في المتجر');
    if (ok) { try { await fb.fs.updateDoc(fb.fs.doc(fb.db, 'reviews', id), { ok: true }); r.ok = true; } catch (e) { console.error(e); } const el = document.getElementById('revs'); if (el) el.innerHTML = revsList(); }
  },
  revDel: async id => { try { await fb.fs.deleteDoc(fb.fs.doc(fb.db, 'reviews', id)); revs = (revs || []).filter(x => x.id !== id); const el = document.getElementById('revs'); if (el) el.innerHTML = revsList(); toast('تم حذف التقييم'); } catch (e) { console.error(e); toast('تعذر الحذف.', true); } },
  compress: async () => {
    if (ui.confirm !== 'cmp') { ui.confirm = 'cmp'; return render(); }
    ui.confirm = ''; toast('جارٍ ضغط الصور… انتظر قليلاً');
    const map = {}; let saved = 0;
    for (const p of catalog.products) {
      if (!String(p.img || '').startsWith('data:') || p.img.length < 9000) continue;
      try { const d = await shrink(await (await fetch(p.img)).blob(), 300, 0.6); if (d.length < p.img.length * 0.9) { saved += p.img.length - d.length; map[p.id] = d; } } catch (e) { console.error(e); }
    }
    const n = Object.keys(map).length;
    if (!n) { render(); return toast('الصور مضغوطة أصلاً ولا يوجد ما يُوفَّر.'); }
    save(c => { c.products.forEach(p => { if (map[p.id]) p.img = map[p.id]; }); }, 'تم ضغط ' + n + ' صورة ووفّرت ' + Math.round(saved / 1024) + ' ك.ب');
  },
  labelOrder: id => {
    const o = orders.find(x => x.n === Number(id)); if (!o) return;
    const html = `<!doctype html><html dir="rtl"><meta charset="utf-8"><title>ملصق ${o.n}</title><style>@page{size:100mm 150mm;margin:4mm}body{font:18px Tahoma,sans-serif;margin:0}h1{font-size:30px;margin:0 0 6px;text-align:center}p{margin:6px 0}.b{border:2px solid #000;padding:8px;margin-top:8px;text-align:center;font-size:26px;font-weight:bold}</style>
      <h1>#${o.n}</h1><p><b>${esc(o.name)}</b></p><p dir="ltr" style="text-align:right;font-size:24px">${esc(o.phone)}</p><p>${esc(o.place)}</p><p>${esc(o.address).replace(/\n/g, '<br>')}</p><div class="b">المبلغ: ${money(sum(o) + Number(o.fee))}${inCity(o) ? ' عدا أجور التوصيل' : ''}</div><p style="text-align:center;font-size:14px">عطور أحمد المركزة</p>`;
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9px'; document.body.append(f); f.srcdoc = html;
    f.onload = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); };
  },
  thPick: i => { const x = THEMES[Number(i)]; if (!x) return; themePrev = { bg: x[1], card: x[2], main: x[3], head: x[4], text: x[5] }; applyTheme(); const p = document.querySelector('[data-th]'); THKEYS.forEach(k => { const e = document.querySelector('[data-th="' + k + '"]'); if (e) e.value = themePrev[k]; }); toast('تجربة: ' + x[0] + ' (لم تُحفظ بعد)'); },
  thSave: async () => { const t = { ...(themePrev || catalog.settings.theme || {}) }; const ok = await save(c => { c.settings = { ...c.settings, theme: t }; }, 'تم حفظ ألوان المتجر'); if (ok) themePrev = null; },
  thReset: async () => { const ok = await save(c => { const { theme, ...rest } = c.settings; c.settings = rest; }, 'تمت إعادة الألوان الأصلية'); if (ok) { themePrev = null; applyTheme(); } },
  reload: () => location.reload(),
  ideasRefresh: () => { ideas = null; loadIdeas(); },
  ideaDel: async (_, row) => { try { await fb.fs.deleteDoc(fb.fs.doc(fb.db, 'ideas', row.dataset.id)); toast('تم حذف الفكرة'); ideas = ideas.filter(i => i.id !== row.dataset.id); document.getElementById('ideas').innerHTML = ideasList(); } catch (e) { console.error(e); toast('لم تُحذف الفكرة.', true); } },
  delPic: (_, row) => {
    const id = row.dataset.row;
    if (row.dataset.pic) { row.dataset.pic = ''; row.querySelector('[data-edit=img]').value = catalog.products.find(x => x.id === id)?.img?.startsWith('data:') ? KEEP : ''; return toast('أُلغيت الصورة المختارة'); }
    if (!catalog.products.find(x => x.id === id)?.img) return toast('لا توجد صورة لحذفها.', true);
    save(c => { const p = c.products.find(x => x.id === id); if (p) delete p.img; }, 'تم حذف الصورة');
  },
  delIng: async (_, row) => {
    const id = row.dataset.row;
    try { await fb.fs.deleteDoc(fb.fs.doc(fb.db, 'notes', id)); } catch (e) { console.error(e); return toast('لم تُحذف صورة المكونات.', true); }
    delete ingCache[id]; save(c => { const p = c.products.find(x => x.id === id); if (p) delete p.ing; }, 'تم حذف صورة المكونات');
  },
  ing: id => showIng(id),
  adDot: i => { ui.adPause = Date.now() + 8000; adShow(Number(i)); },
  adGo: i => { ui.adPause = Date.now() + 8000; const a = liveAds()[Number(i)]; if (a) adGo(a); },
  adAdd: () => save(c => { const l = c.settings.ads = c.settings.ads || []; if (l.length < 6) l.push({ id: 'a' + Date.now().toString(36), t: 'إعلان جديد', s: '', c: 'gold', to: '', on: false }); }, 'أُضيف إعلان. عدّله ثم فعّله واحفظ.'),
  adDel: (_, row) => { const id = row.dataset.row; save(c => { c.settings.ads = (c.settings.ads || []).filter(a => a.id !== id); }, 'تم حذف الإعلان'); },
  adNoPic: (_, row) => { const id = row.dataset.row; save(c => { const a = (c.settings.ads || []).find(x => x.id === id); if (a) delete a.img; }, 'تم حذف صورة الإعلان'); },
  adSave: (_, row) => {
    const id = row.dataset.row, g = k => row.querySelector(`[data-edit=${k}]`), t = g('t').value.trim(), url = g('url').value.trim(), pic = row.dataset.pic || '';
    if (!t) return toast('اكتب عنوان الإعلان.', true);
    if (url && !/^https:\/\/\S{4,300}$/.test(url)) return toast('الرابط يجب أن يبدأ بـ https', true);
    if (pic && new Blob([JSON.stringify(catalog)]).size + pic.length > 900000) return toast('امتلأت المساحة. احذف بعض الصور ثم أعد المحاولة.', true);
    const sel = g('to').value;
    save(c => {
      const a = (c.settings.ads || []).find(x => x.id === id); if (!a) return;
      Object.assign(a, { t: t.slice(0, 60), s: g('s').value.trim().slice(0, 90), c: g('c').value, on: g('on').checked });
      a.to = url || (sel === 'x' ? a.to : sel);
      if (pic) a.img = pic;
    }, 'تم حفظ الإعلان');
  },
  voice: startVoice,
  aiVoice: aiListen,
  aiClose: () => aiOpen(false),
  noIngOff: () => { ui.noIng = false; ui.alimit = 30; render(); },
  aiClear: () => { aiLog.length = 0; store.set('ailog', []); aiShow(); toast('تم حذف الأسئلة والأجوبة'); },
  goSearch: () => { if (location.hash && location.hash !== '#') { location.hash = '#'; setTimeout(() => document.getElementById('q')?.focus(), 250); return; } const q = document.getElementById('q'); if (!q) return; q.scrollIntoView({ behavior: 'smooth', block: 'center' }); q.focus(); if (q.value.trim()) document.getElementById('list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  goBranches: () => document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  pushYes: () => enablePush(),
  pushLater: () => { store.set('pushAsked', 1); render(); },
  chatOpen: id => openAdminChat(id),
  chatBack: () => { closeAdminChat(); paintChats(); },
  chatDel: async () => {
    if (ui.confirm !== 'chat') { ui.confirm = 'chat'; return paintChats(); }
    const id = ui.chatOpen; ui.confirm = '';
    try {
      const ms = await fb.fs.getDocs(fb.fs.collection(fb.db, 'chats', id, 'm')), b = fb.fs.writeBatch(fb.db);
      ms.docs.forEach(d => b.delete(d.ref)); b.delete(fb.fs.doc(fb.db, 'chats', id)); await b.commit();
      closeAdminChat(); toast('تم حذف المحادثة');
    } catch (e) { console.error(e); toast('لم تُحذف المحادثة.', true); }
  },
  reorder: () => {
    const lc = store.get('lastCart') || {}, next = {};
    Object.entries(lc).forEach(([id, q]) => { if (id.startsWith('b:') || usable(id)) next[id] = Math.min(Number(q) || 1, 20); });
    if (!Object.keys(next).length) return toast('عطور طلبك السابق غير متوفرة حالياً.', true);
    cart = next; store.set('cart', cart);
    if (Object.keys(next).length < Object.keys(lc).length) toast('أضفنا المتوفر فقط من طلبك السابق.');
    location.hash = '#cart';
  },
  fav: id => { favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; store.set('fav', favs); render(); },
  favOnly: () => { ui.favOnly = !ui.favOnly; render(); },
  add: id => changeQty(id, 1),
  sub: id => changeQty(id, -1),
  dec: id => changeQty(id, -1),
  more: () => { ui.limit += 18; render(); },
  amore: () => { ui.alimit += 30; render(); },
  tier: id => { ui.tier = id; ui.limit = 18; render(); },
  ntfyTest: () => {
    const st = catalog.settings, L = branchInfo().map(b => [brShort(b.name), String(st['ntfy' + b.i] || '').replace(/[^\w-]/g, '')]).filter(x => x[1]);
    if (!L.length) return toast('لا توجد قناة محفوظة. اكتب اسم القناة واضغط حفظ الإعدادات.', true);
    L.forEach(([nm, t], k) => {
      const U = 'https://ntfy.sh/' + t + '/publish?', d = k * 7000;
      setTimeout(() => fetch('https://ntfy.sh/', { method: 'POST', mode: 'no-cors', body: JSON.stringify({ topic: t, message: nm + ' A: POST JSON', title: 'عطور أحمد المركزة', priority: 4, tags: ['bell'] }) }).catch(() => {}), d);
      setTimeout(() => { new Image().src = U + new URLSearchParams({ message: nm + ' B: صورة GET' }); }, d + 1500);
      setTimeout(() => { try { navigator.sendBeacon('https://ntfy.sh/' + t, nm + ' C: sendBeacon'); } catch {} }, d + 3000);
      setTimeout(() => fetch('https://ntfy.sh/' + t, { method: 'POST', body: nm + ' D: POST مع ترويسات', headers: { Priority: 'high', Tags: 'bell' } }).catch(() => {}), d + 4500);
    });
    toast('أُرسلت تنبيهات A B C D إلى: ' + L.map(x => x[0] + ' (' + x[1] + ')').join(' و ') + '. انتظر 15 ثانية.');
  },
  ack: () => stopAlarm(),
  watchMode: async () => {
    watching = !watching; unlockAudio();
    if (watching) {
      try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch {}
      await wakeOn(); chime(); toast(wake ? 'وضع المراقبة يعمل: الشاشة تبقى مفتوحة' : 'وضع المراقبة يعمل (هذا المتصفح لا يدعم إبقاء الشاشة مفتوحة، أوقف قفل الشاشة التلقائي من إعدادات الهاتف)');
    } else { try { wake?.release(); } catch {} wake = null; }
    paintBanner();
  },
  branchPick: id => { form.branch = String(id); ui.error = ''; render(); },
  zone: id => { form.zone = id; if (id === 'in' && !form.gov) form.gov = 'صلاح الدين'; ui.error = ''; render(); },
  order,
  backup: () => { exportData('json'); store.set('lastBackup', Date.now()); setTimeout(render, 400); },
  custs: () => loadCusts(),
  csv: () => exportData('csv'),
  noRestore: () => { restoring = null; render(); },
  restore: () => {
    const copy = restoring; restoring = null;
    save(c => { c.sections = copy.sections; c.products = copy.products; c.settings = copy.settings; }, 'تم استرجاع العطور');
  },
  install: async () => {
    if (!installPrompt) { installHelp = !installHelp; return render(); }
    const prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
  },
  locate: () => {
    if (!navigator.geolocation) return toast('هاتفك لا يدعم تحديد الموقع.', true);
    toast('جارٍ تحديد موقعك…');
    navigator.geolocation.getCurrentPosition(
      p => { form.loc = 'https://maps.google.com/?q=' + p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6); toast('تم تحديد موقعك'); if (!zoneCheck()) toast(ui.error, true); render(); },
      () => toast('تعذر تحديد الموقع. فعّل GPS واسمح للمتصفح، أو الصق الرابط.', true),
      { enableHighAccuracy: true, timeout: 15000 });
  },
  store: mode => save(c => { c.settings = { ...c.settings, store: mode }; }, { open: 'المتجر مفتوح', closed: 'المتجر مغلق', auto: 'يعمل حسب أوقات الدوام' }[mode]),
  share: async () => {
    const text = 'عطور أحمد المركزة 🌸\nاطلب عطرك أو اصنع خلطتك الخاصة، والتوصيل لكل محافظات العراق:', url = location.origin + location.pathname;
    if (navigator.share) { try { await navigator.share({ title: 'عطور أحمد المركزة', text, url }); } catch {} return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank', 'noopener');
  },
  applyCode: async () => {
    if (ui.code) { ui.code = null; ui.codeInput = ''; ui.codeMsg = ''; return render(); }
    const code = (ui.codeInput || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!code) { ui.codeMsg = 'اكتب الكود.'; return render(); }
    if (refOk(code)) {
      const pct = Number(catalog.settings.refPct) || 0;
      if (!pct) ui.codeMsg = 'الكود غير صحيح أو منتهي.';
      else if (form.phone && refCode(normPhone(form.phone)) === code) ui.codeMsg = 'لا يمكنك استخدام كودك الخاص 😉';
      else if (store.get('refUsed')) ui.codeMsg = 'استخدمت كود إحالة من قبل.';
      else { ui.code = { code, pct, ref: 1 }; ui.codeMsg = 'تم تطبيق خصم الصديق 🎉'; }
      return render();
    }
    if (DEMO) { ui.codeMsg = 'الأكواد تعمل بعد ربط قاعدة البيانات.'; return render(); }
    try {
      const d = await fb.fs.getDoc(fb.fs.doc(fb.db, 'codes', code));
      if (d.exists() && d.data().on && d.data().pct > 0 && d.data().pct <= 100) { ui.code = { code, pct: d.data().pct }; ui.codeMsg = 'تم تطبيق الخصم 🎉'; }
      else ui.codeMsg = 'الكود غير صحيح أو منتهي.';
    } catch (e) { console.error(e); ui.codeMsg = 'تعذر التحقق من الكود الآن.'; }
    render();
  },
  codeOn: (_, row) => { const c = codes.find(x => x.code === row.dataset.code); codeWrite(c.code, () => fb.fs.setDoc(fb.fs.doc(fb.db, 'codes', c.code), { pct: c.pct, on: !c.on }), c.on ? 'تم إيقاف الكود' : 'تم تفعيل الكود'); },
  codeDel: (_, row) => { const c = row.dataset.code; codeWrite(c, () => fb.fs.deleteDoc(fb.fs.doc(fb.db, 'codes', c)), 'تم حذف الكود'); },
  forget: () => { try { localStorage.removeItem('me'); } catch {} Object.assign(form, { name: '', phone: '', zone: '', gov: '', area: '', near: '', branch: '', address: '', loc: '' }); render(); },
  track,
  bsize: z => { blend.size = Number(z); render(); },
  bsec: id => { blend.sec = id; blend.limit = 15; render(); },
  bmore: () => { blend.limit += 30; document.getElementById('blist').innerHTML = blendResults(); },
  bpick: id => { if (blend.ids.length < BLEND_MAX) blend.ids.push(id); blend.q = ''; render(); },
  bdrop: id => { blend.ids = blend.ids.filter(x => x !== id); render(); },
  badd: () => {
    if (blend.ids.length < 2) return toast('اختر عطرين على الأقل.', true);
    const key = 'b:' + JSON.stringify([blend.size, [...blend.ids].sort(), blend.note.trim()]);
    cart[key] = (cart[key] || 0) + 1;
    store.set('cart', cart);
    Object.assign(blend, { ids: [], q: '', note: '' });
    location.hash = '#cart';
  },
  finish: () => { cart = {}; store.set('cart', cart); ui.done = null; location.hash = ''; render(); },
  logout: () => fb.au.signOut(fb.auth),
  moveBr: async id => {
    const o = orders.find(x => String(x.n) === String(id)); if (!o) return;
    const names = branchInfo().map(b => brShort(b.name)), cur = brOf(o), nx = names.find(n => n !== cur) || names[0];
    const addr = /🏬 الفرع: .+/.test(o.address) ? o.address.replace(/🏬 الفرع: .+/, '🏬 الفرع: ' + nx) : o.address + '\n🏬 الفرع: ' + nx;
    await updateOrder(o.n, { address: addr.slice(0, 500) }, 'نُقل الطلب ' + o.n + ' إلى فرع ' + nx);
  },
  obr: id => { ui.obranch = id; redrawOrders(); const e = document.getElementById('obr'); if (e) e.innerHTML = obrChips(); },
  omore: () => { ui.olimit += 30; watchOrders(); redrawOrders(); },
  editOrder: id => { ui.edit = clone(orders.find(o => o.n === Number(id))); delete ui.edit.at; redrawOrders(); },
  closeOrder: () => { ui.edit = null; redrawOrders(); },
  status: async id => {
    const [n, status] = id.split(':');
    const old = orders.find(x => x.n === Number(n));
    if (!await updateOrder(n, { status }, 'طلب ' + n + ': ' + STATUS[status])) return;
    // المخزون: يُخصم عند التوصيل أو التسليم، ويُعاد عند الإلغاء أو الإرجاع
    const out = x => x === 'shipped' || x === 'delivered';
    if (old && out(old.status) !== out(status) && old.items.some(i => product(i.id)?.q != null)) {
      const sign = out(status) ? -1 : 1;
      save(c => old.items.forEach(i => { const p = c.products.find(x => x.id === i.id); if (p && p.q != null) { p.q = Math.max(0, p.q + sign * i.qty); p.out = p.q === 0; } }), 'تم تحديث المخزون');
    }
    try { await fb.fs.setDoc(fb.fs.doc(fb.db, 'status', n), { status }); }
    catch (e) { console.error(e); toast('حُفظت الحالة، لكن الزبون لن يراها. انشر القواعد الجديدة.', true); }
  },
  blockPhone: async id => {
    if (ui.confirm !== 'b' + id) { ui.confirm = 'b' + id; return redrawOrders(); }
    ui.confirm = '';
    const o = orders.find(x => String(x.n) === String(id)); if (!o) return;
    try {
      await fb.fs.setDoc(fb.fs.doc(fb.db, 'blocked', o.phone), { name: String(o.name).slice(0, 100), n: o.n, at: fb.fs.serverTimestamp() });
      toast('تم حظر الرقم ' + o.phone); blocked = null; loadBlocked();
    } catch (e) { console.error(e); toast('لم يُحظر الرقم. انشر القواعد الجديدة.', true); }
    redrawOrders();
  },
  unblock: async (_, row) => {
    try { await fb.fs.deleteDoc(fb.fs.doc(fb.db, 'blocked', row.dataset.id)); toast('تم إلغاء الحظر'); blocked = blocked.filter(b => b.id !== row.dataset.id); const el = document.getElementById('blocked'); if (el) el.innerHTML = blockedList(); }
    catch (e) { console.error(e); toast('لم يُلغَ الحظر.', true); }
  },
  delOrder: async id => {
    if (ui.confirm !== 'o' + id) { ui.confirm = 'o' + id; return redrawOrders(); }
    ui.confirm = '';
    try {
      // رقم الطلب المحذوف لا يُعاد استعماله، ويظهر للزبون كغير موجود
      await fb.fs.setDoc(fb.fs.doc(fb.db, 'status', id), { status: 'deleted' });
      await fb.fs.deleteDoc(fb.fs.doc(fb.db, 'orders', id));
      toast('تم حذف الطلب ' + id);
    } catch (e) { console.error(e); toast('لم يُحذف الطلب. تأكد من الإنترنت ومن القواعد.', true); }
  },
  qty: id => {
    const [x, d] = id.split(':').map(Number), item = ui.edit.items[x];
    item.qty += d;
    if (item.qty <= 0) ui.edit.items.splice(x, 1);
    redrawOrders();
  },
  addItem: () => {
    const v = document.getElementById('oadd').value;
    const p = catalog.products.find(p => !p.out && section(p.s) && p.n + ' | ' + section(p.s).name === v);
    if (!p) return toast('اختر العطر من القائمة.', true);
    const have = ui.edit.items.find(i => i.id === p.id), s = section(p.s);
    if (have) have.qty++; else ui.edit.items.push({ id: p.id, name: p.n, sec: s.name, price: s.price, qty: 1 });
    redrawOrders();
  },
  saveOrder: async () => {
    const { n, name, phone, place, address, items, fee } = ui.edit;
    if (!items.length) return toast('الطلب فارغ. استعمل زر «إلغاء» بدل ذلك.', true);
    if (await updateOrder(n, { name, phone, place, address, items, fee: Number(fee) || 0 }, 'تم تعديل الطلب ' + n)) { ui.edit = null; redrawOrders(); }
  },
  saveProduct: async (_, row) => {
    const id = row.dataset.row, n = row.querySelector('[data-edit=n]').value.trim(), s = row.querySelector('[data-edit=s]').value;
    if (!n) return toast('اكتب اسم العطر.', true);
    const typed = row.querySelector('[data-edit=img]').value.trim(), pic = row.dataset.pic || '';
    const old = catalog.products.find(x => x.id === id)?.img || '';
    const img = pic || (typed.startsWith(KEEP) ? old : typed);
    if (pic && new Blob([JSON.stringify(catalog)]).size - old.length + pic.length > 900000) return toast('امتلأت مساحة الصور. استعمل مسار صورة (photos/…) بدل الرفع من الهاتف.', true);
    if (img && !img.startsWith('data:') && !(/^https:\/\/\S{4,480}$/.test(img) || (/^[\w\-\/.]{3,120}\.(jpe?g|png|webp)$/i.test(img) && !img.includes('..') && !img.startsWith('/')))) return toast('الصورة: اكتب مساراً مثل photos/hirsh.jpg أو رابط يبدأ بـ https.', true);
    const insp = row.querySelector('[data-edit=insp]').value.trim().slice(0, 60);
    const qv = row.querySelector('[data-edit=q]').value.trim(), q = qv === '' ? null : Math.max(0, Math.floor(Number(qv)) || 0);
    const ingPic = row.dataset.ing || '';
    if (ingPic) {
      try { await fb.fs.setDoc(fb.fs.doc(fb.db, 'notes', id), { d: ingPic }); }
      catch (e) { console.error(e); return toast('تعذر حفظ صورة المكونات. انشر القواعد الجديدة.', true); }
      row.dataset.ing = '';
    }
    save(c => {
      const p = c.products.find(x => x.id === id); if (!p) return;
      Object.assign(p, { n, s });
      if (ingPic) p.ing = true;
      if (img) p.img = img; else delete p.img;
      if (insp) p.insp = insp; else delete p.insp;
      if (q == null) delete p.q; else { p.q = q; p.out = q === 0; }
    }, 'تم حفظ ' + n);
  },
  pUp: (_, row) => moveProduct(row.dataset.row, -1),
  pDown: (_, row) => moveProduct(row.dataset.row, 1),
  pTop: (_, row) => { const id = row.dataset.row; save(c => { const i = c.products.findIndex(x => x.id === id); if (i > 0) c.products.unshift(...c.products.splice(i, 1)); }, 'نُقل العطر إلى المقدمة'); },
  sUp: (_, row) => moveSection(row.dataset.row, -1),
  sDown: (_, row) => moveSection(row.dataset.row, 1),
  stock: (_, row) => {
    const id = row.dataset.row;
    save(c => { const p = c.products.find(x => x.id === id); if (p) p.out = !p.out; }, 'تم تغيير الحالة');
  },
  printOrder: id => {
    const o = orders.find(x => x.n === Number(id));
    if (!o) return;
    const r = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;
    const html = `<!doctype html><html dir="rtl"><meta charset="utf-8"><title>وصل ${o.n}</title><style>body{font:16px Tahoma,sans-serif;margin:16px;max-width:380px}h1{font-size:20px;text-align:center;margin:0}p{margin:4px 0}table{width:100%;border-collapse:collapse}td{padding:4px 2px;border-bottom:1px dashed #999}td+td{text-align:left}.t{font-weight:700;font-size:18px}</style>
      <h1>عطور أحمد المركزة</h1><p style="text-align:center">وصل طلب رقم ${o.n}</p><p>${esc(when(o.at))}</p><hr>
      <p><b>${esc(o.name)}</b> · <span dir="ltr">${esc(o.phone)}</span></p><p>${esc(o.place)}</p><p>${esc(o.address).replace(/\n/g, '<br>')}</p><hr>
      <table>${o.items.map(i => r(esc(i.name) + ' (' + esc(i.sec) + ') × ' + i.qty, money(i.price * i.qty))).join('')}${o.disc ? r('خصم ' + esc(o.code), '-' + money(o.disc)) : ''}${r('التوصيل', inCity(o) ? 'عند الاستلام' : money(o.fee))}<tr class="t"><td>${inCity(o) ? 'المجموع (عدا التوصيل)' : 'المجموع'}</td><td>${money(sum(o) + o.fee)}</td></tr></table>
      <p style="text-align:center;margin-top:12px">الدفع عند الاستلام · شكراً لكم</p>`;
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9px';
    document.body.append(f);
    f.srcdoc = html;
    f.onload = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); };
  },
  nw: (_, row) => {
    const id = row.dataset.row;
    save(c => { const p = c.products.find(x => x.id === id); if (p) p.nw = !p.nw; }, 'تم تغيير الحالة');
  },
  clearNew: () => {
    if (ui.confirm !== 'cn') { ui.confirm = 'cn'; return render(); }
    save(c => { c.products.forEach(p => { delete p.nw; }); }, 'تم مسح علامة «جديد الأسبوع»');
  },
  autoHot: () => {
    const count = {};
    (month || []).filter(o => o.status !== 'cancelled' && o.status !== 'returned').forEach(o => o.items.forEach(i => { if (!String(i.id).startsWith('b:')) count[i.id] = (count[i.id] || 0) + i.qty; }));
    const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0]);
    if (!top.length) return toast('لا توجد مبيعات هذا الشهر بعد.', true);
    save(c => { c.products.forEach(p => { if (top.includes(p.id)) p.hot = true; else delete p.hot; }); }, 'تم تحديث قسم الأكثر طلباً (أعلى ' + top.length + ' مبيعاً)');
  },
  hot: (_, row) => {
    const id = row.dataset.row;
    save(c => { const p = c.products.find(x => x.id === id); if (p) p.hot = !p.hot; }, 'تم تغيير الحالة');
  },
  delProduct: (_, row) => {
    const id = row.dataset.row;
    if (ui.confirm !== id) { ui.confirm = id; return render(); }
    save(c => { c.products = c.products.filter(p => p.id !== id); }, 'تم الحذف');
  },
  saveSection: (_, row) => {
    const id = row.dataset.row, val = k => row.querySelector(`[data-edit=${k}]`).value;
    const name = val('name').trim(), price = Number(val('price')), size = Number(val('size'));
    if (!name || !(price > 0) || !(size > 0)) return toast('أكمل الاسم والسعر والحجم.', true);
    save(c => { const s = c.sections.find(x => x.id === id); if (s) Object.assign(s, { name, price, size }); }, 'تم حفظ القسم');
  },
  delSection: (_, row) => {
    const id = row.dataset.row;
    if (catalog.products.some(p => p.s === id)) return toast('القسم فيه عطور. انقلها أو احذفها أولاً.', true);
    if (ui.confirm !== id) { ui.confirm = id; return render(); }
    ui.atier = ui.tier = '';
    save(c => { c.sections = c.sections.filter(s => s.id !== id); }, 'تم حذف القسم');
  },
  addSection: () => { const id = 's' + uid(); save(c => { c.sections.push({ id, name: 'قسم جديد', price: 5000, size: 30 }); }, 'أضيف قسم جديد، عدّل اسمه وسعره'); }
};

document.getElementById('bnav')?.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el) { e.preventDefault(); actions[el.dataset.act](); } });
view.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el.dataset.id, el.closest('[data-row]'));
});
view.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'code') ui.codeInput = el.value;
  if (el.id === 'rt') tracking.rt = el.value;
  if (el.id === 'rn') tracking.rn = el.value;
  if (el.dataset.th) { themePrev = { ...(themePrev || catalog.settings.theme || {}) }; themePrev[el.dataset.th] = el.value; applyTheme(); }
  if (el.dataset.field) { form[el.dataset.field] = el.value; ui.error = ''; }
  if (el.dataset.o) ui.edit[el.dataset.o] = el.value;
  if (el.id === 'oq') { ui.oq = el.value; redrawOrders(); }
  if (el.dataset.blend) blend[el.dataset.blend] = el.value;
  if (el.id === 'bq') { blend.q = el.value; blend.limit = 15; document.getElementById('blist').innerHTML = blendResults(); }
  if (el.id === 'tn') { tracking.n = el.value; tracking.result = ''; }
  if (el.id === 'q') { const was = !!ui.q; ui.q = el.value; ui.limit = 18; document.getElementById('list').innerHTML = shopList();  if (!was && el.value) { const l = document.getElementById('list'); l && window.scrollTo({ top: l.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); } }
  if (el.id === 'aq') { ui.aq = el.value; ui.alimit = 30; document.getElementById('alist').innerHTML = adminList(); }
});
view.addEventListener('change', e => {
  if (e.target.id === 'restore' && e.target.files[0]) readBackup(e.target.files[0]);
  if (e.target.id === 'atier') { ui.atier = e.target.value; ui.alimit = 30; render(); }
});
view.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, data = Object.fromEntries(new FormData(f));
  if (f.id === 'login') {
    try { await fb.au.signInWithEmailAndPassword(fb.auth, data.email, data.password); }
    catch { toast('البريد أو كلمة السر غير صحيحة.', true); }
  }
  if (f.id === 'addProduct') {
    const n = data.n.trim();
    if (!n) return;
    if (catalog.products.some(p => p.n === n && p.s === data.s)) return toast('هذا العطر موجود في القسم نفسه.', true);
    const id = 'p' + uid();
    ui.atier = data.s; ui.aq = n;
    save(c => { c.products.push({ id, n, s: data.s }); }, 'تمت إضافة ' + n);
  }
  if (f.id === 'hours') save(c => { c.settings = { ...c.settings, from: data.from, to: data.to }; }, 'تم حفظ أوقات الدوام');
  if (f.id === 'idea') {
    if (Date.now() - Number(store.get('ideaAt') || 0) < 60000) return toast('انتظر دقيقة قبل إرسال فكرة أخرى.', true);
    const t = String(data.text || '').trim().slice(0, 500); if (!t) return;
    try {
      await fb.fs.addDoc(fb.fs.collection(fb.db, 'ideas'), { name: String(data.name || '').trim().slice(0, 60), t, at: fb.fs.serverTimestamp() });
      store.set('ideaAt', Date.now()); f.reset(); toast('شكراً لك! وصلتنا فكرتك 💡');
    } catch (e) { console.error(e); toast('تعذر إرسال الفكرة. حاول لاحقاً.', true); }
    return;
  }
  if (f.id === 'chatform') { f.querySelector('[name=text]').value = ''; return sendChat(data); }
  if (f.id === 'achat') {
    f.reset();
    try { await fb.fs.addDoc(fb.fs.collection(fb.db, 'chats', ui.chatOpen, 'm'), { f: 'a', t: String(data.text).trim().slice(0, 500), at: fb.fs.serverTimestamp() }); }
    catch (e) { console.error(e); toast('لم يُرسل الرد.', true); }
    return;
  }
  if (f.id === 'addCode') {
    const code = data.code.trim().toUpperCase(), pct = Number(data.pct);
    if (!/^[A-Z0-9_-]{3,20}$/.test(code) || !(pct >= 1 && pct <= 100)) return toast('الكود بالإنجليزية (3 إلى 20 حرفاً) والنسبة من 1 إلى 100.', true);
    codeWrite(code, () => fb.fs.setDoc(fb.fs.doc(fb.db, 'codes', code), { pct, on: true }), 'تمت إضافة الكود ' + code);
    f.reset();
  }
  if (f.id === 'faq') {
    const list = data.faq.split('\n').map(l => l.split('|')).filter(a => a.length >= 2 && a[0].trim() && a.slice(1).join('|').trim())
      .slice(0, 15).map(a => ({ q: a[0].trim().slice(0, 100), a: a.slice(1).join('|').trim().slice(0, 300) }));
    save(c => { c.settings = { ...c.settings, faq: list }; }, list.length ? 'تم حفظ الأسئلة' : 'تم إخفاء الأسئلة');
  }
  if (f.id === 'reviews') {
    const list = data.reviews.split('\n').map(l => l.split('|')).filter(a => a.length >= 2 && a[0].trim() && a.slice(1).join('|').trim())
      .slice(0, 12).map(a => { const t = a.slice(1).join('|').trim().slice(0, 200), old = (catalog.settings.reviews || []).find(r => r.t === t); return { n: a[0].trim().slice(0, 40), t, ...(old?.s ? { s: old.s } : {}) }; });
    save(c => { c.settings = { ...c.settings, reviews: list }; }, list.length ? 'تم حفظ ' + list.length + ' رأي' : 'تم إخفاء قسم الآراء');
  }
  if (f.id === 'season') {
    if (data.on && (!data.from || !data.to || data.from > data.to)) return toast('اختر تاريخ بداية ونهاية صحيحين.', true);
    return save(c => { c.settings = { ...c.settings, season: { name: String(data.name || '').trim().slice(0, 40), from: data.from || '', to: data.to || '', preset: Number(data.preset) || 0, notice: String(data.notice || '').trim().slice(0, 150), on: !!data.on } }; }, data.on ? 'تم حفظ الموسم' : 'تم حفظ الموسم (غير مفعّل)');
  }
  if (f.id === 'bulk') {
    const have = new Set(catalog.products.filter(p => p.s === data.s).map(p => nz(p.n))), out = [];
    String(data.names || '').split(/[\n،,؛;]+/).map(x => x.replace(/\s+/g, ' ').trim().slice(0, 80)).filter(Boolean).slice(0, 300).forEach(n => { const k = nz(n); if (!have.has(k)) { have.add(k); out.push(n); } });
    if (!out.length) return toast('لا توجد أسماء جديدة (الموجود لا يُكرَّر).', true);
    return save(c => { out.forEach(n => c.products.push({ id: 'p' + uid(), n, s: data.s })); }, 'تمت إضافة ' + out.length + ' عطر');
  }
  if (f.id === 'pick') {
    const v = data.pick.trim(), p = catalog.products.find(x => section(x.s) && x.n + ' | ' + section(x.s).name === v);
    if (v && !p) return toast('اختر العطر من القائمة المنسدلة.', true);
    save(c => { c.settings = { ...c.settings, pick: p ? p.id : '' }; }, p ? 'عطر اليوم: ' + p.n : 'تم إخفاء عطر اليوم');
  }
  if (f.id === 'aiform') { f.elements.cmd.value = ''; return aiRun(data.cmd); }
  if (f.id === 'notice') save(c => { c.settings = { ...c.settings, notice: data.notice.trim() }; }, data.notice.trim() ? 'تم نشر الإعلان' : 'تم إخفاء الإعلان');
  if (f.id === 'settings') {
    const maps = [data.map1, data.map2].map(x => String(x || '').trim());
    if (maps.some(m => m && !/^https:\/\/\S{6,400}$/.test(m))) return toast('رابط الخريطة يجب أن يبدأ بـ https', true);
    save(c => { c.settings = { ...c.settings, sort: data.sort === 'manual' ? 'manual' : 'alpha', addr1: String(data.addr1).trim().slice(0, 150), addr2: String(data.addr2).trim().slice(0, 150), map1: maps[0], map2: maps[1], freeFrom: Number(data.freeFrom) || 0, bundle: { n: Math.max(0, Math.min(10, Number(data.bn) || 0)), pct: Math.max(0, Math.min(50, Number(data.bp) || 0)) }, lowQ: Math.max(0, Number(data.lowQ) || 0), refPct: Math.max(0, Math.min(50, Number(data.refPct) || 0)), insideFee: Number(data.insideFee), outsideFee: Number(data.outsideFee), cityKm: Math.max(0, Math.min(50, Number(data.cityKm) || 0)), ntfy1: String(data.ntfy1 || '').replace(/[^\w-]/g, '').slice(0, 60), ntfy2: String(data.ntfy2 || '').replace(/[^\w-]/g, '').slice(0, 60), whatsapp: data.whatsapp, whatsapp2: data.whatsapp2 }; }, 'تم حفظ الإعدادات');
  }
});
window.addEventListener('hashchange', () => { ui.error = ''; ui.confirm = ''; if (location.hash !== '#cart') ui.done = null; render(); scrollTo(0, 0); });

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
setTimeout(() => countInstall(), 5000);
