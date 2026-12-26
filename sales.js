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

/* ความแม่นยำ = ยอดขายที่จับคู่ทุนได้ (S) ÷ ยอดขายทั้งหมด (T) · E = ส่วนที่ใช้ทุนประมาณ · รายละเอียดอยู่ในแผ่นที่เด้งขึ้นเมื่อแตะ */
var ACC = {};
function profit(key, G, N, T, S, E, note) {
  var p = function (n) { return Math.max(0, n / T * 100).toFixed(1) + '%'; };
  ACC[key] = kv('ยอดขายทั้งหมด', f0(T)) + kv('มีราคาซื้อจริง', p(S - E), f0(S - E) + ' บาท') + kv('ใช้ทุนประมาณ', p(E), f0(E) + ' บาท') + kv('ยังไม่รู้ทุน', p(T - S), f0(T - S) + ' บาท ไม่นำมาคิดกำไร') + '<p class="n" style="margin-top:14px">' + note + '</p>';
  return '<button type="button" class="pf" data-pop="' + key + '"><span>กำไรขั้นต้น<b>' + f0(G) + '</b></span><span>อัตรากำไร<b>' + (G / N * 100).toFixed(1) + '%</b></span><span>ข้อมูลแม่นยำ<b>' + p(S) + ' <em>›</em></b></span></button>'
    + ((S - E) / T < 0.8 ? '<p class="hint">ทุนจริงยังน้อย ใช้ดูแนวโน้มก่อน</p>' : '');
}
function kv(a, v, s, c) { return '<div class="kv"><span>' + a + (s ? '<small>' + s + '</small>' : '') + '</span><b' + (c ? ' class="' + c + '"' : '') + '>' + v + '</b></div>'; }
function line(v, mx, from, to) { return v.slice(from, to).map(function (y, i) { return (i ? 'L' : 'M') + ((from + i + 0.5) / v.length * 100).toFixed(2) + ' ' + (100 - Math.max(0, y) / mx * 100).toFixed(2); }).join(''); }
function plot(paths) { return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + paths.map(function (p) { return '<path class="' + p[0] + '" d="' + p[1] + '"/>'; }).join('') + '</svg>'; }
function topY(v, mx) { return 'top:' + (26 + 92 * (1 - Math.max(0, v) / mx)).toFixed(1) + 'px'; }
function tags(x) {
  if (x.aud == null) return '<span class="tag wait">ยังไม่ตรวจ</span>';
  var diff = Math.round((x.acc - x.aud) * 100) / 100, upk = Math.abs(diff) > 1 && x.d >= UPK_FROM ? x.upk : 0, oth = Math.round((diff - upk) * 100) / 100, h = '';
  if (Math.abs(diff) <= 1) h = '<span class="tag">ตรวจแล้ว ✓</span>';
  else { h = '<span class="tag">ตรวจแล้ว</span>'; if (Math.abs(upk) > 0.004) h += '<span class="tag upk">ปรับราคา UPK ' + sg(upk) + '</span>'; if (Math.abs(oth) > 1) h += '<span class="tag bad">ACC เปลี่ยนภายหลัง ' + sg(oth) + '</span>'; }
  return h + (x.cor ? '<span class="tag try">' + esc(x.cor.label || 'แก้ยอดแล้ว') + '</span>' : '');
}
function upto(list, d, i) { return i > 3 ? sum(list, 1) : sum(list.filter(function (b) { return b[0] <= d + ' ' + CUT[i]; }), 1); }

