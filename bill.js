'use strict';
/* ---------- ขายเชื่อ - สินค้า (บิลขาย): ค้นและเปิดดูอย่างเดียว ---------- */
var SB_URL = 'https://hfystbdqjhftrlelmkjm.supabase.co', SB_KEY = 'sb_publishable_Cz_p8O1rAs2ohPDtnKS_BA_LYUGiw8r';
var FROM = '', TO = '', $ = function (id) { return document.getElementById(id); }, sb = null, GEN = 0, SEQ = 0, ready = false, busy = false, timer = 0, list = [], more = false, openOnly = false, back = null, okAt = 0, readAt = null, KEEP_MS = 15 * 60 * 1000;
try { sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'sb-rev-kmmh', persistSession: true, autoRefreshToken: true } }); } catch (e) { }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
function money(n) { return Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function num(n) { return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 4 }); }
function day(d) { return new Date(d + 'T12:00:00+07:00').toLocaleDateString('th-TH', { timeZone: 'Asia/Bangkok', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
function sday(d, y) { return new Date(d + 'T12:00:00+07:00').toLocaleDateString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', year: y ? '2-digit' : undefined }); }
function stText(b) { return b.cancel ? '<span class="st x">ยกเลิกแล้ว</span>' : b.rc ? '<span class="st ok">มีใบเสร็จแล้ว</span>' : '<span class="st">ยังไม่มีใบเสร็จ</span>'; }

function draw() {
  var d = '', h = list.map(function (b, i) {
    var top = b.date !== d ? '<div class="d">' + esc(day(b.date)) + '</div>' : ''; d = b.date;
    return top + '<button class="r" data-i="' + i + '"><span class="g"><span><b class="code">' + esc(b.no) + '</b><span class="nm" style="display:block">' + esc(b.cust) + '</span></span><span class="am"><b>' + money(b.total) + '</b>' + stText(b) + '</span></span></button>';
  }).join('');
  $('rows').innerHTML = h ? h + (more ? '<button class="more" id="more">ดูบิลเก่ากว่านี้</button>' : '') : '<p class="msg">ไม่เจอบิลที่ค้นหา</p>';
  $('info').textContent = (!list.length ? '' : more ? 'แสดง ' + list.length + ' ใบล่าสุด' : 'เจอ ' + list.length + ' ใบ') + (FROM && TO ? '\nมีบิล ' + sday(FROM, FROM.slice(0, 4) !== TO.slice(0, 4)) + ' – ' + sday(TO, true) : '');
}
function age() {
  if (!readAt) return;
  var t = new Date(readAt), h = (Date.now() - t.getTime()) / 36e5;
  $('asof').textContent = 'ข้อมูล ACC ณ ' + t.toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' น.';
  $('old').hidden = false; $('old').textContent = h < 26 ? 'บิลที่เปิดหรือแก้หลังเวลานี้ยังไม่ขึ้น ดูใน ACC' : 'ข้อมูลเก่ากว่า 1 วัน บิลใหม่ยังไม่ขึ้น ดูใน ACC';
}
// สิทธิ์หลุด = ล้างทุกอย่างก่อน แล้วค่อยถาม PIN · เน็ตหลุด = ดูของเดิมได้ไม่เกิน 15 นาที
async function call(fn, a) {
  var g = GEN, r;
  try { r = await Promise.race([sb.rpc(fn, a), new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, 30000); })]); } catch (e) { r = { error: { code: 'net' } }; }
  if (g !== GEN) return null;
  if (r.error) {
    if (r.error.code === '42501' || /^PGRST30/.test(r.error.code || '') || r.status === 401 || r.status === 403) { gate('สิทธิ์หมดอายุ ใส่ PIN ใหม่'); return null; }
    if (offline()) return null;
    return { bad: r.error.code === 'P0002' ? 'ไม่เจอบิลนี้' : 'โหลดไม่สำเร็จ ลองใหม่อีกครั้ง' };
  }
  okAt = Date.now(); return { data: r.data };
}
async function load(next) {
  if (!ready) return;
  var n = ++SEQ, last = next && list[list.length - 1]; if (next) { if (!$('more')) return; $('more').disabled = true; $('more').textContent = 'กำลังโหลด'; }
  var r = await call('bill_view_list', { p_q: $('q').value.trim(), p_open: openOnly, p_date: last ? last.date : null, p_no: last ? last.no : null });
  if (!r || n !== SEQ) return;                            // มีคำค้นใหม่กว่าแล้ว ทิ้งผลเก่า
  if (r.bad) { if (next) { $('more').disabled = false; $('more').textContent = r.bad; } else { list = []; more = false; $('info').textContent = ''; $('rows').innerHTML = '<p class="msg">' + r.bad + '</p>'; } return; }
  more = r.data.list.length > 50; list = (last ? list : []).concat(r.data.list.slice(0, 50)); readAt = r.data.read_at; FROM = r.data.from; TO = r.data.to; age(); draw(); if (!next) $('list').scrollTop = 0;
}
function sheet(t, h) { if ($('cover').hidden) back = document.activeElement; $('st').textContent = t; $('sb').innerHTML = h; $('sb').scrollTop = 0; $('cover').hidden = false; $('close').focus({ preventScroll: true }); }
function shut() { SHOWN = null; $('cover').hidden = true; $('sb').innerHTML = ''; if (back && back.isConnected) back.focus({ preventScroll: true }); }
var SHOWN = null;
async function detail(no) {
  var my = SHOWN = { no: no }; sheet(no, '<p class="msg">กำลังโหลด</p>'); var r = await call('bill_view_get', { p_no: no });
  if (!r || SHOWN !== my) return; if (r.bad) { $('sb').innerHTML = '<p class="msg">' + r.bad + '</p>'; return; }
  var b = r.data, s = 0, kv = function (a, v) { return '<div class="kv"><span>' + a + '</span><span>' + v + '</span></div>'; };
  var h = '<p class="nm"><b>' + esc(b.cust) + '</b></p><p class="sub">' + esc(day(b.date)) + (b.sale ? ' · ' + esc(b.sale) : '') + '</p><p class="nm">' + stText(b) + '</p>';
  h += b.lines.map(function (l, i) {   // คนอ่านชื่อสินค้าเป็นหลัก รหัสตัวเล็กไว้เทียบกับ ACC
    s += Math.round(Number(l.amt || 0) * 100);
    return '<div class="ln"><p class="pn">' + (i + 1) + '. ' + esc(l.name || (l.code ? 'ไม่พบชื่อในทะเบียนสินค้า' : 'ค่าบริการ')) + '</p>' + (l.code ? '<p class="cd">' + esc(l.code) + '</p>' : '')
      + '<div class="g"><span>' + num(l.qty) + ' ' + esc(l.unit) + ' × ' + money(l.price) + '</span><b>' + money(l.amt) + '</b></div></div>';
  }).join('');
  if (Math.abs(s - Math.round(Number(b.amt || 0) * 100)) > 1) h += '<p class="sub" style="color:var(--warn)">รายการที่ดึงมาไม่ครบหรือยอดไม่ตรงกับหัวบิล ดูใน ACC</p>';
  if (Number(b.disc)) h += kv('ส่วนลด', money(b.disc)); if (Number(b.vat)) h += kv('VAT', money(b.vat));
  h += '<div class="sum"><span>รวม</span><b>' + money(b.total) + '</b></div>';
  var doc = function (t, x, sub, v) { return kv(t + ' ' + esc(x.no) + '<br><span class="sub">' + (x.date ? esc(day(x.date)) : '') + (sub ? ' · ' + esc(sub) : '') + '</span>', v); };
  var d = b.deps.map(function (x) { return doc('มัดจำ', x, '', 'หัก ' + money(x.amt)); })
    .concat(b.cns.map(function (x) { return doc('ใบลดหนี้', x, (x.why || '') + (x.src !== b.no && x.src ? ' · จากบิล ' + x.src : x.dst && x.dst !== b.no ? ' · ไปหักบิล ' + x.dst : ''), money(x.amt)); }))
    .concat(b.dns.map(function (x) { return doc('ใบเพิ่มหนี้', x, x.why, money(x.amt)); }))
    .concat(b.pays.map(function (x) { return doc('ใบเสร็จ', x, Number(x.cn) ? 'หักลดหนี้ ' + money(x.cn) : '', 'รับ ' + money(x.amt)); }));
  if (d.length) h += '<h3 class="dochd">เอกสารที่เกี่ยวข้อง</h3>' + d.join('');
  $('sb').innerHTML = h;
}
/* ---------- ล็อกอินเจ้าของ ---------- */
function gate(msg, deny) {
  GEN++; SEQ++; ready = false; clearTimeout(timer); list = []; more = false; readAt = null; FROM = TO = ''; back = null; SHOWN = null;
  $('rows').innerHTML = ''; $('sb').innerHTML = ''; $('st').textContent = ''; $('cover').hidden = true; $('old').hidden = true; $('q').value = ''; $('qx').hidden = true; $('asof').textContent = ''; $('info').textContent = '';
  $('gate').hidden = false; $('gmsg').textContent = msg; $('gerr').textContent = ''; $('pin').hidden = $('gin').hidden = !!deny; $('gout').hidden = !deny; window.menuRole(null);
}
function useRole(r) {
  if (r === 'owner') { GEN++; ready = true; $('gate').hidden = true; window.menuRole(r); $('rows').innerHTML = '<p class="msg">กำลังโหลดบิล</p>'; load(); }
  else if (r) gate('หน้านี้สำหรับเจ้าของเท่านั้น', true); else gate('สำหรับเจ้าของเท่านั้น ใส่ PIN');
}
async function signIn() {
  if (busy || !sb || !window.RevAuth) return;
  var v = $('pin').value; $('pin').value = ''; busy = true; $('gerr').textContent = 'กำลังตรวจ PIN';
  try { var r = await RevAuth.login(sb, SB_URL, SB_KEY, v); if (!r.ok) { $('gerr').textContent = r.msg; $('pin').focus(); return; } useRole(await RevAuth.currentRole(sb)); } finally { busy = false; }
}
function offline() { if (!list.length || Date.now() - okAt < KEEP_MS) return false; gate('ต่อระบบไม่ได้เกิน 15 นาที ใส่ PIN ใหม่'); return true; }
// ออกจากระบบหรือเปลี่ยนคนในแท็บอื่น: revauth.js โหลดหน้านี้ใหม่ให้เอง
$('gin').onclick = signIn; $('pin').onkeydown = function (e) { if (e.key === 'Enter') signIn(); };
$('gout').onclick = async function () { gate('กำลังออกจากระบบ', true); $('gout').hidden = true; await RevAuth.logout(sb); location.reload(); };
$('q').oninput = function () { SEQ++; $('qx').hidden = !this.value; clearTimeout(timer); timer = setTimeout(function () { load(); }, 300); };
$('q').onkeydown = function (e) { if (e.key === 'Enter') { clearTimeout(timer); load(); this.blur(); } };
$('qx').onclick = function () { clearTimeout(timer); $('q').value = ''; this.hidden = true; load(); $('q').focus(); };
$('open').onclick = function () { openOnly = !openOnly; this.setAttribute('aria-pressed', String(openOnly)); load(); };
$('rows').onclick = function (e) { if (e.target.id === 'more') { load(true); return; } var b = e.target.closest('.r'); if (b) detail(list[+b.dataset.i].no); };
$('close').onclick = shut; $('cover').onclick = function (e) { if (e.target === this) shut(); };
document.onkeydown = function (e) { if (e.key === 'Escape' && !$('cover').hidden) shut(); };
document.addEventListener('visibilitychange', function () { if (!document.hidden && ready && !offline() && $('cover').hidden && Date.now() - okAt > 5 * 60 * 1000) load(); });
setInterval(function () { if (ready) { offline(); age(); } }, 30 * 1000);
(async function () {
  if (!sb || !window.RevAuth) { gate('โหลดหน้าไม่ครบ ลองเปิดใหม่', true); $('gout').hidden = true; return; }
  try { useRole(await RevAuth.currentRole(sb)); } catch (e) { gate('ต่อเน็ตไม่ได้ ลองเปิดหน้านี้ใหม่'); }
})();
