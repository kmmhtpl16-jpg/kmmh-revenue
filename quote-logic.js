// กฎใบเสนอราคา (ไม่ยุ่งกับหน้าจอ) ใช้ทั้งหน้าเว็บ ชุดทดสอบ และฝั่งรับคำขอ
(function (root) {
  'use strict';
  var MAX = 60;
  function num(v) { var s = String(v == null ? '' : v).replace(/,/g, '').trim(); return /^\d{1,8}(\.\d{1,4})?$/.test(s) ? Number(s) : NaN; }
  function dec(n, d) { return Math.abs(n * Math.pow(10, d) - Math.round(n * Math.pow(10, d))) < 1e-4; }
  // คิดเป็นจำนวนเต็มก่อน (จำนวน 2 ตำแหน่ง × ราคา 3 ตำแหน่ง) แล้วปัดเป็นสตางค์
  function amount(q, p) { return Math.round(Math.round(q * 100) * Math.round(p * 10000) / 10000) / 100; }
  function total(lines) { return lines.reduce(function (a, l) { return a + Math.round(amount(l.qty, l.price) * 100); }, 0) / 100; }
  function qtyOk(q) { return typeof q === 'number' && q > 0 && q <= 999999 && dec(q, 2); }
  function priceOk(p) { return typeof p === 'number' && p > 0 && p <= 9999999 && dec(p, 3); }
  function check(o) {
    if (!o || !o.cust) return 'ยังไม่เลือกลูกค้า';
    if (!Array.isArray(o.lines) || !o.lines.length) return 'ยังไม่มีสินค้าในใบ';
    if (o.lines.length > MAX) return 'ใส่ได้ไม่เกิน ' + MAX + ' รายการต่อใบ';
    for (var i = 0; i < o.lines.length; i++) {
      var l = o.lines[i];
      if (!l || !l.code || !l.unit) return 'รายการที่ ' + (i + 1) + ' ข้อมูลไม่ครบ';
      if (!qtyOk(l.qty)) return 'รายการที่ ' + (i + 1) + ' ใส่จำนวนให้ถูก';
      if (!priceOk(l.price)) return 'รายการที่ ' + (i + 1) + ' ยังไม่มีราคา';
    }
    return '';
  }
  var api = { num: num, amount: amount, total: total, qtyOk: qtyOk, priceOk: priceOk, check: check, MAX: MAX };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QuoteLogic = api;
})(typeof self !== 'undefined' ? self : this);
