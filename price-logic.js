// กฎราคาและการค้นหา (ไม่ยุ่งกับหน้าจอ) ใช้ได้ทั้งในหน้าเว็บและในชุดทดสอบ
(function (root) {
  'use strict';
  // ลูกค้าราคา 0 = ราคา 1 (คุณหลิงเคาะ 19 ธ.ค. 69) · ราคา 3 ยังไม่มีลูกค้าใช้และยังไม่มีกฎ
  function levelOf(lev) {
    if (lev === 0) return 1;
    return lev === 1 || lev === 2 || lev === 4 ? lev : null;
  }
  // ราคาของหน่วยนั้นเท่านั้น ไม่คูณ/หารจากหน่วยอื่น
  function resolve(prices, lev) {
    var level = levelOf(lev);
    if (level === null) return { state: 'no-rule', price: null, from: null };
    if (prices[level - 1] > 0) return { state: 'ok', price: prices[level - 1], from: level };
    if (level !== 1 && prices[0] > 0) return { state: 'fallback', price: prices[0], from: 1 };
    return { state: 'none', price: null, from: null };
  }
  // ค้นแบบไม่สนขีด ช่องว่าง จุด ทับ และตัวเล็กใหญ่
  function norm(s) { return String(s || '').toUpperCase().replace(/[\s\-._/*()"']/g, ''); }
  function prepare(products) {
    products.forEach(function (p) {
      p._c = norm(p.code);
      p._n = p._c + '|' + norm(p.name);
      p._b = p.bars;
    });
    return products;
  }
  // คืนตำแหน่งในรายการเต็ม + วิธีที่เจอ : barcode / code (ขึ้นต้น) / code-in (อยู่กลางรหัส) / name
  function search(products, text) {
    var raw = String(text || '').trim(), q = norm(raw), hit;
    if (!q) return { how: null, idx: [] };
    function pick(f) { var o = []; products.forEach(function (p, i) { if (f(p)) o.push(i); }); return o; }
    if (/^\d{6,}$/.test(raw)) { hit = pick(function (p) { return p._b.indexOf(raw) >= 0; }); if (hit.length) return { how: 'barcode', idx: hit }; }
    hit = pick(function (p) { return p._c.indexOf(q) === 0; });
    if (hit.length) return { how: 'code', idx: hit };
    hit = pick(function (p) { return p._c.indexOf(q) >= 0; });
    if (hit.length) return { how: 'code-in', idx: hit };
    var words = raw.split(/\s+/).map(norm).filter(Boolean);
    hit = pick(function (p) { return words.every(function (w) { return p._n.indexOf(w) >= 0; }); });
    return { how: hit.length ? 'name' : null, idx: hit };
  }
  function money(n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 }); }
  function qty(n) { return n.toLocaleString('en-US', { maximumFractionDigits: 3 }); }
  function storeSum(p) { return p.stores.reduce(function (a, s) { return a + s.q; }, 0); }
  function stockClash(p) { return p.stores.length > 0 && Math.abs(storeSum(p) - p.bal) > 0.01; }
  // แพ็กแพงกว่าซื้อปลีกครบจำนวน = น่าจะตั้งราคาผิด
  function packDear(p, u) { return p.p[0] > 0 && u.pack > 1 && u.p[0] > p.p[0] * u.pack + 0.01; }
  var api = { levelOf: levelOf, resolve: resolve, norm: norm, prepare: prepare, search: search, money: money, qty: qty, storeSum: storeSum, stockClash: stockClash, packDear: packDear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PriceLogic = api;
})(typeof self !== 'undefined' ? self : this);
