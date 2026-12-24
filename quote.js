'use strict';
// ใบเสนอราคาแบบทีละขั้น (เจ้าของเท่านั้น): กดบนมือถือ 1 อย่าง → คอมร้านทำใน ACC ทันที → ผล + ภาพจอ ACC กลับมา → บันทึก → PDF
// ใช้ตัวแปร P, C, cust, sb, open, shut, esc, L, gate, useRole ของหน้าเช็กราคา · ทุกคำสั่งผ่าน quote_live_* ที่ฐานเช็ก is_owner() เอง
// ไม่เก็บอะไรลงเครื่อง: ใบที่เปิดค้างอยู่ที่ฐาน เปิดหน้าใหม่ก็กลับมาทำต่อได้
var Q = QuoteLogic, live = null, pcs = null, jobs = [], out = [], sending = false, startKey = null, starting = false, want = null, shotUrl = null, shotNo = 0, files = {},
  page = '', seen = '', poll = null, idleT = null, QGEN = 0, lastBad = 0, flushT = null, opening = false, pend = null, urls = [];
function newKey() { return crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2); }
function unitsOf(p) { return [{ unit: p.unit, pack: 1, p: p.p }].concat(p.packs); }
// ค่าบริการจากทะเบียน ACC (ไม่มีสต๊อก ไม่มีระดับราคา)
var SV = [];
function svcOf(code) { return SV.find(function (s) { return s.code === code; }) || null; }
function nameOf(l) { var x = l.svc ? svcOf(l.code) : prod(l.code); return x ? x.name : ''; }
function per(u) { return u ? '/' + u : ''; }
function prod(code) { return P.find(function (p) { return p.code === code; }) || null; }
function autoPrice(l) { if (l.svc) return null; var p = prod(l.code), u = p && unitsOf(p).find(function (x) { return x.unit === l.unit && x.pack === +l.pack; }), r = u ? L.resolve(u.p, cust ? cust.lev : 1) : null; return r && r.price ? r.price : null; }
function active(q) { return !!q && ['wait', 'opening', 'open', 'saving', 'saved', 'check'].indexOf(q.state) >= 0; }
function editing() { return !!live && !!live.edit_doc && active(live); }
// แถวนี้คือแถวที่เท่าไหร่ของใบเดิม (0 = เพิ่มใหม่) · โปรแกรมที่คอมส่ง src มาให้ (ต้องขึ้นโปรแกรมคอมก่อนเว็บ)
function srcOf(l) { return +l.src || 0; }
function editable() { return active(live) && (live.edit_doc ? ['open'] : ['wait', 'opening', 'open']).indexOf(live.state) >= 0 && !live.steps.concat(out).some(function (s) { return (s.kind === 'save' || s.kind === 'drop') && s.state !== 'bad' && s.state !== 'ok'; }); }
function pcReady() { return !!pcs && pcs.age != null && pcs.age < 60 && (pcs.status === 'พร้อม' || pcs.status === 'กำลังทำใบเสนอราคา'); }
function pcWhy() { return !pcs || pcs.age == null || pcs.age >= 60 ? 'คอมที่ร้านยังไม่เปิด หรือเน็ตที่ร้านหลุด' : pcs.status; }
function toast(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { $('toast').hidden = true; }, 2600); }
// แถวที่เห็นบนมือถือ = แถวที่อยู่ใน ACC จริง + ขั้นที่สั่งไปแล้วแต่ยังทำไม่เสร็จ (ขึ้นว่ากำลังกรอก)
function rowsNow() {
  var r = (live ? (live.edit_doc && (live.state === 'wait' || live.state === 'opening') ? live.base.lines : live.lines) : []).map(function (l) { return Object.assign({}, l); });
  // ขั้นที่ฐานรับไปแล้ว (มีเลขขั้นใน live.steps) ไม่นับซ้ำจากคิวในเครื่อง
  var st = live ? live.steps : [];
  st.filter(function (s) { return s.state === 'wait' || s.state === 'run'; }).concat(out.filter(function (o) { return !o.no || !st.some(function (s) { return s.no === o.no; }); })).forEach(function (s) {
    var d = s.data;
    if (s.kind === 'add') r.push({ code: d.code, unit: d.unit, pack: d.pack, qty: d.qty, price: d.price, svc: d.svc, busy: true });
    else if (s.kind === 'set' && r[d.row - 1]) Object.assign(r[d.row - 1], { qty: d.qty, price: d.price, busy: true });
    else if (s.kind === 'del') r.splice(d.row - 1, 1);
  });
  return r;
}
function waiting() { return !!live && (out.length > 0 || live.steps.some(function (s) { return s.state === 'wait' || s.state === 'run'; }) || live.state === 'wait' || live.state === 'opening'); }
function bar() {
  var b = $('bopen'), v = rowsNow(); b.classList.toggle('empty', !active(live) && !starting);
  b.innerHTML = starting ? '<span>กำลังเปิดใบใน ACC</span>' : active(live) ? '<span>ใบเสนอราคา ' + v.length + ' รายการ' + (live.state === 'check' ? '<small>ต้องดูจอ ACC ก่อน</small>' : waiting() ? '<small>ACC กำลังกรอก</small>' : '<small>ตรงกับจอ ACC</small>') + '</span><span>' + L.money(Q.total(v)) + '</span>' : '<span>เริ่มใบเสนอราคาใน ACC</span>';
  var lock = active(live); $('custx').hidden = lock || !cust; drawJobs();
}

