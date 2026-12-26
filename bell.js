/* ============================================================
   bell.js — กระดิ่งแจ้งเตือนกลาง (ชุดโปรแกรมตรวจรายได้ กิจมั่งมีโฮม)
   ใส่ต่อท้ายทุกหน้า: <script src="bell.js?v=..."></script>
   ใช้ตัวแปร global เดิม: sb (supabase client), localStorage "rev_role"

   เตือน 4 เรื่อง:
     1) รายจ่ายจากสเตทเมนต์ที่ยังไม่ได้บันทึก   (เจ้าของ/การเงิน)
     2) เงินโอนเข้ารอจับคู่                      (ทุกคน)
     3) วันที่ยังตรวจไม่ครบ (ย้อนหลัง 30 วัน)     (ทุกคน)
     4) เงินที่ลงฟอร์มแต่ไม่เข้าบัญชี/K+ ของร้าน ยังไม่ติดธง+แนบสลิป (ทุกคน)
     7) มัดจำที่ ACC ยกเลิกการเตือน แต่ยังไม่เจอเงินคืนตรงยอด (เจ้าของ/การเงิน · 16 พ.ย.69)

   ตัวกรอง: rev_bell_ignore = รายการเงินออกที่ไม่ต้องเตือน (โอนเข้าบัญชีตัวเอง/เงินเดือนที่ลงทางอื่น)
     kind="exact"   → เทียบ exp_date|amount|ref แบบเป๊ะ (ซ่อนรายการเดียว)
     kind="keyword" → เทียบ pattern แบบ "มีคำนี้อยู่ในข้อความ" (ซ่อนทุกครั้งที่เจอ)
   ============================================================ */
