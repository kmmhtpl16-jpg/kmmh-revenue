'use strict';
/* ---------- ดูยอดขาย + กำไรขั้นต้นต่อบิล: ดูอย่างเดียว เฉพาะเจ้าของ ---------- */
var SB_URL = 'https://hfystbdqjhftrlelmkjm.supabase.co', SB_KEY = 'sb_publishable_Cz_p8O1rAs2ohPDtnKS_BA_LYUGiw8r';
var $ = function (id) { return document.getElementById(id); }, sb = null, GEN = 0, SEQ = 0, ready = false, busy = false, D = null, okAt = 0, triedAt = 0, back = null, big = false, all = false, flt = 'a', KEEP_MS = 15 * 60 * 1000;
var ROUND = ['07:40', '10:10', '12:10', '14:10', '16:30'], CUT = ['08:30', '11:00', '13:00', '15:00'], DUE = ['07:00', '09:30', '11:30', '13:30', '15:45'], ROUND_FROM = '2026-12-24', UPK_FROM = '2026-10-01';
try { sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { storageKey: 'sb-rev-kmmh', persistSession: true, autoRefreshToken: true } }); } catch (e) { }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
function f(n) { n = Number(n) || 0; return n.toLocaleString('en-US', { minimumFractionDigits: Math.abs(n % 1) > 0.004 ? 2 : 0, maximumFractionDigits: 2 }); }
function f0(n) { return Math.round(Number(n) || 0).toLocaleString('en-US'); }
function sg(n) { return (n < 0 ? '−' : '+') + f(Math.abs(n)); }
function th(d, o) { return new Date(d + 'T12:00:00+07:00').toLocaleDateString('th-TH', Object.assign({ timeZone: 'Asia/Bangkok' }, o)); }
function sd(d) { return th(d, { day: 'numeric', month: 'short' }); }
var WD = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
function wd(d) { return WD[new Date(d + 'T12:00:00Z').getUTCDay()] + ' ' + th(d, { day: 'numeric', month: 'short', year: '2-digit' }); }
function sum(a, k) { return a.reduce(function (s, x) { return s + (Number(typeof k === 'function' ? k(x) : x[k]) || 0); }, 0); }
function bkk(iso) { var p = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).forEach(function (x) { p[x.type] = x.value; }); return p.year + '-' + p.month + '-' + p.day + ' ' + p.hour + ':' + p.minute; }

/* บิลที่รู้ทุนครบทุกบรรทัด (f ว่าง) · กำไรต่อบิล = ยอดบิล − ทุน */
function full(b) { return !b.f && b.g > 0; }
function gp(b) { return b.g - b.kc; }
function low(b) { return full(b) && b.k !== 'u' && gp(b) / b.g < 0.1; }

/* ความแม่นยำ = ยอดขายที่จับคู่ทุนได้ (S) ÷ ยอดขายทั้งหมด (T) · E = ส่วนที่ใช้ทุนประมาณ */
function accuracy(T, S, E) {
  var p = function (n) { return Math.max(0, n / T * 100).toFixed(1); };
  return '<div class="ac"><div class="ah"><span>ความแม่นยำของข้อมูล</span><strong>' + p(S) + '%</strong></div><div class="ab" aria-hidden="true"><i style="width:' + p(S - E) + '%"></i><i style="width:' + p(E) + '%"></i></div>'
    + '<small>คิดกำไรจากยอดขายที่จับคู่ทุนได้ ' + f0(S) + ' จาก ' + f0(T) + ' บาท</small><small>ทุนจริง ' + p(S - E) + '% · ทุนประมาณ ' + p(E) + '% · ยังไม่รู้ทุน ' + p(T - S) + '% (' + f0(T - S) + ' บาท ไม่นำมาคิด)</small>'
    + ((S - E) / T < 0.8 ? '<small class="hint">ทุนจริงยังน้อย ใช้ดูแนวโน้มก่อน</small>' : '') + '</div>';
}
function tags(x) {
  if (x.aud == null) return '<span class="tag wait">ยังไม่ตรวจ · ยอดจาก ACC</span>';
  var diff = Math.round((x.acc - x.aud) * 100) / 100, upk = Math.abs(diff) > 1 && x.d >= UPK_FROM ? x.upk : 0, oth = Math.round((diff - upk) * 100) / 100, h = '';
  if (Math.abs(diff) <= 1) h = '<span class="tag">ตรวจแล้ว · ตรงกับ ACC</span>';
  else { h = '<span class="tag">ตรวจแล้ว</span>'; if (Math.abs(upk) > 0.004) h += '<span class="tag upk">ปรับราคา UPK ' + sg(upk) + '</span>'; if (Math.abs(oth) > 1) h += '<span class="tag bad">ACC เปลี่ยนภายหลัง ' + sg(oth) + '</span>'; }
  return h + (x.cor ? '<span class="tag try">' + esc(x.cor.label || 'แก้ยอดแล้ว') + '</span>' : '');
}
function upto(list, d, i) { return i > 3 ? sum(list, 1) : sum(list.filter(function (b) { return b[0] <= d + ' ' + CUT[i]; }), 1); }