/* ---------- คุยกับฐาน ---------- */
async function call(fn, args) {
  var g = QGEN, r = await Promise.race([sb.rpc(fn, args || {}), new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, 45000); })]);
  if (g !== QGEN) throw Object.assign(new Error('stale'), { auth: true });
  if (r.error) {
    if (r.error.code === '42501' || /^PGRST30/.test(r.error.code || '') || r.status === 401 || r.status === 403) {
      gate('สิทธิ์หมดอายุ ใส่ PIN ใหม่'); var g2 = QGEN, role = await RevAuth.currentRole(sb); if (g2 === QGEN && role && role !== 'owner') useRole(role);
      throw Object.assign(new Error('auth'), { auth: true });
    }
    throw Object.assign(new Error(r.error.message || 'db'), { db: r.error });
  }
  return r.data;
}
function why(e, dflt) { var m = e && e.db && e.db.message; return m && /[\u0E00-\u0E7F]/.test(m) && m.length < 160 ? m : dflt; }
function take(q) {
  if (!q) return; var old = live && live.id === q.id ? live : null;
  if (!old) { shotNo = 0; if (shotUrl) URL.revokeObjectURL(shotUrl); shotUrl = null; lastBad = q.steps.length; }
  // คำตอบที่ช้ากว่าไม่ทับของใหม่
  if (old && q.rev < old.rev) return;
  live = q;
  q.steps.forEach(function (s) { if (s.state === 'bad' && s.no > lastBad) { lastBad = s.no; if (s.why && s.why.indexOf('ไม่ได้ทำ เพราะ') < 0) toast('ACC ไม่รับ: ' + s.why); } });
  var k = jobs.findIndex(function (x) { return x.id === q.id; }); if (k < 0) jobs.unshift(q); else jobs[k] = q;
  if (q.edit_doc && q.state === 'done') jobs = jobs.filter(function (x) { return x.id === q.id || x.doc_no !== q.doc_no; });      // ใบที่แก้แทนใบเดิมในรายการ
  if (old && active(old) && !active(q)) ended(q);
}
function ended(q) { out = []; if (page === 'live' || page === 'save') { showJob(q.id); } else if (q.state === 'done') toast('ออกใบ ' + q.doc_no + ' แล้ว'); else if (q.state === 'fail') toast('ใบเสนอราคาหยุด: ' + (q.why || '')); }
async function start() {
  if (starting || active(live)) return; var g = QGEN; starting = true; startKey = startKey || newKey(); bar();
  try { take(await call('quote_live_start', { p_key: startKey, p_cust: { id: cust.id, code: cust.code, name: cust.name } })); startKey = null; flush(); }
  catch (e) { if (g === QGEN && !e.auth) { if (e.db) startKey = null; out = []; toast(e.db ? why(e, 'เปิดใบไม่สำเร็จ') : 'ต่อเน็ตไม่ได้ กดเริ่มใหม่อีกครั้ง'); } }
  finally { if (g === QGEN) { starting = false; bar(); refresh(); tick(); } }
}
function step(kind, data) { out.push({ kind: kind, data: data }); bar(); refresh(true); flush(); }
// ส่งทีละขั้นตามลำดับ · เน็ตหลุด = ส่งเลขขั้นเดิมซ้ำ ฐานไม่ทำซ้ำ
async function flush() {
  if (sending || !active(live) || !out.length) return; var g = QGEN; clearTimeout(flushT); sending = true;
  try {
    while (out.length && active(live)) {
      var s = out[0]; if (!s.no) s.no = live.steps.reduce(function (a, x) { return Math.max(a, x.no); }, 0) + 1;
      var q = await call('quote_live_step', { p_id: live.id, p_no: s.no, p_kind: s.kind, p_data: s.data });
      if (out[0] === s) out.shift(); take(q);
    }
  } catch (e) {
    if (g === QGEN && !e.auth) { if (e.db) { out = []; toast(why(e, 'สั่งไม่สำเร็จ')); if (page === 'save') review(); } else { toast('ต่อเน็ตไม่ได้ กำลังลองส่งใหม่'); flushT = setTimeout(flush, 3000); } }
  } finally { if (g === QGEN) { sending = false; bar(); refresh(); tick(); } }
}
function tick() { clearTimeout(poll); if (active(live) && !document.hidden) poll = setTimeout(pull, waiting() || live.state !== 'open' ? 1000 : 2500); }
async function pull() {
  if (!active(live)) return;
  try {
    var id = live.id, d = await call('quote_live_get', { p_id: id, p_shot: shotNo }); if (!d || !live || live.id !== id) return;
    pcs = d.pc; if (d.shot && d.q.shot_no > shotNo) { setShot(d.shot); shotNo = d.q.shot_no; }
    take(d.q);
  } catch (e) { if (e.auth) return; }
  bar(); refresh(); tick();
}
function setShot(b64) { var u = bytes(b64); if (u[0] !== 0xFF || u[1] !== 0xD8) return; if (shotUrl) URL.revokeObjectURL(shotUrl); shotUrl = URL.createObjectURL(new Blob([u], { type: 'image/jpeg' })); ['qshot', 'qbig'].forEach(function (i) { if ($(i)) { $(i).src = shotUrl; $(i).hidden = false; } }); }
function bytes(s) { var b = atob(String(s).replace(/\s/g, '')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
var LSEQ = 0;
async function list() {
  var n = ++LSEQ, was = live;
  try {
    var d = await call('quote_live_list'); if (n !== LSEQ || (live && was && live.id !== was.id) || (live && !was)) return true;      // คำตอบเก่ากว่าใบที่เปิดอยู่ ไม่ใช้
    pcs = d.pc; jobs = d.list.map(function (x) { return live && x.id === live.id && x.rev < live.rev ? live : x; });
    var a = jobs.find(active);
    if (a && (!live || live.id !== a.id || !active(live))) { live = null; take(a); var c = byId(a.cust.id); if (c) setCust(c); }
  } catch (e) { return false; }
  bar(); tick(); loadSold(); return true;
}

/* ---------- ใส่สินค้า ---------- */
function addHtml(i) {
  var p = P[i];
  return '<div>' + unitsOf(p).map(function (u, k) {
    var r = L.resolve(u.p, cust ? cust.lev : 1);
    return '<div class="uadd" data-u="' + k + '"><div>' + (k ? packText(p, u) : esc(u.unit)) + '<br><b>' + (r.price ? L.money(r.price) : 'ไม่มีราคา') + '</b> <span class="sub">' + (r.price ? (r.state === 'fallback' ? 'ใช้ราคา 1 แทน' : 'ราคา ' + r.from) : '') + '</span>' + (r.price ? '' : '<input class="up" inputmode="decimal" placeholder="ใส่ราคา" aria-label="ราคา">') + '</div><input class="uq" inputmode="decimal" value="1" aria-label="จำนวน ' + esc(u.unit) + '"><button class="go" data-add="' + i + ',' + k + '">ใส่ใบ</button></div>';
  }).join('') + '</div>';
}
// กดช่องราคาในหน้ารายการ: เห็นครบ 4 ราคา แตะเลือกแล้วใส่ใบได้เลย · ไม่แตะ = ราคาของลูกค้าเหมือนเดิม
function priceSheet(i, k) {
  var p = P[i], u = unitsOf(p)[k], r = L.resolve(u.p, cust ? cust.lev : 1), any = u.p.some(function (v) { return v > 0; });
  open(p.code, '<p class="nm">' + esc(p.name) + '</p><p class="sub">ราคาต่อ ' + (k ? packText(p, u) : esc(u.unit)) + (cust ? ' · ' + esc(cust.name) : '') + '</p>' +
    (r.state === 'fallback' ? '<p class="sub warn">ไม่ได้ตั้งราคา ' + L.levelOf(cust.lev) + ' ของลูกค้า ใช้ราคา 1 แทน</p>' : '') +
    '<div class="p4s" role="group" aria-label="เลือกราคา">' + u.p.map(function (v, n) { var on = r.price && r.from === n + 1; return '<button class="p4" data-lv="' + (n + 1) + '" aria-pressed="' + !!on + '"' + (v > 0 ? '' : ' disabled') + '><span>ราคา ' + (n + 1) + (on && cust ? ' <small>ของลูกค้า</small>' : '') + '</span><b>' + (v > 0 ? L.money(v) : 'ไม่ได้ตั้ง') + '</b></button>'; }).join('') + '</div>' +
    '<div class="uadd"><div>จำนวน (' + esc(u.unit) + ')' + (any ? '' : '<input class="up" inputmode="decimal" placeholder="ใส่ราคา" aria-label="ราคา">') + '</div><input class="uq" inputmode="decimal" value="1" aria-label="จำนวน ' + esc(u.unit) + '"><button class="go" data-add="' + i + ',' + k + '">ใส่ใบ</button></div>');
}
function pickLevel(b) {
  $('sb').querySelectorAll('.p4').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
  $('sb').querySelector('.uadd').dataset.lv = b.dataset.lv;
}
function add(i, k, box) {
  var p = P[i], u = unitsOf(p)[k], r = L.resolve(u.p, cust ? cust.lev : 1), up = box.querySelector('.up'), qty = Q.num(box.querySelector('.uq').value), lv = +box.dataset.lv || 0, own = lv && u.p[lv - 1] > 0 ? u.p[lv - 1] : 0, price = own || r.price || (up ? Q.num(up.value) : NaN);
  if (!Q.qtyOk(qty)) { toast('ใส่จำนวนให้ถูก'); return; } if (!Q.priceOk(price)) { toast('ใส่ราคาก่อน'); return; }
  if (active(live) && !editable()) { toast(live.edit_doc && live.state !== 'open' ? 'รอ ACC เปิดใบเดิมก่อน แล้วค่อยใส่' : 'ใบนี้กำลังบันทึกหรือทิ้งอยู่'); return; }
  if (rowsNow().length >= Q.MAX) { toast('ใส่ได้ไม่เกิน ' + Q.MAX + ' รายการ'); return; }
  var d = { code: p.code, unit: u.unit, pack: u.pack, qty: qty, price: price };
  shut();
  if (active(live) || starting) { step('add', d); toast('กำลังใส่ใน ACC: ' + p.code + ' ' + L.qty(qty) + ' ' + u.unit); return; }
  if (opening) { toast('กำลังเปิดใบ รอสักครู่แล้วใส่ใหม่'); return; }
  want = { code: d.code, k: k, qty: qty, price: own || !r.price ? price : null }; begin();
}
async function loadSvc() {
  try { var d = await call('quote_live_services'); SV = (d && d.list || []).map(function (s) { return { code: s.code, name: s.name.replace(/^[*\s]+|[*\s]+$/g, ''), unit: s.unit, price: +s.price }; }); } catch (e) { return; }   // ฐานยังไม่มีค่าบริการ = ไม่มีแท็บ
  var rank = function (s) { var i = SHOP.serviceFirst.indexOf(s.code); return i < 0 ? 99 : i; }; SV.sort(function (a, b) { return rank(a) - rank(b) || (a.code < b.code ? -1 : 1); });
  $('tsvc').hidden = !SV.length; if (!SV.length && !$('psvc').hidden) tab('price'); drawSvc();
}
function drawSvc() {
  var ws = $('sq').value.trim().split(/\s+/).map(L.norm).filter(Boolean); $('sqx').hidden = !$('sq').value;
  $('slist').innerHTML = SV.map(function (s, i) {
    var n = L.norm(s.code) + '|' + L.norm(s.name); if (!ws.every(function (w) { return n.indexOf(w) >= 0; })) return '';
    return '<button class="ci" data-svc="' + i + '"><span>' + esc(s.name) + '<br><span class="sub">' + esc(s.code) + (s.unit ? ' · ' + esc(s.unit) : '') + '</span></span><span class="' + (s.price < 0 ? 'neg' : '') + '" style="text-align:right">' + (s.price ? L.money(s.price) : 'ใส่ราคาเอง') + '</span></button>';
  }).join('') || '<p class="msg">ไม่เจอค่าบริการที่ค้น</p>';
}
function svcSheet(i) {
  var s = SV[i]; if (!s) return;
  open(s.name, '<p class="sub">' + esc(s.code) + ' · ค่าบริการ ไม่มีสต๊อก</p><div class="ln" style="border:0"><div class="f"><div><label>จำนวน' + (s.unit ? ' (' + esc(s.unit) + ')' : '') + '</label><div class="st"><button data-sq="-1" aria-label="ลดจำนวน">−</button><input id="svq" inputmode="decimal" aria-label="จำนวน" value="1"><button data-sq="1" aria-label="เพิ่มจำนวน">+</button></div></div><div><label>ราคา' + esc(per(s.unit)) + '</label>' +
    (s.price < 0 ? '<div class="fix neg"><b>' + L.money(s.price) + '</b></div>' : '<input id="svp" inputmode="decimal" aria-label="ราคา" placeholder="0" value="' + (s.price || '') + '">') + '</div><button class="go" data-addsvc="' + i + '">ใส่ใบ</button></div></div>'); page = 'svc';
}
function addSvc(i) {
  var s = SV[i], qty = Q.num($('svq').value), price = s.price < 0 ? s.price : Q.num($('svp').value); if (!Q.qtyOk(qty)) { toast('ใส่จำนวนให้ถูก'); return; } if (!Q.svcPriceOk(price, s.price)) { toast('ใส่ราคาก่อน ถ้าไม่คิดเงินใส่ 0'); return; }
  if (active(live) && !editable()) { toast(live.edit_doc && live.state !== 'open' ? 'รอ ACC เปิดใบเดิมก่อน แล้วค่อยใส่' : 'ใบนี้กำลังบันทึกหรือทิ้งอยู่'); return; } if (rowsNow().length >= Q.MAX) { toast('ใส่ได้ไม่เกิน ' + Q.MAX + ' รายการ'); return; }
  var d = { code: s.code, unit: s.unit, pack: 1, qty: qty, price: price, svc: true }; shut();
  if (active(live) || starting) { step('add', d); toast('กำลังใส่ใน ACC: ' + s.name + ' ' + L.qty(qty) + ' ' + s.unit); return; }
  if (opening) { toast('กำลังเปิดใบ รอสักครู่แล้วใส่ใหม่'); return; }
  want = { svc: d }; begin();
}
// เริ่มใบ: ต้องเลือกลูกค้าก่อน (ราคาขึ้นกับลูกค้า และ ACC ให้ใส่ลูกค้าก่อนสินค้า)
async function begin() { if (opening) return; opening = true; var g = QGEN; try { await begin1(); } finally { if (g === QGEN) opening = false; } }
async function begin1() {
  var g = QGEN;
  if (!cust) { toast('เลือกลูกค้าก่อน'); pick.back = true; pick(); return; }
  var ok = await list(); if (g !== QGEN) return; if (!ok) { toast('ต่อเน็ตไม่ได้'); return; }
  if (active(live)) { toast('มีใบที่เปิดค้างอยู่'); want = null; review(); return; }
  if (!pcReady()) { want = null; page = 'pc'; open('ยังเริ่มใบไม่ได้', '<p class="nm">' + esc(pcWhy()) + '</p><p class="sub">ใบเสนอราคาทำผ่าน ACC ที่คอมร้าน ต้องเปิดเครื่องแม่ เปิด ACC และไม่มีคนใช้เครื่องนั้นอยู่</p><button class="go big" id="qretry">ลองใหม่</button>'); return; }
  out = []; if (want && want.svc) { out.push({ kind: 'add', data: want.svc }); want = null; } if (want) { var p = prod(want.code), u = p && unitsOf(p)[want.k], r = u && L.resolve(u.p, cust.lev), pr = want.price || (r && r.price); if (pr) out.push({ kind: 'add', data: { code: p.code, unit: u.unit, pack: u.pack, qty: want.qty, price: pr } }); want = null; }
  start(); review();
}

/* ---------- หน้าใบที่กำลังทำ ---------- */
var ST = { wait: 'รอคอมที่ร้านเปิดใบ', opening: 'คอมที่ร้านกำลังเปิดใบ', check: 'ต้องดูจอ ACC ก่อน', open: 'เปิดอยู่ใน ACC', saving: 'กำลังบันทึกใน ACC', saved: 'บันทึกแล้ว กำลังทำไฟล์ PDF', done: 'ออกใบแล้ว', fail: 'ไม่สำเร็จ', cancel: 'ทิ้งแล้ว' };
// รหัสซ้ำกันในใบ + ยังมีขั้นค้าง: ลำดับแถวอาจเลื่อน รหัสอย่างเดียวแยกไม่ออก → รอให้ ACC ทำเสร็จก่อน
function dupWait(v, n) { if (!waiting() || v.filter(function (x) { return x.code === v[n].code; }).length < 2) return false; toast('รอ ACC ทำขั้นก่อนหน้าให้เสร็จก่อน'); return true; }
function del(n) {
  var v = rowsNow(), l = v[n]; if (!l || l.busy || !editable()) return;
  if (live.edit_doc && v.length <= 2) { toast('ใบเดิมต้องเหลืออย่างน้อย 2 รายการ'); return; }
  if (dupWait(v, n)) return;
  step('del', { row: n + 1, code: l.code });
}
function lineHtml(l, n, ed) {
  var a = autoPrice(l), dis = ed ? '' : ' disabled';
  return '<div class="ln' + (l.busy ? ' busy' : '') + '" data-n="' + n + '">' + (ed && !l.busy ? '<button class="sw" data-swdel="' + n + '" tabindex="-1" aria-hidden="true">ลบ</button>' : '') + '<div class="in"><div class="h"><div><b>' + (n + 1) + '. ' + esc(l.code) + '</b><p class="nm">' + esc(nameOf(l)) + '</p></div>' + (l.busy ? '<span class="chip">กำลังกรอก</span>' : ed ? '<button class="x" data-del="' + n + '" aria-label="ลบ ' + esc(l.code) + '">ลบ</button>' : '') + '</div>' +
    '<div class="f"><div><label>จำนวน' + (l.unit ? ' (' + esc(l.unit) + ')' : '') + '</label><div class="st"><button data-step="-1" aria-label="ลดจำนวน"' + dis + '>−</button><input data-f="qty" inputmode="decimal" aria-label="จำนวน" value="' + esc(+l.qty) + '"' + dis + '><button data-step="1" aria-label="เพิ่มจำนวน"' + dis + '>+</button></div></div>' +
    '<div><label>ราคา' + esc(per(l.unit)) + '</label>' + (l.svc && +l.price < 0 ? '<input type="hidden" data-f="price" data-fix="1" value="' + esc(+l.price) + '"><div class="fix neg">' + L.money(+l.price) + '</div>' : '<input data-f="price" inputmode="decimal" aria-label="ราคา" value="' + esc(+l.price) + '"' + dis + '>') + '</div><div class="amt' + (+l.price < 0 ? ' neg' : '') + '">' + L.money(Q.amount(+l.qty, +l.price)) + '</div></div>' + (a && a !== +l.price ? '<p class="sub warn">แก้ราคาเอง · ราคาตั้ง ' + L.money(a) + '</p>' : '') + '</div></div>';
}
function review() {
  $('toast').hidden = true; if (want) { begin(); return; }
  if (!active(live) && !starting) { begin(); return; }
  page = 'live'; seen = ''; open(editing() ? 'แก้ไข ' + live.edit_doc : 'ใบเสนอราคา', '<div id="qtop"></div><button class="shot" id="qzoom" aria-label="ขยายภาพจอ ACC"><img id="qshot" alt="ภาพจอ ACC ที่ร้าน" hidden><span id="qshotmsg">รอภาพจอ ACC</span></button><div id="qlines"></div><div id="qend"></div>', true); page = 'live';
  if (shotUrl) { $('qshot').src = shotUrl; $('qshot').hidden = false; } refresh(true);
}
// วาดใหม่เฉพาะตอนข้อมูลเปลี่ยน และไม่ทับช่องที่กำลังพิมพ์
function refresh(force) {
  if ($('cover').hidden) page = ''; if (page !== 'live' || !$('qlines')) return;
  var v = rowsNow(), ed = editable(), w = waiting(), st = live ? live.state : 'wait', bad = live && live.steps.length ? live.steps[live.steps.length - 1] : null, chk = st === 'check', lost = live && !chk && live.beat_age > 120, tot = Q.total(v);
  $('qtop').innerHTML = '<p class="nm"><b>' + esc(live ? live.cust.name : cust.name) + '</b></p>' + (live && live.edit_doc ? '<p class="sub">แก้ใบเดิม เลขใบไม่เปลี่ยน</p>' : live && live.no ? '<p class="sub">' + noOf(live) + '</p>' : '') + '<p class="state ' + (lost || chk ? 'lost' : w || st !== 'open' ? 'work' : 'ok') + '">' + (lost ? 'คอมที่ร้านเงียบไปเกิน 2 นาที' : st === 'open' ? (w ? 'ACC กำลังกรอกตาม' : 'ตรงกับจอ ACC แล้ว') : ST[st]) + '</p>' + (chk ? '<p class="err">' + esc(live.why || '') + '</p>' : '') + (bad && bad.state === 'bad' && !w && !chk ? '<p class="err">ขั้นล่าสุดไม่ผ่าน: ' + esc((live.steps.filter(function (s) { return s.state === 'bad' && (s.why || '').indexOf('ไม่ได้ทำ เพราะ') < 0; }).pop() || bad).why) + '</p>' : '');
  $('qshotmsg').textContent = shotUrl ? 'แตะภาพเพื่อขยาย' : 'รอภาพจอ ACC';
  var a = document.activeElement, typing = pend || a && a.closest && a.closest('#qlines,#qend') && a.tagName === 'INPUT', sig = JSON.stringify([v, ed, w, st, lost, live && live.note]);
  if (typing || (!force && sig === seen)) return; seen = sig;
  $('qlines').innerHTML = v.length ? v.map(function (l, n) { return lineHtml(l, n, ed); }).join('') : '<p class="msg">ยังไม่มีสินค้า<br>ปิดหน้านี้ ค้นหาสินค้า แล้วกด "ใส่ใบ"</p>';
  if (chk && live.edit_doc) { $('qend').innerHTML = '<p class="sub">ดูใบ ' + esc(live.edit_doc) + ' ในจอ ACC ที่ร้านก่อน ถ้ายังค้างอยู่หน้าแก้ไข ให้กด "ไม่ Save" แล้วเทียบจำนวนกับราคาทุกบรรทัดก่อนเลือก</p>' + (live.steps.some(function (s) { return s.kind === 'save' && s.state === 'run'; }) ? '<button class="wide" id="qhas">ใน ACC เป็นของที่แก้แล้ว</button>' : '') + '<button class="wide" id="qnone">ใน ACC ยังเป็นของเดิม</button>'; return; }
  if (chk) { $('qend').innerHTML = '<div class="sum"><span>รวม</span><span>' + L.money(tot) + '</span></div><p class="sub">ดูจอ ACC ที่ร้านก่อน ถ้ามีใบนี้กรอกค้างอยู่ให้ทิ้งบนจอ แล้วเลือกข้อที่ตรง</p><button class="wide" id="qhas">ใบนี้อยู่ใน ACC แล้ว ใส่เลขใบ</button><button class="wide" id="qnone">ดูแล้ว ไม่มีใบนี้ และไม่ค้างบนจอ</button>'; return; }
  $('qend').innerHTML = '<div class="sum"><span>รวม</span><span>' + L.money(tot) + '</span></div><p class="sub"><label for="qnote">หมายเหตุในใบ ลูกค้าเห็น (ไม่ใส่ก็ได้)</label></p><input class="note" id="qnote" maxlength="100" value="' + esc(live ? live.note : '') + '"' + (ed ? '' : ' disabled') + '>' +
    (tot < 0 ? '<p class="err">ยอดรวมติดลบ ลดจำนวนคูปองก่อน</p>' : '') + '<button class="go big" id="qsave"' + (ed && !w && st === 'open' && v.length && tot >= 0 && (!live.edit_doc || changed()) ? '' : ' disabled') + '>' + (live && live.edit_doc ? 'บันทึกที่แก้' : 'บันทึกใบใน ACC') + '</button><button class="wide" id="qmore">ใส่สินค้าเพิ่ม</button>' + (st === 'wait' || st === 'opening' || st === 'open' || lost ? '<button class="wide quiet" id="qdrop">' + (lost ? 'หยุดรอคอมที่ร้าน' : live && live.edit_doc ? 'ไม่แก้แล้ว ใช้ใบเดิม' : 'ทิ้งใบนี้') + '</button>' : '');
}
// จำนวนที่กด +/− ค้างไว้: ส่งก่อนทำอย่างอื่นเสมอ (ผูกกับแถวและรหัสตอนกด)
function commit() { clearTimeout(stepT); if (!pend) return; var x = pend; pend = null; setLine(x.n, x.qty, x.price, x.code); }
function priceIn(box) { var i = box.querySelector('[data-f=price]'); return i.dataset.fix ? +i.value : Q.num(i.value); }
function setLine(n, qty, price, code) {
  var l = rowsNow()[n]; if (!l || (code && l.code !== code) || !editable()) return; if (!Q.qtyOk(qty) || !(l.svc ? Q.svcPriceOk(price, +l.price < 0 ? +l.price : 0) : Q.priceOk(price))) { toast('จำนวนหรือราคาไม่ถูก'); refresh(true); return; }
  if (qty === +l.qty && price === +l.price) return; if (dupWait(rowsNow(), n)) { refresh(true); return; } step('set', Object.assign({ row: n + 1, code: l.code, qty: qty, price: price }, l.svc ? { svc: true } : {}));
}
// ต่างจากใบเดิมไหม
function changed() { var b = live.base; return live.note !== b.note || live.lines.length !== b.lines.length || live.lines.some(function (l, i) { var o = b.lines[srcOf(l) - 1]; return !o || +l.qty !== +o.qty || +l.price !== +o.price; }); }
function confirmEdit() {
  var b = live.base, qp = function (l) { return L.qty(+l.qty) + (l.unit ? ' ' + esc(l.unit) : '') + ' × ' + L.money(+l.price); }; page = 'save';
  open('บันทึกทับ ' + live.edit_doc, '<p class="nm"><b>' + esc(live.cust.name) + '</b></p><table><tr><th>รายการ</th><th>เดิม</th><th>ใหม่</th></tr>' + live.lines.map(function (l, i) { var o = b.lines[srcOf(l) - 1], same = o && +o.qty === +l.qty && +o.price === +l.price; return '<tr><td>' + esc(nameOf(l) || l.code) + '</td><td>' + (o ? qp(o) : 'ไม่มี') + '</td><td>' + (same ? 'เท่าเดิม' : '<b>' + qp(l) + '</b>') + '</td></tr>'; }).join('') + b.lines.filter(function (o, i) { return !live.lines.some(function (l) { return srcOf(l) === i + 1; }); }).map(function (o) { return '<tr><td>' + esc(nameOf(o) || o.code) + '</td><td>' + qp(o) + '</td><td><b class="gone">ลบออก</b></td></tr>'; }).join('') + '</table><div class="sum"><span>รวม</span><span>' + L.money(+b.total) + ' → ' + L.money(+live.total) + '</span></div>' + (live.note !== b.note ? '<p class="sub">หมายเหตุ: ' + esc(b.note || 'ไม่มี') + ' → ' + esc(live.note || 'ไม่มี') + '</p>' : '') +
    '<p class="sub">PDF ใหม่จะแทนไฟล์เดิม ถ้าส่งใบเก่าให้ลูกค้าแล้ว ต้องส่งใบใหม่อีกครั้ง</p><button class="go big" id="qyes" data-rev="' + (+live.rev) + '">ยืนยันบันทึกทับใบเดิม</button><button class="wide" id="qback">กลับไปแก้</button>', true); page = 'save';
}
function confirmSave() {
  if (live.edit_doc) { confirmEdit(); return; }
  var v = live.lines; page = 'save';
  open('บันทึกใบใน ACC', '<p class="nm"><b>' + esc(live.cust.name) + '</b></p><table><tr><th>รายการ</th><th>จำนวน</th><th>ราคา</th><th>รวม</th></tr>' + v.map(function (l) { return '<tr><td>' + esc(nameOf(l) || l.code) + '</td><td>' + L.qty(+l.qty) + ' ' + esc(l.unit) + '</td><td>' + L.money(+l.price) + '</td><td>' + L.money(Q.amount(+l.qty, +l.price)) + '</td></tr>'; }).join('') + '</table><div class="sum"><span>รวม</span><span>' + L.money(+live.total) + '</span></div>' + (live.note ? '<p class="sub">หมายเหตุ: ' + esc(live.note) + '</p>' : '') +
    '<p class="sub">บันทึกแล้วจะได้เลขใบจริงใน ACC</p><button class="go big" id="qyes" data-rev="' + (+live.rev) + '">ยืนยันบันทึก</button><button class="wide" id="qback">กลับไปแก้</button>', true); page = 'save';
}
async function drop() {
  var lost = live.state === 'wait' || live.beat_age > 120;
  if (!confirm(lost && live.state !== 'wait' ? 'หยุดใบนี้? คอมที่ร้านเงียบไป ต้องไปดูจอ ACC ก่อนถึงจะเปิดใบใหม่ได้' : live.edit_doc ? 'ไม่บันทึกที่แก้? ใบ ' + live.edit_doc + ' จะเหมือนเดิม' : 'ทิ้งใบนี้? รายการทั้งหมดจะไม่ถูกบันทึกใน ACC')) return;
  if (!lost) { step('drop', {}); return; }
  try { out = []; take(await call('quote_live_close', { p_id: live.id })); if (active(live)) toast('คอมกลับมาทำงานแล้ว ลองใหม่'); } catch (e) { if (!e.auth) toast(why(e, 'ต่อเน็ตไม่ได้ ยังไม่ได้ทิ้ง')); }
  bar(); refresh(); tick();
}
// ไม่รู้สภาพจอ ACC: เจ้าของต้องบอกเองว่าดูแล้วเจออะไร ถึงจะเปิดใบใหม่ได้
async function seenAcc(has) {
  var doc = null; if (live.edit_doc) { if (!confirm(has ? 'ยืนยันว่าใบ ' + live.edit_doc + ' ใน ACC เป็นของที่แก้แล้ว?' : 'ยืนยันว่าใบ ' + live.edit_doc + ' ใน ACC ยังเป็นของเดิม และไม่ค้างหน้าแก้ไข?')) return; doc = has ? live.edit_doc : null; }
  else if (has) { doc = prompt('เลขใบใน ACC เช่น QT6912-0500'); if (doc === null) return; doc = doc.trim().toUpperCase(); if (!/^QT\d{4}-\d{4}$/.test(doc)) { toast('เลขใบไม่ถูก'); return; } }
  else if (!confirm('ยืนยันว่าดูจอ ACC แล้ว ไม่มีใบนี้บันทึกไว้และไม่ค้างบนจอ? ถ้ามีอยู่แล้วทำใบใหม่ จะได้ใบซ้ำ')) return;
  try { out = []; take(await call('quote_live_close', { p_id: live.id, p_seen: !has, p_doc: doc })); } catch (e) { if (!e.auth) toast(why(e, 'ต่อเน็ตไม่ได้ ลองใหม่')); }
  bar(); refresh(); tick();
}

/* ---------- ใบที่จบแล้ว ---------- */
// หมายเลขกำกับใบจากมือถือ (คนละอย่างกับเลข QT ของ ACC ซึ่งได้ตอนบันทึก)
function noOf(j) { return j && j.no ? 'ใบมือถือ ' + String(j.no).padStart(4, '0') : ''; }
// ใบไหนเปิดขายแล้ว: คอมร้านอ่านเลข QT จากช่อง "อ้างถึง" ของบิลขายใน ACC ทุก 1 นาที (มือถืออ่านอย่างเดียว)
var SOLD = {}, SSEQ = 0, SAT = 0;
async function loadSold() {
  var n = ++SSEQ; try { var d = await call('quote_live_sold'); if (n !== SSEQ) return; SOLD = d || {}; SAT = Date.now(); } catch (e) { return; }   // ฐานยังไม่มีส่วนนี้ = ไม่มีป้าย
  drawJobs(); var b = $('sb').querySelector('#soldbox'), j = b && jobOf(b.dataset.id); if (j) { b.innerHTML = soldHtml(j); $('sb').querySelector('#editbox').innerHTML = editHtml(j); if (voided(j) && $('sb').querySelector('[data-share]')) $('sb').querySelector('#sharebox').innerHTML = shareHtml(j); }
  clearTimeout(voidT); if (!document.hidden && Object.keys(SOLD).some(function (k) { return voiding(SOLD[k]); })) voidT = setTimeout(loadSold, 2500);
}
function soldOf(j) { return j && j.state === 'done' && j.doc_no ? SOLD[j.doc_no] || null : null; }
function voided(j) { var s = soldOf(j); return !!s && s.void === true; }
function voiding(s) { return !!s && !s.void && !!s.ask && (s.ask.state === 'wait' || s.ask.state === 'run'); }
function sales(s) { return s ? s.bills.filter(function (b) { return !b.cancel; }) : []; }
function soldHtml(j) {
  var s = soldOf(j), v = sales(s), dead = s ? s.bills.filter(function (b) { return b.cancel; }) : []; if (!s) return '';
  var h = s.void ? '<p class="state lost">ยกเลิกแล้วใน ACC</p>' + (v.length ? '<p class="warnline">มีบิลขายที่อ้างถึงใบนี้ ดูใน ACC</p>' : '') : voiding(s) ? '<p class="state work">กำลังยกเลิกใน ACC</p>' : '<p class="state' + (v.length ? ' ok' : ' none') + '">' + (v.length ? 'เปิดขายแล้ว' + (v.length > 1 ? ' ' + v.length + ' บิล' : '') : 'ยังไม่เปิดขาย') + '</p>';
  h += v.map(function (b) { return '<button class="ci" data-bill="' + esc(j.id) + '" data-no="' + esc(b.no) + '"><span>' + esc(b.no) + '<br><span class="sub">' + esc(b.date) + (s.diff && s.diff.length ? ' · ต่างจากใบเสนอราคา ' + s.diff.length + ' รายการ' : '') + '</span></span><span class="end">' + L.money(+b.total) + '<br>ดูบิล</span></button>'; }).join('');
  if (v.length > 1) h += '<p class="sub">รวมทุกบิล ' + L.money(v.reduce(function (a, b) { return a + (+b.total); }, 0)) + ' · เสนอราคาไว้ ' + L.money(+j.total) + '</p>';
  if (dead.length) h += '<p class="sub">บิลขายที่ยกเลิกแล้ว: ' + dead.map(function (b) { return esc(b.no); }).join(', ') + '</p>';
  if (s.also.length) h += '<p class="sub">อ้างถึงใน ' + s.also.map(function (a) { return esc(a.kind + ' ' + a.no); }).join(', ') + '</p>';
  var age = s.age + (Date.now() - SAT) / 1000;          // เปิดหน้าค้างไว้หรือโหลดใหม่ไม่ได้ อายุข้อมูลเดินต่อ
  if (age > 600) h += '<p class="warnline">ข้อมูลเมื่อ ' + (age < 5400 ? Math.round(age / 60) + ' นาที' : Math.round(age / 3600) + ' ชั่วโมง') + 'ก่อน คอมที่ร้านยังไม่ได้เช็กใหม่</p>';
  return h;
}
// เปิดขายแล้ว = แก้ใบเสนอราคาไม่ได้ (คอมร้านเช็กไฟล์ ACC ซ้ำอีกชั้นก่อนเปิดใบและก่อนบันทึก)
function editHtml(j) {
  if (j.state !== 'done') return ''; var s = soldOf(j); if (voided(j)) return '<p class="sub">ใบนี้ยกเลิกแล้ว แก้ไขและแชร์ไม่ได้</p>'; if (voiding(s)) return '<p class="sub">รอคอมที่ร้านยกเลิกใบนี้ ปิดหน้านี้ได้</p>';
  if (sales(soldOf(j)).length) return '<p class="sub">ใบนี้เปิดขายแล้ว แก้ไขใบเสนอราคาไม่ได้</p>';
  return (j.lines.length > 1 ? '<button class="wide" data-edit="' + esc(j.id) + '">แก้ไขใบนี้</button>' : '<p class="sub">ใบที่มีรายการเดียว แก้จากมือถือไม่ได้ แก้ใน ACC แทน</p>') +
    (s && s.ask && s.ask.state === 'fail' ? '<p class="err">ยกเลิกไม่สำเร็จ: ' + esc(s.ask.why || '') + '</p>' : '') +
    (!s || s.void !== false ? '' : s.also.length ? '<p class="sub">มี ' + s.also.map(function (a) { return esc(a.kind + ' ' + a.no); }).join(', ') + ' อ้างถึง ยกเลิกจากมือถือไม่ได้</p>' : '<button class="wide quiet" data-void="' + esc(j.id) + '">ยกเลิกใบนี้</button>');
}
function shareHtml(j) {
  if (!j.pages) return '<p class="err">' + esc(j.why || 'ไฟล์หมดอายุแล้ว (เก็บ 30 วัน) เปิดใบนี้ใน ACC แทน') + '</p>';
  return (voided(j) ? '' : '<button class="go big" data-share="' + esc(j.id) + '">แชร์ไฟล์ PDF</button><button class="wide" id="qpics" data-pics="' + esc(j.id) + '" disabled>กำลังเตรียมรูป…</button>') + '<button class="wide" data-view="' + esc(j.id) + '">เปิดดู</button>' + (j.pages > 1 ? '<p class="sub">' + j.pages + ' หน้า</p>' : '');
}
// ยกเลิกใบเสนอราคาใน ACC: ถามยืนยันก่อนเสมอ · ฐานกับคอมร้านเช็กบิลขายซ้ำอีก 2 ชั้น
var voidKey = null, voidT = null, voidBusy = false;
async function askVoid(id) {
  var g = QGEN, j = jobOf(id); if (!j) return; await loadSold(); if (g !== QGEN || !canVoid(j)) return;
  page = 'void'; open('ยกเลิก ' + j.doc_no, '<p class="nm"><b>' + esc(j.cust.name) + '</b></p><p class="sub">' + j.lines.length + ' รายการ</p><div class="sum"><span>รวม</span><span>' + L.money(+j.total) + '</span></div><p class="warnline">ยกเลิกแล้ว <b>เอากลับมาจากมือถือไม่ได้</b><br>รายการสินค้ากับหมายเหตุในใบนี้จะหายจาก ACC และยอดเป็น 0</p><p class="sub">ถ้าส่งใบนี้ให้ลูกค้าแล้ว อย่าลืมบอกลูกค้าด้วย</p><button class="go big bad" id="vyes" data-id="' + esc(id) + '">ยืนยันยกเลิกใบ ' + esc(j.doc_no) + '</button><button class="wide" data-job="' + esc(id) + '">ไม่ยกเลิก</button>', true); page = 'void';
}
function canVoid(j) {
  var s = soldOf(j), m = !s || typeof s.void !== 'boolean' ? 'คอมร้านยังไม่ได้เช็กใบนี้ ลองใหม่อีก 1 นาที' : s.void ? 'ใบนี้ยกเลิกแล้ว' : sales(s).length ? 'ใบนี้เปิดขายแล้ว ยกเลิกไม่ได้' : s.also.length ? 'มีเอกสารอื่นอ้างถึงใบนี้ ยกเลิกไม่ได้' : voiding(s) ? 'กำลังยกเลิกอยู่' : active(live) ? 'มีใบที่เปิดค้างอยู่ ทำให้จบก่อน' : !pcReady() ? pcWhy() : '';
  if (m) toast(m); return !m;
}
async function doVoid(id) {
  var g = QGEN, j = jobOf(id); if (!j || voidBusy) return; voidBusy = true;
  try {
    if (!voidKey || voidKey.id !== id) voidKey = { id: id, key: newKey() };
    await call('quote_live_void', { p_key: voidKey.key, p_id: id }); if (g !== QGEN) return; voidKey = null; await loadSold(); if (g === QGEN && page === 'void') showJob(id);
  } catch (e) { if (g === QGEN && !e.auth) { if (e.db) voidKey = null; toast(e.db ? why(e, 'สั่งยกเลิกไม่สำเร็จ') : 'ต่อเน็ตไม่ได้ กดยืนยันอีกครั้ง'); if (e.db) { await loadSold(); if (g === QGEN && page === 'void') showJob(id); } else if ($('vyes')) $('vyes').disabled = false; } }
  finally { if (g === QGEN) voidBusy = false; }
}
function showBill(id, no) {
  var j = jobOf(id), s = soldOf(j), b = s && s.bills.find(function (x) { return x.no === no; }); if (!b) { toast('ข้อมูลเปลี่ยนไป เปิดใหม่อีกครั้ง'); return; }
  var one = function (x, u) { return L.qty(+x.qty) + (u ? ' ' + esc(u) : '') + ' × ' + L.money(+x.price); }, d = s.diff;
  var h = '<p class="nm"><b>' + esc(j.cust.name) + '</b></p><p class="sub">บิลขายใน ACC · ' + esc(b.date) + ' · จาก ' + esc(j.doc_no) + '</p>';
  if (d && d.length) h += '<h3 class="dh">ต่างจากใบเสนอราคา</h3><ul class="dl">' + d.map(function (x) { return '<li><b>' + esc(x.name) + '</b><br>' + (!x.quote ? 'เพิ่มในบิลขาย ' + one(x.bill, x.unit) : !x.bill ? 'เสนอไว้ ' + one(x.quote, x.unit) + ' แต่ไม่มีในบิลขาย' : 'เสนอ ' + one(x.quote, x.unit) + ' → ขาย ' + one(x.bill, x.unit)) + '</li>'; }).join('') + '</ul><h3 class="dh">รายการในบิลขาย</h3>';
  else if (d) h += '<p class="sub">รายการ จำนวน และราคาตรงกับใบเสนอราคาใน ACC</p>';
  else h += '<p class="sub">' + (sales(s).length > 1 ? 'ใบเสนอราคานี้แบ่งเป็นหลายบิล จึงไม่ได้เทียบทีละรายการ' : 'ยังเทียบกับใบเสนอราคาไม่ได้') + '</p>';
  h += b.lines.length ? '<table><tr><th>รายการ</th><th>จำนวน</th><th>ราคา</th><th>รวม</th></tr>' + b.lines.map(function (l) { return '<tr><td>' + esc(l.name) + '</td><td>' + L.qty(+l.qty) + ' ' + esc(l.unit) + '</td><td>' + L.money(+l.price) + '</td><td>' + L.money(+l.amt) + '</td></tr>'; }).join('') + '</table>' + (b.more ? '<p class="sub">ยังมีอีก ' + b.more + ' รายการ ดูใน ACC</p>' : '') : '<p class="sub">ยังอ่านรายการในบิลไม่ได้ พนักงานอาจกำลังบันทึกอยู่</p>';
  h += '<div class="sum"><span>ยอดบิลขาย</span><span>' + L.money(+b.total) + '</span></div>';
  open(b.no, h + '<button class="wide" data-job="' + esc(id) + '">กลับไปใบเสนอราคา</button>', true); page = 'bill';
}
function jobOf(id) { return jobs.find(function (x) { return x.id === id; }); }
function showJob(id) {
  var j = jobOf(id); if (!j) return; if (active(j)) { review(); return; }
  if (j.edit_doc && j.state !== 'done') { page = 'job'; open('แก้ไข ' + j.edit_doc, '<p class="nm"><b>' + esc(j.cust.name) + '</b></p><p class="err">' + esc(j.why || 'ไม่ได้บันทึกที่แก้') + '</p><p class="sub">ใบเดิมยังอยู่ในรายการ "ใบที่ออก"</p><button class="wide quiet" data-hide="' + esc(id) + '">ลบออกจากรายการ</button>', true); page = 'job'; return; }
  var h = '<p class="nm"><b>' + esc(j.cust.name) + '</b></p><p class="sub">' + (j.no ? noOf(j) + ' · ' : '') + j.lines.length + ' รายการ · รวม ' + L.money(+j.total) + '</p>';
  if (j.state === 'done') h += '<div id="soldbox" data-id="' + esc(id) + '">' + soldHtml(j) + '</div>';
  if (j.state === 'done') h += '<div id="sharebox">' + shareHtml(j) + '</div>';
  else h += '<p class="err">' + esc(j.why || 'ใบนี้ไม่ได้บันทึกใน ACC') + '</p>' + (j.lines.length ? '<button class="go big" data-again="' + esc(id) + '">ทำใบใหม่ด้วยรายการนี้</button>' : '') + (j.no && !j.doc_no ? '<button class="wide quiet" data-hide="' + esc(id) + '">ลบออกจากรายการ</button>' : '');
  h += '<div id="editbox">' + editHtml(j) + '</div>';
  page = 'job'; open(j.state === 'done' ? j.doc_no : ST[j.state], h, true); page = 'job';
  if (j.state === 'done' && j.pages) loadFile(j);          // โหลดไว้ก่อน เพราะ iPhone ให้แชร์ได้เฉพาะทันทีที่กดปุ่ม
}
// ลบใบที่ทิ้ง/ไม่สำเร็จออกจากรายการ (ฐานกันใบที่บันทึกใน ACC แล้วอีกชั้น)
async function hide(id) {
  var j = jobOf(id), g = QGEN; if (!j || active(j) || !confirm('ลบ ' + noOf(j) + ' ออกจากรายการ?')) return;
  try { await call('quote_live_hide', { p_id: id }); if (g !== QGEN) return; LSEQ++; jobs = jobs.filter(function (x) { return x.id !== id; }); if (live && live.id === id) live = null; toast('ลบแล้ว'); bar(); if (page === 'job') { shut(); page = ''; $('jobs').focus({ preventScroll: true }); } }
  catch (e) { if (!e.auth) toast(why(e, 'ต่อเน็ตไม่ได้ ยังไม่ได้ลบ')); }
}
// ชื่อไฟล์ = เลขใบ + ชื่อลูกค้า (ตัด บริษัท/จำกัด/(สำนักงานใหญ่) และอักขระที่ใช้เป็นชื่อไฟล์ไม่ได้)
function fileName(doc, name) {
  var n = String(name || '').replace(/[\\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\(สำนักงานใหญ่\)/g, ' ').replace(/\s+/g, ' ').trim();
  var c = n.replace(/^(บริษัท|บจก\.?|หจก\.?|ห้างหุ้นส่วนจำกัด)\s*/, '').replace(/\s*จำกัด(\s*\(มหาชน\))?$/, '').replace(/[ .]+$/, '');
  return (doc || 'ใบเสนอราคา') + (c || n ? ' ' + (c || n) : '') + '.pdf';
}
async function loadFile(j) {
  if (files[j.id]) { loadPics(j.id); return; } files[j.id] = 'load';
  try {
    var f = await call('quote_live_file', { p_id: j.id }), u = f && typeof f.b64 === 'string' && f.b64.length < 7000000 ? bytes(f.b64) : null;
    if (!u || String.fromCharCode.apply(null, u.subarray(0, 5)) !== '%PDF-') { delete files[j.id]; toast('โหลดไฟล์ไม่สำเร็จ'); return; }
    files[j.id] = new File([u], fileName(f.doc_no, j.cust && j.cust.name), { type: 'application/pdf' });
  } catch (e) { delete files[j.id]; if (!e.auth) toast('โหลดไฟล์ไม่สำเร็จ'); if (e.auth) return; }
  finally { if (files[j.id] !== 'load') loadPics(j.id); }          // โหลดจบจากปุ่มไหนก็ทำรูปต่อ ปุ่มรูปไม่ค้าง
}
function fileOf(id) { var f = files[id]; if (f && f !== 'load') return f; toast('ไฟล์กำลังโหลด กดอีกครั้ง'); if (!f) loadFile(jobOf(id)); return null; }
// PDF → รูป JPG ครบทุกหน้า (แอปที่ไม่รับ PDF จากหน้าแชร์ เช่น LINE บน iPhone) · ทำไม่ครบ = ไม่ให้แชร์
var PJ = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/', PICMAX = 10, pjs = null, pics = {};
function pdfjs() {
  if (!pjs) pjs = new Promise(function (ok, no) {
    var t = document.createElement('script'); t.src = PJ + 'pdf.min.js'; t.crossOrigin = 'anonymous'; t.integrity = 'sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ=='; t.onload = ok; t.onerror = no; document.head.appendChild(t);
  }).then(function () { return fetch(PJ + 'pdf.worker.min.js', { integrity: 'sha512-BbrZ76UNZq5BhH7LL7pn9A4TKQpQeNCHOo65/akfelcIBbcVvYWOFQKPXIrykE3qZxYjmDX573oa4Ywsc7rpTw==' }); })
    .then(function (r) { if (!r.ok) throw new Error('worker'); return r.blob(); })
    .then(function (b) { pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([b], { type: 'text/javascript' })); return pdfjsLib; })
    .catch(function (e) { pjs = null; throw e; });
  return pjs;
}
function picsBtn(id) {
  var b = $('qpics'), p = pics[id]; if (!b || b.dataset.pics !== id) return;
  b.disabled = !p || p === 'load' || p === 'many'; b.textContent = Array.isArray(p) ? 'แชร์เป็นรูป (' + p.length + ' รูป)' : p === 'many' ? 'เกิน ' + PICMAX + ' หน้า ใช้ไฟล์ PDF' : p === 'bad' ? 'ทำรูปไม่สำเร็จ กดลองใหม่' : 'กำลังเตรียมรูป…';
}
async function loadPics(id) {
  var g = QGEN, f = files[id], doc = null, got = [], late = false, tm = null; if (pics[id] && pics[id] !== 'bad') { picsBtn(id); return; }
  if (!f || f === 'load') { if (!f) { pics[id] = 'bad'; picsBtn(id); } return; }
  pics[id] = 'load'; picsBtn(id); tm = setTimeout(function () { late = true; if (g === QGEN) { pics[id] = 'bad'; picsBtn(id); } }, 30000);
  try {
    var lib = await pdfjs(); doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()), isEvalSupported: false }).promise;
    var n = doc.numPages, base = f.name.replace(/\.pdf$/, '');
    if (n > PICMAX) { if (g === QGEN && !late) { pics[id] = 'many'; picsBtn(id); } return; }
    for (var i = 1; i <= n; i++) {
      var pg = await doc.getPage(i), w = pg.getViewport({ scale: 1 }).width, vp = pg.getViewport({ scale: 1654 / w }), c = document.createElement('canvas');   // กว้าง 1654 จุด = A4 ที่ 200 dpi
      c.width = Math.round(vp.width); c.height = Math.round(vp.height); await pg.render({ canvasContext: c.getContext('2d'), viewport: vp, background: '#fff', intent: 'print' }).promise;   // print = ไม่รอจังหวะวาดจอ (จอพับ/สลับแอปแล้วไม่ค้าง)
      var b = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', 0.92); }); c.width = c.height = 0;
      if (g !== QGEN || late) return; if (!b || b.size < 5000) throw new Error('page ' + i);
      got.push(new File([b], base + (n > 1 ? ' หน้า ' + i + ' จาก ' + n : '') + '.jpg', { type: 'image/jpeg' }));
    }
    if (got.length !== n) throw new Error('pages');
    if (g !== QGEN || late) return; pics[id] = got;
  } catch (e) { if (g === QGEN && !late) pics[id] = 'bad'; } finally { clearTimeout(tm); if (doc) doc.destroy(); }
  if (g === QGEN && !late) picsBtn(id);
}
async function sharePics(id) {
  if (voided(jobOf(id))) { toast('ใบนี้ยกเลิกแล้ว แชร์ไม่ได้'); return; } var p = pics[id]; if (!Array.isArray(p)) { loadFile(jobOf(id)); return; }
  var d = { files: p, text: 'ใบเสนอราคา ' + p[0].name.replace(/( หน้า 1 จาก \d+)?\.jpg$/, '') };          // ข้อความไปพร้อมรูป เช่น "ใบเสนอราคา QT6912-0281 รุ่งชัย น้ำโสม"
  try { if (navigator.canShare && !navigator.canShare(d)) delete d.text; if (navigator.canShare && navigator.canShare(d)) { await navigator.share(d); return; } } catch (e) { if (e.name === 'AbortError') return; }
  toast('แชร์รูปไม่ได้ ใช้ปุ่มแชร์ไฟล์ PDF แทน');          // ไม่ดาวน์โหลดทีละรูปแทน เพราะอาจได้ไม่ครบหน้า
}
async function share(id) {
  if (voided(jobOf(id))) { toast('ใบนี้ยกเลิกแล้ว แชร์ไม่ได้'); return; } var f = fileOf(id); if (!f) return;
  try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  viewFile(id, true);
}
function viewFile(id, dl) {
  var f = fileOf(id); if (!f) return;
  var a = document.createElement('a'); a.href = URL.createObjectURL(f); urls.push(a.href); if (dl) a.download = f.name; else a.target = '_blank'; a.rel = 'noopener'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
}
// แก้ใบที่ออกแล้ว: คอมร้านเปิดใบเลขเดิมใน ACC เข้าโหมดแก้ไข
var editKey = null;
async function edit(id) {
  if (opening || starting) return; opening = true; var g = QGEN, j = jobOf(id);
  try {
    var ok = await list(); if (g !== QGEN) return; if (!ok) { toast('ต่อเน็ตไม่ได้'); return; } if (active(live)) { toast('มีใบที่เปิดค้างอยู่'); review(); return; } if (!pcReady()) { toast(pcWhy()); return; }
    await loadSold(); if (g !== QGEN) return; if (sales(soldOf(j)).length) { toast('ใบนี้เปิดขายแล้ว แก้ไขไม่ได้'); return; } if (voided(j) || voiding(soldOf(j))) { toast('ใบนี้ยกเลิกแล้ว แก้ไขไม่ได้'); return; }
    var c = byId(j.cust.id); if (!c) { toast('ลูกค้ารายนี้ไม่มีใน ACC แล้ว'); return; }
    if (!editKey || editKey.id !== id) editKey = { id: id, key: newKey() }; out = [];
    var q = await call('quote_live_edit', { p_key: editKey.key, p_id: id }); editKey = null; setCust(c); take(q); bar(); review(); tick();
  } catch (e) { if (g === QGEN && !e.auth) { if (e.db) editKey = null; toast(e.db ? why(e, 'เปิดแก้ใบไม่สำเร็จ') : 'ต่อเน็ตไม่ได้ กดแก้ไขอีกครั้ง'); } }
  finally { if (g === QGEN) opening = false; }
}
// แท็บ "ใบที่ออก": วาดทับหน้าเช็กราคาที่ยังอยู่ข้างใต้ ค้นหาและตำแหน่งเลื่อนจึงไม่หาย
var jobsHtml = '';
function drawJobs() {
  if ($('jobs').hidden) return;
  var h = (pcs ? '<p class="state ' + (pcReady() ? 'ok' : 'lost') + '">คอมที่ร้าน: ' + esc(pcReady() ? 'พร้อม' : pcWhy()) + '</p>' : '') + (jobs.length ? jobs.map(function (j) { return '<button class="ci" data-job="' + esc(j.id) + '"><span>' + esc(j.cust.name) + '<br><span class="sub">' + (j.doc_no ? esc(j.doc_no) + (j.edit_doc ? ' (แก้ไขแล้ว)' : '') + ' · ' : j.edit_doc ? 'แก้ไข ' + esc(j.edit_doc) + ' · ' : '') + (j.no && !j.edit_doc ? noOf(j) + ' · ' : '') + j.lines.length + ' รายการ' + (sales(soldOf(j)).length ? '<br>' + sales(soldOf(j)).map(function (b) { return esc(b.no); }).join(', ') : '') + '</span></span><span class="end">' + L.money(+j.total) + '<br>' + (j.edit_doc && j.state === 'cancel' ? 'ไม่ได้แก้' : voided(j) ? '<span class="sold off">ยกเลิกแล้ว</span>' : voiding(soldOf(j)) ? 'กำลังยกเลิก' : sales(soldOf(j)).length ? '<span class="sold">เปิดขายแล้ว</span>' : ST[j.state]) + '</span></button>'; }).join('') : '<p class="msg">ยังไม่มีใบที่ออกจากมือถือ (เก็บ 30 วัน)</p>');
  if (h !== jobsHtml) $('jobs').innerHTML = jobsHtml = h;
}
function tab(t) {
  $('jobs').hidden = t !== 'jobs'; $('psvc').hidden = t !== 'svc'; $('pprice').inert = t !== 'price'; if (t !== 'jobs') $('jobs').innerHTML = jobsHtml = '';
  [['tprice', t === 'price'], ['tsvc', t === 'svc'], ['bhist', t === 'jobs']].forEach(function (x) { $(x[0]).setAttribute('aria-selected', String(x[1])); $(x[0]).tabIndex = x[1] ? 0 : -1; });
}
async function jobList() { tab('jobs'); drawJobs(); var g = QGEN; if (!await list() && g === QGEN) toast('ต่อเน็ตไม่ได้ รายการอาจไม่ใช่ล่าสุด'); }
async function again(id) { if (opening) return; opening = true; var g = QGEN; try { await again1(id); } finally { if (g === QGEN) opening = false; } }
async function again1(id) {
  var j = jobOf(id), c = byId(j.cust.id); if (!c) { toast('ลูกค้ารายนี้ไม่มีใน ACC แล้ว'); return; }
  var g = QGEN, ok = await list(); if (g !== QGEN) return; if (!ok) { toast('ต่อเน็ตไม่ได้'); return; } if (active(live)) { toast('มีใบที่เปิดค้างอยู่'); review(); return; } if (!pcReady()) { toast(pcWhy()); return; }
  setCust(c); out = j.lines.map(function (l) { return { kind: 'add', data: Object.assign({ code: l.code, unit: l.unit, pack: +l.pack, qty: +l.qty, price: +l.price }, l.svc ? { svc: true } : {}) }; }); if (j.note) out.push({ kind: 'note', data: { text: j.note } });
  start(); review();
}

