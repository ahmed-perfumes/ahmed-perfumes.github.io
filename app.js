import config from './config.js';
import seed from './seed.js';

const GOVS = ['بغداد','البصرة','نينوى','أربيل','السليمانية','دهوك','حلبجة','كركوك','صلاح الدين','ديالى','الأنبار','بابل','كربلاء','النجف','القادسية','واسط','ميسان','ذي قار','المثنى'];
const DEMO = !config.apiKey;
const view = document.getElementById('view');
const banner = document.getElementById('banner');

const store = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

let catalog = null, user = null, fb = null;
let cart = store.get('cart') || {};
const form = { name: '', phone: '', zone: '', gov: '', address: '' };
const ui = { q: '', tier: '', limit: 18, error: '', done: null, aq: '', atier: '', alimit: 30, confirm: '', sending: false, oq: '', olimit: 30, edit: null };
const STATUS = { new: 'جديد', delivered: 'تم التسليم', returned: 'مُرجَع', cancelled: 'ملغى' };
let orders = null, ordersError = false, stopOrders = null;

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
  try {
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const [app, fs, au] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-firestore.js'), import(base + 'firebase-auth.js')]);
    const instance = app.initializeApp(config);
    const db = fs.getFirestore(instance);
    fb = { fs, au, db, auth: au.getAuth(instance), ref: fs.doc(db, 'shop', 'catalog') };
    au.onAuthStateChanged(fb.auth, u => { user = u; watchOrders(); if (catalog && location.hash === '#admin') render(); });
    fs.onSnapshot(fb.ref, snap => {
      // قبل أول حفظ من الإدارة تُعرض القائمة الأصلية
      catalog = snap.exists() ? snap.data() : clone(seed);
      // لا نعيد رسم الصفحة والزبون يكتب
      if (!document.activeElement?.matches('input,textarea,select')) render();
    }, fail);
  } catch (e) { fail(e); }
}

function fail(e) {
  console.error(e);
  view.innerHTML = `<div class="panel center"><p>تعذر تحميل العطور. تأكد من الإنترنت ثم أعد المحاولة.</p>
    <button class="primary" data-act="reload">إعادة المحاولة</button>
    <a class="btn green" href="https://wa.me/9647808650755">راسلنا على واتساب</a></div>`;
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
        tx.set(fb.ref, next);
      });
    }
    ui.confirm = '';
    render();
    toast(message + (DEMO ? ' (تجربة، لم يُحفظ)' : ''));
  } catch (e) {
    console.error(e);
    toast('لم يُحفظ التعديل. تأكد من الإنترنت وصلاحية الحساب.', true);
  }
}

// ---------- السلة ----------
function lines() {
  return Object.entries(cart).map(([id, qty]) => {
    const p = product(id), s = p && section(p.s);
    return p && s && !p.out ? { id, qty, name: p.n, sec: s.name, total: s.price * qty } : null;
  }).filter(Boolean);
}
function totals() {
  const sub = lines().reduce((t, l) => t + l.total, 0);
  const st = catalog.settings;
  const fee = !form.zone || !sub ? 0 : form.zone === 'in' ? st.insideFee : st.outsideFee;
  return { sub, fee, all: sub + fee };
}
function changeQty(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  store.set('cart', cart);
  render();
}