function draw() {
  var d = D.date, now = d === D.today, x = D.days.filter(function (y) { return y.d === d; })[0], B = D.bills, h, mine = B.map(function (b) { return [b.at, b.g]; }), read = D.read_at ? bkk(D.read_at) : '';
  var done = now ? DUE.filter(function (t) { return read >= d + ' ' + t; }).length : 5;
  h = '<div class="day"><button type="button" data-go="' + (D.prev || '') + '" aria-label="วันก่อนหน้า"' + (D.prev ? '' : ' disabled') + '>‹</button><span>' + (now ? 'วันนี้ ' : '') + esc(wd(d)) + '</span><button type="button" data-go="' + (D.next || '') + '" aria-label="วันถัดไป"' + (D.next ? '' : ' disabled') + '>›</button></div>';
  h += '<b class="net">' + f(x.net) + '</b><div class="tags">' + tags(x) + '</div>';
  var P = B.filter(function (b) { return b.k !== 'u'; }), T = sum(P, 'g'), S = sum(P, 's'), K = sum(P, 'kc'), u = B.length - P.length, gh = '';
  if (T > 0 && S / T < 0.5) gh = '<div class="gp">รู้ทุนแค่ ' + Math.max(0, S / T * 100).toFixed(0) + '% ของยอดขาย ยังไม่พอคิดกำไร</div>';
  else if (S > 0 && T > 0) gh = profit('day', S - K, S, T, S, sum(P, 'e'), (u ? 'ไม่รวม UPK ' + u + ' บิล · ' : '') + 'กำไรของวันยังไม่หักใบลดหนี้');
  var a, b, pv = D.days.filter(function (y) { return y.d === D.prev; })[0], t = '';
  if (now) { if (done > 0 && D.prev >= ROUND_FROM && D.before.length) { a = x.g; b = upto(D.before, D.prev, done - 1); t = sd(D.prev) + ' เวลาเดียวกัน'; } }
  else if (pv) { a = x.net; b = pv.net; t = sd(pv.d); }
  if (t && b > 0) h += '<p class="cmp">' + (a < b ? '▼ น้อยกว่า ' : '▲ มากกว่า ') + t + ' ' + f0(Math.abs(a - b)) + '</p>';

  /* กราฟเส้น: บอกตัวเลขเฉพาะวันที่ดูอยู่กับวันสูงสุด · วันที่ยังไม่ตรวจ = เส้นประ จุดกลวง */
  var V = D.days.map(function (y) { return y.net; }), mx = Math.max.apply(null, V.concat(1)), hi = V.indexOf(mx), n = V.length, w = D.days.map(function (y) { return y.aud == null; }), cut = w.indexOf(true); if (cut < 0) cut = n;
  $('bt').textContent = n + ' วันล่าสุด';
  $('bars').innerHTML = plot([['', line(V, mx, 0, cut)]].concat(cut < n ? [['dash', line(V, mx, Math.max(0, cut - 1), n)]] : [])) + '<div>' + D.days.map(function (y, i) {
    var on = y.d === d;
    return '<button type="button" data-go="' + y.d + '" class="' + (w[i] ? 'wait' : '') + '" aria-pressed="' + on + '" aria-label="' + esc(wd(y.d)) + ' ' + f0(y.net) + ' บาท' + (w[i] ? ' ยังไม่ตรวจ' : '') + '">' + (on || w[i] ? '<i style="' + topY(y.net, mx) + '"></i>' : '') + (on || i === hi && Math.abs(i - D.days.findIndex(function (z) { return z.d === d; })) > 1 ? '<s style="' + topY(y.net, mx) + '">' + (y.net / 1000).toFixed(0) + ' พัน</s>' : '') + '<u>' + Number(y.d.slice(8)) + '</u></button>';
  }).join('') + '</div>';
  $('dp').max = D.today; $('dp').value = d;

  var lo = B.filter(low).length, na = B.filter(function (y) { return !full(y); }).length, adj = D.cn.length + D.dn.length, go = function (k, a, v) { return '<button type="button" class="go" data-pop="' + k + '"><span>' + a + '</span><span>' + v + '</span></button>'; };
  $('hero').innerHTML = h + gh + money(x, go) + (d >= ROUND_FROM ? go('time', 'เวลาส่งข้อมูลล่าสุด', done ? ROUND[done - 1] + ' น.' : 'รอรอบแรก') : '');
  $('more1').innerHTML = go('who', 'จำนวนบิล', B.length + ' บิล') + (adj ? go('adj', D.dn.length ? 'ใบลดหนี้ / เพิ่มหนี้' : 'ใบลดหนี้', adj + ' ใบ') : '') + (lo ? go('low', 'กำไรต่ำกว่า 10%', lo + ' บิล') : '') + (na ? go('na', 'ต้นทุนสินค้าไม่ครบ', na + ' บิล') : '');
  POP.who = ['จำนวนบิล', sd(d) + ' · ก่อนหักใบลดหนี้', [['r', 'ลูกค้าหน้าร้าน (คุณ 1)'], ['', 'ร้านค้าและลูกค้าที่มีชื่อ'], ['u', 'UPK (ร้านในเครือ)'], ['s', 'Shopee']].map(function (g) {
    var q = B.filter(function (y) { return y.k === g[0]; }), v = sum(q, 'g'); return q.length ? kv(g[1], f(v), q.length + ' บิล · ' + (x.g ? (v / x.g * 100).toFixed(0) : 0) + '%') : '';
  }).join('') + kv('รวม', f(x.g))];
  if (d >= ROUND_FROM) {
    var two = D.prev >= ROUND_FROM && D.before.length, A = ROUND.map(function (_, i) { return upto(mine, d, i); }), O = two ? ROUND.map(function (_, i) { return upto(D.before, D.prev, i); }) : [], m = Math.max.apply(null, A.concat(O, 1));
    POP.time = ['เวลาส่งข้อมูลล่าสุด', two ? 'เส้นเข้ม ' + sd(d) + ' · เส้นจาง ' + sd(D.prev) : sd(d), '<div class="ch">' + plot((two ? [['old2', line(O, m, 0, 5)]] : []).concat([['', line(A, m, 0, done)]])) + '<div>' + ROUND.map(function (r, i) { return '<span>' + (i === done - 1 ? '<i style="' + topY(A[i], m) + '"></i>' : '') + '<u>' + r + '</u></span>'; }).join('') + '</div></div>'
      + ROUND.map(function (r, i) { return kv(r, i < done ? f0(A[i]) : 'รอ', two ? sd(D.prev) + ' ' + f0(O[i]) : ''); }).join('')];
  }
  var row = function (s, c) { return function (z) { return kv(esc(z[1]), s + f(z[2]), esc(z[0]) + (z[3] ? ' · ของบิล ' + esc(z[3]) : ''), c); }; };
  POP.adj = [D.dn.length ? 'ใบลดหนี้ / เพิ่มหนี้' : 'ใบลดหนี้', sd(d), D.cn.map(row('−', 'neg')).join('') + D.dn.map(row('+', 'pos')).join('')];
  month(); POP.day = ['กำไรคิดจากอะไร', wd(d), ACC.day + SRCNOTE]; POP.mon = ['กำไรคิดจากอะไร', th(D.mon.from, { month: 'long', year: 'numeric' }), ACC.mon + SRCNOTE]; list();
}
var POP = {}, SRCNOTE = '<p class="n">ทุน = ราคาซื้อล่าสุดก่อนวันขาย · วงกบใช้โปรแกรมวงกบ · ค่าบริการและค่าขนส่งไม่มีทุนสินค้า · ≈ คือทุนประมาณ</p>';
/* เงินรับ = เงินที่เข้าจริง (เงินสดตามฟอร์ม + รายงาน K+ + โอนเข้าบัญชี + Shopee) ไม่ใช่ยอดขาย · ตัดก้อนที่เจ้าของปิดยอดว่าไม่ใช่เงินลูกค้า · แสดงเฉพาะวันที่ตรวจแล้ว */
function sub(t) { return '<h3>' + t + '</h3>'; }
function money(x, go) {
  var R = D.rc; if (!R) return ''; var c = R.day;
  if (!c || x.aud == null) return '<div class="kv one"><span>เงินรับ</span><span class="dim">รอปิดวัน</span></div>';
  POP.cash = ['เงินรับ', wd(D.date), sub('รับทางไหน') + ways(c) + kv('รวมเงินรับ', f(c.t)) + sub('เป็นเงินจากอะไร') + kv('บิลของวันนี้', f(c.paid)) + (c.old ? kv('ลูกค้าจ่ายบิลเก่า', f(c.old)) : '') + (c.sh ? kv('Shopee', f(c.sh)) : '') + (Math.abs(c.res) > 1 ? kv('มัดจำและเงินข้ามวัน', c.res < 0 ? sg(c.res) : f(c.res), c.res < 0 ? 'บิลวันนี้ใช้เงินที่รับไว้ก่อนแล้ว' : 'เช่น K+ ที่เข้าหลังปิดฟอร์ม') : '') + skip(c)];
  POP.cred = ['ยอดขายไปอยู่ไหน', wd(D.date), kv('ได้เงินแล้ว', f(c.paid)) + kv('ลงบัญชี', f(c.acct), 'ยังไม่ได้เงิน') + (c.upk ? kv('UPK', f(c.upk), 'ร้านในเครือ สรุปหลังจบเดือน') : '') + (Math.abs(c.adj) > 1 ? kv('ใบลดหนี้และส่วนต่างอื่น', sg(c.adj)) : '') + kv('ยอดขาย', f(x.net))];
  return go('cash', 'เงินรับ', '<b>' + f0(c.t) + '</b>') + go('cred', 'ลงบัญชีเพิ่ม', '<b>' + f0(c.acct) + '</b>');
}
function ways(c) { return kv('เงินสด', f(c.cash)) + kv('K+', f(c.kp)) + kv('โอนเข้าบัญชี', f(c.tr)) + (c.sh ? kv('Shopee', f(c.sh), 'Shopee หักไปแล้ว ' + f0(c.fee)) : ''); }
function skip(c) { return c.ex ? '<p class="n" style="margin-top:14px">ไม่นับ ' + f(c.ex) + ' บาท เป็นเงินเข้าที่ปิดยอดไว้ว่าไม่ใช่เงินลูกค้า</p>' : ''; }
function month() {
  var M = D.mon, G = D.gp, P = D.pm, tot = M.aud + M.un, up = M.from >= UPK_FROM && Math.abs(M.upk) > 1, h = '<h2>' + esc(th(M.from, { month: 'long', year: 'numeric' })) + '</h2><div class="tl">' + f(tot) + '</div>', s, ttl = M.from.slice(0, 7) === D.today.slice(0, 7) ? 'ยอดรวมเดือนปัจจุบัน' : 'ยอดรวมทั้งเดือน', only = M.un_n === 1 && M.from.slice(0, 7) === D.today.slice(0, 7) && D.days.some(function (y) { return y.d === D.today && y.aud == null; });
  if (P && P.net > 0) h += '<p class="cmp">' + (tot < P.net ? '▼ ยอดขายลดลง ' : '▲ ยอดขายเพิ่มขึ้น ') + (Math.abs(tot - P.net) / P.net * 100).toFixed(1) + '% เมื่อเทียบกับเดือนที่ผ่านมา</p>';
  if (up) h += '<p class="cmp">หลังปรับราคา UPK ' + f(tot + M.upk) + '</p>';
  if (G && G.s > 0 && (G.s - G.u) / G.s < 0.5) h += '<div class="gp">รู้ทุนแค่ ' + ((G.s - G.u) / G.s * 100).toFixed(0) + '% ของยอดขายเดือนนี้ ยังไม่พอคิดกำไร</div>';
  else if (G && G.s > 0 && G.net - G.u > 0) h += profit('mon', G.net - G.u - G.k, G.net - G.u, G.s, G.s - G.u, G.e, 'กำไรถึง ' + esc(sd(G.to)) + ' · รวม UPK · หักใบลดหนี้แล้ว');
  var mr = D.rc && D.rc.mon;
  if (mr) { h += '<button type="button" class="go" style="margin-top:6px" data-pop="mcash"><span>เงินรับถึง ' + esc(sd(mr.to)) + '</span><span><b>' + f0(mr.t) + '</b></span></button>'; POP.mcash = ['เงินรับ', 'ถึง ' + sd(mr.to), ways(mr) + kv('รวมเงินรับ', f(mr.t)) + skip(mr)]; }
  var L = D.ar;   // ลูกหนี้ = บิลค้างใน ACC ไม่รวมบิลวันนี้ (รอตัด) · UPK, Shopee, บิลก่อน มิ.ย.69 แยกบรรทัด
  if (L) {
    h += '<button type="button" class="go" data-pop="debt"><span>ลูกหนี้ค้าง</span><span><b>' + f0(L.sum) + '</b></span></button>';
    POP.debt = ['ลูกหนี้ค้าง ' + f0(L.sum), 'ถึง ' + sd(L.to) + ' · ' + L.n + ' บิล', sub('ค้างมานานแค่ไหน') + L.age.map(function (q) { return kv(esc(q[0]), f0(q[2]), q[1] + ' บิล', q[3] ? 'neg' : ''); }).join('')
      + sub('ใครค้างบ้าง') + L.who.map(function (q) { return kv(esc(q[0]), f0(q[2]), q[1] + ' บิล · เก่าสุด ' + sd(q[3])); }).join('') + sub('แยกไว้ ไม่รวมในยอดบน') + L.out.map(function (q) { return kv(esc(q[0]), f0(q[1]), esc(q[2])); }).join('')];
  }
  h += '<button type="button" class="go" style="' + (mr ? '' : 'margin-top:14px') + '" data-pop="sum"><span>' + ttl + '</span><span></span></button>';
  s = (M.aud_n ? kv('ยอดขายรวม ' + M.aud_n + ' วัน', f(M.aud), 'ตรวจแล้ว · เฉลี่ยวันละ ' + f0(M.aud / M.aud_n)) : '') + (M.un_n ? kv(only ? 'ยอดวันนี้' : 'ยอดที่ยังไม่ตรวจ ' + M.un_n + ' วัน', f(M.un), only ? 'ยังไม่ตรวจ' : 'ยอดจาก ACC') + kv(ttl, f(tot)) : '') + (up ? kv('ปรับราคา UPK', sg(M.upk)) + kv('หลังปรับราคา UPK', f(tot + M.upk)) : '');
  if (P && P.n) s += kv('ยอดขายเดือนที่ผ่านมา', f(P.net), esc(sd(P.from) + ' – ' + sd(P.to)) + ' รวม ' + P.n + ' วัน · เฉลี่ยวันละ ' + f0(P.net / P.n));
  POP.sum = [ttl, th(M.from, { month: 'long', year: 'numeric' }), s + '<p class="n" style="margin-top:14px">ยอดเปิดบิล หักใบลดหนี้แล้ว รวมบิลลงบัญชีที่ยังไม่ได้รับเงิน</p>'];
  $('month').innerHTML = h;
}
function list() {
  var q = $('q').value.trim().toLowerCase(), B = D.bills.filter(function (b) { return (b.no + ' ' + (b.c || '')).toLowerCase().indexOf(q) >= 0; });
  var F = { a: ['ทั้งหมด', function () { return true; }], l: ['กำไรต่ำกว่า 10%', low], n: ['ต้นทุนสินค้าไม่ครบ', function (b) { return !full(b); }] };
  $('fl').innerHTML = Object.keys(F).map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === flt) + '">' + F[k][0] + ' ' + B.filter(F[k][1]).length + '</button>'; }).join('');
  B = B.filter(F[flt][1]).sort(function (a, b) { return big ? b.g - a.g : b.no < a.no ? -1 : 1; });
  $('tb').hidden = !all; $('lt').textContent = 'บิล ' + sd(D.date) + (q ? ' · พบ ' + B.length + ' บิล รวม ' + f(sum(B, 'g')) : ''); $('sort').textContent = big ? 'ยอดมากก่อน' : 'ล่าสุดก่อน';
  $('rows').innerHTML = (all ? B : B.slice(0, 5)).map(function (b) {
    return '<button type="button" class="b" data-no="' + esc(b.no) + '"><span>' + esc(b.c || 'ไม่มีชื่อ') + '<small>' + esc(b.no) + '</small></span><b>' + f(b.g) + '<small class="' + (full(b) ? low(b) ? 'low' : '' : 'na') + '">' + (full(b) ? (b.e > 0 ? '≈ ' : '') + 'กำไร ' + (gp(b) / b.g * 100).toFixed(0) + '%' : 'ต้นทุนสินค้าไม่ครบ') + '</small></b></button>';
  }).join('') + (all || B.length > 5 ? '<button type="button" class="more" id="more">' + (all ? 'ย่อรายการ' : 'ดูทั้งหมด ' + B.length + ' บิล') + '</button>' : '') || '<p class="n">ไม่มีบิลในกลุ่มนี้</p>';
}
var WHY = { e: 'รายการสินค้าไม่ตรงกับยอดบิลล่าสุด รอข้อมูลรอบถัดไป', s: 'มีของสั่งพิเศษที่หาใบซื้อตรงกันไม่เจอ', n: 'มีสินค้าที่ยังไม่มีต้นทุน', x: 'ทุนใน ACC ของบางรายการดูผิดปกติ ต้องตรวจ' }, SRC = { a: ' · ทุนเฉลี่ย ACC (ประมาณ)', w: ' · ทุนจากโปรแกรมวงกบ (ไม้+ค่าแรง)', p: ' · ทุนจากใบซื้อ', q: ' · ทุนจากใบซื้อที่ตรงกับหลายบิล (ประมาณ)', m: ' (มาโฮมรอส่งราคา)', h: ' · ทุนล่าสุด (ประมาณ)' };
function detail(no) {
  var b = D.bills.filter(function (y) { return y.no === no; })[0]; if (!b) return; 
  $('st').textContent = b.c || 'ไม่มีชื่อ'; $('ss').textContent = b.no + ' · ' + wd(D.date);
  $('sb').innerHTML = (b.f ? '<p class="why">' + WHY[b.f] + '</p>' : '') + (D.lines[no] || []).map(function (l) {
    var t = l[6], c = t === 'x' ? 'ทุน ' + f(l[5]) + ' ผิดปกติ' : t === 'n' || t === 's' ? 'ไม่รู้ทุน' : l[5] ? 'ทุน ' + f(l[5]) : '';
    return '<div class="b"><span>' + esc(l[1]) + '<small>' + (l[0] ? esc(l[0]) + ' · ' : '') + f(l[2]) + ' ' + esc(l[3]) + (l[7] && l[2] ? ' · ซื้อ ' + sd(l[7]) + ' ' + esc(l[3]) + 'ละ ' + f(l[5] / l[2]) : '') + (SRC[t] || '') + '</small></span><b>' + f(l[4]) + '<small class="' + (/[nsx]/.test(t) ? 'na' : '') + '">' + c + '</small></b></div>';
  }).join('') + '<p class="tot"><span>ขาย ' + f(b.g) + '</span>' + (full(b) ? '<span>ทุน ' + f(b.kc) + '</span><span>กำไร ' + f(gp(b)) + ' (' + (gp(b) / b.g * 100).toFixed(1) + '%)</span>' : '') + '</p>';
  show('[data-no="' + no + '"]');
}
function pop(k) { var p = POP[k]; if (!p) return; $('st').textContent = p[0]; $('ss').textContent = p[1]; $('sb').innerHTML = p[2]; show('[data-pop="' + k + '"]'); }
function show(sel) {
  back = sel; $('sb').scrollTop = 0; $('cover').hidden = false; $('list').inert = document.querySelector('header').inert = true; $('close').focus({ preventScroll: true });
}
function shut() { $('cover').hidden = true; $('list').inert = document.querySelector('header').inert = false; $('sb').innerHTML = ''; var to = back && document.querySelector(back); back = null; if (to) to.focus({ preventScroll: true }); }
function age() {
  if (!D || !D.read_at) return; var h = (Date.now() - new Date(D.read_at).getTime()) / 36e5;
  $('asof').textContent = 'อัปเดต ' + new Date(D.read_at).toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' น.';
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
  GEN++; SEQ++; ready = false; D = null; POP = {}; ACC = {}; back = null; all = false; flt = 'a';
  ['hero', 'bars', 'more1', 'month', 'fl', 'rows', 'sb', 'st', 'ss', 'lt', 'asof'].forEach(function (i) { $(i).textContent = ''; });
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
$('q').oninput = function () { list(); }; $('sort').onclick = function () { big = !big; list(); };
$('fl').onclick = function (e) { var b = e.target.closest('button'); if (b) { flt = b.dataset.k; list(); } };
$('rows').onclick = function (e) { if (e.target.id === 'more') { all = !all; if (!all) { flt = 'a'; $('q').value = ''; } list(); $('lt').scrollIntoView(); var m = $('more') || $('rows').querySelector('button'); if (m) m.focus({ preventScroll: true }); return; } var b = e.target.closest('[data-no]'); if (b) detail(b.dataset.no); };
$('view').addEventListener('click', function (e) { var b = e.target.closest('[data-pop]'), k = b && b.dataset.pop; if (!k) return; if (k === 'low' || k === 'na') { flt = k === 'low' ? 'l' : 'n'; all = true; $('q').value = ''; list(); $('lt').scrollIntoView(); } else pop(k); });
$('close').onclick = shut; $('cover').onclick = function (e) { if (e.target === this) shut(); };
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('cover').hidden) shut(); });
document.addEventListener('visibilitychange', refresh);
window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });   // กดย้อนกลับหลังออกจากระบบ ห้ามเห็นข้อมูลค้าง
setInterval(function () { if (ready) { age(); refresh(); } }, 30 * 1000);
(async function () {
  if (!sb || !window.RevAuth) { gate('โหลดหน้าไม่ครบ ลองเปิดใหม่', true); $('gout').hidden = true; return; }
  try { useRole(await RevAuth.currentRole(sb)); } catch (e) { gate('ต่อเน็ตไม่ได้ ลองเปิดหน้านี้ใหม่'); }
})();