/* ---------- ปัดซ้ายเพื่อลบ ---------- */
var sw = null;
function swShut(but) { document.querySelectorAll('#qlines .ln.sws').forEach(function (e) { if (e !== but) { e.classList.remove('sws'); e.querySelector('.in').style.transform = ''; } }); }
$('sb').addEventListener('pointerdown', function (e) {
  var b = e.target.closest('.ln'); swShut(b); sw = null; if (!b || !b.querySelector('.sw') || e.target.closest('.sw') || !e.isPrimary) return;
  sw = { b: b, x: e.clientX, y: e.clientY, from: b.classList.contains('sws') ? -88 : 0, on: false, at: 0 };
});
$('sb').addEventListener('pointermove', function (e) {
  if (!sw || !e.isPrimary) return; var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (!sw.on) { if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { sw = null; return; } if (Math.abs(dx) < 10) return; sw.on = true; sw.b.classList.add('drag'); if (document.activeElement && sw.b.contains(document.activeElement)) document.activeElement.blur(); }
  sw.at = Math.max(-104, Math.min(0, sw.from + dx)); sw.b.querySelector('.in').style.transform = 'translateX(' + sw.at + 'px)';
});
function swEnd() {
  if (!sw) return; var s = sw; sw = null; if (!s.on) return; var o = s.at < -44; s.b.classList.remove('drag'); s.b.classList.toggle('sws', o); s.b.querySelector('.in').style.transform = o ? 'translateX(-88px)' : '';
  swEnd.t = Date.now();
}
$('sb').addEventListener('pointerup', swEnd); $('sb').addEventListener('pointercancel', swEnd);
// ปล่อยนิ้วหลังปัด = ไม่นับเป็นการกดปุ่มที่อยู่ใต้นิ้ว
$('sb').addEventListener('click', function (e) { if (Date.now() - (swEnd.t || 0) < 350 && !e.target.closest('.sw')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

/* ---------- ปุ่ม ---------- */
var stepT = null;
$('sb').addEventListener('click', function (e) {
  var t = e.target.closest('button'); if (!t || t.disabled) return; var d = t.dataset, bx = t.closest('.ln');
  if (pend && !(d.step && +bx.dataset.n === pend.n)) { commit(); if (t.id === 'qsave') return; }     // ส่งค่าที่ค้างก่อน · บันทึกต้องรอ ACC กรอกเสร็จแล้วกดใหม่
  if (d.sq) { var sv = Q.num($('svq').value); $('svq').value = Math.max(1, Math.round(((Q.qtyOk(sv) ? sv : 0) + (+d.sq)) * 100) / 100); return; }
  if (d.addsvc) { addSvc(+d.addsvc); return; }
  if (d.lv && t.closest('.p4')) { pickLevel(t.closest('.p4')); return; }
  if (d.add) { var a = d.add.split(','); add(+a[0], +a[1], t.closest('.uadd')); }
  else if (d.swdel) del(+d.swdel);
  else if (d.del) { var l = rowsNow()[+d.del]; if (l && confirm('ลบ ' + l.code + ' ออกจากใบ?')) del(+d.del); }
  else if (d.step) { // กดหลายทีติดกัน = ส่งครั้งเดียวหลังหยุดกด
    var box = t.closest('.ln'), i = box.querySelector('[data-f=qty]'), v = Q.num(i.value); i.value = Math.max(1, Math.round(((Q.qtyOk(v) ? v : 0) + (+d.step)) * 100) / 100);
    var ln = rowsNow()[+box.dataset.n]; if (!ln) return; pend = { n: +box.dataset.n, code: ln.code, qty: Q.num(i.value), price: priceIn(box) }; clearTimeout(stepT); stepT = setTimeout(commit, 900); }
  else if (d.bill) showBill(d.bill, d.no); else if (d.job) showJob(d.job); else if (d.share) share(d.share); else if (d.pics) sharePics(d.pics); else if (d.view) viewFile(d.view, false); else if (d.again) again(d.again); else if (d.edit) edit(d.edit); else if (d.hide) hide(d.hide); else if (d.void) askVoid(d.void);
  else if (t.id === 'vyes') { t.disabled = true; doVoid(t.dataset.id); }
  else if (t.id === 'qretry') begin(); else if (t.id === 'qmore') { shut(); page = ''; tab('price'); $('q').focus(); }
  else if (t.id === 'qhas') seenAcc(true); else if (t.id === 'qnone') seenAcc(false);
  else if (t.id === 'qsave') { if (waiting() || live.state !== 'open') refresh(true); else confirmSave(); } else if (t.id === 'qback') review(); else if (t.id === 'qdrop') drop();
  else if (t.id === 'qyes') { t.disabled = true; var rv = +t.dataset.rev, tot = +live.total; if (waiting() || live.rev !== rv) { toast('ใบเปลี่ยนไป ตรวจใหม่ก่อนบันทึก'); review(); return; } review(); step('save', { rev: rv, total: tot }); }
  else if (t.id === 'qzoom' && shotUrl) { $('big').hidden = false; $('qbig').src = shotUrl; }
});
$('sb').addEventListener('change', function (e) {
  var f = e.target.dataset.f; if (e.target.id === 'qnote') { if (editable() && e.target.value.trim() !== live.note) step('note', { text: e.target.value.trim() }); return; }
  if (!f) return; var box = e.target.closest('.ln'); if (pend && pend.n !== +box.dataset.n) commit(); clearTimeout(stepT); pend = null; e.target.blur();
  setLine(+box.dataset.n, Q.num(box.querySelector('[data-f=qty]').value), priceIn(box));
});
$('sb').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && (e.target.dataset.f || e.target.id === 'qnote')) e.target.blur(); });
$('sb').addEventListener('focusout', function () { setTimeout(refresh, 50); });
(function () { var b = document.createElement('div'); b.id = 'big'; b.hidden = true; b.innerHTML = '<button aria-label="ปิดภาพ">✕</button><div><img id="qbig" alt="ภาพจอ ACC ที่ร้าน"></div>'; document.body.appendChild(b); b.querySelector('button').onclick = function () { b.hidden = true; }; })();
$('bopen').onclick = function () { if (P.length) review(); };
$('bhist').onclick = function () { if (P.length) jobList(); };
$('tprice').onclick = function () { tab('price'); };
$('tsvc').onclick = function () { tab('svc'); loadSvc(); };
$('sq').oninput = drawSvc; $('sq').onkeydown = function (e) { if (e.key === 'Enter') this.blur(); }; $('sqx').onclick = function () { $('sq').value = ''; drawSvc(); $('sq').focus(); };
$('slist').addEventListener('click', function (e) { var t = e.target.closest('[data-svc]'); if (t) svcSheet(+t.dataset.svc); });
$('tabs').addEventListener('keydown', function (e) { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); var ts = [].filter.call(this.children, function (x) { return !x.hidden; }), i = ts.findIndex(function (x) { return x.tabIndex === 0; }), t = ts[(i + (e.key === 'ArrowRight' ? 1 : ts.length - 1)) % ts.length]; t.click(); t.focus(); });
$('jobs').addEventListener('click', function (e) { var t = e.target.closest('[data-job]'); if (t) showJob(t.dataset.job); });
$('cust').onclick = function () { if (active(live)) { toast('เปลี่ยนลูกค้าต้องทิ้งใบที่เปิดอยู่ก่อน'); return; } pick.back = false; want = null; pick(); };
document.addEventListener('visibilitychange', function () { if (document.hidden) return; if (active(live)) pull(); else if (!$('jobs').hidden) list(); else if ($('sb').querySelector('#soldbox')) loadSold(); });