function draw() {
  var d = D.date, now = d === D.today, x = D.days.filter(function (y) { return y.d === d; })[0], B = D.bills, h, mine = B.map(function (b) { return [b.at, b.g]; }), read = D.read_at ? bkk(D.read_at) : '';
  var done = now ? DUE.filter(function (t) { return read >= d + ' ' + t; }).length : 5;
  h = '<div class="day"><button type="button" data-go="' + (D.prev || '') + '" aria-label="วันก่อนหน้า"' + (D.prev ? '' : ' disabled') + '>‹</button><span>' + (now ? 'วันนี้ ' : '') + esc(wd(d)) + '</span><button type="button" data-go="' + (D.next || '') + '" aria-label="วันถัดไป"' + (D.next ? '' : ' disabled') + '>›</button></div>';
  h += '<b class="net">' + f(x.net) + '</b><div class="tags">' + tags(x) + '</div><p class="eq">' + x.n + ' บิล ' + f(x.g) + (x.cn ? ' · ลดหนี้ −' + f(x.cn) : '') + (x.dn ? ' · เพิ่มหนี้ +' + f(x.dn) : '') + '</p>';
  var P = B.filter(function (b) { return b.k !== 'u'; }), T = sum(P, 'g'), S = sum(P, 's'), K = sum(P, 'kc'), u = B.length - P.length;
  if (T > 0 && S / T < 0.5) h += '<div class="gp">รู้ทุนแค่ ' + Math.max(0, S / T * 100).toFixed(0) + '% ของยอดขาย ยังไม่พอคิดกำไร</div>';
  else if (S > 0 && T > 0) h += '<div class="gp">กำไรขั้นต้น <b>' + f0(S - K) + '</b> (' + ((S - K) / S * 100).toFixed(1) + '%)' + accuracy(T, S, sum(P, 'e')) + '<small>' + (u ? 'ไม่รวม UPK ' + u + ' บิล · ' : '') + 'ก่อนหักใบลดหนี้</small></div>';
  var a, b, pv = D.days.filter(function (y) { return y.d === D.prev; })[0], t = '';
  if (now) { if (done > 0 && D.prev >= ROUND_FROM && D.before.length) { a = x.g; b = upto(D.before, D.prev, done - 1); t = 'เทียบยอดบิล ' + sd(D.prev) + ' เวลาเดียวกัน '; } }
  else if (pv) { a = x.net; b = pv.net; t = 'เทียบ ' + sd(pv.d) + ' '; }
  if (t && b > 0) h += '<div class="cmp">' + t + '<b>' + (a < b ? '▼ น้อยกว่า ' : '▲ มากกว่า ') + f0(Math.abs(a - b)) + '</b> (' + f0(Math.abs(a - b) / b * 100) + '%)</div>';
  $('hero').innerHTML = h;

  var mx = Math.max.apply(null, D.days.map(function (y) { return y.net; }).concat(1));
  $('bt').textContent = D.days.length + ' วันทำการ';
  $('bars').innerHTML = D.days.map(function (y) { return '<button type="button" data-go="' + y.d + '" class="' + (y.aud == null ? 'wait' : '') + '" aria-pressed="' + (y.d === d) + '" aria-label="' + esc(wd(y.d)) + ' ' + f0(y.net) + ' บาท">' + f0(y.net / 1000) + '<i style="height:' + Math.max(0, y.net / mx * 66) + '%"></i>' + WD[new Date(y.d + 'T12:00:00Z').getUTCDay()] + '<br>' + Number(y.d.slice(8)) + '</button>'; }).join('');
  $('dp').max = D.today; $('dp').value = d;

  $('rs').hidden = d < ROUND_FROM;
  if (d >= ROUND_FROM) {
    var two = D.prev >= ROUND_FROM && D.before.length, m = Math.max(1, upto(mine, d, 4), two ? upto(D.before, D.prev, 4) : 0);
    $('rn').textContent = two ? 'แท่งเข้ม ' + sd(d) + ' · แท่งอ่อน ' + sd(D.prev) : 'เริ่มส่งหลายรอบต่อวันตั้งแต่วันนี้';
    $('rounds').innerHTML = ROUND.map(function (r, i) { var ok = i < done, v = upto(mine, d, i); return '<div class="r"><span>' + r + '</span><div><i style="width:' + (ok ? v / m * 100 : 0) + '%"></i>' + (two ? '<i style="width:' + upto(D.before, D.prev, i) / m * 100 + '%"></i>' : '') + '</div><b>' + (ok ? f0(v) : 'รอ') + '</b></div>'; }).join('');
  }
  $('groups').innerHTML = [['r', 'ลูกค้าหน้าร้าน (คุณ 1)'], ['', 'ร้านค้าและลูกค้าที่มีชื่อ'], ['u', 'UPK (ร้านในเครือ)'], ['s', 'Shopee']].map(function (g) {
    var q = B.filter(function (y) { return y.k === g[0]; }), v = sum(q, 'g'); if (!q.length && g[0] === 'u') return '';
    return '<div class="r g"><span>' + g[1] + ' · ' + q.length + ' บิล</span><b>' + f(v) + '</b><div><i style="width:' + (x.g ? v / x.g * 100 : 0) + '%"></i></div></div>';
  }).join('');
  month(); list();
}
function month() {
  var M = D.mon, G = D.gp, P = D.pm, tot = M.aud + M.un, p = function (a, v, c) { return '<p>' + a + '<b>' + f(v) + '</b>' + (c || '') + '</p>'; }, name = th(M.from, { month: 'long', year: 'numeric' });
  var h = '<h2>' + esc(name) + '</h2><div class="m">' + p('ตรวจแล้ว ' + M.aud_n + ' วัน', M.aud, 'เท่ากับหน้าการเงินบริษัท') + (M.un_n ? p('ยังไม่ตรวจ ' + M.un_n + ' วัน', M.un) + p('รวมถึงตอนนี้', tot) : '');
  if (M.from >= UPK_FROM && Math.abs(M.upk) > 1) h += '<p>ปรับราคา UPK<b>' + sg(M.upk) + '</b></p>' + p('หลังปรับราคา UPK', tot + M.upk);
  if (P && P.n) h += p(esc(sd(P.from) + ' – ' + sd(P.to)) + ' (' + P.n + ' วัน)', P.net, P.net > 0 ? '<span class="' + (tot < P.net ? 'neg' : 'pos') + '">เดือนนี้' + (tot < P.net ? 'น้อยกว่า ' : 'มากกว่า ') + (Math.abs(tot - P.net) / P.net * 100).toFixed(1) + '%</span>' : '');
  h += '</div>';
  if (G && G.s > 0 && (G.s - G.u) / G.s < 0.5) h += '<div class="mg">รู้ทุนแค่ ' + ((G.s - G.u) / G.s * 100).toFixed(0) + '% ของยอดขายเดือนนี้ ยังไม่พอคิดกำไร</div>';
  else if (G && G.s > 0 && G.net - G.u > 0) { var kn = G.net - G.u; h += '<div class="mg">กำไรขั้นต้นถึง ' + esc(sd(G.to)) + ' <b>' + f0(kn - G.k) + '</b> (' + ((kn - G.k) / kn * 100).toFixed(1) + '%)' + accuracy(G.s, G.s - G.u, G.e) + '<small class="n">รวม UPK · หักใบลดหนี้แล้ว</small></div>'; }
  $('month').innerHTML = h;
}
function list() {
  var q = $('q').value.trim().toLowerCase(), B = D.bills.filter(function (b) { return (b.no + ' ' + (b.c || '')).toLowerCase().indexOf(q) >= 0; });
  var F = { a: ['ทั้งหมด', function () { return true; }], l: ['กำไรต่ำกว่า 10%', low], n: ['ทุนไม่ครบ', function (b) { return !full(b); }] };
  $('fl').innerHTML = Object.keys(F).map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === flt) + '">' + F[k][0] + ' ' + B.filter(F[k][1]).length + '</button>'; }).join('');
  B = B.filter(F[flt][1]).sort(function (a, b) { return big ? b.g - a.g : b.no < a.no ? -1 : 1; });
  $('lt').textContent = 'บิล ' + sd(D.date) + (q ? ' · พบ ' + B.length + ' บิล รวม ' + f(sum(B, 'g')) : ''); $('sort').textContent = big ? 'ยอดมากก่อน' : 'ล่าสุดก่อน';
  $('rows').innerHTML = (all ? B : B.slice(0, 10)).map(function (b) {
    return '<button type="button" class="b" data-no="' + esc(b.no) + '"><span>' + esc(b.c || 'ไม่มีชื่อ') + '<small>' + esc(b.no) + '</small></span><b>' + f(b.g) + '<small class="' + (full(b) ? low(b) ? 'low' : '' : 'na') + '">' + (full(b) ? (b.e > 0 ? '≈ ' : '') + 'กำไร ' + f0(gp(b)) + ' · ' + (gp(b) / b.g * 100).toFixed(0) + '%' : 'ทุนไม่ครบ') + '</small></b></button>';
  }).join('') + (B.length > 10 ? '<button type="button" class="more" id="more">' + (all ? 'ย่อรายการ' : 'ดูทั้งหมด ' + B.length + ' บิล') + '</button>' : '') || '<p class="n">ไม่มีบิลในกลุ่มนี้</p>';
  var row = function (s, t, c) { return function (x) { return '<div class="b"><span>' + esc(x[1]) + '<small>' + t + ' ' + esc(x[0]) + (x[3] ? ' · ของบิล ' + esc(x[3]) : '') + '</small></span><b class="' + c + '">' + s + f(x[2]) + '</b></div>'; }; };
  $('adj').innerHTML = D.cn.length + D.dn.length ? '<h2 style="margin-top:22px">ใบลดหนี้ / ใบเพิ่มหนี้</h2>' + D.cn.map(row('−', 'ลดหนี้', 'neg')).join('') + D.dn.map(row('+', 'เพิ่มหนี้', 'pos')).join('') : '';
}
var WHY = { e: 'รายการสินค้าไม่ตรงกับยอดบิลล่าสุด รอข้อมูลรอบถัดไป', s: 'มีของสั่งพิเศษที่หาใบซื้อตรงกันไม่เจอ', n: 'มีสินค้าที่ยังไม่มีต้นทุน', x: 'ทุนใน ACC ของบางรายการดูผิดปกติ ต้องตรวจ' }, SRC = { w: ' · ทุนจากโปรแกรมวงกบ (ไม้+ค่าแรง)', p: ' · ทุนจากใบซื้อ', q: ' · ทุนจากใบซื้อที่ตรงกับหลายบิล (ประมาณ)', m: ' · ราคามาโฮมล่าสุด (ประมาณ)', h: ' · ทุนล่าสุด (ประมาณ)' };
function detail(no) {
  var b = D.bills.filter(function (y) { return y.no === no; })[0]; if (!b) return; back = no;
  $('st').textContent = b.c || 'ไม่มีชื่อ'; $('ss').textContent = b.no + ' · ' + wd(D.date);
  $('sb').innerHTML = (b.f ? '<p class="why">' + WHY[b.f] + '</p>' : '') + (D.lines[no] || []).map(function (l) {
    var t = l[6], c = t === 'x' ? 'ทุน ' + f(l[5]) + ' ผิดปกติ' : t === 'n' || t === 's' ? 'ไม่รู้ทุน' : l[5] ? 'ทุน ' + f(l[5]) : '';
    return '<div class="b"><span>' + esc(l[1]) + '<small>' + (l[0] ? esc(l[0]) + ' · ' : '') + f(l[2]) + ' ' + esc(l[3]) + (SRC[t] || '') + '</small></span><b>' + f(l[4]) + '<small class="' + (/[nsx]/.test(t) ? 'na' : '') + '">' + c + '</small></b></div>';
  }).join('') + '<p class="tot"><span>ขาย ' + f(b.g) + '</span>' + (full(b) ? '<span>ทุน ' + f(b.kc) + '</span><span>กำไร ' + f(gp(b)) + ' (' + (gp(b) / b.g * 100).toFixed(1) + '%)</span>' : '') + '</p>';
  $('sb').scrollTop = 0; $('cover').hidden = false; $('list').inert = document.querySelector('header').inert = true; $('close').focus({ preventScroll: true });
}
function shut() { $('cover').hidden = true; $('list').inert = document.querySelector('header').inert = false; $('sb').innerHTML = ''; var to = back && document.querySelector('[data-no="' + back + '"]'); back = null; if (to) to.focus({ preventScroll: true }); }
function age() {
  if (!D || !D.read_at) return; var h = (Date.now() - new Date(D.read_at).getTime()) / 36e5;
  $('asof').textContent = 'ข้อมูล ACC ณ ' + new Date(D.read_at).toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' น.';
  $('old').hidden = h < 40; $('old').textContent = 'ข้อมูล ACC ไม่อัปเดตเกิน 1 วันครึ่ง บิลใหม่อาจยังไม่ขึ้น';
}
/* สิทธิ์หลุด = ล้างทุกอย่างก่อน แล้วค่อยถาม PIN · เน็ตหลุด = ดูของเดิมได้ไม่เกิน 15 นาที */
async function load(date, quiet) {
  if (!ready) return; var g = GEN, n = ++SEQ, r; triedAt = Date.now();
  if (!D) { $('wait').hidden = false; $('wait').textContent = 'กำลังโหลดยอดขาย'; } else if (!quiet) $('asof').textContent = 'กำลังโหลด';
  try { r = await Promise.race([sb.rpc('sales_view_get', { p_date: date || null }), new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, 30000); })]); } catch (e) { r = { error: { code: 'net' } }; }
  if (g !== GEN || n !== SEQ) return;
  if (r.error) {
    if (r.error.code === '42501' || /^PGRST30/.test(r.error.code || '') || r.status === 401 || r.status === 403) { gate('สิทธิ์หมดอายุ ใส่ PIN ใหม่'); return; }
    if (offline()) return;
    if (!D) $('wait').innerHTML = 'โหลดไม่สำเร็จ<br><button type="button" class="more" id="again">ลองใหม่</button>'; else { age(); if (!quiet) { $('old').hidden = false; $('old').textContent = 'โหลดไม่สำเร็จ ยังแสดงวันที่ ' + sd(D.date) + ' อยู่ ลองใหม่อีกครั้ง'; $('dp').value = D.date; } }
    return;
  }
  okAt = Date.now();
  if (!r.data || r.data.empty) { if (!D) $('wait').textContent = 'ไม่มีบิลในวันที่เลือก'; else { age(); $('old').hidden = false; $('old').textContent = 'ไม่มีบิลก่อนวันที่เลือก'; $('dp').value = D.date; } return; }
  var same = D && D.date === r.data.date; D = r.data; if (!same) { all = false; flt = 'a'; $('q').value = ''; shut(); $('list').scrollTop = 0; }
  var fo = document.activeElement, go = fo && fo.dataset && fo.dataset.go != null ? fo.getAttribute('aria-label') : null;
  $('wait').hidden = true; $('view').hidden = false; age(); draw();
  if (go) { fo = Array.prototype.filter.call(document.querySelectorAll('[data-go]'), function (x) { return x.getAttribute('aria-label') === go && !x.disabled; })[0]; if (fo) fo.focus({ preventScroll: true }); }
}
function gate(msg, deny) {
  GEN++; SEQ++; ready = false; D = null; back = null; all = false; flt = 'a';
  ['hero', 'bars', 'rounds', 'groups', 'month', 'fl', 'rows', 'adj', 'sb', 'st', 'ss', 'lt', 'asof', 'rn'].forEach(function (i) { $(i).textContent = ''; });
  shut(); $('view').hidden = $('cover').hidden = $('old').hidden = true; $('q').value = ''; $('dp').value = '';
  $('gate').hidden = false; $('gmsg').textContent = msg; $('gerr').textContent = ''; $('pin').hidden = $('gin').hidden = !!deny; $('gout').hidden = !deny; window.menuRole(null);
}
function useRole(r) {
  if (r === 'owner') { GEN++; ready = true; $('gate').hidden = true; window.menuRole(r); load(); }
  else if (r) gate('หน้านี้สำหรับเจ้าของเท่านั้น', true); else gate('สำหรับเจ้าของเท่านั้น ใส่ PIN');
}
async function signIn() {
  if (busy || !sb || !window.RevAuth) return;
  var v = $('pin').value; $('pin').value = ''; busy = true; $('gerr').textContent = 'กำลังตรวจ PIN';
  try { var r = await RevAuth.login(sb, SB_URL, SB_KEY, v); if (!r.ok) { $('gerr').textContent = r.msg; $('pin').focus(); return; } useRole(await RevAuth.currentRole(sb)); } finally { busy = false; }
}
/* ต่อฐานไม่ได้เกิน 15 นาที = ล้างข้อมูล (เรียกเฉพาะหลังลองโหลดแล้วไม่สำเร็จ) */
function offline() { if (!D || Date.now() - okAt < KEEP_MS) return false; gate('ต่อระบบไม่ได้เกิน 15 นาที ใส่ PIN ใหม่'); return true; }
/* เกิน 5 นาทีโหลดใหม่เอง (แม้เปิดบิลค้างไว้ จะได้รู้ทันทีถ้าสิทธิ์หลุด) · เกิน 15 นาทีซ่อนข้อมูลไว้จนกว่าฐานจะตอบ · ดูวันล่าสุดอยู่ = ตามไปวันใหม่ */
function refresh() {
  if (document.hidden || !ready || !D || Date.now() - okAt < 5 * 60 * 1000 || Date.now() - triedAt < 60 * 1000) return;
  if (Date.now() - okAt >= KEEP_MS) { shut(); $('view').hidden = true; $('wait').hidden = false; $('wait').textContent = 'กำลังตรวจสิทธิ์และโหลดยอดใหม่'; }
  load(D.next ? D.date : null, true);
}
$('gin').onclick = signIn; $('pin').onkeydown = function (e) { if (e.key === 'Enter') signIn(); };
$('gout').onclick = async function () { gate('กำลังออกจากระบบ', true); $('gout').hidden = true; await RevAuth.logout(sb); location.reload(); };
$('hero').onclick = $('bars').onclick = function (e) { var b = e.target.closest('[data-go]'); if (b && b.dataset.go && b.dataset.go !== D.date) load(b.dataset.go); };
$('dp').onchange = function () { if (this.value && this.value !== D.date) load(this.value); };
$('wait').onclick = function (e) { if (e.target.id === 'again') load(); };
$('q').oninput = function () { all = false; list(); }; $('sort').onclick = function () { big = !big; list(); };
$('fl').onclick = function (e) { var b = e.target.closest('button'); if (b) { flt = b.dataset.k; all = false; list(); } };
$('rows').onclick = function (e) { if (e.target.id === 'more') { all = !all; list(); return; } var b = e.target.closest('[data-no]'); if (b) detail(b.dataset.no); };
$('close').onclick = shut; $('cover').onclick = function (e) { if (e.target === this) shut(); };
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('cover').hidden) shut(); });
document.addEventListener('visibilitychange', refresh);
window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });   // กดย้อนกลับหลังออกจากระบบ ห้ามเห็นข้อมูลค้าง
setInterval(function () { if (ready) { age(); refresh(); } }, 30 * 1000);
(async function () {
  if (!sb || !window.RevAuth) { gate('โหลดหน้าไม่ครบ ลองเปิดใหม่', true); $('gout').hidden = true; return; }
  try { useRole(await RevAuth.currentRole(sb)); } catch (e) { gate('ต่อเน็ตไม่ได้ ลองเปิดหน้านี้ใหม่'); }
})();