(function(){
  "use strict";

  var EXP_DAYS   = 90;   /* ย้อนหลังที่ไล่หาเงินออกยังไม่ลงรายจ่าย */
  var AUDIT_DAYS = 30;   /* ย้อนหลังที่เช็ควันตรวจไม่ครบ */
  var PEND_DAYS  = 120;
  var GAP_DAYS   = 30;   /* ย้อนหลังที่ไล่หาเงินลงฟอร์มแต่ไม่เข้าบัญชี/K+ ร้าน */  /* ย้อนหลังที่นับเงินรอจับคู่ */
  var REF_DAYS   = 90;   /* ย้อนหลังที่ไล่หา "คืนเงินสดไม่มีที่มา" */  var REF_FROM   = "2026-09-01";   /* เริ่มเตือน "คืนเงินสดยังไม่มีที่มา" ตั้งแต่วันนี้เป็นต้นไป — ก่อนหน้านี้ยังไม่ได้เก็บที่มา ไม่ต้องไล่ย้อน (ต้องตรงกับ REF_FROM ใน index.html) */  function refFromISO(t){ var d=shiftISO(t,-REF_DAYS); return (REF_FROM && d<REF_FROM) ? REF_FROM : d; }  var REFRESH_MS = 5*60*1000;

  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function num(v){ if(v==null) return 0; var n=parseFloat(String(v).replace(/[, ]/g,"")); return isNaN(n)?0:n; }
  function r2(n){ return Math.round(num(n)*100)/100; }
  function TH(n){ return r2(n).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function pad2(n){ return String(n).padStart(2,"0"); }
  function beDate(s){ if(!s) return "—"; var p=String(s).slice(0,10).split("-"); if(p.length<3) return s; return p[2]+"/"+p[1]+"/"+(parseInt(p[0],10)+543); }
  function todayISO(){ return new Date(Date.now()+7*3600*1000).toISOString().slice(0,10); }
  function shiftISO(iso,n){ var p=String(iso).slice(0,10).split("-"); var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2])); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
  function role(){ try{ return localStorage.getItem("rev_role")||sessionStorage.getItem("rev_role")||null; }catch(e){ return null; } }
  /* แต่ละหน้าประกาศ sb ด้วย let/const → ไม่ขึ้นเป็น window.sb ต้องอ่านจาก global lexical scope */
  function SB(){ try{ if(typeof sb!=="undefined" && sb) return sb; }catch(e){} return window.sb||null; }
  function onPage(name){ var p=location.pathname||""; try{ p=decodeURIComponent(p); }catch(e){}
    return p.indexOf(name)>=0; }

  /* ---------- UI ---------- */
  function inject(){
    if(document.getElementById("bellBtn")) return;
    var css=document.createElement("style");
    css.textContent=[
      "#bellBtn{position:fixed;right:12px;z-index:9998;width:42px;height:42px;border-radius:50%;border:1px solid #e7e5e4;",
      "background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.14);cursor:pointer;font-size:20px;line-height:40px;text-align:center;display:none}",
      "#bellBtn:hover{background:#fafaf9}",
      "#bellDot{position:absolute;top:-5px;right:-5px;min-width:19px;height:19px;border-radius:10px;background:#dc2626;color:#fff;",
      "font-size:11px;font-weight:700;line-height:19px;padding:0 5px;display:none}",
      "#bellPanel{position:fixed;right:12px;z-index:9999;width:355px;max-width:calc(100vw - 24px);max-height:72vh;overflow:auto;",
      "background:#fff;border:1px solid #e7e5e4;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.2);display:none;font-size:13px}",
      "#bellPanel h3{margin:0;padding:11px 14px;font-size:14px;border-bottom:1px solid #f5f5f4;background:#fafaf9;border-radius:14px 14px 0 0}",
      ".bgrp{padding:11px 14px;border-bottom:1px solid #f5f5f4}",
      ".bgrp:last-child{border-bottom:0}",
      ".bgrp b{display:block;margin-bottom:3px}",
      ".bitem{color:#57534e;font-size:12px;padding:1px 0}",
      ".bbtn{margin-top:7px;display:inline-block;padding:4px 11px;border-radius:8px;border:1px solid #d6d3d1;background:#fff;cursor:pointer;font-size:12px}",
      ".bbtn:hover{background:#f5f5f4}",
      ".bok{padding:26px 14px;text-align:center;color:#15803d}"
    ].join("");
    document.head.appendChild(css);

    var top = (function(){ var rb=document.getElementById("roleBar"); return (rb && rb.style.display!=="none")?54:10; })();
    var b=document.createElement("div");
    b.id="bellBtn"; b.style.top=top+"px"; b.title="แจ้งเตือน";
    b.innerHTML='🔔<span id="bellDot">0</span>';
    b.onclick=function(){ var p=document.getElementById("bellPanel"); p.style.display=(p.style.display==="block")?"none":"block"; };
    document.body.appendChild(b);

    var p=document.createElement("div");
    p.id="bellPanel"; p.style.top=(top+48)+"px";
    p.innerHTML='<h3>🔔 แจ้งเตือน</h3><div id="bellBody" class="bgrp">กำลังตรวจ…</div>';
    document.body.appendChild(p);

    document.addEventListener("click",function(e){
      var pn=document.getElementById("bellPanel"), bt=document.getElementById("bellBtn");
      if(!pn||!bt) return;
      if(pn.style.display==="block" && !pn.contains(e.target) && !bt.contains(e.target)) pn.style.display="none";
    });
  }

  /* ---------- ไปยังจุดที่ต้องทำ ---------- */
  /* เปิดแท็บรายจ่าย + ขยายช่วงวันให้ครอบรายการค้างทั้งหมด แล้วโหลดใหม่ */
  function openExpenseTab(){
    var pn=document.getElementById("bellPanel"); if(pn) pn.style.display="none";
    try{ if(window.tab) window.tab("expense"); }catch(e){}
    /* ตั้งช่วงวันให้ครอบ 90 วันย้อนหลัง ไม่งั้นรายการเก่าไม่โผล่ (ตารางอ่านเฉพาะช่วงที่โหลด) */
    try{
      var f=document.getElementById("from"), t=document.getElementById("to");
      if(f&&t){
        var today=todayISO(), want=shiftISO(today,-EXP_DAYS);
        if(!f.value || f.value>want){ f.value=want; t.value=today; if(window.reloadAll) window.reloadAll(); }
      }
    }catch(e){}
    setTimeout(function(){ var el=document.getElementById("p_expense"); if(el&&el.scrollIntoView) el.scrollIntoView({behavior:"smooth",block:"start"}); }, 300);
  }
  window.__bellGoExp=function(){
    if(onPage("การเงินบริษัท")){ openExpenseTab(); return; }
    location.href="การเงินบริษัท.html#bell-expense";
  };
  window.__bellGoPend=function(){
    if(onPage("index")||location.pathname.replace(/\/$/,"").split("/").pop()===""||onPage("kmmh-revenue/")){
      var c=document.getElementById("pendcard");
      if(c&&c.scrollIntoView){ c.scrollIntoView({behavior:"smooth",block:"start"}); document.getElementById("bellPanel").style.display="none"; return; }
    }
    location.href="index.html#pendcard";
  };
  window.__bellGoDay=function(d){
    var p=document.getElementById("bellPanel"); if(p) p.style.display="none";
    if(window.showDayDetail){ try{ window.showDayDetail(d); var b=document.getElementById("dayDetail"); if(b&&b.scrollIntoView) b.scrollIntoView({behavior:"smooth",block:"start"}); return; }catch(e){} }
    location.href="index.html";
  };

  /* ---------- เงินที่ลงฟอร์มแต่ไม่เข้าบัญชี/K+ ของร้าน ----------
     ใช้เกณฑ์เดียวกับหน้ารายละเอียดวันในโปรแกรมตรวจรายได้เป๊ะ:
       ช่องว่าง = (K+ ในฟอร์ม − รายงาน K+) + K+หลัง15:30ที่ยังไม่ออกบิลวันนั้น − ยอดยกมาจากเมื่อวาน
     ⚠️ ห้ามลืมข้อ "ที่ยังไม่ออกบิลวันนั้น" ไม่งั้นเตือนหลอกเกือบทุกวัน  */
  function isLateT(t){ var m=String(t||"").match(/(\d{2}):(\d{2})/); return !!m && (+m[1]>15 || (+m[1]===15 && +m[2]>=30)); }
  function lateItemsOf(au, rows){
    if(au && au.lti && au.lti.length) return au.lti;
    return (rows||[]).filter(function(r){ return isLateT(r.t); }).map(function(r){ return {amt:(+r.amt||0)}; });
  }
  /* 18 พ.ย.69 (เคส 12/11 ธง 920 หลอก): จับคู่ K+ ↔ บิลในชีตโอน (knv) แบบ 1 บิล : 1 รายการ — สูตรเดียวกับ kMatch ใน index.html
     รอบแรกยอดตรงเป๊ะ รอบสองต่างไม่เกิน 1 บาท (หาคู่ให้ได้มากที่สุด รายการที่จับได้แล้วไม่หลุด — Codex r1 #2) · บิลแต่ละแถวใช้ได้ครั้งเดียว · skip(แถว)=true ใช้ไม่ได้
     เดิมจับด้วยยอดอย่างเดียว ±1 → K+ 16:45 920 ไปเจอบิล 921 ของรายการ 08:35 → ถือว่าออกบิลแล้ว → ไม่ยกไปวันถัดไป */
  function kBills(xf){ return (xf||[]).map(function(x){ return {amt:(+x.knv||0), bill:x.bill, x:x}; }).filter(function(b){ return b.amt>0; }); }
  function kMatch(claims, bills, skip){
    var off=bills.map(function(b){ return !!(skip && skip(b)); }), own=bills.map(function(){ return -1; }), res=claims.map(function(){ return -1; });
    claims.forEach(function(c, ci){ var a=+c.amt||0;
      for(var k=0;k<bills.length;k++){ if(off[k]||own[k]>=0) continue; if(Math.abs(bills[k].amt-a)<=0.005){ own[k]=ci; res[ci]=k; return; } } });
    var fixed=own.map(function(o){ return o>=0; });
    function aug(ci, vis){ var a=+claims[ci].amt||0;
      for(var k=0;k<bills.length;k++){ if(off[k]||fixed[k]||vis[k]||Math.abs(bills[k].amt-a)>1) continue; vis[k]=1;
        if(own[k]<0 || aug(own[k], vis)){ own[k]=ci; res[ci]=k; return true; } }
      return false; }
    claims.forEach(function(c, ci){ if(res[ci]<0) aug(ci, {}); });
    return res.map(function(k){ return k<0?null:bills[k]; });
  }
  function earlyItemsOf(rows){ return (rows||[]).filter(function(r){ return !isLateT(r.t); }).map(function(r){ return {amt:(+r.amt||0)}; }); }
  /* K+ หลัง 15:30 ที่ยังไม่มีบิลในวันนั้น — รายการ K+ ทั้งวัน (ก่อน 15:30 ด้วย) จองบิลของตัวเองก่อน */
  function unbilled(au, rows, xf){
    var late=lateItemsOf(au, rows), early=earlyItemsOf(rows);
    var m=kMatch(early.concat(late), kBills(xf));
    return late.filter(function(x, i){ return !m[early.length+i]; });
  }
  /* 3 ธ.ค.69 สูตรเดียวกับ normRA ใน index.html */
  function normRA(s){ var t=String(s==null?"":s).toUpperCase().replace(/\s+/g,""); if(!t) return ""; var m=/^RA[-_.]?(\d{4})[-_.]?(\d{3,5})$/.exec(t); return m?("RA"+m[1]+"-"+m[2]):String(s).trim(); }
  function sumAmt(a){ return r2(a.reduce(function(s,x){ return s+(+x.amt||0); },0)); }
  function gapDays(audits, dailies, flagged, fromISO, cutBills, deps, pendAll, formRa, depRa){
    cutBills=cutBills||{}; deps=deps||[]; pendAll=pendAll||[]; formRa=formRa||{}; /* formRa[วันที่][RA] = ยอดกสิกรของแถว RA ในชีตโอนของฟอร์มรายรับ (3 ธ.ค.69) */
    var A={}, D={};
    audits.forEach(function(a){ A[String(a.date).slice(0,10)]=a; });
    dailies.forEach(function(d){ D[String(d.date).slice(0,10)]=d; });
    var out=[]; out.parts=[];
    Object.keys(A).sort().forEach(function(dt){
      if(dt<fromISO) return;
      var a=A[dt], d=D[dt]; if(!a||!d) return;
      if(a.status==="วันหยุด") return;
      var fk=(a.fk==null||a.fk==="")?null:num(a.fk);
      var xf=a.xfer||[];
      var gapK=0;
      if(fk!=null && d.kplus_total!=null){
        var lateU=unbilled(a, d.kplus_rows, xf);
        var carry=0, seen={};
        /* ยอดยกมา (ก): บิลของวันนี้ที่เคยถูกจับคู่เป็น "K+ ตัดรอบ" ของวันก่อนหน้าไปแล้ว
           ⚠️ ต้องมีข้อนี้ ไม่งั้นวันที่บิลข้ามวันเกิน 1 วันจะถูกเตือนหลอก (เกณฑ์เดียวกับหน้ารายละเอียดวัน) */
        var pv=shiftISO(dt,-1), cutPv=[], usedRow=[], offBill={}; /* แถวโอนที่ (ก) ใช้แล้ว / บิลที่ (ก) นับแบบสูตรเดิม (Codex r4 #2) */
        xf.forEach(function(x){
          var b=x.bill, bk=String(b||"").trim(); if(!bk || seen[bk] || !((+x.knv||0)>0)) return; /* เลขบิลตัดช่องว่างทุกจุด (Codex r3) */ /* แถวที่มียอด K+ เท่านั้น (เหมือน _tkn ในหน้ารายละเอียดวัน) */
          var pdt=cutBills[bk];
          if(pdt && pdt<dt){ seen[bk]=1;
            /* 18 พ.ย.69: บิลเดียวหลายแถวโอน — นับแถวที่ตรงกับยอด K+ ที่กดจับคู่ไว้ (rev_pending.amount) ทีละรายการ · จับไม่ได้ = แถวแรก (เดิม) (Codex r2 #1)
               รายการของเมื่อวานที่กดจับคู่ไว้ → cutPv ใช้ระบุรายการ ไม่ให้ (ข) นับซ้ำ (Codex r1 #4) */
            var bt=String(b).trim(), rows=xf.filter(function(y){ return String(y.bill||"").trim()===bt && (+y.knv||0)>0; });
            var pr=pendAll.filter(function(pp){ var pd0=String(pp.date||"").slice(0,10); return /ตัดรอบ/.test(pp.source||"") && String(pp.matched_bill_no||"").trim()===bt && pd0 && pd0<dt; });
            var pa0=pr.map(function(pp){ var v=num(pp.amount); return {amt:(v>0?v:(+x.knv||0)), pv:String(pp.date||"").slice(0,10)===pv}; });
            var pm0=kMatch(pa0, kBills(rows)), got=0;
            pm0.forEach(function(r){ if(r){ carry+=r.amt; got++; usedRow.push(r.x); } });
            if(!got){ carry+=(+x.knv||0); offBill[bk]=1; }
            pa0.forEach(function(p){ if(p.pv) cutPv.push({amt:p.amt, bill:b}); });
            if(pdt===pv && !pa0.length) cutPv.push({amt:(+x.knv||0), bill:b}); }
        });
        /* ยอดยกมา (ข): รายการหลัง 15:30 ของเมื่อวานที่เมื่อวานยังไม่ออกบิล แล้ววันนี้มีบิลยอดตรงกัน */
        var pa=A[pv], pd=D[pv];
        if(pa||pd){
          /* 1 บิล : 1 รายการ · บิลที่นับใน (ก) แล้วใช้ซ้ำไม่ได้ · รายการของเมื่อวานที่ (ก) จับคู่ไว้แล้ว (กดจับคู่บิล) ห้ามนับซ้ำใน (ข) — เคส 21/10 KM6910-0846 */
          var pl=unbilled(pa, pd&&pd.kplus_rows, (pa&&pa.xfer)||[]), pc=kMatch(pl, cutPv);
          pl=pl.filter(function(x, i){ return !pc[i]; });
          var pm=kMatch(pl, kBills(xf), function(r){ return usedRow.indexOf(r.x)>=0 || !!offBill[String(r.bill||"").trim()]; });
          pl.forEach(function(it, i){ var b=pm[i]; if(b) carry+=b.amt; }); /* ยอดบิลในฟอร์ม (สูตรเดียวกับ (ก) และหน้ารายละเอียดวัน — Codex r1 #1) */
        }
        gapK=r2((fk-num(d.kplus_total))+sumAmt(lateU)-carry);
      }
      /* ⏳ รายงาน K+ ที่อัปไว้เป็นของครึ่งวัน (รายการสุดท้ายก่อนบ่าย 3) = "ยังตรวจไม่ได้" ไม่ใช่ "เงินหาย"
         เกณฑ์เดียวกับด่านตอนกดยืนยันใน index.html — แยกไปเตือนอีกหัวข้อ ไม่ปนกับธงแดง */
      var kpart=false;
      if(gapK>1){
        var lastM=-1;
        ((d&&d.kplus_rows)||[]).forEach(function(r){ var mm=String(r.t||"").match(/(\d{2}):(\d{2})/); if(mm){ var v=(+mm[1])*60+(+mm[2]); if(v>lastM) lastM=v; } });
        if(lastM>=0 && lastM<15*60){ kpart=true; out.parts.push({date:dt, amt:r2(gapK), last:("0"+Math.floor(lastM/60)).slice(-2)+":"+("0"+(lastM%60)).slice(-2)}); gapK=0; }
      }
      var fks=(a.fks==null||a.fks==="")?null:num(a.fks);
      var gapB=0;
      if(fks!=null && d.bank_dep_total!=null) gapB=r2(fks-(num(d.bank_dep_total)-num(d.bank_kplus_settle)));
      /* ยอดยกมาข้ามวันฝั่งบัญชี — ลูกค้าโอนตอนเย็น/หลังปิดฟอร์ม เงินเข้าเมื่อวาน แต่แคชเชียร์ลงฟอร์มวันนี้
         (ฝั่ง K+ มีตัวหักนี้อยู่แล้ว ฝั่งบัญชีไม่มี เลยเตือนหลอกมาตลอด — 2 ก.ย.69)
         กันหักมั่ว 2 ชั้น: (ก) ต้องมีเงินเข้า "ยอดตรงกันเป๊ะ" ในสเตทเมนต์เมื่อวาน 1 รายการ (ไม่ใช่ K+ settle)
                          (ข) เมื่อวานต้องมีเงินเข้าเกินฟอร์มอย่างน้อยเท่ายอดนั้น = ยังไม่ถูกนับไปในวันเมื่อวาน */
      /* หักรายการข้ามวัน (สูตรเดียวกับ kskDepAdj ใน index.html):
         ฟอร์ม −มัดจำที่เข้าบัญชีวันก่อนแล้วมาออกบิลวันนี้ · สเตทเมนต์ −เงินเข้าวันนี้ของบิลเก่า/มัดจำที่การเงินจับคู่แล้ว */
      var _uOn=!!(fks!=null && d.bank_dep_total!=null && window.RevCut && window.RevCut.ksksplit), _split=null; /* v0.9.10 คิดทุกวัน — เงินที่ฟอร์มไม่ลงอาจเคยกลบเงินที่หาย */
      var _gRaw=gapB; /* v0.9.10 ยอดดิบ — จับคู่รายแถวไม่ได้ = กลับสูตรเดิมทั้งหมด (Codex s2 #2) */
      if(gapB>1 || _uOn){
        var _ks={}, _allB={}, _nb=0, _preBy={}, _raBy={}, _othL=[];
        xf.forEach(function(x){ var b=String(x.bill||"").trim(); if(!b) return; _allB[b]=1; _nb++; if((+x.ksk||0)>0) _ks[b]=(_ks[b]||0)+(+x.ksk||0); });
        var _pre=0;
        deps.forEach(function(dp){
          if(dp.status==="cancelled") return; var rd=String(dp.received_date||"").slice(0,10); if(!rd||rd>=dt) return;
          var b=String(dp.matched_bill_no||"").trim(); if(!b||!_ks[b]) return;
          var used=(dp.used_amount!=null&&num(dp.used_amount)>0)?num(dp.used_amount):num(dp.amount);
          _pre+=Math.min(used,_ks[b]); _preBy[b]=(_preBy[b]||0)+Math.min(used,_ks[b]);
        });
        /* v0.5.6 (10 ต.ค.69) สูตรเดียวกับ kskDepAdj: มัดจำ RA ในชีตโอนที่เงินไม่ได้เข้าวันนี้
           (ก) เงินเข้าสเตทเมนต์วันถัดไป แล้วจับคู่ "มัดจำ RA..." · (ข) ส่วนเกินจากยอดโอนบิลที่มีใบลดหนี้ (ไม่ใช่เงินก้อนใหม่) */
        (function(){ var _lat=pendAll.filter(function(pp){ return pp.status==="matched" && String(pp.date||"").slice(0,10)>dt && /สเตทเมนต์|โอนเข้าตรง/.test(String(pp.ref||"")) && !/บัญชีอื่น/.test(String(pp.ref||"")) && /^มัดจำ RA/.test(String(pp.matched_bill_no||"")); }).slice();
          var _cn=(a.cns||[]), _cu={};
          xf.forEach(function(x){ if(!x||!x.ra||!((+x.ksk||0)>0)) return; var ra=String(x.ra).trim(), k=r2(x.ksk);
            var li=_lat.findIndex(function(pp){ return String(pp.matched_bill_no).trim()==="มัดจำ "+ra && Math.abs(num(pp.amount)-k)<=1; });
            if(li>=0){ _lat.splice(li,1); _pre+=k; _raBy[ra]=(_raBy[ra]||0)+k; return; }
            var ci=_cn.findIndex(function(c,i){ if(_cu[i]||!c||num(c.cash)>0.5||Math.abs(num(c.amt)-k)>1) return false; var pd=0; xf.forEach(function(y){ if(String(y.bill||"").trim()===String(c.bill||"").trim()&&!y.ra) pd+=num(y.ksk)+num(y.knv); }); return num(c.bill_amt)>0 && pd>=num(c.bill_amt)-1; });
            if(ci>=0){ _cu[ci]=1; _pre+=k; _raBy[ra]=(_raBy[ra]||0)+k; } }); })();
        var _oth=0;
        if(_nb){
          pendAll.forEach(function(pp){
            if(String(pp.date||"").slice(0,10)!==dt) return;
            if(pp.status!=="matched") return;
            if(!/สเตทเมนต์|โอนเข้าตรง/.test(String(pp.ref||""))) return;
            var mb=String(pp.matched_bill_no||"").trim(); if(!mb) return;
            if(/^มัดจำ RA/.test(mb)){ if(/บัญชีอื่น/.test(String(pp.ref||""))) return; var _ra=mb.replace(/^มัดจำ\s*/,"").trim(); var _dp=deps.find(function(z){ return String(z.deposit_no||"").trim()===_ra && z.status!=="cancelled"; });
              if(_dp && String(_dp.received_date||"").slice(0,10)<dt){ _oth+=num(pp.amount); _othL.push(num(pp.amount)); } return; } /* v0.5.6 มัดจำลงฟอร์มวันก่อน เงินเข้าวันนี้ */
            if(/มัดจำ/.test(mb)) return;
            for(var b1 in _allB){ if(mb.indexOf(b1)>=0) return; }
            _oth+=num(pp.amount); _othL.push(num(pp.amount));
          });
          var _brs=((d&&d.bank_rows)||[]).filter(function(r){ return ((+r.dep||0)>0 && !r.kp); });
          if(_brs.length){
            deps.forEach(function(dp){
              if(dp.status==="cancelled") return;
              if(String(dp.received_date||"").slice(0,10)!==dt) return;
              if(((depRa||{})[dt]||{})[normRA(dp.deposit_no)]) return; /* 26 ธ.ค.69 RA จากคืนเงินที่เก็บเป็นมัดจำ = เงินอยู่ในยอดโอนของบิลแล้ว (สูตรเดียวกับ _raDp ใน index.html) */
              var a2=r2(num(dp.amount)); if(a2<=1) return;
              if(!_brs.some(function(r){ return Math.abs((+r.dep||0)-a2)<=1; })) return;
              /* 3 ธ.ค.69 (เคส 28/11 RA6911-0004 40,000): ฟอร์มลงแถว RA ยอดเดียวกันวันนั้น = เงินของวันนี้ ไม่หักออก — สูตรเดียวกับ _fRa ใน kskDepAdj (index.html 6 พ.ย.69) */
              var _fk=(formRa[dt]||{})[normRA(dp.deposit_no)]; if(_fk && Math.abs(_fk-a2)<=1) return;
              var mb2=String(dp.matched_bill_no||"").trim(), own=false;
              for(var b2 in _allB){ if(mb2&&mb2.indexOf(b2)>=0){ own=true; break; } }
              var _oa=own ? Math.max(0, r2(a2-num(dp.used_amount))) : a2; _oth += _oa; _othL.push(_oa);
            });
          }
          gapB=r2(gapB-_pre+_oth);
        } else { gapB=r2(gapB-_pre); }
        if(_uOn){ _split=window.RevCut.ksksplit(d.bank_rows, xf, {fks:fks, pre:_preBy, ra:_raBy, oth:_othL}); if(_split.ok) gapB=_split.missSum; } /* v0.9.10 จับคู่รายแถว (สูตรเดียวกับหน้ารายละเอียดวัน · วันที่ไม่มีเลขบิลก็ทำ · Codex s4 #1) */
        if(_uOn && !(_split && _split.ok) && !(_gRaw>1)) gapB=_gRaw; /* สูตรเดิมไม่เข้าบล็อกนี้เมื่อยอดดิบไม่เกิน */
        if(gapB<=1) gapB=0;
      }
      if(gapB>1 && !(_split && _split.ok)){ /* v0.9.10 จับคู่รายแถวได้ = ไม่ใช้กฎยอดรวมข้ามวัน (เงินก่อนวันเปิดบิลไปผ่าน pastAdj แทน · Codex s1 #2) */
        var pvb=shiftISO(dt,-1), pab=A[pvb], pdb=D[pvb];
        if(pab && pdb && pab.status!=="วันหยุด" && pdb.bank_dep_total!=null){
          var pfks=(pab.fks==null||pab.fks==="")?null:num(pab.fks);
          var psur=(pfks==null)?0:r2((num(pdb.bank_dep_total)-num(pdb.bank_kplus_settle))-pfks);
          if(psur>1){
            var brs=pdb.bank_rows||[];
            for(var bi=0;bi<brs.length;bi++){
              var br=brs[bi]; if(!br||br.kp) continue;
              var bdp=+br.dep||0;
              if(bdp>1 && Math.abs(bdp-gapB)<=1 && bdp<=r2(psur+1)){ gapB=0; break; }
            }
          }
        }
      }
      var gap=r2((gapK>1?gapK:0)+(gapB>1?gapB:0));
      if(gap<=1) return;
      var left=r2(gap-(flagged[dt]||0));
      if(left<=1) return;
      if(a.ov && /^owner/.test(String(a.ov.by||""))) return; /* 9 พ.ย.69 คุณหลิงสั่ง: เจ้าของใส่เหตุผลข้ามเอง = ไม่ขึ้นกระดิ่ง (แคชเชียร์ข้ามยังเตือน) — เคส 4/11 เจียง มัดจำ RA6911-0001 */
      out.push({date:dt, left:left, k:(gapK>1?gapK:0), b:(gapB>1?gapB:0), ov:!!a.ov});
    });
    return out;
  }

  /* v0.9.9 (28 ต.ค.69 คุณหลิงสั่ง): ฝั่งบัญชี หักบิลที่เงินโอนเข้ามาก่อนวันเปิดบิล (ย้อน 7 วัน) — กติกาเดียวกับหน้ารายละเอียดวัน/การ์ดตัดบิล (RevCut.pastAdj ใน cutbill.js)
     ข้ามบิลที่มีมัดจำผูก (สูตรเดิมหักแล้ว) · โหลด cutbill.js/ข้อมูลย้อนหลังไม่ได้ = ไม่หัก (เตือนตามเดิม) · เคส 27/10 KM6910-1115 9,325 เข้า 26/10 */
  var _rcP=null;
  function needRevCut(){ if(window.RevCut && window.RevCut.pastAdj) return Promise.resolve(true); if(_rcP) return _rcP;
    _rcP=new Promise(function(res){ try{ var s=document.createElement("script"); s.src="cutbill.js?v=20261028c";
      s.onload=function(){ res(!!(window.RevCut && window.RevCut.pastAdj)); }; s.onerror=function(){ _rcP=null; res(false); }; document.head.appendChild(s); }catch(e){ _rcP=null; res(false); } });
    return _rcP; }
  async function pastGapAdj(gaps, audits, dailies, deps, flagged){
    if(!gaps.some(function(g){ return g.b>1; }) || !(await needRevCut())) return gaps;
    var A={}, D={}, dp={}, out=gaps.slice(); out.parts=gaps.parts;
    audits.forEach(function(a){ A[String(a.date).slice(0,10)]=a; }); dailies.forEach(function(d){ D[String(d.date).slice(0,10)]=d; });
    (deps||[]).forEach(function(d){ if(d.status!=="cancelled" && d.matched_bill_no) dp[String(d.matched_bill_no).trim()]=1; });
    for(var i=out.length-1; i>=0; i--){ var g=out[i]; if(!(g.b>1)) continue; var a=A[g.date], d=D[g.date]; if(!a||!d) continue;
      var pa=await window.RevCut.pastAdj(g.date, a.xfer||[], d.bank_rows||null, dp); if(!(pa.amt>0.5)) continue;
      var nb=r2(g.b-pa.amt); nb=(nb>1)?nb:0; var k=(g.k>1)?g.k:0, left=r2(k+nb-(flagged[g.date]||0));
      if(k+nb<=1 || left<=1) out.splice(i,1); else out[i]=Object.assign({}, g, {b:nb, left:left, past:pa.rows}); }
    return out;
  }

  /* ---------- ตรวจข้อมูล ---------- */
  async function collect(){
    var R=role();
    var sees = { exp:(R==="owner"||R==="finance"), pend:true, audit:true };
    var today=todayISO();
    var out=[];

    var fromExp=shiftISO(today,-EXP_DAYS), fromAud=shiftISO(today,-AUDIT_DAYS), fromPend=shiftISO(today,-PEND_DAYS);
    var fromAll = fromExp<fromPend?fromExp:fromPend;

    var S=SB();
    var q=await Promise.all([
      S.from("rev_daily").select("date,bank_rows,kplus_total,bank_dep_total").gte("date",fromAll).lte("date",today),
      sees.exp ? S.from("rev_expenses").select("exp_date,amount,ref,source").gte("exp_date",fromExp).in("source",["statement","settlement"]) : Promise.resolve({data:[]}),
      S.from("rev_pending").select("date,amount,source,from_name,status").eq("status","open").gte("date",fromPend),
      S.from("rev_audit").select("date,status,kplus_today,bank_dep_today").gte("date",fromAud).lte("date",today),
      sees.exp ? S.from("rev_bell_ignore").select("kind,exp_date,amount,ref,pattern") : Promise.resolve({data:[]}),
      /* เฉพาะช่องเล็กๆ ที่ต้องใช้ ไม่ดึง detail ทั้งก้อน (กัน egress บาน) */
      S.from("rev_audit").select("date,status,fk:detail->>form_knv,fks:detail->>form_ksk,xfer:detail->xfer,cns:detail->cns,lti:detail->kplus_late_items,ov:detail->gap_override").gte("date",shiftISO(today,-(GAP_DAYS+1))).lte("date",today),
      S.from("rev_daily").select("date,kplus_total,kplus_rows,bank_dep_total,bank_kplus_settle,bank_rows").gte("date",shiftISO(today,-(GAP_DAYS+1))).lte("date",today),
      S.from("rev_pending").select("date,amount,source,ref,status,matched_bill_no").gte("date",shiftISO(today,-(GAP_DAYS+31))),
      S.from("rev_deposits").select("deposit_no,customer,status,amount,used_amount,received_date,matched_bill_no").gte("received_date",shiftISO(today,-(GAP_DAYS+61))),      /* คืนเงินสดที่ยังไม่มีที่มา — ดึงเฉพาะวันที่มีคืนเงินจริง (กัน egress บาน) */      S.from("rev_audit").select("date,status,machine_net,form_main,form_upk,form_refund,cn_total,ex:detail->ex,cns:detail->cns").gt("form_refund",0).gte("date",refFromISO(today)).lte("date",today), S.from("rev_pending").select("date,amount,status,matched_bill_no,cn_no").eq("status","matched").ilike("matched_bill_no","%คืนเงิน%").gte("date",refFromISO(today)).lte("date",today), /* v0.5.7: กล่องคืนเงิน (แคชเชียร์ลงต่อ CN) ก็เป็นที่มาของคืนเงินสด — ฟอร์มใหม่ไม่มีชีตใบลดหนี้ */ S.from("rev_cash_refund").select("date,amount,pay",{count:"exact"}).gte("date",refFromISO(today)).lte("date",today).neq("pay","deposit") /* 16 พ.ย.69: เก็บเป็นมัดจำ ไม่ใช่เงินคืน */,
      /* 3 ธ.ค.69 แถว RA ในชีตโอนของฟอร์มรายรับ (index อ่านแบบเดียวกันใน kskDepAdj) · อ่านไม่ได้ = สูตรเดิม */
      S.from("rev_cashier_form").select("date,xf:entries->xfer").gte("date",shiftISO(today,-(GAP_DAYS+1))).lte("date",today).then(function(r){ return r; },function(e){ return {error:e||true}; }), /* Codex r1 #3: เครือข่ายล้ม = สูตรเดิม ไม่ทำให้กระดิ่งทั้งหมดหยุด */
      /* 26 ธ.ค.69 คืนเงินที่เก็บเป็นมัดจำ (หักจากยอดฟอร์ม · เงินอยู่ในยอดโอนของบิลแล้ว) */
      S.from("rev_cash_refund").select("date,amount,ra_no").eq("pay","deposit").gte("date",refFromISO(today)).lte("date",today).then(function(r){ return r; },function(e){ return {error:e||true}; })
    ]);
    var dailies=(q[0]&&q[0].data)||[], exps=(q[1]&&q[1].data)||[], pends=(q[2]&&q[2].data)||[], audits=(q[3]&&q[3].data)||[], igns=(q[4]&&q[4].data)||[];
    var gAud=(q[5]&&q[5].data)||[], gDay=(q[6]&&q[6].data)||[], gPend=(q[7]&&q[7].data)||[], gDep=(q[8]&&q[8].data)||[];    var gRef=(q[9]&&q[9].data)||[]; var gRefP=(q[10]&&q[10].data)||[]; var gRefBox=(q[11]&&q[11].data)||[]; var gRefBoxOk=!!(q[11] && !q[11].error && Array.isArray(q[11].data) && q[11].count!=null && q[11].count<=q[11].data.length); /* Codex r1 #4 · r2: ได้แถวไม่ครบ = ใช้ค่าที่เก็บแบบเดิม (เหมือน cnBoxCash) */ if(!gRefBoxOk) gRefBox=[]; /* r3: แถวบางส่วนห้ามใช้ตัดสินเลย (หน้ารายละเอียดถือเป็น err) */
    var dRa={}, dSum={}; if(q[13] && !q[13].error && Array.isArray(q[13].data)) q[13].data.forEach(function(x){ var dk=String(x.date).slice(0,10); dSum[dk]=r2((dSum[dk]||0)+num(x.amount)); if(x.ra_no) (dRa[dk]=dRa[dk]||{})[normRA(x.ra_no)]=1; });
    var fRa={}; if(q[12] && !q[12].error && Array.isArray(q[12].data)) q[12].data.forEach(function(f){ var dk=String(f.date).slice(0,10), m={};
      (Array.isArray(f.xf)?f.xf:[]).forEach(function(r){ var b=String((r&&r.bill)||"").trim(); if(!/^RA/i.test(b)) return;
        var k=parseFloat(String(r.ks==null?"":r.ks).replace(/,/g,"")); if(k>0){ var nr=normRA(b); m[nr]=(m[nr]||0)+k; } });
      fRa[dk]=m; });

    /* 1) เงินออกจากสเตทเมนต์ที่ยังไม่ได้ลงรายจ่าย — คีย์เดียวกับหน้าการเงินบริษัท */
    if(sees.exp){
      var recorded={};
      exps.forEach(function(x){ recorded[String(x.exp_date).slice(0,10)+"|"+r2(x.amount)+"|"+(x.ref||"")]=1; });
      /* ตัวกรอง "ไม่ต้องเตือน" — ตั้งจากหน้าการเงินบริษัท (ปุ่ม 🙈) */
      var igExact={}, igKey=[];
      igns.forEach(function(g){
        if(g.kind==="keyword"){ var pt=String(g.pattern||"").trim().toLowerCase(); if(pt) igKey.push(pt); }
        else igExact[String(g.exp_date).slice(0,10)+"|"+r2(g.amount)+"|"+(g.ref||"")]=1;
      });
      function isIgnored(date,amt,ref){
        if(igExact[String(date).slice(0,10)+"|"+amt+"|"+ref]) return true;
        var t=String(ref||"").toLowerCase();
        for(var i=0;i<igKey.length;i++){ if(t.indexOf(igKey[i])>=0) return true; }
        return false;
      }
      var wd=[], hid=0;
      dailies.forEach(function(d){
        if(String(d.date)<fromExp) return;
        (d.bank_rows||[]).forEach(function(r){
          var amt=r2(r.wd); if(amt<=0) return;
          var ref=String(r.detail||"");
          if(recorded[String(d.date).slice(0,10)+"|"+amt+"|"+ref]) return;
          if(isIgnored(d.date,amt,ref)){ hid++; return; }
          wd.push({date:d.date, amt:amt, ref:ref});
        });
      });
      if(wd.length){
        wd.sort(function(a,b){ return a.date<b.date?1:-1; });
        var cut=shiftISO(today,-7);
        var fresh=wd.filter(function(x){ return String(x.date)>=cut; });
        var oldn=wd.length-fresh.length;
        out.push({ key:"exp", icon:"💸",
          title:"มีรายจ่ายต้องบันทึก "+wd.length+" รายการ",
          sub:"ใหม่ 7 วันล่าสุด "+fresh.length+" รายการ"+(oldn?(" · ค้างเก่า "+oldn+" รายการ"):"")+
              " · รวม "+TH(wd.reduce(function(s,x){return s+x.amt;},0))+" บาท"+
              (hid?(" · ตั้งไม่เตือนไว้ "+hid+" รายการ"):""),
          items:wd.slice(0,5).map(function(x){ return beDate(x.date)+" · "+TH(x.amt)+" · "+(x.ref||"—"); }),
          more:Math.max(0,wd.length-5), btn:"ไปลงรายจ่าย", act:"__bellGoExp()" });
      }
    }

    /* 2) เงินโอนเข้ารอจับคู่ */
    if(sees.pend && pends.length){
      pends.sort(function(a,b){ return a.date<b.date?1:-1; });
      out.push({ key:"pend", icon:"💎",
        title:"เงินรอจับคู่ "+pends.length+" รายการ",
        sub:"รวม "+TH(pends.reduce(function(s,x){return s+num(x.amount);},0))+" บาท · ยังไม่รู้ว่าตรงบิลไหน",
        items:pends.slice(0,5).map(function(x){ return beDate(x.date)+" · "+TH(x.amount)+" · "+(x.from_name||x.source||"—"); }),
        more:Math.max(0,pends.length-5), btn:"ไปจับคู่", act:"__bellGoPend()" });
    }

    /* 3) วันที่ยังตรวจไม่ครบ (ใช้เกณฑ์เดียวกับป้าย "⏳ รออัป" ในหน้าตรวจรายได้) */
    if(sees.audit){
      var dMap={}; dailies.forEach(function(d){ dMap[String(d.date).slice(0,10)]=d; });
      var bad=[];
      audits.forEach(function(a){
        if(a.status==="วันหยุด") return;
        var d=dMap[String(a.date).slice(0,10)]||{};
        var need=[];
        if(a.kplus_today==null && d.kplus_total==null) need.push("K+");
        if(a.bank_dep_today==null && d.bank_dep_total==null) need.push("สเตทเมนต์");
        if(a.status!=="ตรวจแล้ว") need.push("ยังไม่ยืนยัน");
        if(need.length) bad.push({date:a.date, need:need.join("/")});
      });
      if(bad.length){
        bad.sort(function(a,b){ return a.date<b.date?1:-1; });
        out.push({ key:"audit", icon:"⏳",
          title:"วันที่ยังตรวจไม่ครบ "+bad.length+" วัน",
          sub:"ย้อนหลัง "+AUDIT_DAYS+" วัน",
          items:bad.slice(0,5).map(function(x){ return '<a href="javascript:void(0)" onclick="__bellGoDay(\''+x.date+'\')" style="color:#1d4ed8">'+beDate(x.date)+'</a> · รอ '+esc(x.need); }),
          raw:true, more:Math.max(0,bad.length-5), btn:null, act:null });
      }
    }
    /* 4) เงินที่ลงฟอร์มแต่ไม่เข้าบัญชี/K+ ของร้าน ยังไม่ติดธง+แนบสลิป */
    try{
      var flg={};
      gPend.forEach(function(x){
        if(x.source==="รับเข้าบัญชีอื่น" || /บัญชีอื่น|เกินรายงาน|เกินสเตทเมนต์/.test(x.ref||"")){
          var k=String(x.date).slice(0,10); flg[k]=(flg[k]||0)+num(x.amount);
        }
      });
      var cutB={};
      gPend.forEach(function(x){
        if(!/ตัดรอบ/.test(x.source||"")) return;
        var b=String(x.matched_bill_no||"").trim(); if(!b) return;
        var k=String(x.date).slice(0,10);
        if(!cutB[b] || k<cutB[b]) cutB[b]=k;
      });
      await needRevCut(); /* v0.9.10 gapDays ใช้ RevCut.ksksplit — โหลดไม่ได้ = สูตรเดิม */
      var gaps=gapDays(gAud, gDay, flg, shiftISO(today,-GAP_DAYS), cutB, gDep, gPend, fRa, dRa);
      gaps=await pastGapAdj(gaps, gAud, gDay, gDep, flg);
      if(gaps.length){
        gaps.sort(function(a,b){ return a.date<b.date?1:-1; });
        var gsum=r2(gaps.reduce(function(s,x){ return s+x.left; },0));
        var nOv=gaps.filter(function(x){ return x.ov; }).length;
        out.push({ key:"gap", icon:"🚩",
          title:"เงินไม่เข้าบัญชี/K+ ร้าน ยังไม่ติดธง "+gaps.length+" วัน",
          sub:"รวม "+TH(gsum)+" บาท · ลงฟอร์มไว้แต่ไม่พบเงินเข้า — ต้องติดธง + แนบสลิป"+(nOv?(" · ข้ามด้วยเหตุผลไว้ "+nOv+" วัน"):""),
          items:gaps.slice(0,5).map(function(x){
            return '<a href="javascript:void(0)" onclick="__bellGoDay(\''+x.date+'\')" style="color:#b91c1c;font-weight:700">'+beDate(x.date)+'</a> · '+TH(x.left)+
                   (x.k>1&&x.b>1?" (K+ "+TH(x.k)+" · บัญชี "+TH(x.b)+")":(x.b>1?" (ฝั่งบัญชี)":""))+(x.ov?' <span style="color:#b45309">· ข้ามด้วยเหตุผล</span>':'');
          }),
          raw:true, more:Math.max(0,gaps.length-5), btn:null, act:null });
      }
      if(gaps.parts && gaps.parts.length){
        gaps.parts.sort(function(a,b){ return a.date<b.date?1:-1; });
        out.push({ key:"kpart", icon:"⏳",
          title:"รายงาน K+ ยังไม่ครบวัน "+gaps.parts.length+" วัน",
          sub:"ยอดฟอร์มมากกว่ารายงานที่อัปไว้ — ยังตรวจส่วนต่างไม่ได้ (ไม่ใช่เงินหาย) · โหลดรายงาน K+ ให้ครบวันแล้วอัปทับ",
          items:gaps.parts.slice(0,5).map(function(x){
            return '<a href="javascript:void(0)" onclick="__bellGoDay(\''+x.date+'\')" style="color:#b45309;font-weight:700">'+beDate(x.date)+'</a> · รายงานมีถึง '+esc(x.last)+' น. · ต่าง '+TH(x.amt);
          }),
          raw:true, more:Math.max(0,gaps.parts.length-5), btn:null, act:null });
      }
    }catch(e){ console.warn("bell gap", e); }    try{ await needRevCut(); }catch(_eRc){} /* rfOn ใช้ RevCut.REFUND_FROM */    /* 5) คืนเงินสดที่ยังไม่มีที่มา — วันที่ยอดตรงแบบ "ไม่หักคืนเงิน" = เงินก้อนนั้นไม่ได้ถูกหักจากยอดขายวันนั้น */    try{      var refBad=[]; var _rpMap={}; gRefP.forEach(function(p){ var k=String(p.date).slice(0,10); (_rpMap[k]=_rpMap[k]||[]).push(p); });      gRef.forEach(function(a){        if(REF_FROM && String(a.date).slice(0,10)<REF_FROM) return;        if(a.status==="วันหยุด") return;        if(a.machine_net==null || a.form_main==null) return;        var rf=num(a.form_refund); if(rf<=0) return;        var mn=num(a.machine_net), fm=r2(num(a.form_main)+num(a.form_upk)-(dSum[String(a.date).slice(0,10)]||0));        var _bxs=0, _bxc=0, _bxAny=false; gRefBox.forEach(function(x){ if(String(x.date).slice(0,10)!==String(a.date).slice(0,10)) return; _bxAny=true; var _v=num(x.amount); _bxs+=_v; if((x.pay||"cash")==="cash") _bxc+=_v; }); /* 3 ธ.ค.69 (เคส 17/11 CN6911-0016 โอนคืน 4,465): กล่องคืนเงินนับทั้งคืนสดและโอนคืน (สูตรเดียวกับหน้ารายละเอียดวัน v0.8.6 _bxTot) · _bxc = เฉพาะคืนสด ใช้โชว์ */ if(gRefBoxOk && window.RevCut && window.RevCut.REFUND_FROM && String(a.date).slice(0,10)>=window.RevCut.REFUND_FROM) rf=r2(_bxs); /* วันที่ใช้กล่องแล้ว ใช้ยอดในกล่องตอนนี้แทนค่าที่เก็บตอนยืนยัน (rfOn ใน index.html: ต้องมี RevCut.REFUND_FROM + โหลดกล่องได้ · กล่องว่าง = 0 · Codex r1 #4 #5) */ if(rf<=0) return; /* v0.7.5 (24 ต.ค.69): กติกาเดียวกับ refundSources ใน index.html — วันมีกล่อง: กล่อง + ตาราง 💸 หมวดมัดจำ · วันไม่มีกล่อง: ช่องคืนสด + 💸 + ลิสต์รอจับคู่ แต่เลขใบลดหนี้เดียวกันนับครั้งเดียว */ var _seen={}, _cc=0, exs=0; var _tk=function(v,ks){ ks=ks.filter(function(k,j){ return ks.indexOf(k)===j; }); var ov=0, nw=[]; ks.forEach(function(k){ if(_seen[k]!=null) ov+=_seen[k]; else nw.push(k); }); var ad=r2(Math.max(0,v-ov)); var to=nw.length?nw:ks; to.forEach(function(k){ _seen[k]=(_seen[k]||0)+ad/to.length; }); return ad; }; if(_bxAny){ _cc=r2(_bxs); } else { (a.cns||[]).forEach(function(c){ var v=num(c&&c.cash); if(!(v>0)) return; _cc+=v; var k=String((c&&c.cn_no)||"").trim().toUpperCase(); if(/^CN\d{4}-\d{4}$/.test(k)) _seen[k]=r2((_seen[k]||0)+v); }); _cc=r2(_cc); } exs=_cc; (a.ex||[]).forEach(function(e){ var v=num(e&&e.amt); if(!(v>0)) return; var ks=(String((e&&e.ref)||"").match(/CN\d{4}-\d{4}/gi)||[]).map(function(s){ return s.toUpperCase(); }); if(_bxAny){ if(/มัดจำ/.test(String((e&&e.cat)||""))) exs+=v; return; } exs+=_tk(v,ks); }); if(!_bxAny) (_rpMap[String(a.date).slice(0,10)]||[]).forEach(function(p){ var v=num(p.amount); if(!(v>0 && v<=rf+1)) return; var k=String(p.cn_no||"").trim().toUpperCase(); exs+=_tk(v,k?[k]:[]); }); exs=r2(exs); /* วันที่มีกล่องคืนเงิน ใช้กล่องแทนช่องคืนสดใน Excel (เฉพาะคืนเป็นเงินสด) */ if(exs>=rf-1) return; var _lf=r2(rf-exs); refBad.push({date:String(a.date).slice(0,10), rf:rf, left:_lf, cc:(_bxAny?r2(_bxc):_cc), tie:(Math.abs(Math.abs(mn-r2(fm-rf))-_lf)<=1 && Math.abs(mn-r2(fm-rf))>1)});      });      if(refBad.length){        refBad.sort(function(a,b){ return a.date<b.date?1:-1; });        out.push({ key:"refund", icon:"\u21a9\ufe0f",          title:"คืนเงินสดยังไม่มีที่มา "+refBad.length+" วัน",          sub:"รวม "+TH(refBad.reduce(function(s,x){ return s+x.left; },0))+" บาท · คืนเงินสดที่ไม่มีใบลดหนี้/คำอธิบายรองรับ — เปิดวันนั้นแล้วกดปุ่ม \u21a9\ufe0f บันทึกที่มาเงินคืน ในกล่องเตือน",          items:refBad.slice(0,5).map(function(x){            return '<a href="javascript:void(0)" onclick="__bellGoDay(\''+x.date+'\')" style="color:#b45309;font-weight:700">'+beDate(x.date)+'</a> · คืนเงิน '+TH(x.rf)+(x.left<x.rf?(" · ขาด "+TH(x.left)):"")+(x.cc>0?(" · ใบลดหนี้คืนสด "+TH(x.cc)):"")+(x.tie?' <span style="color:#b91c1c">· = ยอดต่างของวันนั้น</span>':'');          }),          raw:true, more:Math.max(0,refBad.length-5), btn:null, act:null });      }    }catch(e){ console.warn("bell refund", e); }

    /* 6) เช็ครับเกิน 7 วันหลังวันที่บนเช็ค ยังไม่ขึ้นเงิน (28 ต.ค.69 คุณหลิงสั่ง) — การเงิน/เจ้าของ · ยังไม่รัน SQL ทะเบียนเช็ค = ข้ามเงียบ */
    if(sees.exp){ try{
      var cr=await S.rpc("rev_cheque_register",{p_from:shiftISO(today,-120), p_to:today});
      var cOv=(!cr.error && Array.isArray(cr.data))? cr.data.filter(function(c){ return c && (c.status==="pending"||c.status==="mismatch"||c.status==="ambiguous") && c.overdue; }) /* ยอดในสเตทเมนต์ไม่ตรง ก็ยังไม่ถือว่าขึ้นเงิน */ : [];
      if(cOv.length){
        out.push({ key:"chq", icon:"🧾",
          title:"เช็คยังไม่ขึ้นเงิน เกิน 7 วัน "+cOv.length+" ใบ",
          sub:"รวม "+TH(cOv.reduce(function(s,c){ return s+num(c.amount); },0))+" บาท · ตัดบิลไปแล้วตอนรับเช็ค — ตามเงินเข้า หรือบันทึกเช็คเด้งในทะเบียนเช็ครับ",
          items:cOv.slice(0,5).map(function(c){ return esc(c.bank)+" "+esc(c.no)+" · ลงวันที่ "+beDate(c.cheque_date)+" · "+TH(c.amount); }),
          raw:true, more:Math.max(0,cOv.length-5), btn:null, act:null });
      }
    }catch(e){ console.warn("bell cheque", e); } }

    /* 8) แคชเชียร์แก้ยอดใบนับเงินสดเอง (16 พ.ย.69 คุณหลิง: ไม่ต้องอนุมัติ แต่แจ้งเจ้าของ) — 3 วันล่าสุด · การเงิน/เจ้าของ · ยังไม่รัน SQL = ข้ามเงียบ */
    if(sees.exp){ try{
      var pl=await S.from("rev_cash_proof_log").select("date,old_amount,new_amount,at,by_role").eq("action","update").eq("amount_changed",true).eq("by_role","cashier").gte("at",new Date(Date.now()-3*864e5).toISOString()).order("at",{ascending:false}).limit(200); /* r2: กรองยอดเปลี่ยนที่ฐานก่อนจำกัดจำนวน */
      var pe=(!pl.error && Array.isArray(pl.data))? pl.data.filter(function(x){ return Math.abs(num(x.old_amount)-num(x.new_amount))>0.009; }) : [];
      if(pe.length){
        out.push({ key:"proofedit", icon:"💵",
          title:"แคชเชียร์แก้ยอดเงินสด "+pe.length+" ครั้ง (3 วันล่าสุด)",
          sub:"แก้เองได้ตามกติกาใหม่ (แนบรูปใบนับใหม่ทุกครั้ง) — ไม่ต้องอนุมัติ แค่แจ้งให้ทราบ",
          items:pe.slice(0,5).map(function(x){ return "แก้ยอดเงินสด "+beDate(x.date)+" จาก "+TH(x.old_amount)+" → "+TH(x.new_amount); }),
          more:Math.max(0,pe.length-5), btn:null, act:null });
      }
    }catch(e){ console.warn("bell proofedit", e); } }

    /* 7) มัดจำที่ ACC ติ๊ก "ยกเลิกการเตือน" แต่ยังไม่เจอเงินคืนตรงยอด (16 พ.ย.69 คุณหลิง) — การเงิน/เจ้าของ
       ฐานจับคู่กับรายจ่ายหมวด "โอนเงินคืนลูกค้า" ให้เอง (±1) · เจอ = คืนแล้ว ไม่เตือน · ไม่เจอ = เตือน + ปุ่มยืนยันคืนแล้ว · ยังไม่รัน SQL = ข้ามเงียบ */
    if(sees.exp){ try{
      var dn=await S.rpc("rev_deposit_noshow_status");
      var dMiss=(!dn.error && Array.isArray(dn.data))? dn.data.filter(function(x){ return x && (x.state==="missing"||x.state==="maybe") && /^RA\d{4}-\d{4}$/.test(String(x.ra||"")); }) : [];
      if(dMiss.length){
        out.push({ key:"depret", icon:"🏷️",
          title:"ยกเลิกเตือนมัดจำแล้ว แต่ยังไม่เจอเงินคืน "+dMiss.length+" ใบ",
          sub:"รวม "+TH(dMiss.reduce(function(s,x){ return s+num(x.remain); },0))+" บาท · ACC ติ๊กยกเลิกการเตือน = คืนเงินลูกค้าแล้ว — ลงรายจ่ายหมวด \"โอนเงินคืนลูกค้า\" ยอดเท่าคงเหลือ หรือกดยืนยันคืนแล้ว",
          items:dMiss.slice(0,8).map(function(x){ return esc(x.ra)+" "+esc(x.name||"")+" · คงเหลือ "+TH(x.remain)+(x.state==="maybe"&&x.expense? " · พบรายจ่ายโอนคืนยอดใกล้เคียง "+beDate(x.expense.date)+" (ไม่มีเลข RA) รอยืนยัน" : "")+
            ' <button class="bbtn" style="padding:2px 8px;font-size:12px" onclick="__bellDepOk(\''+x.ra+'\')">ยืนยันคืนแล้ว</button>'; }),
          raw:true, more:Math.max(0,dMiss.length-8), btn:null, act:null });
      }
    }catch(e){ console.warn("bell depret", e); } }

    return out;
  }
  /* ปุ่ม "ยืนยันคืนแล้ว" — วันที่คืนไม่บังคับ · ผู้ยืนยัน = บทบาทจาก session (ฐานประทับเอง) · สิทธิ์ = เจ้าของ/การเงิน (ฐานกันอีกชั้น) */
  window.__bellDepOk=async function(ra){
    if(!/^RA\d{4}-\d{4}$/.test(String(ra||""))) return;
    var v=prompt("ยืนยันว่าคืนเงินมัดจำ "+ra+" ให้ลูกค้าแล้ว\nวันที่คืน (เว้นว่างได้) เช่น 28/3/69 หรือ 2026-03-28", "");
    if(v===null) return;
    v=String(v).trim(); var d=null, m;
    if(v){ if((m=v.match(/^(20\d{2})-(\d{2})-(\d{2})$/))) d=v;
      else if((m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/))){ var y=+m[3]; y= y<100? y+2500-543 : (y>2400? y-543 : y); d=y+"-"+String(+m[2]).padStart(2,"0")+"-"+String(+m[1]).padStart(2,"0"); }
      if(!d || isNaN(new Date(d+"T00:00:00Z")) || new Date(d+"T00:00:00Z").toISOString().slice(0,10)!==d){ alert("วันที่ไม่ถูกต้อง — ลองใหม่ (เช่น 28/3/69)"); return; } }
    try{ var r=await SB().from("rev_deposit_return_ok").upsert([{ra_no:ra, returned_on:d, note:"ยืนยันจากกระดิ่ง"}],{onConflict:"ra_no"}); if(r.error) throw r.error; run(); }
    catch(e){ alert("บันทึกไม่สำเร็จ: "+((e&&e.message)||e)); }
  };

  function render(groups){
    var body=document.getElementById("bellBody"), dot=document.getElementById("bellDot"), btn=document.getElementById("bellBtn");
    if(!body) return;
    btn.style.display="block";
    var total=groups.reduce(function(s,g){ return s+1; },0);
    if(!groups.length){
      body.outerHTML='<div id="bellBody" class="bok">✓ ไม่มีอะไรค้าง<div style="color:#a8a29e;font-size:12px;margin-top:4px">เคลียร์หมดแล้ว</div></div>';
      dot.style.display="none"; return;
    }
    dot.textContent=total; dot.style.display="block";
    var html=groups.map(function(g){
      return '<div class="bgrp"><b>'+g.icon+' '+esc(g.title)+'</b>'+
        (g.sub?'<div class="bitem" style="margin-bottom:4px">'+esc(g.sub)+'</div>':'')+
        g.items.map(function(t){ return '<div class="bitem">• '+(g.raw?t:esc(t))+'</div>'; }).join("")+
        (g.more?'<div class="bitem" style="color:#a8a29e">…และอีก '+g.more+' รายการ</div>':'')+
        (g.btn?'<button class="bbtn" onclick="'+g.act+'">'+esc(g.btn)+' →</button>':'')+
      '</div>';
    }).join("");
    body.outerHTML='<div id="bellBody">'+html+'</div>';
  }

  async function run(){
    try{
      if(!SB() || !role()) return;
      /* 🔐 ไม่มินต์ session เอง — ใช้ได้เฉพาะ session ที่ผู้ใช้ล็อกอินด้วย PIN ไว้แล้ว */
      try{ var _s=(await SB().auth.getSession()).data.session; if(!_s) return; }catch(e){ return; }
      inject();
      if(location.hash==="#bell-expense" && onPage("การเงินบริษัท")){ try{ history.replaceState(null,"",location.pathname); }catch(e){} openExpenseTab(); }
      render(await collect());
    }catch(e){ console.warn("bell", e); }
  }
  window.__bellRefresh=run;
  window.__bellGapDays=gapDays; window.__bellNormRA=normRA; window.__bellPastGapAdj=pastGapAdj; /* hook สำหรับตรวจสอบ/ทดสอบ — เรียกด้วยข้อมูลจริงได้จาก console */

  /* รอ sb พร้อมก่อน (แต่ละหน้าสร้าง client คนละจังหวะ) */
  var tries=0;
  var t=setInterval(function(){
    tries++;
    if(SB() || tries>40){ clearInterval(t); setTimeout(run, 600); }
  }, 250);
  setInterval(run, REFRESH_MS);
})();