/* ---------- เรียกจากหน้าเช็กราคา (ผ่าน Qh) ---------- */
function quoteReady() { list(); loadSvc(); }
function quoteBar() { bar(); }
function quoteSave() { bar(); }
// สิทธิ์หลุด/ออกจากระบบ: ล้างใบ ชื่อลูกค้า ภาพจอ และไฟล์ออกจากหน้า (ใบที่เปิดค้างยังอยู่ที่ฐาน ล็อกอินใหม่ทำต่อได้)
function quoteForget() { QGEN++; pics = {}; clearTimeout(poll); clearTimeout(stepT); clearTimeout(flushT); pend = null; opening = false; urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; $('sb').innerHTML = ''; $('cover').hidden = true; live = null; jobs = []; SOLD = {}; SSEQ++; clearTimeout(voidT); voidKey = null; voidBusy = false; out = []; files = {}; want = null; startKey = null; editKey = null; starting = sending = false; pcs = null; page = ''; shotNo = 0; if (shotUrl) URL.revokeObjectURL(shotUrl); shotUrl = null; $('big').hidden = true; $('qbig').removeAttribute('src'); $('toast').hidden = true; SV = []; $('sq').value = ''; $('slist').innerHTML = ''; $('tsvc').hidden = true; tab('price'); bar(); }
function quoteGate() { quoteForget(); }
bar();
