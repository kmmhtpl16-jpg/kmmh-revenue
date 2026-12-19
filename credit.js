/* ============================================================
   credit.js — ส่วนเสริมโปรแกรมตรวจรายได้ กิจมั่งมีโฮม
   1) ปุ่มเลือกเดือน/ปี ในกล่องสถานะการส่งรายงาน (ดูย้อนหลังได้)
   2) การ์ด "บิลลงบัญชี (ลูกหนี้)" หน้าหลัก — อ่านอย่างเดียว:
      โชว์เฉพาะบิลลงบัญชีของวันที่เลือก + ยอดลูกหนี้ค้างรวม
      + ปุ่มเปิดทะเบียนลูกหนี้เต็ม (ลูกหนี้ลงบัญชี.html) จัดกลุ่มลูกค้า/รับชำระ
      + ดูดอัตโนมัติจากชีต "ลงบัญชี" ในไฟล์ฟอร์มที่อัป
   โหลดต่อท้าย index.html: <script src="credit.js"></script>
   ใช้ตัวแปร global เดิม: sb, XLSX, showDayDetail
   ============================================================ */
(function(){
  "use strict";

  /* ---------- helpers ---------- */
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function num(v){ if(v==null) return 0; var n=parseFloat(String(v).replace(/[, ]/g,"")); return isNaN(n)?0:n; }
  function fmt(n){ return (Math.round(num(n)*100)/100).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function beDate(s){ if(!s) return "—"; var p=String(s).slice(0,10).split("-"); if(p.length<3) return s; return p[2]+"/"+p[1]+"/"+(parseInt(p[0],10)+543); }
  function pad2(n){ return String(n).padStart(2,"0"); }
  function todayISO(){ var d=new Date(); return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate()); }
  function normName(s){ return String(s||"").replace(/นางสาว|น\.ส\.|นาย|นาง|บริษัท|บจก\.|หจก\.|ร้าน|คุณ|จำกัด|\s|\+/g,""); }
  // Shopee ใช้ข้อมูลจากโปรแกรม Shopee (acc-billing) เป็นหลัก — ชีตลงบัญชีจึงเป็นแค่บันทึกช่วยจำ ไม่ดูดมาสร้างบิลลูกหนี้
  // 19 ธ.ค.69: TikTok Shop เป็นลูกหนี้คนละเจ้า ไม่ใช่ Shopee (เดิมคำว่า "shop" จับมาด้วย)
  function isTikTokName(s){ return /tik[\s\-_.]*tok|ติ[๊้]?ก[\s\-_.]*ต[็]?[๊้]?อ[็]?[กค]/i.test(String(s||"")); }
  function isShopeeName(s){ if(isTikTokName(s)) return false; var t=String(s||"").toLowerCase().replace(/\s/g,""); return t.indexOf("shop")>=0 || t.indexOf("ช้อป")>=0 || t.indexOf("ชอป")>=0 || t.indexOf("ช็อป")>=0; }
  var REGISTER_URL="ลูกหนี้ลงบัญชี.html";
  var OB_CACHE={};

  function sbReady(){ return (typeof sb!=="undefined" && sb); }

  /* แปลงค่าวันที่จาก cell เป็น ISO (รองรับ Date / serial Excel / string พ.ศ.-ค.ศ.) */
  function cellToISO(v){
    if(v==null||v==="") return null;
    if(v instanceof Date && !isNaN(v)){ var y=v.getFullYear(); if(y>2400)y-=543; return y+"-"+pad2(v.getMonth()+1)+"-"+pad2(v.getDate()); }
    if(typeof v==="number" && window.XLSX && XLSX.SSF){ var dc=XLSX.SSF.parse_date_code(v); if(dc){ var yy=dc.y; if(yy>2400)yy-=543; return yy+"-"+pad2(dc.m)+"-"+pad2(dc.d); } }
    var m=String(v).match(/(\d{1,4})[-\/](\d{1,2})[-\/](\d{1,4})/);
    if(m){
      var a=parseInt(m[1],10), b=parseInt(m[2],10), c=parseInt(m[3],10);
      if(a>31){ if(a>2400)a-=543; return a+"-"+pad2(b)+"-"+pad2(c); }
      var yr=c; if(yr<100) yr+= (yr>50?2400:2500);
      if(yr>2400) yr-=543;
      return yr+"-"+pad2(b)+"-"+pad2(a);
    }
    return null;
  }

  /* ============================================================
     ฟีเจอร์ 1 — ปุ่มเลือกเดือน/ปี + override loadMonthStatus
     ============================================================ */
  function injectMonthSel(){
    var card=document.getElementById("statusCard"); if(!card) return;
    if(document.getElementById("monthSel")) return;
    var h2=card.querySelector("h2"); if(!h2) return;
    var wrap=document.createElement("span");
    wrap.style.cssText="margin-left:10px;font-weight:400;font-size:13px";
    wrap.innerHTML=' <label style="color:#64748b">ดูเดือน:</label> <select id="monthSel" style="font-size:13px;padding:3px 8px;border-radius:6px;border:1px solid #cbd5e1;cursor:pointer"></select>';
    h2.appendChild(wrap);
    var sel=document.getElementById("monthSel");
    sel.addEventListener("change", function(){ window._selMonth=this.value; loadMonthStatus(); });
  }

  window.loadMonthStatus = async function(){
    injectMonthSel();
    var el=document.getElementById("monthStatus"), bd=document.getElementById("statusBadge");
    if(!el) return;
    if(!sbReady()){ el.innerHTML='<span style="color:#b91c1c">เชื่อม Supabase ไม่ได้</span>'; return; }
    var res=await Promise.all([
      sb.from("rev_audit").select("date,status,kplus_today,bank_dep_today"),
      sb.from("rev_daily").select("date,kplus_total,bank_dep_total"),
      /* v0.8.0 (30 ต.ค.69): วันที่แคชเชียร์ส่งฟอร์มแล้ว ขึ้นแถบเลย (ยังไม่บันทึกผลตรวจ = 📝 เทา) · อ่านไม่ได้ = แบบเดิม */
      sb.from("rev_cashier_form").select("date").eq("status","submitted").then(function(r){ return r; },function(){ return {data:[]}; })
    ]);
    var audit=res[0].data||[], daily=res[1].data||[], sent=(res[2]&&!res[2].error&&res[2].data)||[];
    var sMap={}; sent.forEach(function(x){ sMap[String(x.date).slice(0,10)]=1; });
    var months=[].concat(audit,daily,sent).map(function(x){return String(x.date).slice(0,7);});
    months=months.filter(function(v,i,a){return a.indexOf(v)===i;});
    var cm=todayISO().slice(0,7); if(months.indexOf(cm)<0) months.push(cm);
    months.sort();
    var month=(window._selMonth && months.indexOf(window._selMonth)>=0)? window._selMonth : months[months.length-1];
    var sel=document.getElementById("monthSel");
    if(sel){
      sel.innerHTML=months.slice().reverse().map(function(m){
        var y=parseInt(m.slice(0,4),10)+543, mm=m.slice(5,7);
        return '<option value="'+m+'"'+(m===month?" selected":"")+'>'+mm+"/"+y+"</option>";
      }).join("");
    }
    var inM=function(s){ return String(s).slice(0,7)===month; };
    var aMap={}; audit.forEach(function(x){ if(inM(x.date)) aMap[x.date]=x; });
    var dMap={}; daily.forEach(function(x){ dMap[x.date]=x; });
    var days=[].concat(audit,daily,sent).filter(function(x){return inM(x.date);}).map(function(x){return String(x.date).slice(0,10);});
    days=days.filter(function(v,i,a){return a.indexOf(v)===i;}).sort();
    var done=0, holiday=0;
    var chips=days.map(function(dt){
      var a=aMap[dt]; var dl=dMap[dt]||{}; var bg,col,ic,tip="",go="showDayDetail";
      if(a && a.status==="วันหยุด"){ bg="#dbeafe";col="#1d4ed8";ic="🏖️";holiday++; }
      else if(a){
        var full=(a.kplus_today!=null||dl.kplus_total!=null)&&(a.bank_dep_today!=null||dl.bank_dep_total!=null);
        if(full){ bg="#dcfce7";col="#15803d";ic="✓";done++; } else { bg="#fef3c7";col="#b45309";ic="⚠"; }
      }
      else if(sMap[dt] && typeof window.cfPickDay==="function"){ bg="#f1f5f9";col="#475569";ic="📝";tip="ส่งฟอร์มแล้ว รอแคชเชียร์ใส่รายละเอียด + บันทึกส่ง";go="cfPickDay"; }
      else { bg="#f1f5f9";col="#64748b";ic="⏳"; }
      return '<span title="'+tip+'" style="display:inline-block;margin:3px 5px 0 0;padding:3px 9px;border-radius:6px;font-size:12.5px;cursor:pointer;background:'+bg+';color:'+col+'" onclick="'+go+'(\''+dt+'\')">'+ic+" "+beDate(dt)+"</span>";
    }).join("");
    if(bd) bd.textContent=month.split("-")[1]+"/"+(parseInt(month.split("-")[0],10)+543)+" · ยืนยันแล้ว "+done+"/"+(days.length-holiday)+(holiday?" · วันหยุด "+holiday:"");
    el.innerHTML=days.length? chips : '<div class="muted">ยังไม่มีข้อมูลเดือนนี้</div>';
  };

  /* ============================================================
     ฟีเจอร์ 2 — การ์ดบิลลงบัญชี (อ่านอย่างเดียว) + ลิงก์ไปทะเบียนเต็ม
     ============================================================ */
  function injectCreditCard(){
    if(document.getElementById("creditcard")) return;
    var card=document.createElement("div");
    card.className="card"; card.id="creditcard";
    card.innerHTML=[
      '<h2>📒 บิลลงบัญชี (ลูกหนี้ค้างชำระ) <span class="badge info" id="creditcount">…</span></h2>',
      '<div class="rowflex" style="align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">',
        '<span class="muted" style="font-size:13px" id="cb_daylabel">📅 บิลลงบัญชีของวันที่เปิดดู</span>',
        '<a class="btn" href="'+REGISTER_URL+'" style="margin-left:auto;text-decoration:none">📒 ทะเบียนลูกหนี้ / ใบวางบิล →</a>',
      '</div>',
      '<div class="muted" style="margin-bottom:8px;font-size:12px">แสดงเฉพาะบิลลงบัญชีของ<b>วันที่กำลังเปิดดูด้านบน</b> (อ่านอย่างเดียว) · เลือกวันอื่น/จัดการ/รับชำระ ที่ทะเบียนลูกหนี้เต็ม · ดูดอัตโนมัติจากชีต “ลงบัญชี” เมื่ออัปไฟล์ฟอร์ม</div>',
      '<div id="creditmsg" class="muted" style="margin-bottom:8px"></div>',
      '<div id="cbdup"></div>',
      '<div id="creditlist" class="muted">กำลังโหลด…</div>'
    ].join("");
    var dep=document.getElementById("depcard");
    if(dep && dep.parentNode){ dep.parentNode.insertBefore(card, dep); }
    else { var out=document.getElementById("out"); (out&&out.parentNode?out.parentNode:document.body).appendChild(card); }
    // การ์ดนี้ตามวันที่เปิดดู (window._openDay/_creditDay) อัตโนมัติ — ไม่มีช่องเลือกวันแล้ว
  }

  window.loadCreditBills = async function(){
    injectCreditCard();
    var list=document.getElementById("creditlist"), cnt=document.getElementById("creditcount");
    if(!list) return;
    if(!sbReady()){ list.innerHTML='<span style="color:#b91c1c">เชื่อม Supabase ไม่ได้</span>'; return; }
    list.textContent="กำลังโหลด…";
    var viewDate=(window._creditDay||window._openDay||todayISO());
    var lbl=document.getElementById("cb_daylabel"); if(lbl) lbl.innerHTML='📅 บิลลงบัญชี/จ่ายหนี้ ของวันที่ <b>'+beDate(viewDate)+'</b>';
    try{ cbDupRender(viewDate); }catch(e){}
    // badge: ยอดลูกหนี้ค้างรวม (ปัจจุบัน)
    var allR=await sb.from("rev_credit_bills").select("total_amount,paid_amount,status").neq("status","paid");
    if(cnt){ if(allR.error){ cnt.textContent="—"; } else{ var out=(allR.data||[]); var totRemain=out.reduce(function(s,b){return s+(num(b.total_amount)-num(b.paid_amount));},0); cnt.textContent=out.length+" บิลค้าง · เหลือ "+fmt(totRemain)+" บาท"; } }
    // A) บิลลงบัญชีใหม่ของวัน (หนี้ที่เกิดวันนี้) — จ่ายแล้ว/คงเหลือ คิด "ณ วันนั้น" (เฉพาะจ่ายที่ pay_date <= วันนั้น)
    var r=await sb.from("rev_credit_bills").select("*,rev_credit_payments(pay_date,amount)").eq("bill_date",viewDate).order("bill_no",{ascending:true});
    if(r.error){ list.innerHTML='<span style="color:#b91c1c">โหลดไม่ได้: '+esc(r.error.message)+"</span>"; return; }
    var data=r.data||[];
    var htmlA="";
    if(data.length){
      var dayTot=0, dayRem=0;
      var rows=data.map(function(b){
        var tot=num(b.total_amount);
        var paidAsOf=(b.rev_credit_payments||[]).reduce(function(s,p){ return s+((String(p.pay_date).slice(0,10)<=viewDate)?num(p.amount):0); },0);
        paidAsOf=Math.round(paidAsOf*100)/100;
        var rem=Math.round((tot-paidAsOf)*100)/100;
        dayTot+=tot; dayRem+=rem;
        var stColor= rem<=0.01?"#15803d":(paidAsOf>0.01?"#b45309":"#64748b");
        var stText= rem<=0.01?"✓ ครบแล้ว":(paidAsOf>0.01?"◑ จ่ายบางส่วน":"● ยังไม่จ่าย");
        return '<tr>'+
          '<td>'+esc(b.bill_no||"—")+'</td>'+
          '<td>'+esc(b.customer)+(b.customer_code?' <span class="badge info" style="font-size:10px">'+esc(b.customer_code)+'</span>':"")+'</td>'+
          '<td style="text-align:right">'+fmt(tot)+'</td>'+
          '<td style="text-align:right;color:#15803d">'+fmt(paidAsOf)+'</td>'+
          '<td style="text-align:right;font-weight:600;color:'+(rem>0.01?"#b91c1c":"#15803d")+'">'+fmt(rem)+'</td>'+
          '<td style="text-align:center;color:'+stColor+';font-size:12px">'+stText+'</td>'+
        '</tr>';
      }).join("");
      htmlA='<div style="font-weight:700;font-size:13px;margin-bottom:4px">🧾 บิลลงบัญชีใหม่วันนี้ (หนี้ที่เกิดวันนี้)</div>'+
        '<table><thead><tr><th>เลขบิล</th><th>ลูกค้า</th><th>ยอดบิล</th><th>จ่ายแล้ว(ถึงวันนี้)</th><th>คงเหลือ</th><th>สถานะ</th></tr></thead><tbody>'+rows+
        '<tr class="tot"><td colspan="2">รวมบิลใหม่ '+data.length+' บิล</td><td style="text-align:right">'+fmt(dayTot)+'</td><td></td><td style="text-align:right;color:#b91c1c">'+fmt(dayRem)+'</td><td></td></tr>'+
        '</tbody></table>';
    }
    if(!data.length){
      list.innerHTML='<div class="muted">ไม่มีบิลลงบัญชีของวันที่ '+beDate(viewDate)+' · <a href="'+REGISTER_URL+'" style="color:#15803d">เปิดทะเบียนเต็มเพื่อดูลูกหนี้ทั้งหมด →</a></div>';
      return;
    }
    list.innerHTML=htmlA;
  };

  /* ---------- จับคู่เลขบิลจากไฟล์เครื่อง (credit.js อ่านเอง _creditPos, สำรอง DATA.pos ของ index) ---------- */
  var _lastFormDate=null;
  // อ่านไฟล์เครื่อง (รายลูกค้า แบบมี "วันที่ขาย") เป็น billCust/billTotal เอง — ไม่ต้องพึ่งจังหวะ index.html
  function parsePosCredit(wb){
    try{
      var X=window.XLSX; if(!X) return null;
      var ws=wb.Sheets[wb.SheetNames[0]]; if(!ws) return null;
      var R=X.utils.sheet_to_json(ws,{header:1,raw:true,defval:null});
      var isB=R.some(function(r){ return r && r.some(function(c){ return String(c==null?"":c).trim()==="วันที่ขาย"; }); });
      if(!isB) return null;
      var billCust={}, billTotal={}, last=null, dateISO=null, custRe=/^\d{2,4}-\d{5}$/;
      for(var i=0;i<R.length;i++){ var r=R[i]||[];
        var c0=String(r[0]==null?"":r[0]).trim(), c1=String(r[1]==null?"":r[1]).trim(), c2=String(r[2]==null?"":r[2]).trim();
        if(custRe.test(c1) && !c0){ last=c2; }
        else if(/^KM/i.test(c0)){ billTotal[c0]=(billTotal[c0]||0)+num(r[4]); billCust[c0]=last||""; if(!dateISO) dateISO=cellToISO(r[1]); }
      }
      return {billCust:billCust, billTotal:billTotal, date:dateISO};
    }catch(e){ return null; }
  }
  function _machinePos(){
    if(window._creditPos && window._creditPos.billTotal) return window._creditPos;
    if(window.DATA && window.DATA.pos && window.DATA.pos.billTotal) return window.DATA.pos;
    return null;
  }
  function matchBillNo(cust, amt){
    try{
      var P=_machinePos(); if(!P) return null;
      var bc=P.billCust, bt=P.billTotal, nn=normName(cust); if(!nn) return null;
      // 1) ชื่อใกล้กัน + ยอดตรง(±1)
      var cand=[]; for(var b in bt){ if(Math.abs(num(bt[b])-num(amt))<=1){ var bn=normName(bc[b]||""); if(bn && (nn.indexOf(bn)>=0 || bn.indexOf(nn)>=0)) cand.push(b); } }
      if(cand.length){ cand.sort(); return cand[0]; }
      // 2) ยอดตรงและมีบิลเดียวในไฟล์เครื่องที่ยอดนี้
      var only=[]; for(var b2 in bt){ if(Math.abs(num(bt[b2])-num(amt))<=1) only.push(b2); }
      if(only.length===1) return only[0];
      // 3) ชื่อลูกค้ามีบิลเดียวในไฟล์เครื่อง (ยอดต่างได้ เช่น หักมัดจำ) → ใช้บิลนั้น
      var byName=[]; for(var b3 in bt){ var bn3=normName(bc[b3]||""); if(bn3 && (nn.indexOf(bn3)>=0 || bn3.indexOf(nn)>=0)) byName.push(b3); }
      if(byName.length===1) return byName[0];
      return null;
    }catch(e){ return null; }
  }
  // เติมเลขบิลให้บิลลงบัญชี (สมาชิก) ที่ยังว่างของวันนั้น โดยจับคู่กับไฟล์เครื่องที่โหลดอยู่
  window.__creditFillBills=async function(dateISO){
    try{
      if(!sbReady() || !dateISO || !_machinePos()) return 0;
      var r=await sb.from("rev_credit_bills").select("id,customer,total_amount").eq("bill_date",dateISO).is("bill_no",null).eq("source","auto-form");
      var rows=(r.data||[]), n=0;
      for(var i=0;i<rows.length;i++){
        var bn=matchBillNo(rows[i].customer, rows[i].total_amount);
        if(bn){ /* 1 ต.ค.69 — เลขบิลนี้มีในทะเบียนแล้ว ห้ามใส่ซ้ำ (เคส มิ.ย.69: 1437/340 ถูกใส่เลข 0505 ของบิล 2239) */ var _ex=await sb.from("rev_credit_bills").select("id").eq("bill_no",bn).limit(1); if(_ex.data&&_ex.data.length) continue; }
        if(bn){ var _P=_machinePos(),_pn=(_P&&_P.billCust?String(_P.billCust[bn]||"").trim():""),_upd={bill_no:bn}; if(_pn&&_pn!==rows[i].customer)_upd.customer=_pn; var u=await sb.from("rev_credit_bills").update(_upd).eq("id",rows[i].id); if(!u.error) n++; }
      }
      if(n>0) loadCreditBills();
      return n;
    }catch(e){ return 0; }
  };

  function parseOldBills(wb){
    var X=window.XLSX; if(!X) return [];
    var sn=wb.SheetNames.filter(function(n){return String(n).replace(/\s/g,"")==="บิลเก่า";})[0];
    if(!sn) return [];
    var rows=X.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:null});
    var entries=[], method=null;
    for(var i=0;i<rows.length;i++){
      var r=rows[i]||[];
      var c0=(r[0]!=null?String(r[0]).trim():""), c1=(r[1]!=null?String(r[1]).trim():""), c4=(r[4]!=null?String(r[4]).trim():"");
      if(c0==="เงินสด"){ method="เงินสด"; continue; }
      if(c0==="โอนเข้าบัญชี"){ method="โอนกสิกร"; continue; }
      if(c0==="ลำดับ"||c0==="บิลเก่า"){ continue; }
      if(!method) continue;
      if(c1 && c1!=="ยอดรวม" && /^KM/i.test(c1) && num(r[2])>0) entries.push({bill_no:c1, amount:num(r[2]), method:method});
      if(c4 && c4!=="ยอดรวม" && num(r[5])>0) entries.push({customer:c4, amount:num(r[5]), method:method});
    }
    return entries;
  }
  async function recomputeBillCredit(id){
    var r=await sb.from("rev_credit_payments").select("amount").eq("bill_id",id);
    var b=await sb.from("rev_credit_bills").select("total_amount,opening_paid").eq("id",id).single();
    var paid=(r.data||[]).reduce(function(s,p){return s+num(p.amount);},num(b.data&&b.data.opening_paid)); /* 5 พ.ย.69 รวม opening_paid เหมือน rev_credit_bills_guard */
    var tot=num(b.data&&b.data.total_amount);
    var status= paid>=tot-0.01?"paid":(paid>0.01?"partial":"open");
    await sb.from("rev_credit_bills").update({paid_amount:Math.round(paid*100)/100, status:status}).eq("id",id);
  }
  /* ---------- ตัดหนี้เก่า: ชีต "บิลเก่า" = "ข้อเสนอ" เท่านั้น — ไม่ตัดเอง ต้องมีคนกดยืนยัน ----------
     เหตุผล: ถ้าตัดบิลโดยไม่มีเงินจริงผูกอยู่ จะเกิดสภาพ "บิลจ่ายแล้ว แต่เงินยังรอจับคู่"
     ซึ่งขัดกันเอง และทำให้เกิดการตัดซ้ำ/ตัดผิดบิลตามมา (เคส 15 ก.ค.69)                         */
  function obKey(formDate, e, i){
    return String(formDate||"")+"#"+String(e.method||"")+"#"+normName(e.customer||e.bill_no||"")+"#"+num(e.amount)+"#"+i;
  }
  /* หาบิลที่เงินก้อนนี้น่าจะปิด — คิดสดทุกครั้ง ไม่ใช้ของเก่าที่เก็บไว้ (บิลอาจถูกจ่าย/แก้ชื่อไปแล้ว) */
  var _obC={on:false,b:null,ab:null,po:null,pm:null}; async function _obBills(){ if(_obC.on&&_obC.b) return _obC.b; var r=await sb.from("rev_credit_bills").select("id,bill_no,customer,total_amount,paid_amount,bill_date").neq("status","paid").order("bill_date",{ascending:true}).order("bill_no",{ascending:true}); var d=r.data||[]; if(_obC.on) _obC.b=d; return d; } async function _obAll(){ if(_obC.on&&_obC.ab) return _obC.ab; var r=await sb.from("rev_credit_bills").select("bill_no,customer,status"); var d=r.data||[]; if(_obC.on) _obC.ab=d; return d; } async function _obPend(st){ var k=(st==="open")?"po":"pm"; if(_obC.on&&_obC[k]) return _obC[k]; var r=await sb.from("rev_pending").select("id,date,amount,source,from_name,status,matched_bill_no,matched_date").eq("status",st); var d=r.data||[]; if(_obC.on) _obC[k]=d; return d; } async function obPlan(pr){
    var r={data:(await _obBills()).map(function(b){ return {id:b.id,bill_no:b.bill_no,customer:b.customer,total_amount:b.total_amount,paid_amount:b.paid_amount,bill_date:b.bill_date}; })};
    var bills=(r.data||[]).map(function(b){ b._paid=num(b.paid_amount); return b; });
    var cand;
    if(pr.bill_no){ cand=bills.filter(function(b){ return String(b.bill_no||"").trim()===String(pr.bill_no).trim(); }); }
    else { var nn=normName(pr.customer); cand=bills.filter(function(b){ var bn=normName(b.customer); return nn && bn && (nn.indexOf(bn)>=0||bn.indexOf(nn)>=0); }); }
    var left=num(pr.amount), allocs=[];
    for(var i=0;i<cand.length && left>0.005;i++){
      var rem=Math.round((num(cand[i].total_amount)-cand[i]._paid)*100)/100;
      if(rem<=0.005) continue;
      var give=Math.round(Math.min(rem,left)*100)/100;
      allocs.push({bill_id:cand[i].id, bill_no:cand[i].bill_no, customer:cand[i].customer, bill_date:cand[i].bill_date, give:give});
      cand[i]._paid+=give; left=Math.round((left-give)*100)/100;
    }
    /* ไม่มีบิลค้าง = จ่ายครบไปแล้ว หรือไม่เคยมีบิลของลูกค้ารายนี้เลย — แยกให้ชัด */
    var allPaid=false, noBill=false;
    if(!allocs.length){
      try{
        var q2={data:await _obAll()};
        var all=(q2.data||[]);
        var hit;
        if(pr.bill_no){ hit=all.filter(function(b){ return String(b.bill_no||"").trim()===String(pr.bill_no).trim(); }); }
        else { var nn2=normName(pr.customer); hit=all.filter(function(b){ var bn=normName(b.customer); return nn2 && bn && (nn2.indexOf(bn)>=0||bn.indexOf(nn2)>=0); }); }
        if(hit.length) allPaid=true; else noBill=true;
      }catch(e){}
    }
    return {allocs:allocs, leftover:Math.round(left*100)/100, allPaid:allPaid, noBill:noBill};
  }
  /* หาเงินจริงในสเตทเมนต์ที่ตรงกับข้อเสนอนี้ (ยอด+ช่องทาง ตรง และยังไม่ถูกจับคู่) */
  async function obMoney(pr){
    if(pr.method==="เงินสด") return {kind:"cash"};
    var r={data:await _obPend("open")};
    var c=(r.data||[]).filter(function(x){ return Math.abs(num(x.amount)-num(pr.amount))<0.01 && String(x.source||"")===String(pr.method||""); });
    if(c.length>1){ var same=c.filter(function(x){ return String(x.date).slice(0,10)===String(pr.form_date).slice(0,10); }); if(same.length) c=same; }
    if(!c.length){
      var r2={data:await _obPend("matched")};
      var u=(r2.data||[]).filter(function(x){ return Math.abs(num(x.amount)-num(pr.amount))<0.01 && String(x.source||"")===String(pr.method||""); });
      if(u.length) return {kind:"used", p:u[0]};
      /* เงินอาจเข้าทาง K+/QR ซึ่งไม่เคยลง rev_pending — ต้องไปหาใน rev_daily.kplus_rows (แก้ 3ส.ค.69) */
      var kp=await obKplus(pr);
      if(kp) return kp;
      return {kind:"none"};
    }
    if(c.length>1) return {kind:"many", list:c};
    return {kind:"one", p:c[0]};
  }

  /* ---------- หาเงินที่เข้าทาง K+/QR (เก็บใน rev_daily.kplus_rows ไม่ได้อยู่ใน rev_pending) ----------
     เหตุผล: ก่อนหน้านี้ตัวหาเงินอ่านแค่ rev_pending → บิลเก่าที่ลูกค้าจ่ายผ่าน K+ ขึ้น "ไม่พบเงิน" ตลอด
     (เคส KM6907-0428 อ.เจริญก่อสร้าง 20,930 · K+ 28/07/2569 12:30 ยอด 25,785) */
  function dShift(iso,n){ var d=new Date(String(iso).slice(0,10)+"T00:00:00"); d.setDate(d.getDate()+n); return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate()); }
  async function obKplus(pr){
    try{
      var fd=String(pr.form_date||"").slice(0,10); if(!fd) return null;
      var r=await sb.from("rev_daily").select("date,kplus_rows").gte("date",dShift(fd,-3)).lte("date",dShift(fd,1));
      var want=num(pr.amount), exact=[], over=[];
      (r.data||[]).forEach(function(d){
        var rows=d.kplus_rows||[]; if(!rows.length) return;
        rows.forEach(function(x){
          var amt=num(x.amt!=null?x.amt:x.amount); if(amt<=0) return;
          var m=String(x.t||"").match(/(\d{2}:\d{2})/);
          var it={date:String(d.date).slice(0,10), amt:amt, hhmm:m?m[1]:""};
          if(Math.abs(amt-want)<0.01) exact.push(it);
          else if(amt>want+0.01) over.push(it);
        });
      });
      /* ตัดตัวที่เคยถูกบันทึกจับคู่ไปแล้วออก (กันเสนอซ้ำ) */
      var used={};
      try{
        var q=await sb.from("rev_pending").select("date,amount,source").gte("date",dShift(fd,-3)).lte("date",dShift(fd,1)).like("source","K+%");
        (q.data||[]).forEach(function(x){ used[String(x.date).slice(0,10)+"#"+num(x.amount).toFixed(2)]=1; });
      }catch(e){}
      function fresh(a){ return a.filter(function(it){ return !used[it.date+"#"+it.amt.toFixed(2)]; }); }
      exact=fresh(exact); over=fresh(over);
      if(exact.length) return {kind:"kplus", list:exact.slice(0,5)};
      /* ยอดรวมก้อนเดียว (ลูกค้าจ่ายบิลเก่า+บิลใหม่พร้อมกัน) — ให้คนเลือกเองว่าก้อนไหน */
      over.sort(function(a,b){ return a.amt-b.amt; });
      var sameDay=over.filter(function(it){ return it.date===fd; });
      if(sameDay.length) over=sameDay;
      if(over.length) return {kind:"kpluspart", list:over.slice(0,5)};
      return null;
    }catch(e){ console.warn("obKplus",e); return null; }
  }

  /* ตัดบิลเก่าด้วยเงิน K+ — ต้องมีรายการ K+ จริงเป็นหลักฐานเสมอ */
  window.__obCutKplus=async function(id, date, amt, hhmm){
    var C=OB_CACHE[id]; if(!C){ alert("ไม่พบข้อเสนอ"); return; }
    var pr=C.pr;
    var pl=await obPlan(pr);
    if(!pl.allocs.length){ alert("ตอนนี้ไม่พบบิลค้างของลูกค้ารายนี้แล้ว (อาจถูกตัดไปแล้ว) — กด \u2715 ยกเลิกรายการ ได้เลยค่ะ"); loadOldBillProposals(); return; }
    var diff=Math.round((num(amt)-num(pr.amount))*100)/100;
    var bl=pl.allocs.map(function(a){ return "\u2022 "+(a.bill_no||beDate(a.bill_date))+" ("+(a.customer||"")+") \u0e15\u0e31\u0e14 "+fmt(a.give); }).join("\n");
    var msg="\u0e15\u0e31\u0e14\u0e1a\u0e34\u0e25\u0e40\u0e01\u0e48\u0e32\u0e14\u0e49\u0e27\u0e22\u0e40\u0e07\u0e34\u0e19 K+ ?\n\n"+
      "\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32: "+(pr.customer||pr.bill_no||"")+"\n"+
      "\u0e22\u0e2d\u0e14\u0e08\u0e48\u0e32\u0e22\u0e15\u0e32\u0e21\u0e1f\u0e2d\u0e23\u0e4c\u0e21: "+fmt(pr.amount)+"\n"+
      "\u0e40\u0e07\u0e34\u0e19 K+ \u0e17\u0e35\u0e48\u0e43\u0e0a\u0e49: "+beDate(date)+" "+(hhmm||"")+" "+fmt(amt)+"\n"+
      (diff>0.005?("\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e48\u0e32\u0e07 "+fmt(diff)+" = \u0e1a\u0e34\u0e25\u0e2d\u0e37\u0e48\u0e19\u0e02\u0e2d\u0e07\u0e27\u0e31\u0e19\u0e19\u0e31\u0e49\u0e19 (\u0e44\u0e21\u0e48\u0e15\u0e31\u0e14\u0e43\u0e19\u0e04\u0e23\u0e31\u0e49\u0e07\u0e19\u0e35\u0e49)\n"):"")+
      "\n\u0e08\u0e30\u0e15\u0e31\u0e14\u0e1a\u0e34\u0e25:\n"+bl+
      (pl.leftover>0.005?("\n\n\u26a0\ufe0f \u0e40\u0e2b\u0e25\u0e37\u0e2d "+fmt(pl.leftover)+" \u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e1a\u0e34\u0e25\u0e43\u0e2b\u0e49\u0e15\u0e31\u0e14"):"");
    if(!confirm(msg)) return;
    var by=prompt("\u0e1c\u0e39\u0e49\u0e22\u0e37\u0e19\u0e22\u0e31\u0e19 (\u0e0a\u0e37\u0e48\u0e2d\u0e04\u0e38\u0e13):",""); if(by===null) return; by=(by||"").trim();
    var batch="OBK"+String(new Date().getFullYear()+543).slice(2)+pad2(new Date().getMonth()+1)+pad2(new Date().getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
    var refTxt="\u0e1a\u0e34\u0e25\u0e40\u0e01\u0e48\u0e32 \u00b7 K+ "+beDate(date)+" "+(hhmm||"")+" \u0e22\u0e2d\u0e14 "+fmt(amt)+(diff>0.005?(" (\u0e23\u0e27\u0e21\u0e1a\u0e34\u0e25\u0e2d\u0e37\u0e48\u0e19 "+fmt(diff)+")"):"");
    var payments=pl.allocs.map(function(a){
      return {bill_id:a.bill_id, pay_date:String(date).slice(0,10), amount:a.give, method:"K+",
              ref:refTxt, batch_ref:batch, confirmed_by:by||null};
    });
    var ins=await sb.from("rev_credit_payments").insert(payments);
    if(ins.error){ alert("\u0e15\u0e31\u0e14\u0e22\u0e2d\u0e14\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08: "+ins.error.message); return; }
    var ids={}; payments.forEach(function(p){ ids[p.bill_id]=1; });
    for(var k in ids){ await recomputeBillCredit(k); }
    /* บันทึกร่องรอยไว้ใน rev_pending เป็น matched เลย (K+ นับในยอดวันแล้ว ไม่นับซ้ำ) */
    try{
      await sb.from("rev_pending").insert({ date:String(date).slice(0,10), amount:num(amt), source:"K+",
        from_name:(hhmm||""), ref:"K+ \u0e08\u0e48\u0e32\u0e22\u0e2b\u0e19\u0e35\u0e49\u0e40\u0e01\u0e48\u0e32", status:"matched",
        matched_bill_no:pl.allocs.map(function(a){return a.bill_no;}).filter(Boolean).join(", ")||null,
        matched_date:todayISO(), confirmed_by:by||null, match_batch:batch,
        note:"K+ \u0e19\u0e31\u0e1a\u0e43\u0e19\u0e22\u0e2d\u0e14\u0e27\u0e31\u0e19\u0e41\u0e25\u0e49\u0e27 \u0e44\u0e21\u0e48\u0e19\u0e31\u0e1a\u0e0b\u0e49\u0e33" });
    }catch(e){ console.warn("kplus trace",e); }
    await sb.from("rev_oldbill_proposals").update({ status:"confirmed", batch_ref:batch, confirmed_by:by||null,
      confirmed_at:new Date().toISOString(), plan:pl.allocs, leftover:pl.leftover }).eq("id",id);
    alert("\u2713 \u0e15\u0e31\u0e14\u0e22\u0e2d\u0e14\u0e41\u0e25\u0e49\u0e27 "+payments.length+" \u0e1a\u0e34\u0e25 ("+fmt(payments.reduce(function(s,p){return s+p.amount;},0))+" \u0e1a\u0e32\u0e17)");
    loadOldBillProposals(); loadCreditBills();
    if(window.loadPending) loadPending();
    if(window._openDay && window.renderDay) renderDay(window._openDay,false);
  };

  /* ---------- ใช้มัดจำตัดบิล → ต้องลงรับชำระในทะเบียนลูกหนี้ด้วย (แก้ 3ส.ค.69) ----------
     เดิม: กดใช้มัดจำ → เขียนแค่ rev_deposit_uses → บิลลงบัญชียัง open เต็มจำนวน
     (เคส อุดรไทยพิพัฒน์ 964 / บิล KM6906-0588 969) */
  window.__creditCutFromDeposit=async function(billNo, amount, payDate, by, depositNo){
    try{
      if(!sbReady()||!billNo) return {skipped:true};
      var q=await sb.from("rev_credit_bills").select("id,bill_no,total_amount,paid_amount,status,bill_date").eq("bill_no",String(billNo).trim());
      var bills=(q.data||[]);
      if(!bills.length) return {skipped:true};                 /* ไม่ใช่บิลลงบัญชี = ปกติ ไม่ต้องทำอะไร */
      if(bills.length>1) return {skipped:true, dup:true};   /* เลขบิลซ้ำ อย่าเดา */
      var _b0=bills[0], _ra=null, _seenDay=false, _bd=String(_b0.bill_date||"").slice(0,10);
      /* 19ก.ย.69 — หาหลักฐานว่าเครื่อหักมัดจำออกจากบิลไปแล้ว (เลข RA ในชีตโอน) + จำว่าเจอชีตโอนของวันนั้นหรือยัง */
      try{
        if(_bd.length===10 && _bd.charAt(4)==="-"){
          var _t=new Date(_bd+"T00:00:00"), _iso=function(x){ return x.getFullYear()+"-"+pad2(x.getMonth()+1)+"-"+pad2(x.getDate()); };
          var _qa=await sb.from("rev_audit").select("date,detail").gte("date",_iso(new Date(_t.getTime()-172800000))).lte("date",_iso(new Date(_t.getTime()+172800000)));
          var _rw=(_qa.data||[]), _want=String(_b0.bill_no||"").trim().toUpperCase();
          for(var _i=0;_i<_rw.length;_i++){
            var _xf=(_rw[_i].detail&&_rw[_i].detail.xfer)||[];
            if(String(_rw[_i].date||"").slice(0,10)===_bd && _xf.length) _seenDay=true;
            for(var _j=0;_j<_xf.length && !_ra;_j++){ var _x=_xf[_j]; if(_x&&_x.ra&&String(_x.bill||"").trim().toUpperCase()===_want){ _ra=String(_x.ra); } }
          }
        }
      }catch(_e){ console.warn("raInXfer",_e); }
      if(_ra){ try{ alert("✓ หักมัดจำในทะเบียนมัดจำแล้ว — ℹ ไม่ได้ตัดยอดบิล "+_b0.bill_no+" ซ้ำ เพราะบิลนี้มีเลขมัดจำ "+_ra+" กำกับในชีตโอน = เครื่อง ACC-BILLING หักมัดจำออกจากบิลตั้งแต่ออกบิลแล้ว · ยอดในทะเบียนลูกหนี้ "+fmt(_b0.total_amount)+" คือยอดหลังหักมัดจำอยู่แล้ว รอเงินจริงเข้าค่อยจับคู่ปิดบิล"); }catch(_e2){} return {skipped:true, alreadyNet:true, bill_no:_b0.bill_no, ra:_ra}; }
      /* 21ก.ย.69 — ไม่มีหลักฐาน = ต้องถามก่อนเสมอ ห้ามเดาแล้วตัด (ชีตโอนของวันที่ออกบิลอาจเข้าระบบทีหลังกดปุ่ม) */
      var _def=_seenDay?"2":"1";
      var _ev=_seenDay
        ? "✅ ตรวจชีตโอนของวันที่ออกบิลแล้ว — ไม่พบเลขมัดจำ (RA) กำกับบิลนี้\nน่าจะเป็นข้อ 2 (เครื่อยังไม่ได้หัก)"
        : "⚠ ยังไม่ได้อัปฟอร์มของวันที่ "+beDate(_bd)+" เข้าระบบ — ระบบตรวจให้ไม่ได้\nถ้าไม่แน่ใจ ให้เปิด ACC-BILLING ดูก่อน หรือตอบ 1 ไว้ก่อน";
      var _msg="⚠ กันตัดยอดซ้ำ — บิล "+_b0.bill_no+" (วันที่บิล "+beDate(_bd)+")\n"
        +"ยอดในทะเบียนลูกหนี้ตอนนี้ = "+fmt(_b0.total_amount)+" บาท\n\n"
        +_ev+"\n\n"
        +"ในเครื่อง ACC-BILLING บิลนี้หักมัดจำออกจากยอดบิลไปแล้วหรือยัง?\n"
        +"   1 = หักแล้ว → "+fmt(_b0.total_amount)+" คือยอดที่เหลือ  ⇒ ไม่ตัดซ้ำ\n"
        +"   2 = ยังไม่หัก → "+fmt(_b0.total_amount)+" คือยอดเต็มบิล  ⇒ ตัดยอดให้ "+fmt(amount)+"\n\n"
        +"พิมพ์ 1 หรือ 2  (กด Cancel = ไม่ตัด)";
      var _ans=null; try{ _ans=prompt(_msg,_def); }catch(_e3){ _ans=null; }
      if(_ans===null) return {skipped:true, askedNoCut:true, cancelled:true, bill_no:_b0.bill_no, seenDay:_seenDay};
      if(String(_ans).trim()!=="2") return {skipped:true, askedNoCut:true, bill_no:_b0.bill_no, seenDay:_seenDay};
      var b=bills[0];
      var batch="DEP"+String(new Date().getFullYear()+543).slice(2)+pad2(new Date().getMonth()+1)+pad2(new Date().getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
      var ins=await sb.from("rev_credit_payments").insert([{ bill_id:b.id, pay_date:String(payDate||todayISO()).slice(0,10),
        amount:num(amount), method:"\u0e2b\u0e31\u0e01\u0e21\u0e31\u0e14\u0e08\u0e33",
        ref:"\u0e2b\u0e31\u0e01\u0e08\u0e32\u0e01\u0e21\u0e31\u0e14\u0e08\u0e33"+(depositNo?(" "+depositNo):""), batch_ref:batch, confirmed_by:by||null }]);
      if(ins.error) return {error:ins.error.message};
      await recomputeBillCredit(b.id);
      if(window.loadCreditBills) loadCreditBills();
      return {ok:true, bill_no:b.bill_no};
    }catch(e){ return {error:String(e&&e.message||e)}; }
  };

  window.__creditOldBills=async function(wb, formDate){
    try{
      if(!sbReady()) return;
      var entries=parseOldBills(wb); if(!entries.length) return;
      var _obcm=await canonMap();
      var rows=entries.map(function(e,i){
        return { source_key:obKey(formDate,e,i), form_date:formDate||todayISO(),
                 customer:(e.customer?canonName(_obcm,e.customer):null), bill_no:e.bill_no||null,
                 amount:num(e.amount), method:e.method, plan:[], leftover:0, status:"pending" };
      });
      /* upsert กันซ้ำ: อัปฟอร์มไฟล์เดิมซ้ำ จะไม่เกิดข้อเสนอซ้ำ */
      var ins=await sb.from("rev_oldbill_proposals").upsert(rows,{onConflict:"source_key",ignoreDuplicates:true});
      var msg=document.getElementById("creditmsg");
      if(ins.error){ if(msg) msg.innerHTML+='<div style="color:#b91c1c">บันทึกข้อเสนอตัดยอดไม่สำเร็จ: '+esc(ins.error.message)+'</div>'; return; }
      if(msg) msg.innerHTML+='<div style="color:#92400e">📋 พบจ่ายหนี้เก่าในชีต “บิลเก่า” '+entries.length+' รายการ — บันทึกเป็น<b>ข้อเสนอรอยืนยัน</b>แล้ว (ยังไม่ตัดยอด) ดูที่การ์ด “รอยืนยันตัดยอด” ด้านล่าง</div>';
      loadOldBillProposals();
      loadCreditBills();
    }catch(err){ console.warn("oldbills",err); }
  };

  /* ============================================================
     การ์ด "รอยืนยันตัดยอด (จากชีตบิลเก่า)"
     ============================================================ */
  function injectObCard(){
    if(document.getElementById("obcard")) return;
    var card=document.createElement("div");
    card.className="card"; card.id="obcard"; card.style.display="none";
    card.innerHTML=[
      '<h2>📋 จ่ายหนี้เก่าจากชีต “บิลเก่า” — รอจัดการ <span class="badge" id="obcount" style="background:#fef3c7;color:#92400e">…</span></h2>',
      '<div class="muted" style="margin-bottom:8px;font-size:12px">รายการนี้เป็น<b>ตัวเตือน</b>ว่าฟอร์มแจ้งจ่ายหนี้เก่าไว้ — <b>ระบบไม่ตัดยอดให้</b> · วิธีที่ถูก: ไปตัดที่กล่อง <b>💎 ยอดเงินรอจับคู่</b> (▾ เลือก → 🧾 จับคู่บิล KM) เมื่อเงินเข้าบัญชีจริง · จัดการเสร็จแล้ว (หรือตัดไปแล้ว/ลงซ้ำ) ให้กด <b>✕ ยกเลิกรายการ</b> เพื่อล้างออกจากรายการนี้</div>',
      '<div id="oblist" class="muted">กำลังโหลด…</div>'
    ].join("");
    var cc=document.getElementById("creditcard");
    if(cc && cc.parentNode){ cc.parentNode.insertBefore(card, cc); }
    else { var out=document.getElementById("out"); (out&&out.parentNode?out.parentNode:document.body).appendChild(card); }
  }

  window.loadOldBillProposals=async function(){
    injectObCard();
    var box=document.getElementById("oblist"), cnt=document.getElementById("obcount"), card=document.getElementById("obcard");
    if(!box||!sbReady()) return;
    var r=await sb.from("rev_oldbill_proposals").select("*").eq("status","pending").order("form_date",{ascending:true});
    if(r.error){ box.innerHTML='<span style="color:#b91c1c">โหลดไม่ได้: '+esc(r.error.message)+'</span>'; card.style.display=""; return; }
    var P=(r.data||[]);
    if(!P.length){ card.style.display="none"; return; }
    card.style.display=""; if(cnt) cnt.textContent=P.length+" รายการ";
    OB_CACHE={}; _obC.on=true; _obC.b=null; _obC.ab=null; _obC.po=null; _obC.pm=null;
    var out=[];
    for(var i=0;i<P.length;i++){
      var pr=P[i];
      var pl=await obPlan(pr), mo=await obMoney(pr);
      OB_CACHE[pr.id]={pr:pr, pl:pl, mo:mo};
      var who=esc(pr.customer||pr.bill_no||"—");
      var billTxt=pl.allocs.length? pl.allocs.map(function(a){ return esc(a.bill_no||("บิล "+beDate(a.bill_date)))+" "+fmt(a.give); }).join(" + ")
                                  : '<span style="color:#b91c1c">ไม่พบบิลค้างของลูกค้ารายนี้</span>';
      var st, ok=false;
      if(mo.kind==="cash"){ st='<span style="color:#166534">💵 เงินสด — ไม่มีในสเตทเมนต์</span>'; ok=true; }
      else if(mo.kind==="one"){ st='<span style="color:#166534">🟢 พบเงินเข้า '+beDate(mo.p.date)+' '+fmt(mo.p.amount)+' ('+esc(mo.p.source||"")+')<br><span class="muted" style="font-size:11px">'+esc(mo.p.from_name||"")+'</span></span>'; ok=true; }
      else if(mo.kind==="many"){ st='<span style="color:#92400e">🟡 พบเงินเข้ายอดตรงกัน '+mo.list.length+' รายการ — ระบบเลือกให้ไม่ได้<br><span class="muted" style="font-size:11px">จับคู่เองที่กล่อง “ยอดเงินรอจับคู่”</span></span>'; }
      else if(mo.kind==="used"){ st='<span style="color:#6d28d9">✔ เงินก้อนนี้จับคู่ไปแล้ว'+(mo.p.matched_bill_no?(' → บิล '+esc(mo.p.matched_bill_no)):'')+(mo.p.matched_date?(' ('+beDate(mo.p.matched_date)+')'):'')+'<br><span class="muted" style="font-size:11px">= จัดการแล้ว กด ✕ ยกเลิกรายการ ได้เลย</span></span>'; }
      else if(mo.kind==="kplus"||mo.kind==="kpluspart"){
        var _part=(mo.kind==="kpluspart");
        var _btns=mo.list.map(function(k){
          var _d=Math.round((num(k.amt)-num(pr.amount))*100)/100;
          return '<div style="margin-top:3px"><b>'+beDate(k.date)+' '+esc(k.hhmm||"")+' \u00b7 '+fmt(k.amt)+'</b>'+
                 (_d>0.005?(' <span class="muted" style="font-size:11px">(\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 '+fmt(_d)+' = \u0e19\u0e48\u0e32\u0e08\u0e30\u0e23\u0e27\u0e21\u0e1a\u0e34\u0e25\u0e2d\u0e37\u0e48\u0e19)</span>'):'')+
                 ' <button class="btn sec" style="padding:2px 8px;margin-left:6px;border-color:#86efac;color:#166534" onclick="__obCutKplus(\''+pr.id+'\',\''+k.date+'\','+num(k.amt)+',\''+esc(k.hhmm||"")+'\')">\u2713 \u0e15\u0e31\u0e14\u0e1a\u0e34\u0e25\u0e14\u0e49\u0e27\u0e22\u0e40\u0e07\u0e34\u0e19\u0e19\u0e35\u0e49</button></div>';
        }).join("");
        st=(_part?'<span style="color:#92400e">\ud83d\udfe1 \u0e1e\u0e1a\u0e40\u0e07\u0e34\u0e19 K+ \u0e01\u0e49\u0e2d\u0e19\u0e17\u0e35\u0e48\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 \u2014 \u0e19\u0e48\u0e32\u0e08\u0e30\u0e08\u0e48\u0e32\u0e22\u0e23\u0e27\u0e21\u0e01\u0e31\u0e1a\u0e1a\u0e34\u0e25\u0e43\u0e2b\u0e21\u0e48</span>'
                 :'<span style="color:#166534">\ud83d\udfe2 \u0e1e\u0e1a\u0e40\u0e07\u0e34\u0e19\u0e40\u0e02\u0e49\u0e32\u0e17\u0e32\u0e07 K+ \u0e22\u0e2d\u0e14\u0e15\u0e23\u0e07</span>')+_btns+
           '<div class="muted" style="font-size:11px">K+ \u0e19\u0e31\u0e1a\u0e43\u0e19\u0e22\u0e2d\u0e14\u0e02\u0e2d\u0e07\u0e27\u0e31\u0e19\u0e41\u0e25\u0e49\u0e27 \u2014 \u0e01\u0e14\u0e15\u0e31\u0e14\u0e1a\u0e34\u0e25\u0e44\u0e21\u0e48\u0e17\u0e33\u0e43\u0e2b\u0e49\u0e19\u0e31\u0e1a\u0e40\u0e07\u0e34\u0e19\u0e0b\u0e49\u0e33</div>';
      }
      else { st='<span style="color:#b91c1c">🔴 ยังไม่พบเงินเข้าในสเตทเมนต์ (รวม K+ แล้ว)<br><span class="muted" style="font-size:11px">อัปสเตทเมนต์/รายงาน K+ ของวันนั้นก่อน หรือเงินอาจเข้าบัญชีอื่น</span></span>'; }
      if(!pl.allocs.length && pl.allPaid) billTxt='<span style="color:#6d28d9">✔ บิลของลูกค้ารายนี้จ่ายครบแล้ว<br><span class="muted" style="font-size:11px">= ตัดยอดไปแล้ว กด ✕ ยกเลิกรายการ</span></span>';
      else if(!pl.allocs.length && pl.noBill) billTxt='<span style="color:#b45309">⚠ ไม่พบบิลของลูกค้ารายนี้ในทะเบียนลูกหนี้<br><span class="muted" style="font-size:11px">เช็กชื่อลูกค้า/เลขบิลในฟอร์มก่อน</span></span>';
      out.push('<tr><td>'+beDate(pr.form_date)+'</td><td><b>'+who+'</b></td><td class="num" style="font-weight:600">'+fmt(pr.amount)+'</td><td>'+esc(pr.method)+'</td>'+
        '<td>'+billTxt+((pl.allocs.length&&pl.leftover>0.005)?'<br><span style="color:#b91c1c;font-size:11px">เหลือ '+fmt(pl.leftover)+' ไม่พบบิล</span>':"")+'</td>'+
        '<td>'+st+'</td>'+
        '<td style="white-space:nowrap">'+
          '<button class="btn sec" style="padding:3px 9px;border-color:#fca5a5;color:#b91c1c" onclick="__obReject(\''+pr.id+'\')">✕ ยกเลิกรายการ</button>'+
        '</td></tr>');
    }
    /* v0.4.6 (3 ต.ค.69) — โชว์ 5 รายการแรก ที่เหลือซ่อน กดปุ่มเพื่อดูทั้งหมด */
    var OB_PER=5, _obMore=out.length-OB_PER;
    var _obRows=out.map(function(h,i){ return i<OB_PER?h:h.replace('<tr>','<tr class="ob-more" style="display:'+(window._obShowAll?'':'none')+'">'); }).join("");
    box.innerHTML='<table><thead><tr><th>วันที่รับ</th><th>ลูกค้า</th><th class="num">ยอดจ่าย</th><th>วิธี</th><th>จะตัดบิล</th><th>เงินจริง</th><th></th></tr></thead><tbody>'+_obRows+'</tbody></table>'+
      (_obMore>0?'<button type="button" id="obMoreBtn" class="btn sec" style="width:100%;margin-top:8px;padding:7px 10px" onclick="__obToggleMore()">'+(window._obShowAll?'🔼 ซ่อน เหลือ '+OB_PER+' รายการ':'▼ ดูอีก '+_obMore+' รายการ')+'</button>':''); _obC.on=false; _obC.b=null; _obC.ab=null; _obC.po=null; _obC.pm=null;
  };

  window.__obToggleMore=function(){
    window._obShowAll=!window._obShowAll;
    var rows=document.querySelectorAll("#oblist tr.ob-more"); rows.forEach(function(r){ r.style.display=window._obShowAll?"":"none"; });
    var b=document.getElementById("obMoreBtn"); if(b) b.textContent=window._obShowAll?"🔼 ซ่อน เหลือ 5 รายการ":"▼ ดูอีก "+rows.length+" รายการ";
  };

  window.__obConfirm=async function(id){
    var C=OB_CACHE[id]; if(!C){ alert("ไม่พบข้อเสนอ"); return; }
    var pr=C.pr;
    /* คิดใหม่สดๆ ตอนกดยืนยัน — กันกรณีมีคนตัดบิลไปแล้วระหว่างนี้ */
    var pl=await obPlan(pr), mo=await obMoney(pr);
    if(!pl.allocs.length){ alert("ตอนนี้ไม่พบบิลค้างของลูกค้ารายนี้แล้ว (อาจถูกตัดไปแล้ว) — กด “ไม่ใช่” ทิ้งได้ค่ะ"); loadOldBillProposals(); return; }
    if(mo.kind==="none"||mo.kind==="many"){ alert("ยังยืนยันไม่ได้ — ต้องเจอเงินเข้าจริงในสเตทเมนต์ 1 รายการที่ตรงกันก่อน"); loadOldBillProposals(); return; }
    var bl=pl.allocs.map(function(a){ return "• "+(a.bill_no||beDate(a.bill_date))+" ("+(a.customer||"")+") ตัด "+fmt(a.give); }).join("\n");
    var moTxt=(mo.kind==="cash")?"เงินสด (ไม่มีในสเตทเมนต์)":("เงินเข้า "+beDate(mo.p.date)+" "+fmt(mo.p.amount)+" · "+(mo.p.from_name||""));
    if(!confirm("ยืนยันตัดยอดจากชีตบิลเก่า?\n\nลูกค้า: "+(pr.customer||pr.bill_no||"")+"\nยอดจ่าย: "+fmt(pr.amount)+" ("+pr.method+")\nเงินจริง: "+moTxt+"\n\nจะตัดบิล:\n"+bl+(pl.leftover>0.005?("\n\n⚠️ เหลือ "+fmt(pl.leftover)+" ไม่พบบิลให้ตัด"):"")+"\n\nกดตกลง = ตัดยอดบิล + ปิดรายการเงินรอจับคู่ พร้อมกัน")) return;
    var by=prompt("ผู้ยืนยัน (ชื่อคุณ):",""); if(by===null) return; by=(by||"").trim();
    var batch="OB"+String(new Date().getFullYear()+543).slice(2)+pad2(new Date().getMonth()+1)+pad2(new Date().getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
    var payments=pl.allocs.map(function(a){
      return {bill_id:a.bill_id, pay_date:pr.form_date, amount:a.give, method:pr.method,
              ref:"จ่ายหนี้เก่า (ชีตบิลเก่า · ยืนยันโดยคน)", batch_ref:batch, confirmed_by:by||null};
    });
    var ins=await sb.from("rev_credit_payments").insert(payments);
    if(ins.error){ alert("ตัดยอดไม่สำเร็จ: "+ins.error.message); return; }
    var ids={}; payments.forEach(function(p){ ids[p.bill_id]=1; });
    for(var k in ids){ await recomputeBillCredit(k); }
    /* ปิดเงินรอจับคู่ก้อนเดียวกัน — ผูก batch เดียวกับการตัดยอด */
    var pid=null;
    if(mo.kind==="one"){
      pid=mo.p.id;
      var upd=await sb.from("rev_pending").update({
        status:"matched",
        matched_bill_no:pl.allocs.map(function(a){return a.bill_no;}).filter(Boolean).join(", ")||null,
        matched_date:todayISO(), confirmed_by:by||null, match_batch:batch
      }).eq("id",pid).eq("status","open");
      if(upd.error) console.warn("close pending",upd.error);
    }
    await sb.from("rev_oldbill_proposals").update({
      status:"confirmed", batch_ref:batch, pending_id:pid, confirmed_by:by||null,
      confirmed_at:new Date().toISOString(), plan:pl.allocs, leftover:pl.leftover
    }).eq("id",id);
    alert("ตัดยอดแล้ว "+payments.length+" บิล ("+fmt(payments.reduce(function(s,p){return s+p.amount;},0))+" บาท)"+(pid?"\n✓ ปิดรายการเงินรอจับคู่ให้ด้วยแล้ว":""));
    loadOldBillProposals(); loadCreditBills();
    if(window.loadPending) loadPending();
    if(window._openDay && window.renderDay) renderDay(window._openDay,false);
  };
  window.__obReject=async function(id){
    var C=OB_CACHE[id]; if(!C) return;
    var pr=C.pr;
    if(!confirm("ทิ้งข้อเสนอนี้?\n\n"+(pr.customer||pr.bill_no||"")+" "+fmt(pr.amount)+" ("+pr.method+")\n\nจะไม่ตัดยอดบิลใดๆ และข้อเสนอนี้จะหายจากรายการ")) return;
    var why=prompt("เหตุผล (เว้นว่างได้):","")||"";
    var by=prompt("ผู้ทิ้ง (ชื่อคุณ):","")||"";
    var u=await sb.from("rev_oldbill_proposals").update({status:"rejected", reject_reason:why.trim()||null, confirmed_by:by.trim()||null, confirmed_at:new Date().toISOString()}).eq("id",id);
    if(u.error){ alert("ทิ้งไม่สำเร็จ: "+u.error.message); return; }
    loadOldBillProposals();
  };

  /* ---------- ดูดบิลลงบัญชีอัตโนมัติจากไฟล์ฟอร์ม ---------- */
  function parseCreditSheet(wb, overrideDate){
    var X=window.XLSX; if(!X) return {date:null, entries:[]};
    var sn=wb.SheetNames.filter(function(n){return String(n).replace(/\s/g,"")==="ลงบัญชี";})[0];
    if(!sn) return {date:null, entries:[]};
    var ws=wb.Sheets[sn];
    var rows=X.utils.sheet_to_json(ws,{header:1,raw:true,defval:null});
    var dateISO=overrideDate||null;   // ปกติส่ง null มา → อ่านวันที่จาก serial ในไฟล์ผ่าน SSF (ไม่เพี้ยน timezone)
    if(!dateISO && rows[0]) dateISO=cellToISO(rows[0][5]);
    if(!dateISO){
      var ssn=wb.SheetNames.filter(function(n){return String(n).indexOf("สรุปรายรับ")>=0;})[0];
      if(ssn){ var sr=X.utils.sheet_to_json(wb.Sheets[ssn],{header:1,raw:true,defval:null}); if(sr[0]) dateISO=cellToISO(sr[0][3])||cellToISO(sr[0][1]); }
    }
    var entries=[], seq={};
    for(var i=2;i<rows.length;i++){
      var r=rows[i]||[];
      var billno=r[1], amtL=r[2], name=r[4], amtR=r[5];
      if((billno!=null && String(billno).trim()!=="" && String(billno).trim()!=="ยอดรวม") && num(amtL)>0){
        var k1=(dateISO||"")+"#B#"+String(billno).trim()+"#"+num(amtL);
        entries.push({source_key:k1, bill_no:String(billno).trim(), customer:String(billno).trim(), amount:num(amtL)});
      }
      if(name!=null && String(name).trim()!=="" && String(name).trim()!=="ยอดรวม" && num(amtR)>0){
        var nm=String(name).trim();
        if(isShopeeName(nm)) continue;   // ⛔ ข้าม SHOPEE — สร้าง/ตัดหนี้จากโปรแกรม Shopee แทน
        var base=(dateISO||"")+"#"+normName(nm)+"#"+num(amtR);
        seq[base]=(seq[base]||0)+1;
        entries.push({source_key:base+"#"+seq[base], bill_no:null, customer:nm, amount:num(amtR)});
      }
    }
    return {date:dateISO, entries:entries};
  }

  /* ── ชื่อมาตรฐาน: ถ้าเคยกด "ใช่ เจ้าเดียวกัน" ในหน้าลูกหนี้ไว้ บิลใหม่ให้ใช้ชื่อนั้นเลย (กันชื่อแตกกลุ่มซ้ำอีก) ── */
  function ckey(s){ return String(s||"").replace(/ห้างหุ้นส่วนจำกัด|ห้างหุ้นส่วนสามัญ|ห้างหุ้นส่วน|บริษัทจำกัด|บริษัท|บจก\.?|บมจ\.?|หจก\.?|หสน\.?|ร้าน|คุณ|นางสาว|น\.ส\.|นาย|นาง|จำกัด\(มหาชน\)|จำกัด/g,"").replace(/[\s\.\-–—_]/g,""); }
  async function canonMap(){ try{ var r=await sb.from("rev_name_map").select("from_key,to_name"); var m={}; (r.data||[]).forEach(function(x){ m[x.from_key]=x.to_name; }); return m; }catch(e){ return {}; } }
  function canonName(m,nm){ var t=m[ckey(nm)]; return t||nm; }

  /* ── 🔍 ด่านชื่อซ้ำรายวัน (หน้าตรวจรายได้) — บังคับเลือกก่อนยืนยันวัน ──
     ระดับ "แน่ใจ" (key ตรงกันเป๊ะหลังตัดคำนำหน้า) = บล็อกปุ่มยืนยันวัน
     ระดับ "ใกล้เคียง" = เตือนเฉย ๆ ยืนยันได้                                  */
  window.CBDUP={date:null,sure:[],near:[]};
  function lev1(a,b){
    if(a===b) return true;
    var la=a.length, lb=b.length; if(Math.abs(la-lb)>1) return false;
    var i=0,j=0,diff=0;
    while(i<la&&j<lb){
      if(a.charAt(i)===b.charAt(j)){ i++; j++; continue; }
      if(++diff>1) return false;
      if(la>lb) i++; else if(lb>la) j++; else { i++; j++; }
    }
    if(i<la||j<lb) diff++;
    return diff<=1;
  }
  function pairKey(a,b){ var x=[ckey(a),ckey(b)].sort(); return x[0]+"||"+x[1]; }
  async function notDupSet(){ try{ var n=await sb.from("rev_name_notdup").select("pair_key"); var m={}; (n.data||[]).forEach(function(r){ m[r.pair_key]=1; }); return m; }catch(e){ return {}; } }
  function cbRole(){ try{ return (typeof ROLE!=="undefined"&&ROLE)?ROLE:"cashier"; }catch(e){ return "cashier"; } }
  /* ชื่อที่ไม่ควรเอามาจับคู่: ช่องลูกค้าที่เผลอใส่เลขบิล (KM6908-1048) และ SHOPEE */
  function cbSkipName(nm){
    var t=String(nm||"").trim();
    if(!t) return true;
    if(isShopeeName(t)) return true;
    if(/^[A-Za-z]{1,5}[\d\-\/\s]{4,}$/.test(t)) return true;   /* เลขบิลล้วน */
    return false;
  }

  async function scanDayNames(date){
    var out={date:date,sure:[],near:[]};
    if(!sbReady()||!date) return out;
    var r=await sb.from("rev_credit_bills").select("customer,bill_date,total_amount,paid_amount");
    if(r.error) return out;
    var rows=r.data||[], byName={}, todaySet={};
    rows.forEach(function(b){
      var nm=String(b.customer||"").trim(); if(!nm||cbSkipName(nm)) return;
      if(!byName[nm]) byName[nm]={name:nm,key:ckey(nm),n:0,remain:0,day:0};
      byName[nm].n++; byName[nm].remain+=num(b.total_amount)-num(b.paid_amount);
      if(String(b.bill_date||"").slice(0,10)===String(date).slice(0,10)){ byName[nm].day++; todaySet[nm]=1; }
    });
    var names=Object.keys(byName).map(function(k){ return byName[k]; }).filter(function(x){ return x.key.length>=2; });
    var nd=await notDupSet(), seen={};
    Object.keys(todaySet).forEach(function(tn){
      var A=byName[tn]; if(!A||A.key.length<2) return;
      names.forEach(function(B){
        if(B.name===A.name) return;
        var lvl=null, sure=false;
        if(A.key===B.key){ lvl="แน่ใจ (ต่างแค่คำนำหน้า/วรรค)"; sure=true; }
        else if(A.key.length>=4&&B.key.length>=4&&(A.key.indexOf(B.key)>=0||B.key.indexOf(A.key)>=0)) lvl="ใกล้เคียง (ชื่อหนึ่งอยู่ในอีกชื่อ)";
        else if(A.key.length>=5&&B.key.length>=5&&lev1(A.key,B.key)) lvl="ใกล้เคียง (ต่างกัน 1 ตัวอักษร)";
        else if(A.key.length>=6&&B.key.length>=6&&A.key.slice(0,6)===B.key.slice(0,6)) lvl="ใกล้เคียง (ขึ้นต้นเหมือนกัน)";
        if(!lvl) return;
        var pk=pairKey(A.name,B.name);
        if(nd[pk]||seen[pk]) return; seen[pk]=1;
        (sure?out.sure:out.near).push({a:A,b:B,lvl:lvl,pk:pk});
      });
    });
    out.sure.sort(function(x,y){ return (y.a.remain+y.b.remain)-(x.a.remain+x.b.remain); });
    out.near.sort(function(x,y){ return (y.a.remain+y.b.remain)-(x.a.remain+x.b.remain); });
    return out;
  }
  /* index.html เรียกตอนกดยืนยันวัน — คืนเฉพาะคู่ที่ "แน่ใจ" ที่ยังไม่ได้เลือก */
  window.__cbDupBlockers=async function(date){ try{ var s=await scanDayNames(date); return s.sure; }catch(e){ return []; } };

  function cbRows(arr,kind){
    var h='<table style="width:100%;margin-top:2px"><thead><tr><th>ชื่อที่ลงบัญชีวันนี้</th><th>ชื่อที่มีอยู่แล้วในทะเบียน</th><th style="width:160px">เลือก</th></tr></thead><tbody>';
    arr.forEach(function(p,i){
      h+='<tr>'+
        '<td><b>'+esc(p.a.name)+'</b><div class="muted" style="font-size:11px">วันนี้ '+p.a.day+' บิล · รวม '+p.a.n+' บิล · ค้าง '+fmt(p.a.remain)+'</div>'+
          '<button class="btn sec" style="padding:2px 9px;margin:5px 0 0;font-size:12px" onclick="cbMerge('+"'"+kind+"'"+','+i+',0)">✓ ใช้ชื่อนี้</button></td>'+
        '<td><b>'+esc(p.b.name)+'</b><div class="muted" style="font-size:11px">'+p.b.n+' บิล · ค้าง '+fmt(p.b.remain)+'</div>'+
          '<button class="btn sec" style="padding:2px 9px;margin:5px 0 0;font-size:12px" onclick="cbMerge('+"'"+kind+"'"+','+i+',1)">✓ ใช้ชื่อนี้</button></td>'+
        '<td><span class="badge info" style="font-size:11px">'+esc(p.lvl)+'</span><br>'+
          '<button class="btn sec" style="padding:2px 9px;margin:6px 0 0;font-size:12px" onclick="cbNotDup('+"'"+kind+"'"+','+i+')">✗ คนละเจ้า</button></td></tr>';
    });
    return h+'</tbody></table>';
  }
  function cbDupHtml(){
    var D=window.CBDUP, h="";
    if(D.sure.length){
      h+='<div id="cbdupSure" style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:10px;margin-bottom:8px">'+
         '<b style="color:#b91c1c">⛔ ต้องเลือกก่อน ถึงจะกดยืนยันวันนี้ได้ — ชื่อลูกค้าวันนี้ซ้ำกับที่มีอยู่แล้ว '+D.sure.length+' คู่</b>'+
         '<div class="muted" style="margin:3px 0 4px">ถ้าเป็นเจ้าเดียวกัน → กดชื่อที่จะใช้เป็นชื่อจริง · ถ้าคนละเจ้า → กด “✗ คนละเจ้า” (ระบบจำไว้ ไม่ถามซ้ำอีก)</div>'+
         cbRows(D.sure,"sure")+'</div>';
    }
    if(D.near.length){
      h+='<div id="cbdupNear" style="background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:10px;margin-bottom:8px">'+
         '<b style="color:#b45309">⚠ ชื่อคล้ายกัน '+D.near.length+' คู่ — ไม่บังคับ ยืนยันวันได้ตามปกติ</b>'+
         '<div class="muted" style="margin:3px 0 4px">ถ้าเห็นว่าใช่เจ้าเดียวกัน กดรวมได้เลย จะได้ไม่ค้างไปเรื่อย ๆ</div>'+
         cbRows(D.near,"near")+'</div>';
    }
    return h;
  }
  window.cbDupRender=async function(date){
    var box=document.getElementById("cbdup"); if(!box) return;
    var d=date||window._creditDay||window._openDay||todayISO();
    var s=await scanDayNames(d);
    window.CBDUP=s;
    box.innerHTML=cbDupHtml();
  };
  window.cbNotDup=async function(kind,i){
    var p=(window.CBDUP[kind]||[])[i]; if(!p) return;
    var res=await sb.from("rev_name_notdup").upsert({pair_key:p.pk,name_a:p.a.name,name_b:p.b.name,updated_by:cbRole(),updated_at:new Date().toISOString()},{onConflict:"pair_key"});
    if(res.error){ alert("บันทึกไม่สำเร็จ: "+res.error.message); return; }
    cbDupRender(window.CBDUP.date);
  };
  window.cbMerge=async function(kind,i,useIdx){
    var p=(window.CBDUP[kind]||[])[i]; if(!p) return;
    var keep=(useIdx===1?p.b:p.a), drop=(useIdx===1?p.a:p.b);
    if(keep.name===drop.name) return;
    if(!confirm('รวมเป็นชื่อเดียว?\n\nเปลี่ยน "'+drop.name+'" ('+drop.n+' บิล)\nให้เป็น "'+keep.name+'"\n\nจะแก้ให้ทั้งทะเบียนบิล · ใบวางบิล · ข้อเสนอบิลเก่า · ชื่อในสเตทเมนต์ธนาคาร\nและจำไว้ให้บิลใหม่ใช้ชื่อนี้อัตโนมัติ (ยอดเงินไม่เปลี่ยน)')) return;
    var tabs=[["rev_credit_bills","บิล"],["rev_billing_notes","ใบวางบิล"],["rev_oldbill_proposals","ข้อเสนอบิลเก่า"],["rev_payer_map","ชื่อในสเตทเมนต์"]], cnt={};
    for(var t=0;t<tabs.length;t++){
      var res=await sb.from(tabs[t][0]).update({customer:keep.name}).eq("customer",drop.name).select("*");
      if(res.error){ alert("แก้ตาราง "+tabs[t][1]+" ไม่สำเร็จ: "+res.error.message); return; }
      cnt[tabs[t][1]]=(res.data||[]).length;
    }
    var mp=await sb.from("rev_name_map").upsert({from_key:ckey(drop.name),from_name:drop.name,to_name:keep.name,
      note:"รวมชื่อจากหน้าตรวจรายได้ "+new Date().toLocaleString("th-TH"),updated_by:cbRole(),updated_at:new Date().toISOString()},{onConflict:"from_key"});
    if(mp.error){ alert("บันทึกชื่อมาตรฐานไม่สำเร็จ: "+mp.error.message); return; }
    alert("รวมชื่อแล้ว → "+keep.name+"\n\nบิล "+(cnt["บิล"]||0)+" ใบ · ใบวางบิล "+(cnt["ใบวางบิล"]||0)+" · ข้อเสนอบิลเก่า "+(cnt["ข้อเสนอบิลเก่า"]||0)+" · ชื่อในสเตทเมนต์ "+(cnt["ชื่อในสเตทเมนต์"]||0));
    if(window.loadCreditBills) await window.loadCreditBills();
    cbDupRender(window.CBDUP.date);
  };


  window.__creditAutoPull=async function(file){
    try{
      if(!sbReady() || !window.XLSX) return;
      var buf=await file.arrayBuffer();
      // อ่านแบบ serial (ไม่ใช้ cellDates) เพื่อให้ cellToISO ใช้ SSF อ่านวันที่ตรงตามหน้า Excel ไม่เพี้ยน timezone
      var wb=XLSX.read(new Uint8Array(buf),{type:"array"});
      // ให้ parseCreditSheet อ่านวันที่จาก serial ในไฟล์เอง (แม่นกว่า DATA.form.date ที่แปลงผ่าน Date แล้วเพี้ยน)
      var parsed=parseCreditSheet(wb, null);
      var msg=document.getElementById("creditmsg");
      if(!parsed.entries.length){ if(msg) msg.textContent=""; return; }
      /* 1 ต.ค.69 — อ่านวันที่ในไฟล์ไม่ออก ห้ามดูด: เคยได้ source_key "#ชื่อ#ยอด" (ไม่มีวันที่) แล้วพออัปไฟล์ที่มีวันที่ซ้ำ กลายเป็นบิลซ้ำ 2 ใบ (เคส 17/09/69: 0751 · 0757 · 0785) */
      if(!parsed.date){ if(msg) msg.innerHTML='<span style="color:#b91c1c">⛔ ไม่ได้ดูดบิลลงบัญชี เพราะอ่านวันที่ในไฟล์ฟอร์มไม่ออก — ใส่วันที่ในเซลล์ D1 แล้วอัปใหม่</span>'; return; }
      /* 28 ก.ย.69 — กันดูดบิลลงบัญชี/ตัดบิลเก่าผิดวัน ใช้ด่านเดียวกับหน้าหลัก (formDateProblem ใน index.html) · DATA เป็น let ต้องอ้างชื่อตรง ไม่ใช่ window.DATA */
      if(typeof window.formDateProblem==="function"){
        var _D=function(){ try{ return (typeof DATA!=="undefined")?DATA:null; }catch(_e){ return null; } };
        for(var _w=0;_w<30 && !(_D()&&_D().form);_w++) await new Promise(function(r){ setTimeout(r,100); });
        var _fd=_D()&&_D().form, _pd=String(parsed.date||"").slice(0,10);
        var _dp=await window.formDateProblem((_fd && String(_fd.date||"").slice(0,10)===_pd)?_fd:{date:parsed.date, xfer:[]});
        if(_dp){ if(msg) msg.innerHTML='<span style="color:#b91c1c">⛔ ไม่ได้ดูดบิลลงบัญชี เพราะวันที่ไม่ถูกต้อง — '+esc(_dp.join(" · "))+'</span>'; return; }
      }
      var _cm=await canonMap();   /* source_key คงเดิม (กันดูดซ้ำ) เปลี่ยนแค่ชื่อที่เก็บ */
      /* 22 ต.ค.69 — ลูกหนี้ร้านค้าดึงจาก ACC แล้ว (credit-acc.js · rev_credit_sync_acc) → ไม่ดูดแถวที่มีแต่ชื่อร้าน (กันบิลซ้ำ/ค้างหลอก) · ดูดเฉพาะแถวที่มีเลขบิล
         และข้ามเลขบิลที่มีในทะเบียนแล้ว */
      var _have={}; try{ var _bn=parsed.entries.filter(function(e){return e.bill_no;}).map(function(e){return e.bill_no;}); if(_bn.length){ var _q=await sb.from("rev_credit_bills").select("bill_no").in("bill_no",_bn); (_q.data||[]).forEach(function(x){ _have[x.bill_no]=1; }); } }catch(_e){}
      parsed.entries=parsed.entries.filter(function(e){ return e.bill_no && !_have[e.bill_no]; });
      if(!parsed.entries.length){ if(msg) msg.textContent=""; try{ await window.__creditOldBills(wb, parsed.date); }catch(e){} return; }
      var payload=parsed.entries.map(function(e){
        return {source_key:e.source_key, bill_no:e.bill_no, customer:canonName(_cm,e.customer), bill_date:parsed.date||todayISO(),
                total_amount:e.amount, source:"auto-form", note:"ดูดจากชีตลงบัญชี"};
      });
      var r=await sb.from("rev_credit_bills").upsert(payload,{onConflict:"source_key",ignoreDuplicates:true});
      if(r.error){ if(msg){ msg.innerHTML='<span style="color:#b91c1c">ดูดบิลลงบัญชีไม่สำเร็จ: '+esc(r.error.message)+"</span>"; } return; }
      // เลื่อนวันที่การ์ดไปยังวันของฟอร์มที่เพิ่งอัป เพื่อให้เห็นบิลที่ดูดเข้ามา
      if(parsed.date){ window._creditDay=parsed.date; _lastFormDate=parsed.date; }
      var nfill=await window.__creditFillBills(parsed.date);
      if(msg) msg.innerHTML='<span style="color:#15803d">✓ ดูดบิลลงบัญชีจากฟอร์ม '+parsed.entries.length+' รายการ ('+beDate(parsed.date)+') เข้าทะเบียนแล้ว'+(nfill>0?' · จับคู่เลขบิลจากไฟล์เครื่อง '+nfill+' รายการ':(window.DATA&&window.DATA.pos?'':' · (อัปไฟล์เครื่องด้วยเพื่อจับเลขบิล)'))+' · <a href="'+REGISTER_URL+'" style="color:#15803d">เปิดทะเบียนเต็ม →</a></span>';
      loadCreditBills();
      try{ await window.__creditOldBills(wb, parsed.date); }catch(e){}
    }catch(err){ var m=document.getElementById("creditmsg"); if(m) m.innerHTML='<span style="color:#b91c1c">อ่านไฟล์ฟอร์มไม่ได้: '+esc(err.message)+"</span>"; }
  };

  function hookFormInput(){
    var fi=document.getElementById("f_form");
    if(fi && !fi.__creditHooked){
      fi.__creditHooked=true;
      fi.addEventListener("change", function(e){
        var f=e.target.files && e.target.files[0];
        if(f) setTimeout(function(){ window.__creditAutoPull(f); }, 300);
      });
    }
  }
  function hookPosInput(){
    var fp=document.getElementById("f_pos");
    if(fp && !fp.__creditPosHooked){
      fp.__creditPosHooked=true;
      fp.addEventListener("change", function(e){
        var f=e.target.files && e.target.files[0]; if(!f) return;
        setTimeout(async function(){
          try{ if(window.XLSX){ var buf=await f.arrayBuffer(); var wb=XLSX.read(new Uint8Array(buf),{type:"array"}); var pp=parsePosCredit(wb); if(pp) window._creditPos=pp; } }catch(err){ console.warn("creditPos parse",err); }
          var d=_lastFormDate||window._creditDay||(window._creditPos&&window._creditPos.date);
          if(d) window.__creditFillBills(d);
        }, 200);
      });
    }
  }

  /* ---------- init ---------- */
  function wrapShowDay(){
    if(typeof window.showDayDetail==="function" && !window.showDayDetail.__creditWrapped){
      var _orig=window.showDayDetail;
      window.showDayDetail=function(d){ if(d) window._creditDay=d; var res=_orig.apply(this,arguments); try{ if(window.loadCreditBills) loadCreditBills(); }catch(e){} return res; };
      window.showDayDetail.__creditWrapped=true;
    }
  }
  function init(){
    injectMonthSel();
    injectObCard();
    injectCreditCard();
    hookFormInput();
    hookPosInput();
    wrapShowDay();
    if(typeof loadMonthStatus==="function") loadMonthStatus();
    loadCreditBills();
    loadOldBillProposals();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