// ---------- صفحة المتجر ----------
function shopList() {
  const q = ui.q.trim().toLowerCase();
  const all = catalog.products.filter(p => (!ui.tier || p.s === ui.tier) && p.n.toLowerCase().includes(q) && section(p.s));
  const cards = all.slice(0, ui.limit).map(p => {
    const s = section(p.s);
    return `<article class="card"><img src="bottle.jpg" alt="" loading="lazy"><h3>${esc(p.n)}</h3>
      <div class="accent">${esc(s.name)}</div><div class="muted">${esc(s.size)} مل · <b>${money(s.price)}</b></div>
      <button class="primary" data-act="add" data-id="${esc(p.id)}"${p.out ? ' disabled' : ''}>${p.out ? 'غير متوفر' : cart[p.id] ? `في السلة (${cart[p.id]}) +` : 'أضف إلى السلة'}</button></article>`;
  }).join('');
  return `<div class="grid">${cards}</div>
    ${all.length ? '' : '<p class="muted center">لا يوجد عطر يطابق البحث.</p>'}
    ${all.length > ui.limit ? `<button data-act="more">عرض المزيد (بقي ${all.length - ui.limit})</button>` : ''}`;
}
function shopPage() {
  const st = catalog.settings;
  const chips = [{ id: '', name: 'الكل' }, ...catalog.sections].map(s =>
    `<button class="${ui.tier === s.id ? 'primary' : ''}" data-act="tier" data-id="${esc(s.id)}" aria-pressed="${ui.tier === s.id}">${esc(s.name)}</button>`).join('');
  return `<div class="hero"><img src="bottle.jpg" alt="قنينة عطور أحمد المركزة"></div>
    <div class="center"><h1>عطور مركزة</h1><div class="accent">منذ 2003 · صلاح الدين، قضاء بلد</div>
    <div class="muted">عطور جاهزة بروائح أصلية، وخدمة خلط عطور مخصصة إلك حتى تطلع بريحتك الخاصة</div>
    <div class="muted">التوصيل داخل بلد ${money(st.insideFee)}، وباقي المناطق والمحافظات ${money(st.outsideFee)} · الدفع عند الاستلام</div></div>
    <div class="chips">${chips}</div>
    <input type="search" id="q" aria-label="ابحث باسم العطر" placeholder="ابحث باسم العطر…" value="${esc(ui.q)}">
    <div id="list">${shopList()}</div>`;
}

