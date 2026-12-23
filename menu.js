'use strict';
// เมนูซ้าย: วาดจาก MENU_CONFIG เฉพาะที่สิทธิ์นี้เห็น · หมวดว่างไม่แสดง · ไม่คุยกับฐานข้อมูล
// หน้าใช้: <button id="menub">, <body data-module="quote"> แล้วเรียก menuRole(role) เมื่อรู้สิทธิ์ (null = ล้างเมนู)
(function () {
  var role = null, shutG = {}, box = null, btn = document.getElementById('menub'), here = document.body.dataset.module, away = [];
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function groups() {
    return (window.MENU_CONFIG || []).map(function (g) { return { g: g, items: g.items.filter(function (i) { return role && i.roles.indexOf(role) >= 0; }) }; }).filter(function (x) { return x.items.length; });
  }
  function draw() {
    var nav = document.getElementById('dnav'); nav.textContent = '';
    groups().forEach(function (x) {
      var b = el('button', 'dg'), ul = el('ul'); b.type = 'button'; ul.id = 'dm-' + x.g.id;
      b.appendChild(el('span', 'ltr', x.g.letter)); b.appendChild(el('span', 'nm2', x.g.name)); b.insertAdjacentHTML('beforeend', ARROW); b.setAttribute('aria-controls', ul.id);
      function set() { ul.hidden = !!shutG[x.g.id]; b.setAttribute('aria-expanded', String(!ul.hidden)); }
      b.onclick = function () { shutG[x.g.id] = !shutG[x.g.id]; set(); };
      x.items.forEach(function (i) {
        var li = el('li'), t = el('button', 'di', i.name); t.type = 'button'; if (i.id === here) t.setAttribute('aria-current', 'page');
        t.onclick = function () { hide(); if (i.id !== here) location.href = i.href; }; li.appendChild(t); ul.appendChild(li);
      });
      set(); nav.appendChild(b); nav.appendChild(ul);
    });
  }
  function build() {
    box = el('div'); box.id = 'drawer'; box.hidden = true;
    box.innerHTML = '<div id="dpanel" role="dialog" aria-modal="true" aria-labelledby="dtitle"><div class="dh"><h2 id="dtitle">เมนูหลัก</h2><button type="button" id="dx" aria-label="ปิดเมนู">✕</button></div><nav id="dnav" aria-label="เมนูหลัก"></nav></div>';
    document.body.appendChild(box); document.getElementById('dx').onclick = hide;
    box.addEventListener('click', function (e) { if (e.target === box) hide(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); hide(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(box.querySelectorAll('button'), function (x) { return x.offsetParent; }), a = document.activeElement;
      if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  function show() {
    if (!groups().length) return; if (!box) build(); if (!box.hidden) return; draw();
    away = Array.prototype.filter.call(document.body.children, function (x) { return x !== box && !x.inert && x.tagName !== 'SCRIPT'; }); away.forEach(function (x) { x.inert = true; });   // ของด้านหลังกดไม่ได้และโฟกัสไม่เข้า
    box.hidden = false; btn.setAttribute('aria-expanded', 'true'); (box.querySelector('[aria-current]') || document.getElementById('dx')).focus({ preventScroll: true });
  }
  function hide() {
    if (!box || box.hidden) return; box.hidden = true; away.forEach(function (x) { x.inert = false; }); away = [];
    btn.setAttribute('aria-expanded', 'false'); var to = role ? btn : document.querySelector('#gate input:not([hidden]),#gate button:not([hidden])'); if (to) to.focus({ preventScroll: true });   // สิทธิ์หลุด = โฟกัสไปหน้า PIN
  }
  window.menuRole = function (r) { role = r || null; if (!role) { hide(); if (box) document.getElementById('dnav').textContent = ''; } btn.hidden = !groups().length; };
  btn.onclick = show; window.menuRole(null);
  // แป้นพิมพ์มือถือขึ้น: ยกแผ่นรายละเอียดให้อยู่เหนือแป้น ปุ่มในแผ่นเลื่อนถึงได้
  var vv = window.visualViewport;
  if (vv) vv.addEventListener('resize', function () { var k = vv.scale > 1.05 ? 0 : Math.round(window.innerHeight - vv.height); document.documentElement.style.setProperty('--kb', (k > 120 ? k : 0) + 'px'); });
})();
