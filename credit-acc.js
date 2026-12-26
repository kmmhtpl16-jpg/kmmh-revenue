/* credit-acc.js — ลูกหนี้ลงบัญชีเทียบ ACC (22 ต.ค.69)
   1) ตอนเปิดหน้า: เติมบิลค้างจาก ACC ที่ยังไม่อยู่ในทะเบียน (rev_credit_sync_acc · ไม่สร้างซ้ำ)
   2) การ์ด "ACC ตัดแล้ว": บิลที่ในทะเบียนยังค้าง แต่ ACC มีใบเสร็จ RC ครบแล้ว → ปุ่ม "ปิดตาม ACC" (คนกด ไม่ปิดเอง)
      26 ธ.ค.69: ปิดบิล + ผูกเงินรอจับคู่พร้อมกันในฐานข้อมูล (rev_credit_acc_close) · ไม่เจอเงิน = ไม่ปิด บอกเหตุผลบนแถว
   ฟังก์ชันฝั่งฐานข้อมูลยังไม่มี = เงียบ ไม่กวนหน้าเดิม */
(function(){
  "use strict";
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  function TH(n){ return (+n||0).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function be(s){ if(!s) return "—"; var p=String(s).slice(0,10).split("-"); return (+p[2])+"/"+(+p[1])+"/"+(+p[0]+543); }
  function role(){ try{ return (typeof ROLE!=="undefined"&&ROLE)||localStorage.getItem("rev_role"); }catch(e){ return null; } }
  var LAST=[], PLAN={}, PLAN_OK=false, MSG="";
  var _synced=false;
  window.__creditAccSync=async function(){
    if(_synced) return; _synced=true;
    var added=0;
    var fail=null;
    try{ var r=await sb.rpc("rev_credit_sync_acc",{}); if(r.error) fail=r.error; else added=+r.data||0; }catch(e){ fail=e; }
    /* เติมจาก ACC ไม่สำเร็จ = บิลลงบัญชีร้านค้าใหม่ยังไม่เข้าทะเบียน (ฟอร์มไม่ดูดแถวชื่อร้านแล้ว) → ต้องบอก ไม่เงียบ · เปิดหน้าใหม่ลองซ้ำได้ */
    var ok=false; try{ ok=await loadPaid(); }catch(e){ ok=false; }
    var old=document.getElementById("accSyncFail"); if(old) old.remove();
    if(fail||!ok){ _synced=false; var s=document.getElementById("summaryCard"); if(s)
      s.insertAdjacentHTML("beforebegin",'<div class="card" id="accSyncFail" style="border-color:#fecaca;background:#fef2f2;color:#b91c1c">⚠ '+
        (fail?'เติมบิลค้างจาก ACC ไม่สำเร็จ — บิลลงบัญชีร้านค้าใหม่อาจยังไม่อยู่ในทะเบียน':'โหลดรายการ "ACC ตัดแล้ว" ไม่สำเร็จ')+' · ลองเปิดหน้าใหม่ ถ้ายังขึ้นแจ้งห้อง Code</div>'); }
    var m=document.getElementById("accSyncMsg"); if(m&&added) m.textContent="เติมบิลค้างจาก ACC "+added+" ใบ";
    return added;
  };
  /* หน้าเดิมเรียก boot() ก่อนไฟล์นี้โหลด → รอให้เข้าระบบแล้วค่อยเติมจาก ACC และโหลดทะเบียนใหม่ถ้ามีบิลเพิ่ม */
  (function wait(n){ if(!role()||typeof sb==="undefined"||!sb){ if(n<120) setTimeout(function(){wait(n+1);},500); return; }
    (typeof ensureOwnerSession==="function"?ensureOwnerSession():Promise.resolve()).then(async function(){
      var added=await window.__creditAccSync(); if(added && typeof loadRegister==="function") loadRegister(); }); })(0);
  async function loadPaid(){
    var r; try{ r=await sb.rpc("rev_credit_acc_paid"); }catch(e){ return false; } if(!r||r.error) return false;
    LAST=r.data||[]; PLAN={}; PLAN_OK=false;
    if(LAST.length){ try{ var q=await sb.rpc("rev_credit_acc_plan"); if(q&&!q.error){ PLAN_OK=true; (q.data||[]).forEach(function(x){ PLAN[x.id]=x; }); } }catch(e){} }
    draw(); return true;
  }
  function can(x){ var p=PLAN[x.id]; return !!p && p.state!=="wait"; }
  /* บอกก่อนกดว่าจะเกิดอะไร / ทำไมยังปิดไม่ได้ */
  function note(x){
    var p=PLAN[x.id];
    if(!p) return '<span style="color:#b45309">⏳ '+(PLAN_OK?'ยังเช็กไม่ได้ ลองโหลดหน้าใหม่':'เช็กเงินรอจับคู่ไม่สำเร็จ ลองโหลดหน้าใหม่')+'</span>';
    if(p.state==="wait") return '<span style="color:#b45309">⏳ '+esc(p.reason)+'</span>';
    var cut=(+p.cut>0.009)?' · ลดยอดบิล '+TH(p.cut)+' (ใบลดหนี้/ACC แก้ยอด)':'';
    if(p.state==="link"){ var d=p.pend||{}, g=p.group||[];
      return '<span style="color:#15803d">💰 เจอเงิน '+TH(d.amount)+' เข้า '+be(d.date)+(d.from_name?' จาก '+esc(d.from_name):'')+(g.length>1?' · ปิดพร้อมกัน '+g.length+' ใบ':'')+cut+'</span>'; }
    if(p.state==="cash") return '<span style="color:#15803d">💵 เงินสด '+TH(p.money)+cut+'</span>';
    return '<span style="color:#15803d">ลงรับเงินครบแล้ว'+cut+'</span>';
  }
  function draw(){
    var card=document.getElementById("accPaidCard");
    if(!card){ var s=document.getElementById("summaryCard"); if(!s) return;
      s.insertAdjacentHTML("beforebegin",'<div class="card" id="accPaidCard" style="border-color:#bbf7d0;background:#f0fdf4"></div>'); card=document.getElementById("accPaidCard"); }
    if(!LAST.length&&!MSG){ card.style.display="none"; return; }
    if(!LAST.length){ card.style.display=""; card.innerHTML='<div id="accCloseMsg">'+MSG+'</div>'; return; }
    card.style.display="";
    var canClose=(role()==="owner"||role()==="finance"), tot=LAST.reduce(function(s,x){return s+(+x.remain||0);},0), ready=LAST.filter(can);
    card.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><b>✅ ACC ตัดแล้ว แต่ในทะเบียนยังค้าง '+LAST.length+' ใบ · '+TH(tot)+' บาท</b>'+
      (canClose&&ready.length?'<button type="button" class="btn" id="accCloseAll">ปิดตาม ACC ทั้งหมด ('+ready.length+' ใบที่พร้อม)</button>':'')+'</div>'+
      '<div class="muted" style="font-size:13px;margin:4px 0 8px">ยังนับอยู่ในยอดค้างด้านล่างจนกว่าจะกดปิด · กดปิดแล้วโปรแกรมปิดบิลและผูกเงินรอจับคู่ให้พร้อมกัน · ใบที่ยังไม่เจอเงินเข้าจะยังไม่ปิด</div>'+
      (MSG?'<div id="accCloseMsg" style="font-size:13.5px;margin:0 0 8px;padding:6px 8px;background:#fff;border:1px solid #bbf7d0;border-radius:8px">'+MSG+'</div>':'')+
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13.5px"><tr style="text-align:left;color:#64748b"><th>เลขบิล</th><th>ลูกค้า</th><th>วันที่บิล</th><th style="text-align:right">ค้างในทะเบียน</th><th>ใบเสร็จ ACC</th><th>เงิน</th><th></th></tr>'+
      LAST.map(function(x){ return '<tr style="border-top:1px solid #dcfce7"><td>'+esc(x.bill_no)+'</td><td>'+esc(x.customer)+'</td><td>'+be(x.bill_date)+'</td><td style="text-align:right">'+TH(x.remain)+'</td><td>'+esc(x.rc||"")+(x.rc_date?' <span class="muted">('+be(x.rc_date)+')</span>':'')+'</td><td>'+note(x)+'</td><td>'+(canClose&&can(x)?'<button type="button" class="btn sec" data-close="'+esc(x.id)+'" style="padding:2px 10px">ปิดตาม ACC</button>':'')+'</td></tr>'; }).join("")+
      '</table></div><div id="accSyncMsg" class="muted" style="font-size:12px;margin-top:6px"></div>';
    card.querySelectorAll("[data-close]").forEach(function(b){ b.onclick=function(){ closeIds([b.getAttribute("data-close")],b); }; });
    var all=document.getElementById("accCloseAll"); if(all) all.onclick=function(){
      if(all.dataset.sure!=="1"){ all.dataset.sure="1"; all.textContent="กดอีกครั้งเพื่อยืนยันปิด "+ready.length+" ใบ"; return; }
      closeIds(LAST.map(function(x){return x.id;}),all); };
  }
  async function closeIds(ids,btn){
    if(btn){ btn.disabled=true; btn.textContent="กำลังปิด…"; }
    try{ var r=await sb.rpc("rev_credit_acc_close",{p_ids:ids,p_by:role()}); if(r.error) throw r.error;
      var d=r.data||{}; if(!d.ok) throw new Error(d.error||"ปิดไม่สำเร็จ");
      var sk=d.skipped||[];
      MSG='<b>ปิดแล้ว '+(+d.closed||0)+' ใบ</b>'+(+d.links?' · ผูกเงินรอจับคู่ '+d.links+' ก้อน':'')+
        (sk.length?'<br>ยังไม่ปิด '+sk.length+' ใบ:<br>'+sk.map(function(x){ return '• '+esc(x.bill_no)+' — '+esc(x.reason); }).join("<br>"):'');
      await loadPaid(); if(typeof loadRegister==="function") loadRegister();
    }catch(e){ if(btn){ btn.disabled=false; btn.textContent="ปิดไม่สำเร็จ ลองใหม่"; } }
  }
})();