// ---------- السلة والطلب ----------
function waLink(order) {
  const msg = ['طلب جديد' + (order.n ? ' رقم ' + order.n : '') + ' - عطور أحمد المركزة', 'الاسم: ' + order.name, 'الهاتف: ' + order.phone, 'المنطقة: ' + order.place, 'العنوان: ' + order.address, '',
    ...order.lines.map(l => `- ${l.name} (${l.sec}) × ${l.qty} = ${money(l.total)}`), '',
    'العطور: ' + money(order.sub), 'التوصيل: ' + money(order.fee), 'المجموع: ' + money(order.all)].join('\n');
  return 'https://wa.me/' + encodeURIComponent(catalog.settings.whatsapp) + '?text=' + encodeURIComponent(msg);
}
function cartPage() {
  if (ui.done) {
    const o = ui.done;
    return `<div class="panel center"><h1>شكراً ${esc(o.name)}</h1>${o.n ? `<div class="total big" style="justify-content:center">رقم طلبك: ${o.n}</div>` : ''}<div>طلبك إلى ${esc(o.place)} بمبلغ ${money(o.all)}، والدفع عند الاستلام.</div>
      <div class="note">بقيت خطوة: اضغط الزر ثم أرسل الرسالة في واتساب حتى يصلنا طلبك.</div>
      <a class="btn green" href="${esc(waLink(o))}" target="_blank" rel="noopener">إرسال الطلب عبر واتساب</a>
      <button data-act="finish">${o.n ? 'العودة للمتجر' : 'أرسلت الطلب، أفرغ السلة'}</button></div>`;
  }
  const t = totals(), st = catalog.settings;
  const rows = lines().map(l => `<div class="row line"><div class="grow"><b>${esc(l.name)}</b><div class="muted">${esc(l.sec)} · ${money(l.total)}</div></div>
    <button data-act="dec" data-id="${esc(l.id)}" aria-label="إنقاص الكمية">−</button><b>${l.qty}</b><button data-act="add" data-id="${esc(l.id)}" aria-label="زيادة الكمية">+</button></div>`).join('');
  const zone = (z, label) => `<button type="button" class="grow ${form.zone === z ? 'primary' : ''}" data-act="zone" data-id="${z}" aria-pressed="${form.zone === z}">${label}</button>`;
  return `<div class="cols"><section class="panel"><h1>سلتك</h1>${rows || '<p class="muted">السلة فارغة.</p>'}
    <div class="total"><span>مجموع العطور</span><span>${money(t.sub)}</span></div>
    <div class="total"><span>أجور التوصيل</span><span>${form.zone ? money(t.fee) : 'حسب المنطقة'}</span></div>
    <div class="total big"><span>المجموع الكلي</span><span>${money(t.all)}</span></div></section>
    <section class="panel"><h2>معلومات التوصيل</h2>
    <label>الاسم الكامل<input data-field="name" value="${esc(form.name)}" autocomplete="name"></label>
    <label>رقم الهاتف<input data-field="phone" type="tel" dir="ltr" placeholder="07XXXXXXXXX" value="${esc(form.phone)}" autocomplete="tel"></label>
    <div><b>منطقة التوصيل</b><div class="row">${zone('in', `داخل بلد (${money(st.insideFee)})`)}${zone('out', `أطراف بلد والمحافظات (${money(st.outsideFee)})`)}</div></div>
    ${form.zone === 'out' ? `<label>المحافظة<select data-field="gov">${options([['', 'اختر المحافظة'], ...GOVS.map(g => [g, g])], form.gov)}</select></label>` : ''}
    <label>العنوان وأقرب نقطة دالة<textarea data-field="address" rows="3">${esc(form.address)}</textarea></label>
    ${ui.error ? `<div class="error" role="alert">${esc(ui.error)}</div>` : ''}
    <button class="primary" data-act="order"${ui.sending ? ' disabled' : ''}>${ui.sending ? 'جارٍ الإرسال…' : 'تأكيد الطلب'}</button></section></div>`;
}
async function order() {
  if (ui.sending) return;
  const t = totals();
  const phone = form.phone.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, '');
  ui.error = !t.sub ? 'السلة فارغة.' : !form.name.trim() ? 'اكتب اسمك.' : !/^07\d{9}$/.test(phone) ? 'رقم الهاتف يجب أن يبدأ بـ 07 ويتكون من 11 رقماً.'
    : !form.zone ? 'اختر منطقة التوصيل.' : form.zone === 'out' && !form.gov ? 'اختر المحافظة.' : !form.address.trim() ? 'اكتب العنوان.' : '';
  if (ui.error) return render();
  const done = { name: form.name.trim(), phone, place: form.zone === 'in' ? 'داخل بلد' : 'محافظة ' + form.gov, address: form.address.trim(), lines: lines(), ...t };
  if (!DEMO) {
    ui.sending = true; render();
    try { done.n = await recordOrder(done); cart = {}; store.set('cart', cart); }
    catch (e) { console.error(e); } // يبقى الطلب عبر واتساب ممكناً حتى لو تعذر تسجيله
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
    tx.set(fb.fs.doc(fb.db, 'orders', String(n)), { n, name: o.name.slice(0, 100), phone: o.phone, place: o.place, address: o.address.slice(0, 500), items, fee: o.fee, status: 'new', at: fb.fs.serverTimestamp() });
    return n;
  });
  return Promise.race([write, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000))]);
}

function watchOrders() {
  if (stopOrders) stopOrders();
  stopOrders = null; orders = null; ordersError = false; ui.edit = null;
  if (!user) return;
  const q = fb.fs.query(fb.fs.collection(fb.db, 'orders'), fb.fs.orderBy('n', 'desc'), fb.fs.limit(ui.olimit));
  stopOrders = fb.fs.onSnapshot(q, snap => { orders = snap.docs.map(d => d.data()); paintOrders(); },
    e => { console.error(e); ordersError = true; paintOrders(); });
}
function paintOrders() {
  const el = document.getElementById('olist');
  if (el && !el.contains(document.activeElement?.closest('input,textarea,select'))) el.innerHTML = orderList();
}
const sum = o => o.items.reduce((t, i) => t + i.price * i.qty, 0);
const when = at => at?.toDate ? at.toDate().toLocaleString('ar-IQ-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }) : '';

function orderList() {
  if (DEMO) return '<p class="muted">الطلبات تظهر بعد ربط قاعدة البيانات.</p>';
  if (ordersError) return '<p class="error">تعذر تحميل الطلبات. تأكد من نشر القواعد الجديدة في Firebase.</p>';
  if (!orders) return '<p class="muted">جارٍ تحميل الطلبات…</p>';
  const q = ui.oq.trim();
  const list = orders.filter(o => !q || String(o.n).includes(q) || o.phone.includes(q) || o.name.includes(q));
  const cards = list.map(o => ui.edit?.n === o.n ? orderEditor() : `<div class="panel" data-order="${o.n}">
    <div class="row"><b class="grow">طلب رقم ${o.n}</b><span class="note">${STATUS[o.status] || ''}</span></div>
    <div class="muted">${esc(when(o.at))}</div>
    <div><b>${esc(o.name)}</b> · <a href="tel:${esc(o.phone)}" dir="ltr">${esc(o.phone)}</a><br>${esc(o.place)} · ${esc(o.address)}</div>
    <div>${o.items.map(i => `<div>- ${esc(i.name)} (${esc(i.sec)}) × ${i.qty} = ${money(i.price * i.qty)}</div>`).join('')}</div>
    <div class="total"><span>التوصيل ${money(o.fee)}</span><b>المجموع ${money(sum(o) + o.fee)}</b></div>
    <div class="row"><button class="primary" data-act="editOrder" data-id="${o.n}">تعديل</button>
      ${Object.keys(STATUS).filter(k => k !== o.status).map(k => `<button data-act="status" data-id="${o.n}:${k}">${{ new: 'إعادة إلى جديد', delivered: 'تم التسليم', returned: 'إرجاع', cancelled: 'إلغاء' }[k]}</button>`).join('')}</div></div>`).join('');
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
const redrawOrders = () => { document.getElementById('olist').innerHTML = orderList(); };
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

// ---------- الإدارة ----------
function adminList() {
  const q = ui.aq.trim().toLowerCase();
  const all = catalog.products.filter(p => (!ui.atier || p.s === ui.atier) && p.n.toLowerCase().includes(q));
  const secs = catalog.sections.map(s => [s.id, s.name]);
  const rows = all.slice(0, ui.alimit).map(p => `<div class="row line" data-row="${esc(p.id)}">
    <input class="grow" data-edit="n" value="${esc(p.n)}" aria-label="اسم العطر">
    <select class="grow" data-edit="s" aria-label="القسم">${options(secs, p.s)}</select>
    <button class="primary" data-act="saveProduct">حفظ</button>
    <button data-act="stock">${p.out ? 'غير متوفر' : 'متوفر'}</button>
    <button class="danger" data-act="delProduct">${ui.confirm === p.id ? 'اضغط للتأكيد' : 'حذف'}</button></div>`).join('');
  return `<p class="muted">${all.length} عطر</p>${rows}${all.length > ui.alimit ? '<button data-act="amore">عرض المزيد</button>' : ''}`;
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
    <button class="primary" data-act="saveSection">حفظ</button>
    <button class="danger" data-act="delSection">${ui.confirm === s.id ? 'اضغط للتأكيد' : 'حذف'}</button></div>`).join('');
  return `<div class="row"><h1 class="grow">إدارة المتجر</h1>${DEMO ? '' : '<button data-act="logout">خروج</button>'}</div>
    <section class="panel"><h2>الطلبات</h2>
      <input type="search" id="oq" placeholder="ابحث برقم الطلب أو الاسم أو الهاتف" aria-label="ابحث في الطلبات" value="${esc(ui.oq)}">
      <div id="olist">${orderList()}</div></section>
    <form class="panel" id="addProduct"><h2>إضافة عطر</h2>
      <label>اسم العطر<input name="n" required></label><label>القسم<select name="s">${options(secs, ui.atier)}</select></label>
      <button class="primary">إضافة</button></form>
    <section class="panel"><h2>العطور</h2>
      <div class="row"><input class="grow" type="search" id="aq" placeholder="ابحث باسم العطر…" aria-label="ابحث" value="${esc(ui.aq)}">
      <select class="grow" id="atier" aria-label="تصفية حسب القسم">${options([['', 'كل الأقسام'], ...secs], ui.atier)}</select></div>
      <div id="alist">${adminList()}</div></section>
    <section class="panel"><h2>الأقسام والأسعار</h2>${secRows}<button data-act="addSection">+ قسم جديد</button></section>
    <form class="panel" id="settings"><h2>التوصيل والواتساب</h2>
      <label>أجور داخل بلد<input name="insideFee" type="number" min="0" required value="${esc(st.insideFee)}"></label>
      <label>أجور الأطراف والمحافظات<input name="outsideFee" type="number" min="0" required value="${esc(st.outsideFee)}"></label>
      <label>رقم الواتساب بالصيغة الدولية<input name="whatsapp" dir="ltr" required pattern="964[0-9]{10}" value="${esc(st.whatsapp)}"></label>
      <button class="primary">حفظ</button></form>`;
}

// ---------- العرض والأحداث ----------
function render() {
  if (!catalog) return;
  view.innerHTML = location.hash === '#admin' ? adminPage() : location.hash === '#cart' ? cartPage() : shopPage();
  document.getElementById('count').textContent = lines().reduce((a, l) => a + l.qty, 0);
}

const actions = {
  reload: () => location.reload(),
  add: id => changeQty(id, 1),
  dec: id => changeQty(id, -1),
  more: () => { ui.limit += 18; render(); },
  amore: () => { ui.alimit += 30; render(); },
  tier: id => { ui.tier = id; ui.limit = 18; render(); },
  zone: id => { form.zone = id; ui.error = ''; render(); },
  order,
  finish: () => { cart = {}; store.set('cart', cart); ui.done = null; location.hash = ''; render(); },
  logout: () => fb.au.signOut(fb.auth),
  omore: () => { ui.olimit += 30; watchOrders(); redrawOrders(); },
  editOrder: id => { ui.edit = clone(orders.find(o => o.n === Number(id))); delete ui.edit.at; redrawOrders(); },
  closeOrder: () => { ui.edit = null; redrawOrders(); },
  status: id => { const [n, status] = id.split(':'); updateOrder(n, { status }, 'طلب ' + n + ': ' + STATUS[status]); },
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
  saveProduct: (_, row) => {
    const id = row.dataset.row, n = row.querySelector('[data-edit=n]').value.trim(), s = row.querySelector('[data-edit=s]').value;
    if (!n) return toast('اكتب اسم العطر.', true);
    save(c => { const p = c.products.find(x => x.id === id); if (p) Object.assign(p, { n, s }); }, 'تم حفظ ' + n);
  },
  stock: (_, row) => {
    const id = row.dataset.row;
    save(c => { const p = c.products.find(x => x.id === id); if (p) p.out = !p.out; }, 'تم تغيير الحالة');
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

view.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el.dataset.id, el.closest('[data-row]'));
});
view.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.field) { form[el.dataset.field] = el.value; ui.error = ''; }
  if (el.dataset.o) ui.edit[el.dataset.o] = el.value;
  if (el.id === 'oq') { ui.oq = el.value; redrawOrders(); }
  if (el.id === 'q') { ui.q = el.value; ui.limit = 18; document.getElementById('list').innerHTML = shopList(); }
  if (el.id === 'aq') { ui.aq = el.value; ui.alimit = 30; document.getElementById('alist').innerHTML = adminList(); }
});
view.addEventListener('change', e => {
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
  if (f.id === 'settings') {
    save(c => { c.settings = { insideFee: Number(data.insideFee), outsideFee: Number(data.outsideFee), whatsapp: data.whatsapp }; }, 'تم حفظ الإعدادات');
  }
});
window.addEventListener('hashchange', () => { ui.error = ''; ui.confirm = ''; if (location.hash !== '#cart') ui.done = null; render(); scrollTo(0, 0); });

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
start();
