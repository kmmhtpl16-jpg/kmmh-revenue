/* cutbill.js — v0.11.4 (26 ธ.ค.69 เคส KM6912-1299: โอนก้อนเดียว = บิล + มัดจำ RA ที่มาจากใบลดหนี้ของบิลนั้น) · v0.11.3 (18 ธ.ค.69 คุณหลิงอนุมัติ: กฎเงินโอนก่อนวันเปิดบิลไม่ทำงานเลยเพราะ "คุณ 1" เกิน 10 แถวทุกวัน = any — (1) ลูกค้าชื่อกลาง "คุณ 1" ไม่รวมยอดทั้งวัน รวมเฉพาะบิลเลขติดกัน (แถวเดี่ยวยังอ้างได้) (2) ชีตโอนวันที่ d อ้างได้เฉพาะเงินที่เข้าก่อนหรือในวัน d · ข้อเทียบชื่อผู้โอน คุณหลิงเลือกไม่เอา · เคส 17/12 KM6912-0871 ยู่อี่การพิมพ์ 10,250 เข้า 16/12) · v0.11.2 (12 ธ.ค.69 ด่านเงินสด: บิลร้านค้าที่แคชเชียร์ลงแท็บร้านค้าเงินสดตรงเลขบิล นับเป็นเงินสด แม้ลูกค้าคนเดียวกันมีบิลลงบัญชี/มัดจำวันเดียวกัน — เดิมจับชื่อลงบัญชีแล้วไม่นับ · เคส 11/12 KM6912-0584 1,620 · ผ่านได้เฉพาะเมื่อด่านเงินสดทั้งวันตรง) · v0.11.1 (4 ธ.ค.69 คุณหลิง "ต่อเลย": บิลเก่าในฟอร์มยอดเท่ากันหลายใบแย่งเงินก้อนเดียว = พักทุกใบรอคุณหลิงเลือก (เลิกให้แถวบนได้ก่อน) · ผล formOldPick ไม่ขึ้นกับลำดับแถว — เปิดลากแถวแท็บบิลเก่า) · v0.11.0 (20 พ.ย.69 รับชำระด้วยเช็ค: แท็บเช็คบิลวันนี้ + บิลเก่าจ่ายเช็ค ตัดตามกฎเมื่อข้อมูลครบ+รูป+ยอดตรง · เช็คเงินสด=method เช็ค · เช็คเข้าบัญชี=เงินโอน) · v0.10.6 (18 พ.ย.69 CN ผูกซ้ำ: คืนเงินจริงคิดต่อบิลที่ใบลดหนี้ตัดหนี้ ไม่ใช่ทีละใบ CN — cnExcess) · v0.10.5 (17 พ.ย.69 คุณหลิงเลือก "ทำช่องยกยอดเงินสดข้ามวัน": ยอดเงินสดที่ต้องมี + ยอดยก (rev_cash_carry: วันที่ส่งเกิน +X · วันที่ส่งขาด −X) — เคส 14/11 เกิน 25 → 16/11 ขาด 25 · โหลดยอดยกไม่ได้ = ด่านเงินสดไม่ผ่าน + ตัวอนุมัติอัตโนมัติไม่บันทึก) · v0.10.2 (4 พ.ย.69: ชื่อลูกค้า "ช่าง นาย" ไม่ชนกับช่างคนอื่นที่ลงบัญชี — nameHit) · v0.10.1 (2 พ.ย.69 คุณหลิงสั่ง "มัดจำก็ลงแล้ว ไปแก้ความเข้าใจของโปรแกรมใหม่": บิลลูกค้าปลีกที่อยู่ในแท็บลงบัญชีของฟอร์ม ยอดเท่ายอดค้างหลังหักมัดจำ = ลงบัญชี ไม่ใช่เงินสด — เคส 1374 31/10) · v0.10.0 (31 ต.ค.69 คุณหลิงสั่ง "แก้ไขคำสั่งให้ตัดบิลเก่าที่อยู่ในฟอร์มด้วย": บิลเก่าในแท็บบิลเก่าของฟอร์มรายรับวันไหน เข้ารอบตัดอัตโนมัติของวันนั้น — formOldPick ใช้กฎหลักฐานเดิม (โอนต้องเจอยอดในบัญชีที่แถวเลือก จากเงินที่บิลของวันยังไม่ใช้ · เงินสดต้องผ่านใบนับ/ด่านเงินสด · ยอดฟอร์มต้องเท่ายอดค้าง ACC · หาเงินไม่เจอ/โอนขาด = พักรอคุณหลิง · ลูกค้าร้านค้าโอนรวมหลายบิลเก่าได้ ลูกค้าปลีกไม่ได้ · เช็คทางเดิม) · บิลเก่าที่ไม่อยู่ในฟอร์มไม่แตะ) · v0.9.12 (29 ต.ค.69 คุณหลิงเลือก "แก้กติกาในการ์ด": บิลที่จ่ายด้วยใบลดหนี้ของบิลอื่น (ACC inv_no2 = บิลนี้ เช่น CN6910-0043 จากบิล 1185 หักบิล 1194) แล้วร้านทอนสด — ไม่นับเป็นเงินสดที่ลูกค้าจ่าย (เดิมบวกยอดทอนเข้าบิลเงินสด เกิน 2 บาท บิลปลีก 28/10 พักทั้งกอง) · คืนเงินจากบิลตัวเอง (เคส 0738) นับเหมือนเดิม) · v0.9.11 (29 ต.ค.69: การ์ด 28/10 ขึ้น "โหลดรายการจากฟอร์มของวันนี้ไม่ได้ (ฐานข้อมูลตอบช้า)" — view rev_form_check คิดทุกวันย้อนหลังแล้วค่อยกรอง 6.6 วินาที ชนเพดาน 8 วินาที → อ่านจากฟังก์ชัน rev_form_check_day(p_date) คิดวันเดียว ~0.5 วินาที ผลเหมือนเดิม · ฐานยังไม่มีฟังก์ชัน = กลับไปอ่าน view แบบเดิม) · v0.9.10 (28 ต.ค.69 คุณหลิงเลือก "แยก 2 เรื่อง": ธงโอนกสิกร = แถวชีตโอนที่หาเงินไม่เจอ · เงินที่ฟอร์มไม่ลงแยกแสดง — ksksplit) · v0.9.9 (28 ต.ค.69 คุณหลิงสั่ง: ธง "โอนกสิกรในฟอร์มเกินสเตทเมนต์" หักบิลที่เงินเข้ามาก่อนวันเปิดบิล ด้วยกติกาเดียวกับการ์ด — pastAdj) · v0.9.8 (28 ต.ค.69 คุณหลิงสั่ง: เงินโอนก่อนวันเปิดบิล — หาเงินย้อนหลัง 7 วันด้วยยอดอย่างเดียว ไม่ต้องลงมัดจำ ไม่ตรวจชื่อ · เจอก้อนเดียว+ไม่มีรายการอื่นอ้าง = พร้อมตัด · หลายก้อน/มีคนอ้าง = พัก · เช็ค: บิลเก่าที่จ่ายด้วยเช็ค (ข้อมูลเช็คครบ) พร้อมตัด method เช็ค จาก rev_cut_chequebills) · v0.9.7 (27 ต.ค.69: บิลที่ตัดแล้ว/อนุมัติแล้วแต่ยังไม่ตัด ยังนับเข้าด่านของวัน (เงินสดในฟอร์มเป็นของทั้งวัน) — เดิมข้ามไป ทำให้วันที่ตัดบางส่วนแล้ว บิลที่เหลือไม่ผ่านด่านเงินสดตลอด (เคส 24/10 1040/1049) · R.apprCheck = ผลคิดตอนนี้ของใบที่อนุมัติแล้ว ให้ตัวคำนวณใหม่ในหน้าตรวจรายได้ถอยใบที่ไม่ผ่านแล้ว) · v0.9.6 (27 ต.ค.69: บิลที่มีใบลดหนี้คืนเงิน — ป้ายหลักฐานบอกเลขใบลดหนี้+ช่องทางคืน "K+ 3,100 − คืนสด 465 (CN6910-0032)" · เงินเข้าเกินยอดค้างเท่าที่ ACC ลดหนี้แต่กล่องคืนเงินยังไม่มีแถว = พักพร้อมเหตุผล · คู่กับแก้ view acc_bill_outstanding ให้หัก CN คืนเงินสด · เคสรำพัด KM6910-1043) · v0.9.5b (26 ต.ค.69: คำสั่งช้า rev_form_check/rev_shop_cash_decl ยิงทีละคำสั่งหลังคำสั่งอื่น + ลองซ้ำ 1 ครั้ง กันฐานตัดเพราะเกินเวลา) · v0.9.5 (26 ต.ค.69: ด่านเงินสดกักเฉพาะบิลที่ชี้ตัวได้ — ส่วนต่างของด่าน = ส่วนต่างกองปลีก (เทียบชีต ง-ส คุณ1 ทีละยอด) + ร้านค้าที่พัก พอดี → พักเฉพาะใบนั้น บิลอื่นผ่าน · ชี้ไม่ได้ = กักกองปลีกแบบเดิม แต่ร้านค้าเงินสดที่ตรงพอดีผ่าน · บิลยอดเท่ากันหลายใบแต่ฟอร์มน้อยกว่า = พักทั้งกลุ่ม · บิลผิดรูปแบบใน ACC (เคส 00010) ธงแยก ไม่นับเงินสด ไม่เสนอตัด) · v0.9.4 (26 ต.ค.69: ฟอร์มมียอดลงบัญชีแต่รายชื่อลงบัญชีไม่เข้าระบบ = ด่านเงินสดไม่ผ่านพร้อมบอกให้อัปฟอร์มใหม่ ไม่นับบิลลงบัญชีเป็นเงินสด · เคส 24/10 เกิน 38,615 + 1024) · v0.9.3 (24 ต.ค.69: บิลมีมัดจำ ส่วนที่เหลือจ่ายเงินสดวันนี้ — นับเข้ายอดบิลเงินสดเมื่อรวมแล้วตรงเงินสดในฟอร์มพอดี (ชุดเดียว) ด่านเงินสดของวันผ่าน ตัดได้ · ไม่ตรง = พักบิลมัดจำ ไม่ทำให้บิลอื่นติด · เคส 0986 23/10 มัดจำสด 10,182 + สด 2,000) · v0.9.2 (23 ต.ค.69: อ่านผ่าน view rev_form_check แทน — v0.9.1 อ่านตาราง rev_form_declared ตรงแล้วโดน permission denied ทำให้ตัวอนุมัติอัตโนมัติปิดทั้งวัน) · v0.9.1 (23 ต.ค.69: ชื่อร้านลงบัญชีอ่านจาก rev_form_declared ด้วย — หลังตรวจรายได้ v0.6.0 ไม่เก็บแถวลงบัญชีชื่อร้านใน rev_credit_bills · เคส 0941 ส่งเสริมบริการ 760) · v0.9.0 (22 ต.ค.69: ตัดบิลอัตโนมัติ ขั้นที่ 2 — autoPick() คัดใบ "พร้อมตัด" ที่กฎอนุมัติให้เองได้ (ไม่รวมลูกค้าปลีกโอนก้อนเดียวหลายบิล · ใบที่เคยมีรายการอนุมัติ/ยกเลิก) · วันที่ข้อมูลไม่ครบ · โหลดส่วนไหนไม่ได้ · มีเลขบิลชีตโอนหาไม่เจอ · บิลก่อนวันเริ่มใช้ 22 ต.ค.69 หรือเก่าเกิน 7 วัน = ไม่คัดทั้งวัน · load() ส่ง loadErr) · v0.8.1 (22 ต.ค.69: มัดจำที่รับเป็นเงินสดวันนี้ นับเข้ายอดบิลเงินสด เคส 0842 RA6910-0006 5,000 · ด่านเงินสดของวันแสดงบรรทัดเดียวบนหัวรายการ ไม่แปะซ้ำทุกบิล) · v0.8.0 (21 ต.ค.69: ลูกค้าปลีกลงบัญชี (เลขบิลในชีตลงบัญชี) = ไม่ต้องตัด เคส 0824 · ลูกค้าปลีกโอนก้อนเดียวจ่ายหลายบิล เฉพาะเลขบิลติดกัน เคส 0817+0818=120 · บิลเปิดย้อนหลัง (เลขอยู่หลังบิลแรกของวันถัดไป) แยกพัก ไม่ทำให้บิลเงินสดอื่นติด เคส 0850 · R.unk เลขบิลในชีตโอนที่ไม่มีใน ACC (ย้ายมาจากตาราง ④)) · v0.7.0 (20 ต.ค.69: กล่อง "คืนเงิน (ไม่ออกบิล)" rev_cash_refund — คืนเพราะโอนเกิน (เคส 0770 พูนกิจ โอน 12,610 บิล 12,510 คืนสด 100) · บิลเงินสดที่ใบลดหนี้คืนเงินจนคงค้าง 0 นับเข้ายอดเงินสด (เคส 0738 210) · โอนคืนอ่านจากกล่องแทนรายจ่ายหมวดโอนเงินคืนลูกค้า · K+ หลังตัดรอบดู "วันที่มีข้อมูลล่าสุด" แทนเมื่อวาน (วันจันทร์ไปดูวันเสาร์ เคส 0710 25,220 / 0713 200)) · v0.6.0 (14 ต.ค.69: แคชเชียร์ลงช่องโอนผิดช่อง (K+ ↔ กสิกร) — เจอเงินในอีกบัญชี = พักไว้ + เตือน "เงินเข้าจริงทาง K+/กสิกร โปรดแก้รายการในไฟล์ Excel แล้วอัปเอกสารใหม่" ไม่ตัดให้เอง · เคส KM6910-0456 ป้ายอะแด็ปดีไซน์ 4,250 ลงช่องกสิกร แต่เข้า K+ 12/10 17:36) · v0.5.9 (13 ต.ค.69: บิลเก่าที่มีเงินเข้าแต่แคชเชียร์ยังไม่แจ้งในชีตบิลเก่า = รอแคชเชียร์แจ้ง ขึ้นเตือนแต่อนุมัติไม่ได้ · เคสเจียง-ฟิวเจอร์ 10,878.80) · v0.5.8 (13 ต.ค.69: คืนเงินตามใบลดหนี้ที่โอนคืน (รายจ่ายหมวด "โอนเงินคืนลูกค้า") ไม่หักจากเงินสดในลิ้นชัก · เคสกราเซีย 970 โอน 10/10) · v0.5.7 (13 ต.ค.69: จ่ายเต็มบิลแล้วคืนเงินสดตามใบลดหนี้ ไม่นับเป็นเงินเกิน · เงินสดร้านค้านับส่วนเงินสดของบิลจ่ายผสม) · v0.5.6 (10 ต.ค.69: เงินเข้าบัญชีอื่นที่มีสลิป นับเป็นเงินจริง) · v0.5.1 (9 ต.ค.69: เงินสดร้านค้าในฟอร์มต้องเท่ากับบิลเงินสดของร้านนั้น ไม่งั้นพัก + บอกว่าร้านค้าขาด/ลูกค้าปลีกเกินเท่าไร เคส FFF 945 vs 970) · v0.5.0 (9 ต.ค.69: (1) ลูกค้าโอนก้อนเดียวจ่ายหลายบิล → รวมยอดบิลลูกค้าเดียวกันแล้วหาในเงินที่เหลือ เคสอ้วนกลม 0196+0198=1,290 (2) โอนเกินยอดค้าง แล้วส่วนเกินถูกออกเป็นมัดจำ RA หักบิลอื่นของลูกค้าเดียวกัน เคสรุ่งชัย 0225 โอน 29,395 ค้าง 29,095 + RA6910-0002 300 หักบิล 0226) · v0.4.9 (8 ต.ค.69: เงินโอนที่เข้าบัญชีมาก่อนวันออกบิล (ทะเบียนมัดจำจับคู่บิลแล้ว + เจอในสเตทเมนต์/K+ วันที่เงินเข้า) นับเป็นเงินของบิล — เคส KM6910-0118/0119) · v0.4.7 (3 ต.ค.69: บิลเก่าที่มีเงินจ่ายวันนี้ RevCut.old) · v0.4.6 (3 ต.ค.69: นับ K+ หลัง 15:30 ของเมื่อวานด้วย) · v0.4.5 (2 ต.ค.69: ใบนับเทียบยอดที่ต้องมี = เงินสดขาย+รายรับอื่นๆ+บิลเก่าเงินสด−คืนเงิน) · v0.4.4 (1 ต.ค.69: UPK ไม่นับเป็นเงินสด · บิลเงินสดต้องรวมแล้วตรงกับเงินสดในฟอร์ม · บิลจ่ายผสม K+/โอน+เงินสด) · v0.4.0 (30 ก.ย.69)
   ตัดบิลประจำวัน: คัดบิลของวันว่าบิลไหน "ยอดตรงแล้ว พร้อมตัด" / "พักไว้" / "ไม่ต้องตัด" / "ตัดแล้ว"
   ใช้ร่วมกัน: การ์ดในหน้าตรวจรายได้ (index.html) + กระดิ่ง (bell.js)
   หลัก: ไม่มีเงินจริง ไม่ตัด · เงินโอนต้องเจอยอดใน K+/สเตทเมนต์ · เงินสดต้องมีรูปใบนับเงินสดที่ยอดตรงกับฟอร์ม
   ปุ่มอนุมัติ = บันทึกว่าเจ้าของอนุมัติ (rev_cut_approvals) · การกดตัดใน ACC-BILLING ทำโดยเลขาหลังเจ้าของสั่งในแชท Claude */
(function(){
  var RETAIL_CUS="26-6", SHOPEE_CUS="137-7", UPK_CUS="3-3";
  /* v0.7.0: วันแรกที่ใช้กล่องคืนเงิน — ก่อนวันนี้ใช้กติกาเดิม (ช่องคืนสดใน Excel + รายจ่ายหมวดโอนเงินคืนลูกค้า) */
  var REFUND_FROM="2026-10-19";
  function num(v){ if(v==null) return 0; var n=parseFloat(String(v).replace(/[, ]/g,"")); return isNaN(n)?0:n; }
  function r2(n){ return Math.round(num(n)*100)/100; }
  function norm(s){ return String(s||"").replace(/บริษัท|จำกัด|ห้างหุ้นส่วนจำกัด|หจก\.?|ร้าน|คุณ|นาย|นางสาว|นาง|\s|\(|\)|\.|-/g,"").toLowerCase(); }
  /* v0.11.3 ลูกค้าชื่อกลาง (ลูกค้าหน้าร้าน "คุณ 1" รหัส 66-00026) — คนละคนกัน รวมยอดหลายแถวไม่มีความหมาย */
  function genCus(c){ return String(c||"").replace(/\s+/g,"")==="คุณ1"; } /* r2 (Codex r1): เฉพาะชื่อที่คุณหลิงระบุ ไม่เดาชื่ออื่น */
  /* v0.10.2 (4 พ.ย.69 คุณหลิงสั่ง "แก้เลย"): ชื่อที่ตัดคำนำหน้าแล้วเหลือแค่ "ช่าง" (ลูกค้า "ช่าง นาย") ต้องเท่ากันพอดี ไม่เทียบแบบอยู่ในชื่อ — เคส KM6911-0069 3/11 โอน K+ 1,829 แล้ว แต่ถูกจัดเป็นลงบัญชีเพราะชนกับ "ช่าง เต่า" */
  function nameHit(a,b){ a=norm(a); b=norm(b); if(!a||!b) return false; if(a==="ช่าง"||b==="ช่าง") return a===b; return a.indexOf(b)>=0||b.indexOf(a)>=0; }
  function billKey(s){ return String(s==null?"":s).split("(")[0].replace(/\s+/g,"").toUpperCase(); }
  /* v0.11.0 (20 พ.ย.69 คุณหลิงสั่ง เคส KM6911-0830 ปึงเจริญกิจ): รับชำระด้วยเช็ค — เช็คทุกแบบ ข้อมูลครบ (เลขที่/ธนาคาร/วันที่บนเช็ค/ชนิด) + รูปเช็ค + ยอดตรงยอดค้าง ACC
     = พร้อมตัดในรอบตัดอัตโนมัติทันที ไม่ต้องรอดูเงินเข้าบัญชี · ไม่มีรูป = ไม่ตัดอัตโนมัติ
     ชนิด cash (เช็คเงินสด) → ใบเสร็จ ACC ประเภท "เช็ค" (method เช็ค · ตัวตัดบิลในคอมร้านยังไม่รองรับ = คนตัดมือ) · acct (เช็คนำเข้าบัญชี) → ใบเสร็จ ACC "เงินโอน" กสิกร (คุณหลิงเลือก 20 พ.ย.69)
     ป้ายหลักฐานขึ้นต้น "เช็ค <ธนาคาร> <เลขที่> ลงวันที่ dd/mm/yy" + receipt_group OB<วันที่ฟอร์ม>-Q (ฐานแทนเป็น -Q<เลขทะเบียนเช็ค> · trigger rev_cut_appr_cheque_guard ตรวจซ้ำ/เด้ง/ข้อมูลครบ) */
  var CHQ_BANKS=["กรุงไทย","กสิกร","กรุงเทพ","ไทยพาณิชย์","กรุงศรี","ทหารไทยธนชาต","ออมสิน","ธ.ก.ส.","UOB","อื่นๆ"], CHQ_KIND={cash:"เช็คเงินสด", acct:"เช็คเข้าบัญชี"};
  function chqIso(d){ d=String(d||""); return /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d+"T00:00:00Z")) && new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d; }
  function chqRow(r, d0){ var t=String(r.amt==null?"":r.amt).replace(/,/g,"").trim(), a=/^\d+(\.\d{1,2})?$/.test(t)? r2(+t) : NaN;
    var no=String(r.chqNo==null?"":r.chqNo), bank=String(r.chqBank||""), cd=String(r.chqDate||""), kind=String(r.chqKind||""), img=String(r.chqImg||""), key=no.replace(/^0+/,"");
    return {bill:billKey(r.bill), amt:a, no:no, key:key, bank:bank, cdate:cd, kind:kind,
      info:/^\d{6,12}$/.test(no) && key!=="" && CHQ_BANKS.indexOf(bank)>=0 && chqIso(cd) && CHQ_KIND.hasOwnProperty(kind),
      img:img.indexOf(String(d0)+"/")===0 && /^\d{4}-\d{2}-\d{2}\/\d{10,16}-chq\.jpg$/.test(img)}; }
  /* รายการเช็คในฟอร์มตอนนี้ (เลขบิล|ยอดสตางค์) ต้องเท่ากับที่หน้าตรวจรายได้ยืนยันไว้ (detail.chq_rows) ทุกแถว */
  function cqSameAsAudit(rows, saved){ if(!Array.isArray(saved)) return false;
    var k=function(L, f){ return L.map(function(x){ return billKey(x.bill)+"|"+Math.round(num(f(x))*100); }).sort().join(","); };
    return k(rows, function(x){ return x.amt; })===k(saved, function(x){ return x.amt; }); }
  function chqDmy2(iso){ var p=String(iso||"").split("-"); return ("0"+(+p[2])).slice(-2)+"/"+("0"+(+p[1])).slice(-2)+"/"+String(+p[0]+543).slice(2); }
  /* ตัดสินเช็คของบิลหนึ่งใบ (แถวเช็คทุกแถวของบิลนั้นในฟอร์มวัน d0) · CK = ผล rev_cheque_check ของวันนั้น {map, err} */
  function chqJudge(cs, out, CK, d0, where){
    if(!CK || CK.err) return {why:"ตรวจทะเบียนเช็คไม่ได้"+(CK&&CK.err? " ("+CK.err+")" : "")+" — ยังไม่ตัดอัตโนมัติ"};
    if(!cs.length || cs.some(function(c){ return !(c.amt>0); })) return {why:"ยอดเช็คในฟอร์มอ่านไม่ได้"};
    var c0=cs[0];
    if(cs.some(function(c){ return !c.info; })) return {why:"ข้อมูลเช็คไม่ครบ (เลขที่/ธนาคาร/วันที่บนเช็ค/ชนิดเช็ค) — ให้แคชเชียร์กรอกให้ครบ"};
    if(cs.some(function(c){ return c.bank!==c0.bank || c.key!==c0.key; })) return {why:"บิลเดียวจ่ายเช็คหลายใบ — รอคุณหลิง"};
    if(cs.some(function(c){ return c.kind!==c0.kind || c.cdate!==c0.cdate; })) return {why:"เช็คใบเดียวกันแต่ละแถวกรอกวันที่/ชนิดไม่ตรงกัน — ให้แคชเชียร์แก้"};
    if(cs.some(function(c){ return !c.img; })) return {why:"ยังไม่มีรูปเช็ค — ไม่ตัดอัตโนมัติ (ให้แคชเชียร์แนบรูป)"};
    var ck=(CK.map||{})[c0.bank+"|"+c0.key];
    if(!ck) return {why:"ไม่พบเช็ค "+c0.bank+" "+c0.no+" ในฟอร์มรายรับที่ส่งแล้ว (ยังไม่กดส่งฟอร์ม?)"};
    if(!ck.ok) return {why:"เช็ค "+c0.bank+" "+c0.no+": "+(ck.why||"ไม่ผ่านเกณฑ์")};
    var tot=r2(cs.reduce(function(a,c){ return a+c.amt; },0));
    if(Math.round(tot*100)!==Math.round(num(out)*100)) return {why:"ยอดเช็ค "+TH(tot)+" ไม่ตรงยอดค้าง ACC "+TH(out)+(tot<out? " (จ่ายขาด) — พักรอคุณหลิง" : " — ข้ามใบนี้ ให้ตรวจ")};
    return {ok:true, c:c0, tot:tot, method:(c0.kind==="cash"? "เช็ค" : "เงินโอน"),
      src:"เช็ค "+c0.bank+" "+c0.no+" ลงวันที่ "+chqDmy2(c0.cdate)+" · "+CHQ_KIND[c0.kind]+(c0.kind==="acct"? " (ใบเสร็จ ACC เงินโอนกสิกร)" : " (ใบเสร็จ ACC ประเภทเช็ค)")+" · ยอด "+TH(tot)+" · มีรูปเช็ค · ฟอร์มรายรับ"+(where||"")+" · รายรับวันที่ "+beDmy(d0)}; }
  /* ผลตรวจเช็คจากฐาน (ทั้งทะเบียน: ซ้ำข้ามวัน / วันที่-ชนิดไม่ตรง / เด้ง / อนุมัติจากวันอื่นแล้ว) · ฐานยังไม่มีฟังก์ชัน = err (เช็คทุกใบพัก) */
  async function chqCheck(s, date){ try{ var r=await s.rpc("rev_cheque_check",{p_date:date});
      if(r.error) return {map:{}, err:(/PGRST202|42883/.test(String(r.error.code||"")+" "+String(r.error.message||""))? "ฐานยังไม่มีตัวตรวจเช็ค (ยังไม่รัน SQL)" : String(r.error.message||r.error.code||r.error))};
      if(!Array.isArray(r.data)) return {map:{}, err:"ผลตรวจเช็คอ่านไม่ได้"};
      var m={}; r.data.forEach(function(x){ if(x && x.bank && x.key) m[x.bank+"|"+x.key]={ok:x.ok===true, why:x.why||""}; }); return {map:m, err:null};
    }catch(e){ return {map:{}, err:String((e&&e.message)||e)}; } }
  function billSeq(no){ var m=/^(KM\d{4})-(\d+)$/.exec(String(no||"")); return m? {p:m[1], n:+m[2]} : null; }
  function SB(){ try{ if(typeof sb!=="undefined" && sb) return sb; }catch(e){} return window.sb||null; }
  /* v0.10.6 (18 พ.ย.69 คุณหลิง เคสเจริญวิจิตร 17/11: CN6911-0016 + CN6911-0017 ตัดหนี้บิล 0746 ใบเดียวกัน คืนจริงแค่ 4,465 แต่กล่องคืนเงินลง 12,210)
     "คืนเงินจริง" คิดต่อบิลที่ใบลดหนี้ไปตัดหนี้ (ACC inv_no2 ถ้ามี ไม่งั้น inv_no) จากฐาน rev_cn_real_refund:
       คืนจริงของบิล = max(0, min(รวม CN ที่ตัดบิลนั้น, เงินที่บิลรับแล้ว + รวม CN − ยอดบิล)) · บิลลูกค้าปลีกที่หาเงินไม่ครบ real = null (รู้ไม่ได้ → กติกาเดิม)
     แถวคืนเงิน (kind cn) ของวันนี้ที่อ้างใบลดหนี้ในกลุ่ม ได้สิทธิ์ตามลำดับ id (ก่อนได้ก่อน) หลังหักที่วันก่อนหน้าคืนไปแล้ว · ส่วนที่เกิน = "CN ผูกซ้ำ" ไม่ใช่เงินออก
     rows = แถวกล่องคืนเงินของวัน (มี id) · groups = ผล rev_cn_real_refund · คืน {ok, total, cash, xfer, dep, byId:{id:เกิน}, list:[{bill,real,before,today,excess,cns}]} */
  var CN_FROM="2026-11-17"; /* วันแรกที่ใช้กติกานี้ (วันก่อนหน้าคงผลเดิมทุกอย่าง) */
  function cnExcess(rows, groups, date){
    var d0=String(date||"").slice(0,10), o={ok:Array.isArray(groups)&&d0>=CN_FROM, total:0, out:0, cash:0, xfer:0, dep:0, byId:{}, byIdCh:{}, byIdOut:{}, list:[]}; if(!o.ok) return o;
    var ck=function(v){ return String(v||"").trim().toUpperCase(); };
    groups.forEach(function(g){ if(!g || g.real==null || !isFinite(+g.real)) return; var real=r2(g.real);
      var cns=(Array.isArray(g.cns)?g.cns:[]).map(function(c){ return ck(c&&c.cn); }).filter(Boolean);
      var ids=(Array.isArray(g.cn_ids)&&g.cn_ids.length? g.cn_ids : cns).map(ck).filter(Boolean); if(!ids.length) return; /* Codex r4 #1/r5: แถวที่อ้าง CN ที่ยกเลิกแล้วของบิลเดียวกัน ยังนับ (ยกเลิกหมด = รวม CN 0 → เกินทั้งหมด) */
      if(!cns.length) cns=ids;
      var before=(g.refunded_before!=null && isFinite(+g.refunded_before))? r2(g.refunded_before) : r2((Array.isArray(g.refunds)?g.refunds:[]).filter(function(x){ return x && String(x.date||"").slice(0,10)<d0; }).reduce(function(s,x){ return s+Math.max(0,num(x.amount)); },0));
      var mine=(rows||[]).filter(function(x){ return x && x.kind==="cn" && ids.indexOf(ck(x.cn_no))>=0 && num(x.amount)>0; }).slice().sort(function(a,b){ return (+a.id||0)-(+b.id||0); });
      if(!mine.length) return;
      var pays={}; mine.forEach(function(x){ pays[x.pay==="deposit"?"deposit":x.pay==="transfer"?"transfer":"cash"]=1; }); var pk=Object.keys(pays);
      var oneCh=pk.length===1, outOk=oneCh||!pays.deposit; /* ลงหลายช่องทาง = แยกไม่ได้ว่าแถวไหนเกิน → ไม่ปรับยอดเงินสด/ไม่ข้ามการหาโอน (กติกาเดิม) แต่ยังพักบิล */
      var left=r2(Math.max(0, real-before)), today=0, ex=0, exOut=0;
      mine.forEach(function(x){ var a=r2(x.amount), take=r2(Math.min(a,left)), e=r2(a-take); left=r2(left-take); today=r2(today+a);
        if(e>0.005){ o.byId[x.id]=r2((o.byId[x.id]||0)+e); ex=r2(ex+e); if(x.pay!=="deposit") exOut=r2(exOut+e); if(outOk) o.byIdOut[x.id]=o.byId[x.id];
          if(oneCh){ o.byIdCh[x.id]=o.byId[x.id]; if(x.pay==="deposit") o.dep=r2(o.dep+e); else if(x.pay==="transfer") o.xfer=r2(o.xfer+e); else o.cash=r2(o.cash+e); } } });
      if(ex>0.005){ o.total=r2(o.total+ex); if(outOk) o.out=r2(o.out+exOut);
        var bl=[ck(g.bill)].concat(mine.map(function(x){ return ck(x.bill_no); }), (Array.isArray(g.cns)?g.cns:[]).reduce(function(a,c){ return a.concat([ck(c&&c.bill), ck(c&&c.bill2)]); },[])).filter(function(v,i,a){ return v&&a.indexOf(v)===i; });
        o.list.push({bill:ck(g.bill), real:real, before:before, today:today, excess:ex, cns:cns, bills:bl, mixed:!oneCh, outOk:outOk, pay:oneCh?pk[0]:null, pays:pk, ids:mine.map(function(x){ return x.id; })}); } });
    return o;
  }
  function cnExcessTxt(l){ return "CN ผูกซ้ำ: "+l.cns.join(" + ")+" ตัดหนี้บิล "+l.bill+" ใบเดียวกัน — คืนเงินจริงของบิลนี้มีแค่ "+TH(l.real)+(l.before>0.005?" (คืนไปแล้ววันก่อน "+TH(l.before)+")":"")+" แต่กล่องคืนเงินลงไว้ "+TH(l.today)+" เกิน "+TH(l.excess)+(l.mixed?" (ลงหลายช่องทาง ระบบแยกไม่ได้ว่าแถวไหนเกิน)":"")+" — ส่วนที่เกินไม่นับเป็นเงินออก ให้แคชเชียร์ลบ/แก้แถวที่เกิน"; }

  /* D = {bills, xfer, cash, acct:[names], kp:[amt], bk:[amt], proof:{amount,image_path}|null, appr:[rows]} */
  function classify(D){
    var date0=String(D.date||"").slice(0,10);
    var kp=(D.kp||[]).slice(), bk=(D.bk||[]).slice();
    var apprMap={}; (D.appr||[]).forEach(function(a){ if(a.status!=="cancelled") apprMap[a.bill_no]=a; });
    /* v0.4.5: ใบนับเทียบกับ "ยอดเงินสดที่ต้องมี" = เงินสดขาย + รายรับอื่นๆ (ลงในโปรแกรม) + บิลเก่าเงินสด − คืนเงิน */
    /* v0.7.0 กล่องคืนเงิน: แถวคืนเงินของวันนี้ → ยอดต่อบิล / ปัญหาต่อบิล / ด่านรวมของวัน */
    var RF={on:!!D.refundOn, by:{}, prob:{}, ovUsed:{}, gate:null, xfer:0, sum:0, rows:(D.refunds||[]), photo:!!D.refundPhoto};
    if(RF.on){
      var wdP=(D.refundWd||[]).slice(), cnT={};
      /* v0.10.6 CN ผูกซ้ำ: ส่วนที่เกิน "คืนเงินจริงของบิลที่ CN ตัดหนี้" ไม่ใช่เงินออก — ไม่นับเป็นเงินคืนของบิล ไม่หาในสเตทเมนต์ · พักบิลพร้อมเหตุผล (ด้านล่าง) */
      RF.ex=cnExcess(RF.rows.concat(D.refundDeps||[]), D.cnReal, date0);
      /* Codex r2 #5: กลุ่มโอนล้วนที่มีส่วนเกิน — ไม่รู้ว่าแถวไหนคือเงินจริง → หาเงินโอนคืนในสเตทเมนต์ครั้งเดียวด้วยยอดคืนจริงของกลุ่ม (ไม่จับรายแถว) */
      var exGrpId={}; RF.ex.list.forEach(function(l){ if(l.pay!=="transfer") return; l.ids.forEach(function(id){ exGrpId[id]=1; }); var need=r2(l.today-l.excess);
        if(need>0.005 && !take(wdP,need)) l.bills.forEach(function(bn){ RF.prob[bn]="ยังไม่เจอเงินโอนคืน "+TH(need)+" ในสเตทเมนต์"; }); });
      /* v0.10.4 (16 พ.ย.69 คุณหลิง): แถว "เก็บเป็นมัดจำ" (pay deposit + RA) ไม่ใช่เงินออกจากลิ้นชัก ไม่ใช่โอนคืน → ไม่นับใน RF.sum / โอนคืน
         แต่ยังอธิบายส่วนเกินของบิลเหมือนคืนเงิน: ใบลดหนี้ → e.cn/e.own (เงินที่ลูกค้าจ่ายเต็ม) · โอนเกิน → e.dov · เงินสดเกิน → e.dco (เงินสดในลิ้นชักมากกว่ายอดค้าง) */
      RF.rows.concat(D.refundDeps||[]).forEach(function(x){ var bn=String(x.bill_no||"").trim(), a=r2(x.amount); var e=RF.by[bn]=RF.by[bn]||{cn:0,own:0,ov:0,dov:0,dco:0,ras:[],cns:[],pay:{}};
        var dp=(x.pay==="deposit");
        if(dp){ var rv=(D.raValid||{})[x.ra_no]; if(x.ra_no && e.ras.indexOf(x.ra_no)<0) e.ras.push(x.ra_no);
          if(!rv) RF.prob[bn]="รอ ACC ยืนยันใบรับมัดจำ "+(x.ra_no||"");
          else if(Math.abs(num(rv.total)-a)>1) RF.prob[bn]="เก็บเป็นมัดจำ "+TH(a)+" ไม่เท่ายอดใบรับมัดจำ "+x.ra_no+" ("+TH(rv.total)+")";
          else { var bb=(D.bills||[]).filter(function(z){ return z.no===bn; })[0], nk=function(v){ return String(v||"").replace(/\s+/g," ").trim(); }; /* r2 Codex #2: ชื่อลูกค้า RA ต้องตรงบิล (ไม่พึ่งหน้าฟอร์ม) */
            if(!bb) RF.prob[bn]="หาบิล "+bn+" ไม่เจอ — ตรวจใบรับมัดจำ "+x.ra_no+" กับลูกค้าไม่ได้";
            else if(nk(bb.name)!==nk(rv.name)) RF.prob[bn]="ใบรับมัดจำ "+x.ra_no+" เป็นของ "+nk(rv.name)+" ไม่ใช่ลูกค้าบิลนี้"; } }
        var xa=r2(a-num(RF.ex.byIdCh[x.id])); /* v0.10.6 ยอดหลังตัดส่วน CN ผูกซ้ำ · Codex r3 #3: เฉพาะกลุ่มช่องทางเดียว (ปนกัน = ไม่เดาแถว ใช้ยอดเต็มแบบเดิม · บิลถูกพักอยู่แล้ว) */
        if(x.kind==="overpay"){ if(dp) e.dov=r2(e.dov+a); else e.ov=r2(e.ov+a); }
        else if(x.kind==="cashover"){ e.dco=r2(e.dco+a); }
        else { e.cn=r2(e.cn+xa); if(x.cn_no && e.cns.indexOf(x.cn_no)<0) e.cns.push(x.cn_no); e.pay[dp?"deposit":x.pay==="transfer"?"transfer":"cash"]=1; }
        if(!dp) RF.sum=r2(RF.sum+a);
        if(x.pay==="transfer"){ RF.xfer=r2(RF.xfer+a); if(!exGrpId[x.id] && !take(wdP,a)) RF.prob[bn]="ยังไม่เจอเงินโอนคืน "+TH(a)+" ในสเตทเมนต์"; }
        if(x.kind==="cn"){ var cv=(D.cnValid||{})[x.cn_no];
          if(!(cv && cv.bill && bn!==cv.bill && bn===cv.bill2)) e.own=r2(e.own+xa); /* v0.9.12 ใบลดหนี้ของบิลนี้เอง (ไม่รู้ = นับแบบเดิม ด่าน RF.prob กันอยู่แล้ว) · ใบลดหนี้บิลอื่นมาหักบิลนี้ = เงินทอน ไม่ใช่เงินสดที่ลูกค้าจ่าย */
          if(!cv) RF.prob[bn]="รอ ACC ยืนยันใบลดหนี้ "+x.cn_no;
          else if(bn!==cv.bill && bn!==cv.bill2) RF.prob[bn]="ใบลดหนี้ "+x.cn_no+" ไม่ได้ผูกกับบิลนี้ (ACC: "+[cv.bill,cv.bill2].filter(Boolean).join(" / ")+")";
          else { cnT[x.cn_no]=r2((cnT[x.cn_no]||0)+a); if(cnT[x.cn_no]>num(cv.amt)+0.01) RF.prob[bn]="คืนเงินเกินใบลดหนี้ "+x.cn_no+" ("+TH(cv.amt)+")"; } }
      });
      RF.ex.list.forEach(function(l){ l.bills.forEach(function(bn){ RF.prob[bn]=cnExcessTxt(l); }); });
      var hasCn=RF.rows.concat(D.refundDeps||[]).some(function(x){ return x && x.kind==="cn"; });
      /* Codex r3 #4: กลุ่มลงคืนสดปนช่องทางอื่น — ไม่รู้ว่าเงินสดออกจริงเท่าไร → ยอดเงินสดที่ต้องมีสรุปไม่ได้ → ปิดด่านเงินสดของวัน */
      var mixCash=RF.ex.list.filter(function(l){ return l.mixed && l.pays.indexOf("cash")>=0; });
      if(mixCash.length) RF.gate="CN ผูกซ้ำ ลงคืนสดปนโอน/มัดจำ (บิล "+mixCash.map(function(l){ return l.bill; }).join(", ")+") — ยอดเงินสดที่ต้องมีสรุปไม่ได้ ให้แคชเชียร์แก้แถวที่เกินก่อน";
      if(hasCn && date0>=CN_FROM && D.cnRealErr && !D.cnRealMissing) RF.gate="ตรวจคืนเงินจริงต่อบิล (CN ผูกซ้ำ) ไม่ได้: "+D.cnRealErr+" — เปิดหน้าใหม่";
      if(D.refundErr) RF.gate="โหลดกล่องคืนเงินไม่ได้";
      else if(Math.abs(RF.sum-r2(D.refund))>1) RF.gate= RF.rows.length? "ใบคืนเงินรวม "+TH(RF.sum)+" ไม่ตรงกับคืนเงินในฟอร์ม "+TH(D.refund) : "ฟอร์มมีคืนเงิน "+TH(D.refund)+" แต่ยังไม่ได้ลงกล่องคืนเงิน";
      else if(RF.rows.length && !RF.photo) RF.gate="รอรูปใบคืนเงิน";
    }
    var rfX=RF.on? Math.min(RF.xfer, num(D.refund)) : Math.min(num(D.refundXfer), num(D.refund)); /* v0.5.8 คืนเงินที่โอนคืน (มีรายจ่ายหมวดโอนเงินคืนลูกค้า) ไม่ได้ออกจากลิ้นชัก */
    var expCash = (D.cash==null||D.carry===null)? null : r2(num(D.cash)+num(D.otherSum)+num(D.oldCash)-(num(D.refund)-rfX)+num(D.carry)+(RF.on&&RF.ex?num(RF.ex.cash):0)); /* v0.10.6 คืนสดส่วน CN ผูกซ้ำ ไม่ได้ออกจากลิ้นชัก */ /* v0.10.5 + ยกยอดเงินสดข้ามวัน (load() โหลดไม่ได้ = null → ใบนับไม่ผ่าน · ไม่มีช่อง = 0) */
    var proofOk = !!(D.proof && !D.proofPending && expCash!=null && Math.abs(num(D.proof.amount)-expCash)<0.01);
    var R={ t:[], c:[], h:[], s:[], done:[], appr:[], cut:[], proofOk:proofOk, proof:D.proof||null, cash:D.cash, expCash:expCash, carry:D.carry, carryRows:D.carryRows||[], refundXfer:rfX, refundXferRows:D.refundXferRows||[], refund:RF, cashExtra:[], bad:[] };
    /* v0.5.8 ใบนับไม่ตรง: ส่วนต่างเท่ากับคืนเงิน CN ใบไหนที่ยังหาโอนคืนไม่เจอ → บอกให้ไปลงหมวด */
    var cpHint=""; if(D.proof && !proofOk && expCash!=null){ var dfx=r2(num(D.proof.amount)-expCash); var hit=(D.cnRefundOpen||[]).filter(function(c){ return Math.abs(num(c.cash)-dfx)<=1; })[0]; if(hit) cpHint=" · ต่าง "+TH(dfx)+" เท่ากับคืนเงิน "+(hit.cn_no||"ใบลดหนี้")+" — ถ้าโอนคืน ให้ลงรายจ่ายหมวด \"โอนเงินคืนลูกค้า\""; } R.cpHint=cpHint;
    var noMoney=[], raUsed={}; /* v0.5.0 */
    var billByNo={}; (D.bills||[]).forEach(function(z){ billByNo[z.no]=z; });
    var cashC=[]; /* v0.4.4: ผู้สมัครเงินสด {b, part, mixed} — ตัดสินรวมทีเดียวท้ายลูป */
    var cqSeen={}; /* v0.11.0 บิลที่มีแถวในแท็บเช็ค */
    var lateC=[]; /* v0.8.0 บิลเงินสดที่เปิดย้อนหลัง */
    var depC=[], depCn=[]; /* v0.9.3 บิลมีมัดจำ — ส่วนที่เหลือเป็นเงินสดวันนี้หรือยัง · depCn = บิลมัดจำที่มีคืนเงินตามใบลดหนี้ */
    var fcAmt=[]; /* v0.10.1 ยอดบิลที่จัดเป็นลงบัญชีจากแท็บลงบัญชีของฟอร์ม (ใช้กันจับยอดเงินสดผิดใบ — Codex r1) */
    /* v0.8.1 (22 ต.ค.69): มัดจำที่รับเป็นเงินสดวันนี้ (RA ใน ACC ช่องเงินสด) — เงินอยู่ในลิ้นชัก + แคชเชียร์ลงในเงินสดของฟอร์มแล้ว
       แต่บิลที่ผูกมัดจำถูกพักทั้งใบ → ยอดบิลเงินสดขาดเท่ามัดจำ · เคส KM6910-0842 7,130 = มัดจำสด RA6910-0006 5,000 + ค้าง 2,130 (21/10) */
    var raCash=(D.raCash||[]).map(function(x){ return {no:String(x.no||""), amt:r2(x.amt), bill:String(x.bill||"").trim(), name:x.name||""}; }).filter(function(x){ return x.amt>0.01; });
    function raCashOf(no){ return raCash.filter(function(x){ return x.bill===no; })[0]||null; }
    function take(arr,amt){ var i=arr.findIndex(function(x){ return Math.abs(num(x)-amt)<=1; }); if(i<0) return false; arr.splice(i,1); return true; }
    function takeX(arr,amt,st){ var i=arr.findIndex(function(x){ return Math.abs(num(x)-amt)<=1; }); if(i<0) return false; var v=num(arr[i]); if(Math.round(v*100)!==Math.round(num(amt)*100)) st.inexact=1; st.real=r2((st.real||0)+v); arr.splice(i,1); return true; } /* v0.10.7 r3: เหมือน take (เลือกตัวเดียวกัน) + จดยอดจริงที่จับได้ */
    /* v0.4.9: เงินที่โอนเข้ามาก่อนวันออกบิล ผูกกับเลขบิลนี้แล้ว — ใช้ก่อนยอดของวันนี้ (กันไปกินยอดวันนี้ของบิลอื่นที่ยอดเท่ากัน) */
    var pre={}; Object.keys(D.pre||{}).forEach(function(k){ pre[k]=(D.pre[k]||[]).slice(); });
    /* v0.5.0 (2): ส่วนที่โอนเกินยอดค้าง = มัดจำ RA ในชีตโอนที่ไปหักบิลอื่นของลูกค้าเดียวกันวันนี้ (ใช้แต่ละ RA ได้ครั้งเดียว) */
    function raExcess(b,ex){
      var L=(D.xfer||[]); for(var i=0;i<L.length;i++){ var x=L[i]; if(!x.ra||raUsed[x.ra+"|"+x.bill]||x.bill===b.no) continue;
        var ob=billByNo[x.bill]; if(!ob||ob.cus!==b.cus||!(num(ob.dep)>0)) continue;
        if(Math.abs(r2(num(x.knv)+num(x.ksk))-ex)<=1){ raUsed[x.ra+"|"+x.bill]=1; return {ra:x.ra, bill:x.bill}; } }
      return null;
    }
    /* v0.5.7 (13 ต.ค.69): ลูกค้าจ่ายเต็มบิลแล้วคืนของ — ACC หักยอดค้างด้วยใบลดหนี้ (บิลเดิม) และคืนเงินสดจากลิ้นชัก
       ส่วนที่จ่ายเกินยอดค้าง = เงินสดที่คืนตามใบลดหนี้ (ช่อง "คืนสดจริง" ในตารางคุม CN) ไม่ใช่เงินเกิน · เคส 0386 กราเซีย / 0402 มีคุณ 12 ต.ค.69 */
    function cnBack(b){ var c=RF.on? num((RF.by[b.no]||{}).cn) : num((D.cnCash||{})[b.no]); var red=r2(num(b.tot)-num(b.out)); if(!(c>0.5)||!(red>0.5)) return 0; return r2(Math.min(c,red)); }
    function cnNos(b){ var L=RF.on? ((RF.by[b.no]||{}).cns||[]) : []; return L.length? " ("+L.join(", ")+")" : ""; }
    function cnLbl(b){ var p=RF.on? ((RF.by[b.no]||{}).pay||{}) : {}; if(p.deposit&&!p.cash&&!p.transfer) return "เก็บเป็นมัดจำ"; return (p.transfer&&!p.cash? "โอนคืน" : p.transfer&&p.cash? "คืนสด/โอนคืน" : "คืนสด")+(p.deposit?"/เก็บเป็นมัดจำ":""); }
    /* v0.10.4: เงินสดเกินที่เก็บเป็นมัดจำ — ลูกค้าจ่ายเงินสดมากกว่ายอดบิล ส่วนเกินอยู่ในลิ้นชัก (นับในเงินสดฟอร์มแล้ว) */
    function dcoOf(b){ return RF.on? num((RF.by[b.no]||{}).dco) : 0; }
    function rasOf(b){ var L=RF.on? ((RF.by[b.no]||{}).ras||[]) : []; return L.length? " "+L.join(", ") : ""; }
    /* v0.11.2 แถวแท็บร้านค้าเงินสดของฟอร์ม (เลขบิล KM/RA + ยอด) — load() ส่งมาเฉพาะเมื่อฟอร์มไม่ได้แก้หลังยืนยันผลตรวจ (ไม่งั้น [] = คิดทางเดิม) */
    var fsc=(D.formScash||[]), fscN={}; fsc.forEach(function(r){ fscN[r.bill]=(fscN[r.bill]||0)+1; });
    function scRow(no){ return fscN[no]===1? fsc.filter(function(r){ return r.bill===no; })[0] : null; }
    function scOne(b){ var r=scRow(b.no); if(!r || b.dep>0 || b.retail) return false;
      if(Math.abs(r2(r.amt)-r2(b.out+cnBack(b)+dcoOf(b)))>0.01) return false;
      if((D.acct||[]).some(function(n){ return billKey(n)===b.no; }) || (D.formCredit||[]).some(function(x){ return x.bill===b.no; })) return false;
      if((D.xfer||[]).some(function(x){ return billKey(x.bill)===b.no; }) || (D.chqd||[]).some(function(c){ return c.bill===b.no; })) return false;
      return true; }
    /* r2 (Codex r1 #1 #5 #6): ใช้ทางนี้เฉพาะลูกค้าที่ชื่อชนรายชื่อลงบัญชี และต้องแยกได้ชัดว่าใบไหนลงบัญชี:
       ยอดลงบัญชีของชื่อนี้ในรายการที่ยืนยันแล้ว (rev_form_check ส่วน account · compare_amount) = ยอดค้างรวมของบิลอื่นของลูกค้านี้วันนี้ (ไม่อยู่ในแท็บร้านค้า) พอดี
       + บิลอื่นไม่มียอดเท่ากับบิลในแท็บร้านค้า (สลับเลขบิลกันได้ = กำกวม) · ไม่ผ่าน = ทางเดิม (ทั้งลูกค้าเป็นลงบัญชี) · เก็บผลใน scSet ของการคำนวณครั้งนี้ (ไม่ติดธงในบิล) */
    var scSet={};
    (function(){ var byCus={}; (D.bills||[]).forEach(function(b0){ if(!b0.cus || b0.cus===RETAIL_CUS) return; var ap=apprMap[b0.no]; /* บิลที่ตัดแล้วใช้ยอดที่ตัด (เหมือนในลูป v0.9.7) */
        var b={no:b0.no, name:b0.name, tot:b0.tot, dep:b0.dep, out:(ap && ap.status==="cut")? r2(num(ap.amount)) : r2(b0.out)}; (byCus[b0.cus]=byCus[b0.cus]||[]).push(b); });
      /* r3 (Codex r2): ชื่อต้องตรงกันทั้งชื่อ (norm เท่ากัน ไม่ใช่แค่เป็นส่วนหนึ่ง) · ชื่อนี้ต้องเป็นของลูกค้ารหัสเดียววันนี้ · ตรวจชุดยอดกำกวม · ยอดแท็บร้านค้าปัจจุบันต้องตรงรายการที่ยืนยันแล้วทีละแถว */
      var nmEq=function(a,b){ return !!norm(a) && norm(a)===norm(b); };
      var raN={}; raCash.forEach(function(r){ raN[r.no]=(raN[r.no]||0)+1; });
      function sums(A){ var o=[]; for(var m=1;m<(1<<A.length);m++){ var s0=0; for(var j=0;j<A.length;j++) if(m&(1<<j)) s0+=A[j]; o.push(r2(s0)); } return o; }
      if(Object.keys(raN).some(function(k){ return raN[k]!==1; })) return; /* r4 (Codex r3): มีเลข RA ซ้ำในมัดจำเงินสดวันนี้ (raSum อาจนับซ้ำ) = ไม่ใช้ทางใหม่ทั้งวัน */
      Object.keys(byCus).forEach(function(cu){ var L=byCus[cu], nm=L[0].name;
        if(!(D.acct||[]).some(function(n){ return nameHit(n,nm); })) return;
        if(L.some(function(b){ return b.name!==nm; })) return;
        if(Object.keys(byCus).some(function(c2){ return c2!==cu && byCus[c2].some(function(b){ return nmEq(b.name,nm); }); })) return; /* ชื่อเดียวกันหลายรหัส = พัก */
        var mine=L.filter(function(b){ return scOne({no:b.no, out:b.out, dep:r2(b.dep), tot:b.tot, retail:false}); }), oth=L.filter(function(b){ return mine.indexOf(b)<0; });
        if(!mine.length || !oth.length || mine.length>6 || oth.length>8) return; /* r4 (Codex r3): จำกัดจำนวนบิล — ชุดยอดไม่เกิน 63 × (255+255) คู่ · เกิน = ทางเดิม */
        /* ยอดลงบัญชีของลูกค้านี้ (ชื่อตรงทั้งชื่อ) = ยอดค้างรวมของบิลอื่นพอดี */
        var seen={}, crSum=0, rows=(D.acctRows||[]).filter(function(x){ return nmEq(x.name,nm); });
        if(!rows.length) return;
        rows.forEach(function(x){ var k=r2(x.amt).toFixed(2); if(seen[k]) return; seen[k]=1; crSum=r2(crSum+r2(x.amt)); });
        var othSum=r2(oth.reduce(function(a,b){ return a+r2(b.out); },0));
        if(!(crSum>0.005) || Math.abs(crSum-othSum)>0.01) return;
        /* กำกวมแบบชุด: มีชุดบิลในแท็บร้านค้ากับชุดบิลอื่น (ยอดค้าง หรือยอดเต็ม) ที่ยอดรวมเท่ากัน = สลับกันได้ ไม่รู้ว่าใบไหนจ่ายจริง */
        /* r5 (Codex r4): บิลอื่นแต่ละใบเลือกได้ 3 แบบ (ไม่เอา / ยอดค้าง / ยอดเต็ม) รวมชุดผสม — ≤3^8 = 6,561 ชุด × 63 */
        var sM=sums(mine.map(function(b){ return r2(b.out); })), sO=[0];
        oth.forEach(function(b){ var nx=[]; sO.forEach(function(v){ nx.push(v, r2(v+r2(b.out)), r2(v+r2(b.tot))); }); sO=nx; });
        sO=sO.filter(function(v){ return v>0.005; });
        if(sM.some(function(x){ return sO.some(function(y){ return Math.abs(x-y)<=1; }); })) return;
        /* แท็บร้านค้าปัจจุบัน (บิลของลูกค้านี้ + RA ที่ผูกบิลลูกค้านี้) = แถวร้านค้าเงินสดในรายการที่ยืนยันแล้ว (rev_form_check ส่วน shop_cash ชื่อนี้ · declared_amount) ทีละแถว */
        var inCus={}; L.forEach(function(b){ inCus[b.no]=1; });
        var raMine=raCash.filter(function(r){ return inCus[r.bill] && scRow(r.no); });
        if(raMine.some(function(r){ return raN[r.no]!==1; })) return;
        var cur=mine.map(function(b){ return r2(scRow(b.no).amt); }).concat(raMine.map(function(r){ return r2(scRow(r.no).amt); })).sort(function(a,b){ return a-b; });
        var dec=(D.scDecl||[]).filter(function(x){ return nmEq(x.name,nm); }).map(function(x){ return r2(x.amt); }).sort(function(a,b){ return a-b; });
        if(cur.length!==dec.length || cur.some(function(v,i){ return Math.abs(v-dec[i])>0.01; })) return;
        mine.forEach(function(b){ scSet[b.no]=1; }); }); })();
    function scBill(b){ return !!scSet[b.no] && scOne(b); }
    function takePre(bill,amt){ var L=pre[bill]||[]; var i=L.findIndex(function(x){ return Math.abs(num(x.amt)-amt)<=1; }); if(i<0) return null; return L.splice(i,1)[0]; }
    (D.bills||[]).forEach(function(b){
      b.out=r2(b.out); b.dep=r2(b.dep); b.retail=(b.cus===RETAIL_CUS);
      var ap=apprMap[b.no];
      /* v0.9.7 (27 ต.ค.69): บิลที่ตัดแล้ว ยังต้องนับเข้าด่านของวัน (เงินสดในฟอร์ม/เงินโอนใน K+ เป็นของทั้งวัน) — เดิมข้ามไปเลย
         ทำให้วันที่ตัดไปบางส่วนแล้ว บิลที่เหลือไม่มีทางผ่านด่านเงินสด (เคส 24/10 ตัด 50 ใบแล้ว เหลือ 1040/1049 เทียบ 32 กับฟอร์ม 30,830)
         → คิดต่อเหมือนยังไม่ตัด โดยใช้ยอดที่ตัดไปเป็นยอดบิล (หลังซิงก์ ACC ยอดค้างเป็น 0 แล้ว) แล้วท้ายฟังก์ชันย้ายออกจากทุกรายการ ไปอยู่ "ตัดแล้ว" อย่างเดียว */
      if(ap && ap.status==="cut"){ R.cut.push({b:b,ap:ap}); b._cut=true; b.out=r2(num(ap.amount)); if(!(b.out>0.01)) return; }
      if(b.out<=0.01){
        /* v0.7.0: บิลเงินสดที่คืนของจนคงค้าง 0 (เคส 0738) — เงินสดที่ลูกค้าจ่ายยังอยู่ในช่องเงินสดของฟอร์ม และเงินที่คืนอยู่ในช่องคืนเงิน → นับเข้ายอดบิลเงินสด */
        if(RF.on && RF.by[b.no] && RF.by[b.no].own>0.5 && !(D.xfer||[]).some(function(x){ return x.bill===b.no; }) && b.cus!==SHOPEE_CUS && b.cus!==UPK_CUS && !(b.dep>0) && (b.retail || !(D.acct||[]).some(function(n){ return nameHit(n,b.name); }))) R.cashExtra.push({b:b, amt:r2(Math.min(RF.by[b.no].own, num(b.tot)))});
        R.done.push({b:b}); return; }
      /* v0.9.7: อนุมัติแล้วแต่ยังไม่ตัด — คิดต่อเหมือนบิลปกติ (นับเข้าด่านของวัน + รู้ว่าตอนนี้ยังผ่านไหม → R.apprCheck) แล้วท้ายฟังก์ชันย้ายกลับไป "อนุมัติแล้ว" */
      if(ap && ap.status==="approved"){ R.appr.push({b:b,ap:ap}); b._apr=true; }
      /* v0.9.5 (26 ต.ค.69): บิลผิดรูปแบบใน ACC (เลขไม่ใช่ KMxxxx-n / ยอดรวมไม่เป็นบวก / ค้างเกินยอดบิล) — เคส 00010 คุณ 1 16 บาท 24/10 ไม่มีรายการสินค้า (บั๊ก ACC-BILLING)
         → ธงแยก ไม่นับเข้ากองเงินสด ไม่เสนอให้ตัด (กองเงินสดปลีกยังใช้ยอดนี้จับกลุ่มบิลยอดเท่ากัน — ดู rcMatch) */
      var badW=!billSeq(b.no)? "เลขบิลไม่ใช่รูปแบบ KM" : !(num(b.tot)>0)? "ยอดบิลไม่เป็นบวก" : b.out>r2(b.tot)+0.01? "ยอดค้างเกินยอดบิล" : null;
      if(badW){ R.bad.push(b); R.h.push({b:b, bad:true, why:"บิลผิดรูปแบบใน ACC — ตรวจในเครื่อง ("+badW+") · ไม่นับเข้ากองเงินสด ไม่เสนอให้ตัด"}); return; }
      if(b.cus===SHOPEE_CUS){ R.s.push({b:b,why:"Shopee — ตัดตามวันที่ Shopee โอนเงินเข้า"}); return; }
      if(b.cus===UPK_CUS){ R.s.push({b:b,why:"UPK — ตัดตามยอดที่ UPK จ่ายจริง (ไม่ใช่เงินสดหน้าร้าน)"}); return; }
      /* v0.11.0 บิลที่แคชเชียร์ลงในแท็บเช็ค = จ่ายด้วยเช็ค (ไม่ใช่เงินสด ไม่หาเงินใน K+/สเตทเมนต์) · ลงปนโอน/ลงบัญชี/คืนเงิน = พัก */
      var cqs=(D.chqd||[]).filter(function(c){ return c.bill===b.no; });
      if(cqs.length){ cqSeen[b.no]=1;
        var cqMix=!!(D.chqOther||{})[b.no] || (D.xfer||[]).some(function(x){ return billKey(x.bill)===b.no; }) || (D.formCredit||[]).some(function(r){ return r.bill===b.no; }) || (D.acct||[]).some(function(n){ return billKey(n)===b.no; }) || dcoOf(b)>0.5 || !!(RF.on && RF.by[b.no]) || cnBack(b)>0;
        var J=D.chqStale? {why:D.chqStale} : cqMix? {why:"บิลนี้ลงเช็คร่วมกับเงินสด/โอน/ลงบัญชี/คืนเงิน — รอคุณหลิง"} : chqJudge(cqs, b.out, D.chqCk, date0, " (แท็บเช็ค)");
        if(!J.ok){ R.h.push({b:b, why:"🧾 "+J.why, chq:true}); return; }
        R.t.push({b:b, method:J.method, src:J.src, chq:{bank:J.c.bank, no:J.c.no, kind:J.c.kind}, rg:obTag(date0)+"-Q"}); return; }
      /* v0.8.0 (21 ต.ค.69): ลูกค้าปลีกลงบัญชี — ชีตลงบัญชีช่องลูกค้าปลีกใส่เลขบิล (rev_credit_bills.customer = เลขบิล) → ไม่ต้องตัดวันนี้
         เคส KM6910-0824 บิล 2,640 = มัดจำ RA6910-0005 1,320 + ลงบัญชี 1,320 (เดิมพักว่า "มีมัดจำ — รอลูกค้าจ่ายครบ") */
      /* v0.10.1 (2 พ.ย.69 คุณหลิงสั่ง): หรือเลขบิลนี้อยู่ในแท็บลงบัญชีของฟอร์ม ยอดเท่ายอดค้าง (หลังหักมัดจำ) ±1 — เคส KM6910-1374 31/10 มัดจำ RA6910-0011 16,800 + ลงบัญชี 16,800
         (เดิมตกไปทางบิลมัดจำ → พักว่า "อาจเงินสดขาด") · ยอดไม่เท่า = คิดทางเดิม */
      var inAcct=b.retail && (D.acct||[]).some(function(n){ return billKey(n)===b.no; });
      var inFc=b.retail && !inAcct && (D.formCredit||[]).some(function(r){ return r.bill===b.no && Math.abs(r2(r.amt)-b.out)<=1; });
      if(inFc) fcAmt.push(b.out);
      if(inAcct || inFc){ R.s.push({b:b,why:"ลงบัญชี "+TH(b.out)+" — ตัดเมื่อลูกค้าจ่ายจริง"+(b.dep>0?" · หักมัดจำแล้ว "+TH(b.dep):"")}); return; }
      /* v0.11.2 (12 ธ.ค.69 เคส 11/12 KM6912-0584 คุณพิมพ์รวี 1,620): ลูกค้าร้านค้าคนเดียวกันมีอีกบิลลงบัญชี (0587 มัดจำสด 2,000 + ลงบัญชี 5,560) → ชื่ออยู่ในรายชื่อลงบัญชี
         เดิมจัดทุกบิลของลูกค้านั้นเป็นลงบัญชี ทั้งที่แคชเชียร์ลงบิล 0584 ในแท็บร้านค้าเงินสดตรงเลขบิล → ด่านเงินสดขาด 1,620 กองปลีกพักทั้งกอง
         → บิลที่อยู่ในแท็บร้านค้าเงินสดของฟอร์มตรงเลขบิล 1 แถว ยอด = ยอดเงินสดของบิล และไม่มีเลขบิลนี้ในลงบัญชี/แท็บลงบัญชี = ไม่ใช้ชื่อตัดสินว่าลงบัญชี ไปคิดเป็นเงินสดตามปกติ (ด่านเงินสด/ร้านค้าเงินสดยังตรวจครบ) */
      if(!b.retail && scBill(b)){ /* ไปคิดเป็นเงินสดตามปกติ */ }
      else if(!b.retail && (D.acct||[]).some(function(n){ return nameHit(n,b.name); })){ R.s.push({b:b,why:"ลงบัญชี — ตัดเมื่อลูกค้าจ่ายจริง"}); return; }
      var xs=(D.xfer||[]).filter(function(x){ return x.bill===b.no && !x.ra; });
      if(xs.length && dcoOf(b)>0.5){ R.h.push({b:b, why:"เงินสดเกิน "+TH(dcoOf(b))+" เก็บเป็นมัดจำ"+rasOf(b)+" แต่บิลนี้มีเงินโอนด้วย — ต้องตรวจเอง"}); return; } /* r3 Codex r2 #4: รับผสม ไม่จับคู่อัตโนมัติ */
      if(xs.length){
        var got=0, src=[], raHit=null, wrong=[], wrongAmt=0, xst={}; /* v0.10.7 r3: xst = ยอดที่จับได้ตรงตัวไหม (เสนอใหม่ใช้ยอดที่จับคู่จริงเท่านั้น · Codex r2 #1) */
        xs.forEach(function(x){
          var kv=num(x.knv), ks=num(x.ksk);
          var pk, ps;
          if(kv>0){ if((pk=takePre(b.no,kv))){ xst.pre=1; got+=kv; src.push(preLbl(pk,date0)+" "+TH(kv)); } else if(takeX(kp,kv,xst)){ got+=kv; src.push("K+ "+TH(kv)); } else if(take(bk,kv)){ wrongAmt+=kv; wrong.push("เงินเข้าจริงทางกสิกร "+TH(kv)+" (แคชเชียร์ลงช่อง K+)"); } }
          if(ks>0){ if((ps=takePre(b.no,ks))){ xst.pre=1; got+=ks; src.push(preLbl(ps,date0)+" "+TH(ks)); } else if(takeX(bk,ks,xst)){ got+=ks; src.push("เข้ากสิกร "+TH(ks)); } else if(take(kp,ks)){ wrongAmt+=ks; wrong.push("เงินเข้าจริงทาง K+ "+TH(ks)+" (แคชเชียร์ลงช่องกสิกร)"); } }
          /* v0.6.0: หาในช่องที่แคชเชียร์ลงไม่เจอ แต่เจอยอดนี้ในอีกบัญชี → จองยอดไว้ให้บิลนี้ แต่ไม่ตัด ให้แคชเชียร์แก้ไฟล์ Excel ก่อน */
        });
        got=r2(got); b._xGot=(xst.inexact||xst.pre||wrong.length)? null : r2(xst.real||0); /* เงินที่จับคู่ได้ตรงตัวจาก K+/สเตทเมนต์ของวันนี้ (มีเงินก่อนวันเปิดบิล/ลงผิดช่อง/ยอดคลาด = null) */
        if(wrong.length && Math.abs(r2(got+wrongAmt)-b.out)<=1){ R.h.push({b:b, why: wrong.join(" + ")+" — โปรดแก้รายการในไฟล์ Excel แล้วอัปเอกสารใหม่", fix:true}); return; }
        var ovR=RF.on? num((RF.by[b.no]||{}).ov) : 0; /* v0.7.0 ลูกค้าโอนเกิน ร้านคืนส่วนเกิน (ใบคืนเงิน) */
        if(ovR>0.5 && Math.abs(got-ovR-b.out)<=1){ RF.ovUsed[b.no]=1; R.t.push({b:b, method:"เงินโอน", src:src.join(" + ")+" · คืนเงินโอนเกิน "+TH(ovR)+" (ใบคืนเงิน)"}); return; }
        /* v0.10.4: โอนเกิน เก็บเป็นมัดจำ (ไม่มีเงินออก) — ทั้งก้อน หรือคืนบางส่วน + เก็บมัดจำส่วนที่เหลือ */
        var dovR=RF.on? num((RF.by[b.no]||{}).dov) : 0;
        if(dovR>0.5 && Math.abs(got-ovR-dovR-b.out)<=1){ RF.ovUsed[b.no]=1; R.t.push({b:b, method:"เงินโอน", src:src.join(" + ")+(ovR>0.5?" · คืนเงินโอนเกิน "+TH(ovR):"")+" · ส่วนเกิน "+TH(dovR)+" เก็บเป็นมัดจำ"+rasOf(b)}); return; }
        if(Math.abs(got-b.out)<=1) R.t.push({b:b, method:"เงินโอน", src:src.join(" + ")+(b.dep>0?" · หักมัดจำแล้ว "+TH(b.dep):"")});
        else if(got>0 && got<b.out-1 && !(b.dep>0)) cashC.push({b:b, part:r2(b.out-got), mixed:src.join(" + ")}); /* v0.4.4: จ่ายผสม — ส่วนที่เหลือเป็นเงินสด */
        /* v0.9.6 (27 ต.ค.69): ป้ายหลักฐานบอกเลขใบลดหนี้ + ช่องทางคืน เช่น "K+ 3,100 − คืนสด 465 (CN6910-0032)" · ยอดอนุมัติ = ยอดค้าง ACC (b.out) เหมือนเดิม — เคสรำพัด KM6910-1043 */
        else if(got>b.out+1 && cnBack(b)>0 && Math.abs(got-b.out-cnBack(b))<=1) R.t.push({b:b, method:"เงินโอน", src:src.join(" + ")+" − "+cnLbl(b)+" "+TH(cnBack(b))+cnNos(b)+" = ยอดค้าง ACC "+TH(b.out)});
        else if(got>b.out+1 && (raHit=raExcess(b, r2(got-b.out)))) R.t.push({b:b, method:"เงินโอน", src:src.join(" + ")+" · ส่วนเกิน "+TH(got-b.out)+" = มัดจำ "+raHit.ra+" (หักบิล "+raHit.bill+")"});
        else if(!got){ var hh={b:b, why:"หาเงินโอนเข้าไม่เจอใน K+/สเตทเมนต์"}; R.h.push(hh);
          var sk=0, ss=0; xs.forEach(function(x){ sk+=num(x.knv); ss+=num(x.ksk); }); noMoney.push({h:hh, b:b, knv:r2(sk), ksk:r2(ss)}); }
        /* v0.9.6: ทางสุดท้าย (พักอยู่แล้วเหมือนเดิม) — แค่บอกเหตุผลชัดขึ้นเมื่อเงินเข้าเท่ายอดบิลเต็ม แต่ ACC ลดหนี้บิลนี้ไป และกล่องคืนเงินยังไม่มีแถว (Codex r1: ไม่ขวางทาง RA/อื่นที่อยู่ก่อนหน้า) */
        else if(got>b.out+1 && !(cnBack(b)>0) && !(b.dep>0) && r2(num(b.tot)-b.out)>0.5 && Math.abs(got-num(b.tot))<=1 && Math.round(r2(xs.reduce(function(a,x){ return a+num(x.knv)+num(x.ksk); },0))*100)===Math.round(got*100)) /* r5 Codex r4 #2: จับได้บางก้อน → ไปป้าย "หาเงินโอนเจอบางส่วน" (ยังพักเหมือนเดิม) */ R.h.push({b:b, why:"เงินเข้า "+TH(got)+" มากกว่ายอดค้าง ACC "+TH(b.out)+" อยู่ "+TH(got-b.out)+" (บิลถูกลดหนี้/หักไปแล้ว) — ถ้าคืนเงินลูกค้าตามใบลดหนี้แล้ว ให้ลงกล่องคืนเงิน (เลขใบลดหนี้) ก่อน · ยังไม่ลง = ยังไม่ตัด"});
        else { var dfx=r2(got-b.out), shSum=r2(xs.reduce(function(a,x){ return a+num(x.knv)+num(x.ksk); },0));
          if(Math.round(shSum*100)!==Math.round(got*100)){ R.h.push({b:b, diff:dfx, why:"หาเงินโอนเจอบางส่วน: ชีตโอนลง "+TH(shSum)+" เจอใน K+/สเตทเมนต์ "+TH(got)+" · ยอดค้าง "+TH(b.out)+" — ตรวจก้อนที่หาไม่เจอก่อน (ยังสรุปว่าโอนเกิน/ขาดไม่ได้)"}); return; } /* r4 Codex r3 #2 */ /* v0.10.7 (18 พ.ย.69 คุณหลิง เคส 0580): ป้ายบอกส่วนต่างชัด ๆ + บอกทางให้ระบบเสนอใหม่ (เดิม "เงินเข้า … ไม่เท่ายอดค้าง …") */
          R.h.push({b:b, diff:dfx, why: dfx>0? "โอนเกิน "+TH(dfx)+" (เงินเข้า "+TH(got)+" · ยอดค้าง "+TH(b.out)+") — ทอน/คืนส่วนเกินให้ลูกค้าแล้ว? ลงกล่องคืนเงิน \"คืนเพราะโอนเกิน\" "+TH(dfx)+" แล้วระบบจะตรวจบิลนี้ใหม่ · ยังไม่ลง = ยังไม่ตัด"
            : "โอนขาด "+TH(-dfx)+" (เงินเข้า "+TH(got)+" · ยอดค้าง "+TH(b.out)+(b.dep>0?" · หักมัดจำแล้ว "+TH(b.dep):"")+") — พักรอคุณหลิง"}); }
        return;
      }
      /* v0.9.3 (24 ต.ค.69): บิลมีมัดจำ ส่วนที่เหลืออาจจ่ายเป็นเงินสดวันนี้ (เคส 0986 23/10 มัดจำสด 10,182 + สด 2,000) หรือยังไม่จ่าย (เคส 0842 21/10 จ่าย 2,130 วันที่ 23/10)
         → แยกไว้ก่อน นับส่วนที่เหลือเป็นเงินสดเฉพาะเมื่อรวมแล้วเงินสดในฟอร์มตรงพอดี (ตัดสินท้ายลูป) · มัดจำนับแค่ใน raSum (มัดจำสดวันนี้) ไม่นับซ้ำ */
      if(b.dep>0 && dcoOf(b)>0.5){ R.h.push({b:b, why:"เงินสดเกิน "+TH(dcoOf(b))+" เก็บเป็นมัดจำ"+rasOf(b)+" แต่บิลนี้หักมัดจำด้วย — ต้องตรวจเอง"}); return; }
      if(b.dep>0){ var rcD=raCashOf(b.no);
        if(cnBack(b)>0){ depCn.push(b); R.h.push({b:b, why:(rcD? "มัดจำเงินสด "+TH(rcD.amt)+" รับวันนี้ ("+rcD.no+") นับในเงินสดแล้ว" : "หักมัดจำแล้ว "+TH(b.dep))+" · มีคืนเงินตามใบลดหนี้ "+TH(cnBack(b))+" ด้วย — ต้องตรวจเอง"}); return; } /* มัดจำ + ใบลดหนี้คืนเงิน ไม่จับคู่อัตโนมัติ — และระงับการจับคู่บิลมัดจำ/ย้อนหลังใบอื่นทั้งวัน (กันเงินของใบนี้ไปตัดใบอื่น) */
        depC.push({b:b, part:b.out, rc:rcD}); return; }
      var cb0=cnBack(b);
      /* v0.8.0: บิลเปิดย้อนหลัง = ลงวันที่วันนี้ แต่เลขบิลอยู่หลังบิลแรกของวันถัดไป (เปิดหลังตัดรอบ 15:30 แล้วย้อนวันที่) — แยกไว้ก่อน ตัดสินท้ายลูป */
      var sq=billSeq(b.no), nf=billSeq(D.nextFirst);
      if(sq && nf && sq.p===nf.p && sq.n>nf.n){ lateC.push({b:b, part:r2(b.out+cb0+dcoOf(b)), cnb:cb0, dco:dcoOf(b)}); return; }
      cashC.push({b:b, part:r2(b.out+cb0+dcoOf(b)), cnb:cb0, dco:dcoOf(b)});
    });
    /* v0.11.0 แถวแท็บเช็คที่เลขบิลไม่ใช่บิลของวันนี้ใน ACC — บอกในรายการพัก (ไม่ตัด) */
    (D.chqd||[]).forEach(function(c){ if(cqSeen[c.bill] || billByNo[c.bill]) return; cqSeen[c.bill]=1; R.h.push({b:{no:c.bill||"(ไม่มีเลขบิล)", name:"", out:c.amt>0?c.amt:0}, why:"🧾 แท็บเช็คลงบิล "+(c.bill||"-")+" ซึ่งไม่ใช่บิลของวันนี้ใน ACC (ยังไม่ซิงก์/เลขผิด/บิลเก่า) — ไม่ตัด", chq:true}); });
    /* v0.11.4 (26 ธ.ค.69 เคส 25/12 KM6912-1299 คุณ 1): ลูกค้าโอนเต็มก่อนลดหนี้ 6,940 = บิลสุทธิ 6,740 + มัดจำ RA6912-0008 200 (ACC ออกจากใบลดหนี้ของบิลนี้) ฟอร์มแยก 2 แถว
       → บิลที่หาเงินไม่เจอ: รวมแถวบิล + แถว RA ของบิลเดียวกัน ช่องทางเดียวกัน แล้วหาเงินก้อนเดียวยอดตรงถึงสตางค์ · RA ต้องมี 1 แถวในฟอร์ม ยอดเท่าใบมัดจำ ลงวันเดียวกับบิล
       · ยอดบิล ACC ต้องหักใบลดหนี้แล้ว · มีบิลอื่นต้องการก้อนยอดเดียวกันมากกว่าเงินที่มี = พักตามเดิม (ไม่เดา) */
    (function(){ var W=[]; noMoney.forEach(function(n){ var ch=(n.knv>0&&!(n.ksk>0))?"knv":(n.ksk>0&&!(n.knv>0))?"ksk":null, b=n.b; if(!ch || Math.abs(n[ch]-b.out)>0.005) return; /* ยอดบิลในฟอร์มต้องเท่ายอดค้างถึงสตางค์ */
        var L=(D.cnRa||[]).filter(function(l){ return l.bill===b.no && !l.refunded && String(l.ra_date).slice(0,10)===date0; }), rows=[];
        L.forEach(function(l){ var F=(D.raX||[]).filter(function(x){ return x.ra===l.ra; }); if(F.length===1 && Math.abs(num(F[0][ch])-num(l.amt))<=0.005 && Math.abs(F[0].amt-num(l.amt))<=0.005) rows.push(l); });
        if(!rows.length || rows.length!==L.length) return;
        var cn=r2(rows.reduce(function(a,l){ return a+num(l.amt); },0)); if(r2(num(b.tot)-num(b.dep)-b.out)<cn-0.005) return;
        W.push({n:n, ch:ch, rows:rows, sum:r2(n[ch]+cn)}); });
      W.forEach(function(w){ var pool=w.ch==="knv"?kp:bk, eq=function(v){ return Math.round(num(v)*100)===Math.round(w.sum*100); };
        /* เงินก้อนยอดนี้ที่คนผูกกับเรื่องอื่นแล้วในหน้ารอจับคู่ (ไม่ใช่บิลนี้/ใบมัดจำของบิลนี้) = ใช้ไปแล้ว ห้ามนับซ้ำ */
        var taken=(D.raClaims||[]).filter(function(c){ var t=String(c.matched_bill_no||"").toUpperCase().match(/[A-Z]{2}\d{4}-\d{3,5}/g)||[], own=[w.n.b.no].concat(w.rows.map(function(l){ return l.ra; })); return eq(c.amount) && !(t.length && t.every(function(k){ return own.indexOf(k)>=0; })); }).length; /* ผูกกับบิลอื่นด้วยแม้ใบเดียว = ใช้ไปแล้ว */
        w.ok=pool.filter(eq).length-taken>=W.filter(function(z){ return z.ch===w.ch && z.sum===w.sum; }).length && (w.ch==="knv" || (D.bkOwn||[]).some(eq)); });
      W.filter(function(w){ return w.ok; }).forEach(function(w){ var pool=w.ch==="knv"?kp:bk, i=pool.findIndex(function(v){ return Math.round(num(v)*100)===Math.round(w.sum*100); }), h=R.h.indexOf(w.n.h); if(i<0||h<0) return;
        pool.splice(i,1); R.h.splice(h,1); noMoney.splice(noMoney.indexOf(w.n),1);
        R.t.push({b:w.n.b, method:"เงินโอน", src:(w.ch==="knv"?"K+ ":"เข้ากสิกร ")+TH(w.sum)+" = บิลนี้ "+TH(w.n[w.ch])+w.rows.map(function(l){ return " + มัดจำ "+l.ra+" "+TH(num(l.amt))+" (จากใบลดหนี้ "+l.cn+" ของบิลนี้)"; }).join("")}); }); })();
    /* v0.5.0 (1): โอนก้อนเดียวจ่ายหลายบิล — บิลที่หาเงินไม่เจอของลูกค้า (รหัสเดียวกัน ไม่ใช่ลูกค้าทั่วไป) ช่องทางเดียวกัน
       ลองรวมยอดทีละชุด (ชุดใหญ่ก่อน อย่างน้อย 2 บิล) แล้วหาในเงิน K+/สเตทเมนต์ที่ยังไม่ถูกจับคู่ */
    /* v0.8.0 (21 ต.ค.69): ลูกค้าปลีก (คุณ 1) ก็โอนก้อนเดียวจ่ายหลายบิลได้ — แต่รหัสลูกค้าเดียวกันหมดทั้งร้าน
       จึงรวมได้เฉพาะบิลที่เลขติดกัน (ห่างกันไม่เกิน 5 เลข) ชุดละ 2–3 บิล · เคส 0817 85 + 0818 35 = โอนกสิกร 120 (20/10) */
    var grp={}; noMoney.forEach(function(n){ if(!n.b.cus) return; var ch=(n.knv>0&&!(n.ksk>0))?"knv":(n.ksk>0&&!(n.knv>0))?"ksk":null; if(!ch) return;
      var k=n.b.cus+"|"+ch; (grp[k]=grp[k]||[]).push(n); });
    /* ลูกค้าปลีก: แบ่งเป็นกลุ่มบิลเลขติดกัน (ห่างจากบิลก่อนหน้าไม่เกิน 5 เลข) แต่ละกลุ่มคิดแยก */
    Object.keys(grp).forEach(function(k){ var L=grp[k]; if(!L.length||!L[0].b.retail) return; delete grp[k];
      var S=L.filter(function(x){ return billSeq(x.b.no); }).sort(function(a,b){ return billSeq(a.b.no).n-billSeq(b.b.no).n; }), ci=0, prev=null;
      var cnt=0; S.forEach(function(x){ var q=billSeq(x.b.no).n; if((prev!=null && q-prev>5) || cnt>=8){ ci++; cnt=0; } prev=q; cnt++; var kk=k+"|c"+ci; (grp[kk]=grp[kk]||[]).push(x); }); }); /* กลุ่มละไม่เกิน 8 บิล (เกินแบ่งเป็นช่วง) */
    Object.keys(grp).sort(function(a,b){ return (grp[a][0].b.retail?1:0)-(grp[b][0].b.retail?1:0); }).forEach(function(k){ /* ลูกค้าร้านค้าก่อน ลูกค้าปลีกทีหลัง */
      var L=grp[k], ch=k.split("|")[1], pool=(ch==="knv")?kp:bk; if(L.length<2||L.length>8) return;
      var isR=L[0].b.retail;
      var left=L.slice();
      for(var size=Math.min(left.length, isR?3:left.length); size>=2; size--){
        var found=true;
        while(found && left.length>=size){ found=false;
          var n=left.length, masks=[];
          for(var m=1;m<(1<<n);m++){ var c=0; for(var j=0;j<n;j++) if(m&(1<<j)) c++; if(c===size) masks.push(m); }
          for(var mi=0; mi<masks.length; mi++){
            var pick=left.filter(function(_,j){ return masks[mi]&(1<<j); });
            var sum=r2(pick.reduce(function(a,x){ return a+x[ch]; },0));
            var okOut=pick.every(function(x){ return Math.abs(x[ch]-x.b.out)<=1; });
            if(okOut && isR){ var sqs=pick.map(function(x){ var q=billSeq(x.b.no); return q?q.n:NaN; }); okOut=sqs.every(function(v){ return !isNaN(v); }) && (Math.max.apply(null,sqs)-Math.min.apply(null,sqs))<=5; }
            if(okOut && take(pool,sum)){
              var nos=pick.map(function(x){ return x.b.no.slice(-4); }).join("+");
              pick.forEach(function(x){ var i=R.h.indexOf(x.h); if(i>=0) R.h.splice(i,1);
                R.t.push({b:x.b, method:"เงินโอน", grp:nos, src:(ch==="knv"?"K+ ":"เข้ากสิกร ")+"โอนรวม "+TH(sum)+" (จ่ายบิล "+nos+")"+(isR?" · ลูกค้าปลีก เลขบิลติดกัน ดูให้แน่ใจก่อนอนุมัติ":"")}); });
              left=left.filter(function(x){ return pick.indexOf(x)<0; }); found=true; break;
            }
          }
        }
      }
    });
    /* v0.9.8 (28 ต.ค.69 คุณหลิงสั่ง): เงินโอนก่อนวันเปิดบิล — แทน v0.4.9 ข้อ (1) ที่บังคับลงทะเบียนมัดจำ
       บิลที่ยังหาเงินไม่เจอ (หลังลองโอนรวมหลายบิลแล้ว) → หา K+/สเตทเมนต์กสิกรย้อนหลังไม่เกิน 7 วัน ยอดตรงยอดค้าง ±1 · ไม่ตรวจชื่อผู้โอน
       เจอก้อนเดียว + ไม่มีรายการอื่นอ้างยอดเดียวกัน (ชีตโอนของวันเหล่านั้น · เงินรอจับคู่ที่จับคู่บิลอื่นแล้ว · มัดจำที่รับในช่วงนั้น · บิลวันนี้ที่หาเงินไม่เจอยอดเท่ากัน) = พร้อมตัด
       หลายก้อน / มีรายการอื่นอ้าง = พัก ให้คนเลือก (ไม่เดา) · เคส KM6910-1115 เอสพีอินทีเรีย 9,325 เข้ากสิกร 26/10 บิล 27/10 */
    var PM=D.past||null; R.pastHits=[];
    if(PM && Array.isArray(PM.rows)){
      var nmLeft=noMoney.filter(function(n){ return R.h.indexOf(n.h)>=0; });
      nmLeft.forEach(function(n){ var b=n.b, amt=r2(n.knv+n.ksk); if(!(amt>0.5) || Math.abs(amt-b.out)>1) return;
        var P=PM.rows.filter(function(x){ return Math.abs(num(x.amt)-amt)<=1; });
        if(!P.length) return;
        /* รายการที่อ้างยอดเดียวกัน: ยกเว้นเฉพาะรายการเดี่ยวที่อ้างเลขบิลนี้ตรงตัว (ผลรวมหลายบิลที่มีบิลนี้ = ยังนับว่าแย่ง · Codex r13 #6)
           + วันที่ไหนมีแถวชีตโอนของลูกค้าเดียวกันมากเกินคิดผลรวม (any) = เงินของวันนั้นถือว่าอาจถูกใช้แล้ว (Codex r13 #5)
           + แถวชีตโอนวันนี้ของบิลอื่นยอดเท่ากันที่ไม่ได้จับเงินของวันนี้ (รวมบิลที่ตัด/อนุมัติแล้ว — อาจใช้เงินก้อนนี้ไปแล้ว · Codex r13 #3) */
        var tToday={}; R.t.forEach(function(x){ if(!x.past) tToday[x.b.no]=1; });
        var C=pastClaims(PM, P, b.no, date0, D.xfer, tToday); /* v0.9.9 แยกเป็นฟังก์ชัน — ด่านโอนกสิกรในหน้ารายละเอียดวัน/กระดิ่งใช้ตัวเดียวกัน (pastAdj) */
        var lbl=function(x){ return (x.ch==="kp"?"K+ ":"เข้ากสิกร ")+TH(x.amt)+" วันที่ "+dmy(x.d); };
        var i=R.h.indexOf(n.h);
        if(P.length===1 && !C.length){ R.h.splice(i,1); R.t.push({b:b, method:"เงินโอน", past:true, src:lbl(P[0])+" (โอนก่อนวันเปิดบิล)"}); R.pastHits.push({bill:b.no, d:P[0].d, ch:P[0].ch, amt:P[0].amt}); }
        else if(P.length>1) n.h.why="หาเงินวันนี้ไม่เจอ · ย้อนหลัง 7 วันเจอยอด "+TH(amt)+" หลายก้อน ("+P.map(lbl).join(" / ")+") — ให้คนเลือกว่าก้อนไหน";
        else n.h.why="หาเงินวันนี้ไม่เจอ · ย้อนหลังเจอ "+lbl(P[0])+" แต่ยอดนี้มีรายการอื่นอ้างด้วย ("+C.slice(0,3).map(function(c){ return (c.why||"")+(c.bill?" "+String(c.bill).split(/\s*,\s*/).map(function(x){ return /^KM\d{4}-/.test(x)? x.slice(-4) : x; }).join("+"):"")+" "+dmy(c.d); }).join(", ")+") — ให้คนเลือก";
      });
    }
    /* v0.4.4: บิลเงินสดทั้งวันต้องรวมแล้วตรงกับเงินสดในฟอร์ม (±1) ถึงจะพร้อมตัด — ไม่ตรง = พักทั้งก้อน (กันบิลที่ยังไม่จ่ายหลุดเป็นเงินสด เช่น UPK) */
    var raSum=r2(raCash.reduce(function(s,x){ return s+x.amt; },0)); R.raCash=raCash; R.raSum=raSum; /* v0.8.1 */
    var cashSum=r2(cashC.reduce(function(s,x){ return s+x.part; },0)+R.cashExtra.reduce(function(s,x){ return s+x.amt; },0)+raSum); R.cashSum=cashSum;
    var sumOk=(D.cash!=null && Math.abs(cashSum-num(D.cash))<=1);
    /* v0.9.3 (24 ต.ค.69): ยอดเงินสดยังไม่ตรง → หาว่าเงินที่ขาดคือ "ส่วนที่เหลือของบิลมีมัดจำ" (แต่ละใบ) และ/หรือ "บิลเปิดย้อนหลัง" (ทั้งก้อน แบบ v0.8.0) ชุดไหน
       รวมได้เท่าที่ขาดพอดี (±1) ชุดเดียว = นับเป็นเงินสดวันนี้ ตัดได้ · หลายชุด = ไม่เดา ด่านไม่ผ่าน · ไม่มีชุดไหน = ด่านไม่ผ่าน (จับเงินสดขาด/เกินตามเดิม)
       ยอดตรงอยู่แล้ว = ไม่นับส่วนที่เหลือ พักบิลมัดจำ (เคส 0842 21/10 ลูกค้ามาจ่าย 2,130 วันที่ 23/10) ไม่ทำให้บิลอื่นติด
       มัดจำนับแค่ใน raSum (มัดจำเงินสดที่รับวันนี้) — ส่วนนี้นับแค่ b.out ไม่นับมัดจำซ้ำ · เคส 23/10: 48,842 (รวมมัดจำสด 10,182) + 0986 ส่วนที่เหลือ 2,000 = ฟอร์ม 50,842 */
    var lateSum=r2(lateC.reduce(function(s,x){ return s+x.part; },0)), nfS=String(D.nextFirst||"").slice(-4);
    var cand=depC.slice(); if(lateC.length) cand.push({lateAll:true, part:lateSum});
    var depIn=[], lateIn=false, depAmb=0, depMany=0, depNeed=r2(num(D.cash)-cashSum), CAND_MAX=12;
    if(cand.length && !sumOk && D.cash!=null && !depCn.length){
      if(cand.length>CAND_MAX) depMany=cand.length;
      else { var hit=[];
        for(var cm=1; cm<(1<<cand.length) && hit.length<2; cm++){ var cs=0; for(var cj=0; cj<cand.length; cj++) if(cm&(1<<cj)) cs+=cand[cj].part; if(Math.abs(r2(cs)-depNeed)<=1) hit.push(cm); }
        /* v0.10.1 (Codex r1): ชุดที่ตรงมีบิลยอดเท่ากับบิลที่เพิ่งจัดเป็นลงบัญชีจากแท็บลงบัญชี — ถ้าแคชเชียร์ลงบิลนั้นซ้ำทั้งเงินสดและลงบัญชี เงินสดก้อนนี้อาจเป็นของบิลนั้น ไม่ใช่ใบนี้
           → ถือว่ากำกวม (เหมือนก่อนมีกฎแท็บลงบัญชีที่บิลทั้งสองเป็นตัวเลือกยอดเท่ากัน) ไม่เดา */
        /* r2: เทียบเป็นชุด — ใส่บิลที่จัดเป็นลงบัญชีจากแท็บกลับเป็นตัวเลือกสมมติ ถ้ามีชุดที่มีบิลเหล่านั้นอย่างน้อย 1 ใบ อธิบายเงินสดที่ขาดได้เหมือนกัน = กำกวม (เช่น ลงบัญชี 100 เทียบ 60+40) */
        if(hit.length===1 && fcAmt.length){ var ext=cand.map(function(x){ return x.part; }).concat(fcAmt), nc=cand.length;
          if(ext.length>CAND_MAX+4) hit.push(-1);
          else for(var em=1; em<(1<<ext.length); em++){ if(!(em>>nc)) continue; var es=0; for(var ej=0; ej<ext.length; ej++) if(em&(1<<ej)) es+=ext[ej]; if(Math.abs(r2(es)-depNeed)<=1){ hit.push(-1); break; } } }
        if(hit.length===1){ cand.forEach(function(x,j){ if(!(hit[0]&(1<<j))) return; if(x.lateAll){ lateIn=true; lateC.forEach(function(y){ cashC.push(y); }); } else { x.dep=true; cashC.push(x); depIn.push(x); } cashSum=r2(cashSum+x.part); }); sumOk=true; }
        else if(hit.length>1) depAmb=hit.length; }
    }
    var depOut=depC.filter(function(x){ return depIn.indexOf(x)<0; });
    /* v0.8.0: บิลเปิดย้อนหลัง — รวมแล้วยอดเงินสดตรงฟอร์ม = แคชเชียร์ลงฟอร์มแล้ว นับเป็นบิลเงินสดปกติ (ตัดสินร่วมกับบิลมัดจำข้างบน) · ไม่งั้นพักไว้ ไม่ให้ไปทำให้บิลเงินสดอื่นติด */
    R.late=[];
    if(lateC.length && !lateIn) lateC.forEach(function(x){ var h={b:x.b, cash:true, late:true, why:"เปิดบิลย้อนหลัง (เลขบิลอยู่หลังบิล "+nfS+" ของวันถัดไป) — ไม่อยู่ในยอดเงินสดของฟอร์ม ให้แคชเชียร์ลงฟอร์ม Excel แล้วอัปใหม่"}; R.h.push(h); R.late.push(h); });
    R.cashSum=cashSum; R.cashSumOk=sumOk;
    depOut.forEach(function(x){ var b=x.b, rc=x.rc;
      R.h.push({b:b, why:(rc? "มัดจำเงินสด "+TH(rc.amt)+" รับวันนี้ ("+rc.no+") นับในเงินสดแล้ว" : "หักมัดจำแล้ว "+TH(b.dep))
        +" · ส่วนที่เหลือ "+TH(x.part)+(sumOk? " ไม่อยู่ในยอดเงินสดของฟอร์ม — ยังไม่นับว่าลูกค้าจ่าย ตัดเมื่อลูกค้าจ่ายครบ (ถ้าลูกค้าจ่ายแล้ววันนี้ = เงินสดขาด "+TH(x.part)+" ให้ตรวจ)" : " — รอด่านเงินสดของวัน (ดูบนสุด)")}); });
    /* v0.5.1 (9 ต.ค.69): เงินสดร้านค้า — ยอดที่แคชเชียร์ลงช่อง "ร้านค้าเงินสด" ต้องเท่ากับบิลเงินสดของร้านนั้นวันนี้
       ไม่เท่า = ลงผิดช่อง (เงินไปปนในเงินสดลูกค้าปลีก) → พักบิลร้านนั้น + บอกส่วนต่าง ให้แคชเชียร์แก้ฟอร์ม · เคส FFF ลง 945 บิลรวม 970 */
    var shopBad={}, shopOk={}, scRaUsed={}; R.shopWarn=[];
    if(D.shop){
      var grpS={}; cashC.forEach(function(x){ if(x.b.retail) return; var k=x.b.cus||x.b.no; (grpS[k]=grpS[k]||[]).push(x); });
      var rowOf={}, rowUse=[]; /* v0.9.5: แถวร้านค้าเงินสดของแต่ละกลุ่ม + นับว่าแถวไหนถูกหลายกลุ่มใช้ (Codex r1: แถวเดียวรับรองเงินให้หลายร้านไม่ได้) */
      Object.keys(grpS).forEach(function(k){ var L=grpS[k], ri=-1;
        D.shop.forEach(function(sr,i){ if(!sr) return; var bl=String(sr.bills||"").split(/\s*,\s*/); if(L.some(function(x){ return bl.indexOf(x.b.no)>=0; })) ri=i; });
        rowOf[k]=ri; if(ri>=0) rowUse[ri]=(rowUse[ri]||0)+1; });
      Object.keys(grpS).forEach(function(k){
        var L=grpS[k], sum=r2(L.reduce(function(a,x){ return a+x.part; },0)), row=rowOf[k]>=0? D.shop[rowOf[k]] : null;
        var dec=row? r2(num(row.amt)) : 0, d=r2(sum-dec);
        /* v0.11.2: แถวร้านค้าเงินสดรวมตามชื่อลูกค้า (rev_shop_cash_decl) — ถ้าลูกค้าคนเดียวกันมีมัดจำเงินสดวันนี้ลงในแท็บร้านค้าเงินสดด้วย (เคส 11/12: 0584 1,620 + RA6912-0003 2,000 = 3,620)
           ยอดแถวจะเกินบิลเงินสดเท่ามัดจำ ซึ่งนับใน raSum แล้ว → ยอมรับเฉพาะเมื่อชี้ตัวได้ครบ: ทุกบิลในกลุ่มเป็นบิลแท็บร้านค้าตรงเลขบิล (scBill) ยอดตรงทีละบิล
           ส่วนที่เกิน = ผลรวมแถว RA ในแท็บร้านค้าเงินสด ที่เป็นมัดจำเงินสดวันนี้ (rev_cash_deposits) ยอดเท่ากัน และผูกบิลอื่นในแถวเดียวกันนี้ · เลขบิลในแถว = บิลกลุ่มนี้ + บิลที่มัดจำผูกเท่านั้น */
        if(Math.abs(d)>1 && row && rowUse[rowOf[k]]===1 && d<0 && /^\s*-?\d+(\.\d+)?\s*$/.test(String(row.amt))){
          var rbl=String(row.bills||"").split(/\s*,\s*/).filter(Boolean), inL={}; L.forEach(function(x){ inL[x.b.no]=1; });
          var perOk=L.every(function(x){ var r=scRow(x.b.no); return scSet[x.b.no] && r && Math.abs(r2(r.amt)-x.part)<=0.01 && rbl.indexOf(x.b.no)>=0; });
          /* r2 (Codex r1 #2): RA ต้องผูกบิลของลูกค้ารหัสเดียวกันกับกลุ่ม + ชื่อใน ACC ตรง + ใช้อธิบายได้กลุ่มเดียว (scRaUsed) */
          var raR=perOk? raCash.filter(function(r){ var sr=scRow(r.no), ob=billByNo[r.bill]; return rbl.indexOf(r.bill)>=0 && !inL[r.bill] && sr && Math.abs(r2(sr.amt)-r.amt)<=0.01
            && ob && ob.cus===L[0].b.cus && String(r.name||"").replace(/\s+/g," ").trim()===String(L[0].b.name||"").replace(/\s+/g," ").trim() && !scRaUsed[r.no]
            && raCash.filter(function(z){ return z.no===r.no; }).length===1; }) : []; /* r3 (Codex r2): เลข RA ซ้ำในรายการมัดจำ = ไม่ใช้ */
          var raS=r2(raR.reduce(function(a,r){ return a+r.amt; },0));
          if(perOk && raR.length && Math.abs(r2(dec-sum)-raS)<=0.01 && rbl.every(function(n){ return inL[n] || raR.some(function(r){ return r.bill===n; }); })){
            /* ไม่ใส่ shopOk: ทางนี้แค่ไม่พักว่าร้านค้าเกิน — บิลผ่านได้เฉพาะเมื่อด่านเงินสดทั้งวันตรง (ด่านไม่ผ่าน = รอด่าน · ไม่ผ่านแบบ "ร้านค้าตรงบิลพอดี" / ไม่ใช้กักเฉพาะใบ) */
            raR.forEach(function(r){ scRaUsed[r.no]=1; });
            L.forEach(function(x){ x.scRa=raR.map(function(r){ return r.no+" "+TH(r.amt); }).join(", "); });
            return; }
        }
        if(Math.abs(d)<=1){
          /* shopOk = ร้านนี้ลงช่องร้านค้าเงินสดตรงบิลพอดี · แถวนี้ใช้กับกลุ่มเดียว · เลขบิลในแถว = บิลเงินสดของร้านนี้วันนี้ครบทุกใบ ไม่มีเกิน · ยอดเป็นตัวเลขจริง */
          if(row && Math.abs(d)<=0.01 && rowUse[rowOf[k]]===1 && /^\s*-?\d+(\.\d+)?\s*$/.test(String(row.amt))){
            var rb=String(row.bills||"").split(/\s*,\s*/).filter(Boolean).sort().join(","), gb=L.map(function(x){ return x.b.no; }).sort().join(",");
            if(rb===gb && !L.some(function(x){ return scSet[x.b.no]; })) L.forEach(function(x){ shopOk[x.b.no]=1; }); } /* v0.11.2 r2 (Codex r1 #3): บิลที่ข้ามรายชื่อลงบัญชีด้วยแท็บร้านค้า ไม่ใช้ข้อยกเว้นเมื่อยอดรวมไม่ผ่าน */
          return; }
        var nm=L[0].b.name||"", why;
        if(!row) why="ร้านค้าไม่ได้ลงในช่องเงินสดร้านค้า (บิลรวม "+TH(sum)+") → เงินสดลูกค้าปลีกเกิน "+TH(sum)+" — ให้แคชเชียร์ย้ายไปลงช่องร้านค้าเงินสดแล้วอัปใหม่";
        else if(d>0) why="เงินสดร้านค้าลง "+TH(dec)+" แต่บิลรวม "+TH(sum)+" → ร้านค้าขาด "+TH(d)+" · เงินสดลูกค้าปลีกเกิน "+TH(d)+" — ให้แคชเชียร์แก้ฟอร์มแล้วอัปใหม่";
        else why="เงินสดร้านค้าลง "+TH(dec)+" แต่บิลรวม "+TH(sum)+" → ร้านค้าเกิน "+TH(-d)+" · เงินสดลูกค้าปลีกขาด "+TH(-d)+" — ให้แคชเชียร์แก้ฟอร์มแล้วอัปใหม่";
        L.forEach(function(x){ shopBad[x.b.no]=why; });
        R.shopWarn.push({name:nm, bills:L.map(function(x){ return x.b.no; }), declared:dec, sum:sum, diff:d, why:why});
      });
    }
    /* v0.10.7 (18 พ.ย.69 คุณหลิง เคส KM6911-0580): ใบคืนเงินที่ลงหลังกดยืนยันผลตรวจของวัน (เช่น ระบบคืนเงินมีบั๊ก ลงไม่ได้ตอนนั้น มาลงย้อนหลัง)
       ผลตรวจที่ยืนยันแล้วยังจำ "คืนเงินในฟอร์ม" ยอดเดิม → ด่านคืนเงินไม่ผ่าน บิลที่หลักฐานครบแล้วเลยถูกพักเงียบ ๆ
       → ชี้ให้เห็นว่าด่านไม่ผ่านเพราะใบที่ลงทีหลังอย่างเดียว · บิลโอนเกินที่ใบคืนเงิน (โอนเกิน) ลงทีหลังอธิบายส่วนต่างได้พอดี + ใบนับเงินสดตรงเมื่อหักคืนสดที่ลงทีหลัง
         = "เสนอใหม่" (propose) ให้คุณหลิงกดอนุมัติเอง · กฎอัตโนมัติไม่อนุมัติให้ (ยังอยู่ในกองพัก) */
    var LR=lateRefund(D, RF, expCash); R.lateRf=LR;
    if(LR.only && RF.gate) RF.gate+=" · ต่างเท่ากับใบคืนเงินที่ลงหลังยืนยันผลตรวจ "+TH(LR.sum)+" ("+LR.rows.map(function(x){ return "#"+x.id+" "+String(x.bill_no||"").slice(-4); }).join(", ")+") — บันทึกผลตรวจวันนี้ใหม่ให้ฟอร์มนับด้วย";
    /* v0.7.0: บิลที่คืนเงินจนคงค้าง 0 ถูกนับเข้ายอดเงินสด — ถ้าแถวคืนเงินของบิลนั้นมีปัญหา ยอดเงินสดทั้งวันเชื่อไม่ได้ */
    var cxProb=null;
    if(RF.on){ Object.keys(RF.by).forEach(function(bn){ if((RF.by[bn].ov>0.5||RF.by[bn].dov>0.5) && !RF.ovUsed[bn]){ RF.prob[bn]=(RF.by[bn].ov>0.5?"ใบคืนเงินโอนเกิน "+TH(RF.by[bn].ov):"")+(RF.by[bn].dov>0.5?(RF.by[bn].ov>0.5?" + ":"")+"โอนเกินเก็บเป็นมัดจำ "+TH(RF.by[bn].dov):"")+" ไม่ตรงกับเงินที่โอนเข้าบิลนี้"; if(!cxProb) cxProb=bn.slice(-4)+": "+RF.prob[bn]; } }); }
    R.cashExtra.forEach(function(x){ if(!cxProb && RF.prob[x.b.no]) cxProb=x.b.no.slice(-4)+": "+RF.prob[x.b.no]; });
    /* v0.8.1 (22 ต.ค.69): ด่านเงินสดที่เป็นของ "ทั้งวัน" — เก็บข้อความไว้ที่ R.cashGate แสดงบรรทัดเดียวบนหัวรายการ
       แต่ละบิลขึ้นแค่ "รอด่านเงินสดของวัน" (เดิมแปะข้อความยาวซ้ำทุกบิล ดูเหมือนทุกบิลผิด) */
    /* v0.9.4 (26 ต.ค.69): ฟอร์มมียอดลงบัญชี แต่รายชื่อลงบัญชีไม่เข้าระบบ (บันทึกรายการจากฟอร์มไม่สำเร็จ — เคส 24/10 แคชเชียร์อัปฟอร์มหลังแยกสิทธิ์ ฟังก์ชันบันทึกยังรับแค่เจ้าของ/การเงิน)
       → ห้ามเดาว่าบิลร้านค้าที่ไม่มีเงินโอนเป็นเงินสด (24/10 นับบิลลงบัญชีเป็นเงินสดเกิน 38,615 + บิลมัดจำ 1024 ส่วนที่เหลือลงบัญชี) ให้ด่านเงินสดบอกตรงๆ */
    R.declMissing=!!D.declMissing;
    /* v0.9.5b: โหลดรายการจากฟอร์ม/เงินสดร้านค้าไม่ได้ (ฐานตัดคำสั่งช้า) → แยกบิลลงบัญชี/ร้านค้าไม่ได้ ห้ามคิดยอดต่อ (เคส 24/10 15:03 ขึ้น 49,261.5 ทำให้เข้าใจผิด) */
    var declErr=Array.isArray(D.loadErr) && D.loadErr.some(function(i){ return i===9||i===13||i===14; });
    if(declErr) R.declMissing=true;
    R.cashGate = declErr? "โหลดรายการจากฟอร์มของวันนี้ไม่ได้ (ฐานข้อมูลตอบช้า) — ระบบแยกบิลลงบัญชี/ร้านค้าเงินสดไม่ได้ ปิดแล้วเปิดการ์ดใหม่ (F5)"
               : R.declMissing?"รายการจากฟอร์มของวันนี้ยังไม่เข้าระบบ (บันทึกรายการจากฟอร์มไม่สำเร็จ"+(num(D.formAcct)>0.5?" · ฟอร์มมีลงบัญชี "+TH(D.formAcct):"")+") — ระบบแยกบิลลงบัญชี/ร้านค้าเงินสดไม่ได้ ให้อัปฟอร์มของวันนี้ใหม่ (ถ้าเลยเมื่อวานแล้ว ให้เจ้าของ/การเงินอัป)"
               : !proofOk? (D.carry===null? "โหลดยอดยกเงินสดข้ามวันไม่ได้ — ปิดแล้วเปิดการ์ดใหม่ (F5)" : D.proofPending? "มีคำขอแก้ไขยอดเงินสด รออนุมัติ" : D.proof? "ยอดใบนับเงินสดไม่ตรงกับยอดที่ต้องมี "+TH(expCash)+cpHint : "รอรูปใบนับเงินสด")
               : (RF.on && (RF.gate||cxProb))? (RF.gate||cxProb)+" — ต้องตรวจก่อน"
               : !sumOk? "บิลเงินสดรวม "+TH(cashSum)+(raSum>0?" (รวมมัดจำเงินสด "+TH(raSum)+")":"")+" ไม่ตรงกับเงินสดในฟอร์ม "+TH(D.cash)+" — ต้องตรวจก่อน"
                   +(depAmb? " · ส่วนที่เหลือของบิลมีมัดจำ"+(lateC.length?"/บิลเปิดย้อนหลัง":"")+" รวมได้หลายแบบเท่ากับ "+TH(depNeed)+" — ดูว่าใบไหนลูกค้าจ่ายแล้ว"
                     : (depCn.length && cand.length)? " · มีบิลมัดจำ+ใบลดหนี้คืนเงิน ("+depCn.map(function(b){ return b.no.slice(-4); }).join(", ")+") — ตรวจใบนั้นก่อน ระบบจึงไม่จับคู่บิลมัดจำ/บิลเปิดย้อนหลังใบอื่นให้"
                     : depMany? " · บิลมีมัดจำ"+(lateC.length?"/บิลเปิดย้อนหลัง":"")+" "+depMany+" รายการ มากเกินจับคู่อัตโนมัติ (ไม่เกิน "+CAND_MAX+") — ต้องตรวจเอง" : depOut.length? " · บิลมีมัดจำที่ยังไม่นับ: "+depOut.map(function(x){ return x.b.no.slice(-4)+" ค้าง "+TH(x.part); }).join(", ") : "")
               : null;
    /* v0.9.5 (26 ต.ค.69): ด่านเงินสด "กักเฉพาะบิลที่ชี้ตัวได้" แทนกักทั้งวัน — คุณหลิงสั่ง 26 ต.ค.69 14:12 (เคส 24/10 บิลถูกเกือบ 40 ใบติดเพราะ 2 ใบ)
       กองเงินสดปลีก (คุณ 1): เทียบบิลกับยอดในชีต "ง-ส คุณ1" ทีละยอด (rcMatch) → กลุ่มยอดที่บิลมากกว่าฟอร์ม = กักทั้งกลุ่ม (ไม่เดาว่าใบไหน)
       ใช้แบบกักเฉพาะใบได้เมื่อ: ด่านไม่ผ่านเพราะยอดรวมอย่างเดียว (ใบนับ/คืนเงิน/รายการฟอร์มผ่าน) · ไม่มียอดในฟอร์มที่หาบิลคู่ไม่ได้
         · ส่วนต่างของด่าน = ส่วนต่างกองปลีก + ส่วนต่างร้านค้าที่พักแล้ว พอดี (±0.01) · ไม่มีบิลมัดจำ/ย้อนหลังที่จับคู่ไม่ได้
       ไม่เข้าเงื่อนไข = กักกองปลีกทั้งกองแบบเดิม · ร้านค้าเงินสดที่ลงช่องร้านค้าตรงบิลพอดีผ่านได้ (เฉพาะเมื่อใบนับ/คืนเงิน/รายการฟอร์มผ่าน) · รายการฟอร์มไม่เข้าระบบ / ใบนับไม่ตรง = กักทั้งหมดแบบเดิม */
    var RM=rcMatch(cashC, R.bad, D), rcHold={};
    var onlySum=!!R.cashGate && !sumOk && !R.declMissing && proofOk && !(RF.on && (RF.gate||cxProb)) && !depAmb && !depMany && !(depCn.length && cand.length);
    var shopDiff=r2(R.shopWarn.reduce(function(a,w){ return a+w.diff; },0)), gateDiff=r2(cashSum-num(D.cash));
    /* ปล่อยบิลได้เฉพาะเมื่อมียอดชีต ง-ส คุณ1 ที่เก็บจริง (src=form) — ผลประกอบกลับจากผลตรวจเก่า (audit) ใช้ได้แค่พักเพิ่ม · บิลร้านค้าทุกใบต้องตรงแถวของตัวเอง (shopOk) หรือถูกพักแล้ว (shopBad) */
    R.cashPartial=!!(onlySum && D.shop && RM && RM.src==="form" && !RM.orphan.length && Math.abs(r2(RM.diff+shopDiff)-gateDiff)<=0.01
      && cashC.every(function(x){ return x.b.retail || shopOk[x.b.no] || shopBad[x.b.no]; }));
    if(R.cashPartial){
      RM.groups.forEach(function(g){ g.items.forEach(function(it){ if(!it.bad) rcHold[it.b.no]=g.why; }); });
      R.cashGate="บิลเงินสดรวม "+TH(cashSum)+" ต่างจากเงินสดในฟอร์ม "+TH(D.cash)+" = "+TH(gateDiff)+" — ชี้ตัวบิลได้ครบ พักเฉพาะ "+(Object.keys(rcHold).length+Object.keys(shopBad).length)+" บิล ("+Object.keys(rcHold).concat(Object.keys(shopBad)).map(function(n){ return n.slice(-4); }).join(", ")+") บิลเงินสดอื่นผ่านตามปกติ";
    } else if(sumOk && RM && R.bad.some(function(b){ return b.retail; })){
      /* ยอดรวมผ่าน แต่มีบิลผิดรูปแบบของลูกค้าปลีก (พักเพิ่มเท่านั้น ไม่ปล่อยบิลใด · วันที่ไม่มีบิลผิดรูปแบบไม่เข้าทางนี้ = ผลเท่าเดิม) ยอดเท่ากับบิลปลีกใบอื่น และฟอร์มมียอดนั้นน้อยกว่าจำนวนบิล → ไม่รู้ว่าเงินเป็นของใบไหน กักทั้งกลุ่ม */
      RM.groups.forEach(function(g){ if(g.items.some(function(it){ return it.bad; })) g.items.forEach(function(it){ if(!it.bad) rcHold[it.b.no]=g.why; }); });
    } else if(sumOk && !RM && R.bad.some(function(b){ return b.retail; })){
      var badAmt={}; R.bad.forEach(function(b){ if(b.retail) badAmt[r2(b.out).toFixed(2)]=b.no; });
      cashC.forEach(function(x){ var k=r2(x.part).toFixed(2); if(x.b.retail && badAmt[k]) rcHold[x.b.no]="ยอดเท่ากับบิลผิดรูปแบบ "+badAmt[k]+" และไม่มีรายการชีต ง-ส คุณ1 ให้เทียบ — ไม่รู้ว่าเงินเป็นของใบไหน"; });
    }
    var shopPass=onlySum && !R.cashPartial && !!D.shop; /* กองปลีกยังกัก แต่ร้านค้าเงินสดที่ตรงพอดีผ่านได้ */
    cashC.forEach(function(x){
      var b=x.b;
      if(shopBad[b.no]){ R.h.push({b:b, cash:true, why:shopBad[b.no]}); return; }
      if(RF.on && RF.prob[b.no]){ R.h.push({b:b, cash:true, why:RF.prob[b.no]}); return; }
      if(rcHold[b.no]){ R.h.push({b:b, cash:true, rc:true, why:rcHold[b.no]}); return; }
      if(R.cashGate && !R.cashPartial && !(shopPass && shopOk[b.no])) R.h.push({b:b, cash:true, gate:true, why:"รอด่านเงินสดของวัน (ดูบนสุด)"});
      else if(x.dep) R.c.push({b:b, method:"เงินสด", src:(x.rc? "มัดจำเงินสด "+TH(x.rc.amt)+" รับวันนี้ ("+x.rc.no+")" : "หักมัดจำแล้ว "+TH(b.dep))+" + เงินสดส่วนที่เหลือ "+TH(x.part)+" · เงินสดในฟอร์มตรง · ใบนับเงินสดตรงกับยอดที่ต้องมี"});
      else if(x.mixed) R.c.push({b:b, method:"เงินโอน + เงินสด", src:x.mixed+" + เงินสด "+TH(x.part)});
      else R.c.push({b:b, method:"เงินสด", src:"ใบนับเงินสดตรงกับยอดที่ต้องมี"+(x.cnb>0?" · รับ "+TH(x.part)+(cnLbl(x.b)==="เก็บเป็นมัดจำ"?" ใบลดหนี้เก็บเป็นมัดจำ "+TH(x.cnb)+rasOf(x.b):" คืนตามใบลดหนี้ "+TH(x.cnb)):"")+(x.dco>0?" · รับเงินสดเกิน "+TH(x.dco)+" เก็บเป็นมัดจำ"+rasOf(x.b):"")
        +(x.scRa? " · แท็บร้านค้าเงินสดลงตรงเลขบิล (ยอดร้านรวมมัดจำเงินสด "+x.scRa+" ที่นับในมัดจำแล้ว)" : "")
        +(R.cashPartial? (b.retail?" · ยอดตรงกับชีตเงินสดปลีก":" · ร้านค้าเงินสดลงตรงบิล")+" (ด่านเงินสดพักเฉพาะใบที่ชี้ตัวได้)" : (R.cashGate && shopPass)? " · ร้านค้าเงินสดลงตรงบิล (กองเงินสดปลีกยังพัก)" : "")});
    });
    if(shopPass && cashC.some(function(x){ return shopOk[x.b.no] && !shopBad[x.b.no]; })) R.cashGate+=" · ร้านค้าเงินสดที่ลงช่องร้านค้าตรงบิลพอดี ผ่านตามปกติ (พักเฉพาะกองเงินสดปลีก)";
    /* v0.7.0: บิลเงินโอนที่ผูกกับแถวคืนเงิน — มีปัญหารายบิล หรือด่านรวมของวันไม่ผ่าน → พักไว้ */
    R.p=[]; /* v0.10.7 บิลที่เสนอใหม่ (หลักฐานคืนเงินมาทีหลัง) — อยู่ใน R.h ด้วย (กฎอัตโนมัติไม่หยิบ) */
    if(RF.on){ R.t=R.t.filter(function(x){ var no=x.b.no, why=RF.prob[no] || (RF.gate && RF.by[no] ? RF.gate+" — ต้องตรวจก่อน" : null);
      if(why){ var lp=(!RF.prob[no] && RF.gate)? lateProposal(x, LR, RF) : null;
        if(lp){ R.h.push(lp); R.p.push(lp); } else R.h.push({b:x.b, why:why}); return false; } return true; }); }
    /* v0.8.0: ด่านจากตาราง ④ เดิม — เลขบิลในชีตโอนที่ไม่มีในบิลของวันนี้ (พิมพ์ผิด หรือเป็นบิลวันอื่น) */
    var nextSet={}; (D.nextNos||[]).forEach(function(n){ nextSet[n]=1; });
    R.unk=(D.xfer||[]).filter(function(x){ var k=billKey(x.bill); return k && !x.ra && !billByNo[k] && !nextSet[k] && !(D.pre&&D.pre[k]); })
      .map(function(x){ return {bill:String(x.bill||""), amt:r2(num(x.knv)+num(x.ksk)), cust:x.cust||""}; });
    /* v0.9.7: บิลที่ตัดแล้ว/อนุมัติแล้ว ใช้คิดด่านของวัน — ไม่ขึ้นเป็นพร้อมตัด/พัก/ไม่ต้องตัด ซ้ำ (อยู่ใน R.cut / R.appr อยู่แล้ว)
       อนุมัติแล้ว: เก็บผลคิดตอนนี้ไว้ที่ R.apprCheck[เลขบิล] = {st:"t"|"c"|"h"|"s"|"done", why, method} ให้ตัวคำนวณใหม่รู้ว่าใบไหนตอนนี้ไม่ผ่านแล้ว */
    R.apprCheck={};
    ["t","c","h","s","done"].forEach(function(k){ (R[k]||[]).forEach(function(x){ if(x&&x.b&&x.b._apr&&!x.b._cut&&!R.apprCheck[x.b.no]) R.apprCheck[x.b.no]={st:k, why:x.why||null, method:x.method||null, out:r2(x.b.out), src:x.src||null, grp:x.grp||null, retail:!!x.b.retail, propose:!!x.propose, psrc:x.psrc||null}; }); });
    /* กันตกหล่น: ใบอนุมัติที่ไม่มีผลคิดในรายการไหนเลย = "ตรวจไม่ได้" (ตัวคำนวณใหม่เตือน ไม่ถือว่าผ่าน · Codex r3) — ใบที่ ACC ค้าง 0 แล้วไปทาง done ก่อนถึงด่านอนุมัติ ไม่อยู่ใน R.appr อยู่แล้ว */
    (R.appr||[]).forEach(function(x){ if(x&&x.b&&!x.b._cut&&!R.apprCheck[x.b.no]) R.apprCheck[x.b.no]={st:"?", why:"ตรวจไม่ได้ (ไม่มีผลคิด)", method:null, out:r2(x.b.out)}; });
    var keep=function(x){ return !(x && x.b && (x.b._cut || x.b._apr)); };
    ["t","c","h","s","done","late","p"].forEach(function(k){ if(Array.isArray(R[k])) R[k]=R[k].filter(keep); }); /* v0.10.7 r2 Codex #7: + R.p */
    R.appr=(R.appr||[]).filter(function(x){ return !(x && x.b && x.b._cut); });
    R.bad=(R.bad||[]).filter(function(b){ return !b._cut && !b._apr; });
    /* v0.10.0: เงิน K+/สเตทเมนต์ที่บิลของวันยังไม่ได้ใช้ — บิลเก่าในฟอร์มหาเงินจากกองที่เหลือนี้ (บิลของวันได้ก่อนเสมอ) */
    R.poolLeft={kp:kp.slice(), bk:bk.slice()};
    return R;
  }
  /* v0.10.7 (18 พ.ย.69): ใบคืนเงินของวันที่ลงหลังเวลายืนยันผลตรวจ (rev_audit.confirmed_at)
     rows/bills = แถวที่ลงทีหลัง · sum = ยอดที่ไม่ใช่ "เก็บเป็นมัดจำ" · cash = ส่วนที่คืนเป็นเงินสด (ออกจากลิ้นชัก)
     only = ด่านคืนเงินไม่ผ่าน (กล่อง ≠ ฟอร์ม เกิน 1 บาท) และถ้าไม่นับแถวที่ลงทีหลัง กล่อง = ฟอร์มพอดี → ต่างเพราะใบที่ลงทีหลังอย่างเดียว
     cashOk = ใบนับเงินสดตรงกับยอดที่ต้องมีหลังหักคืนสดที่ลงทีหลัง (ไม่มียอดยก/ใบนับ/มีคำขอแก้ยอดค้าง = ไม่ผ่าน)
     ไม่รู้เวลายืนยัน / โหลดกล่องไม่ได้ = ไม่ใช้กติกานี้ (on false) */
  var LATE_MARK="เสนอใหม่หลังยืนยันผลตรวจ (คุณหลิงกดอนุมัติ)"; /* ขึ้นต้นหลักฐานในแถวอนุมัติ — หน้าเว็บใช้แยกใบที่อนุมัติจากทางนี้ */
  function lateRefund(D, RF, expCash){
    var o={on:false, only:false, sum:0, cash:0, xfer:0, rows:[], bills:{}, cashOk:false, expLive:null, seen:{}, paid:{}};
    if(!RF || !RF.on || D.refundErr) return o;
    var t0=Date.parse(String(D.auditAt||"")); if(!isFinite(t0)) return o;
    (RF.rows||[]).concat(D.refundDeps||[]).forEach(function(x){ if(!x) return; var t=Date.parse(String(x.created_at||"")); if(!(isFinite(t) && t>t0)) return;
      var bn=String(x.bill_no||"").trim(), a=r2(x.amount); o.rows.push(x); (o.bills[bn]=o.bills[bn]||[]).push(x);
      if(x.pay!=="deposit"){ o.sum=r2(o.sum+a); if(x.pay==="transfer") o.xfer=r2(o.xfer+a); else o.cash=r2(o.cash+a); } });
    o.on=o.rows.length>0;
    /* r2 Codex r1 #1: ด่านรูปใบคืนเงินยังต้องผ่าน (เดิมถูกบังด้วยข้อความยอดต่าง) */
    o.only=o.on && o.sum>0.005 && Math.abs(r2(RF.sum)-r2(D.refund))>1 && Math.round(r2(RF.sum-o.sum)*100)===Math.round(r2(D.refund)*100) /* r4 Codex r3 #3: สตางค์ตรงตัว */ && (!(RF.rows||[]).length || !!RF.photo);
    /* r2 Codex r1 #4: มีโอนคืนที่ลงทีหลัง → ยอดโอนคืนที่ไม่หักลิ้นชัก (rfX) ปนกับยอดฟอร์มเดิม คิดเงินสดที่ต้องมีให้แน่นอนไม่ได้ → ไม่ถือว่าใบนับตรง */
    /* r6 Codex r5: เทียบสตางค์ตรงตัว · มีส่วน CN ผูกซ้ำ (RF.ex) หรือตรวจคืนเงินจริงต่อบิลไม่ได้ = ยอดเงินสดที่ต้องมีกำกวม → ไม่ถือว่าใบนับตรง */
    var cnAmb=!!((RF.ex && (num(RF.ex.total)>0.005 || (RF.ex.list||[]).length)) || D.cnRealErr);
    if(expCash!=null && !(o.xfer>0.005) && !cnAmb){ o.expLive=r2(expCash-o.cash); o.cashOk=!!(D.proof && !D.proofPending && Math.round(num(D.proof.amount)*100)===Math.round(o.expLive*100)); }
    (D.appr||[]).forEach(function(a){ if(a && a.bill_no) o.seen[a.bill_no]=a.status||"?"; }); /* r2 #8: ใบที่มีรายการอนุมัติ/ยกเลิกอยู่แล้ว ไม่เสนอ */
    (D.xfer||[]).forEach(function(x){ if(!x || x.ra) return; var k=billKey(x.bill); if(k) o.paid[k]=r2((o.paid[k]||0)+num(x.knv)+num(x.ksk)); });
    return o;
  }
  /* บิลเงินโอนที่ classify จับคู่ได้แล้ว (x ใน R.t) แต่ถูกด่านคืนเงินของวันพัก → เสนอใหม่ได้เมื่อ: ด่านไม่ผ่านเพราะใบที่ลงทีหลังอย่างเดียว · ใบนับเงินสดตรง (หักคืนสดที่ลงทีหลัง)
     · แถวที่ลงทีหลังของบิลนี้เป็น "คืนเพราะโอนเกิน" ทั้งหมด และใช้อธิบายส่วนต่างของบิลนี้พอดีแล้ว (RF.ovUsed) · ใบลดหนี้/เงินสดเกินที่ลงทีหลัง = พักแบบเดิม */
  function lateProposal(x, LR, RF){
    var no=x&&x.b&&x.b.no, L=(LR&&LR.bills&&LR.bills[no])||[];
    if(!no || !LR.only || !LR.cashOk || !L.length || !RF.ovUsed[no] || LR.seen[no]==="cancelled") return null; /* อนุมัติ/ตัดแล้ว = ยังคิดได้ (บอก apprCheck) แล้วท้าย classify กรองออกจาก R.p/R.h */
    if(!L.every(function(r){ return r.kind==="overpay"; })) return null;
    /* r2 Codex r1 #5: ต้องตรงพอดี (ไม่ใช้ช่วง ±1 ของกฎเดิม) และส่วนเกินทั้งหมดของบิลมาจากแถวที่ลงทีหลัง
       เงินโอนเข้าตามชีตโอน − (คืนเพราะโอนเกิน + เก็บเป็นมัดจำ) = ยอดค้าง ACC ±0.01 · แถวที่ลงทีหลังรวม = ส่วนเกินทั้งหมดของบิล ±0.01 */
    var e=RF.by[no]||{}, ovAll=r2(num(e.ov)+num(e.dov)), lateAmt=r2(L.reduce(function(s,r){ return s+num(r.amount); },0)), paid=num(LR.paid[no]);
    var real=x.b._xGot, ct=function(v){ return Math.round(num(v)*100); }; /* r3 Codex r2 #1/#3: ใช้เงินที่จับคู่ได้จริง (ไม่ใช่ยอดในชีต) · เทียบเป็นสตางค์ */
    if(real==null || !(paid>0) || ct(real)!==ct(paid) || ct(real)-ct(ovAll)!==ct(x.b.out) || ct(lateAmt)!==ct(ovAll)) return null;
    var bkk=function(c){ var t=Date.parse(String(c||"")); return isFinite(t)? dmy(new Date(t+7*3600e3).toISOString().slice(0,10)) : "?"; };
    var pay=function(r){ return r.pay==="deposit"? "เก็บเป็นมัดจำ" : r.pay==="transfer"? "โอนคืน" : "คืนสด"; };
    var ev=L.map(function(r){ return pay(r)+" "+TH(r.amount)+" (ใบคืนเงิน #"+r.id+" ลง "+bkk(r.created_at)+")"; }).join(" + ");
    return {b:x.b, propose:true, method:x.method, psrc:LATE_MARK+" · เงินเข้า "+TH(paid)+" − "+ev+" = ยอดค้าง "+TH(x.b.out)+" · "+(x.src||""),
      why:"🟡 เสนอใหม่ (หลักฐานมาทีหลัง): เงินเข้า "+TH(paid)+" ("+(x.src||"")+") − "+ev+" = ยอดค้าง "+TH(x.b.out)+" พอดี · ใบนับเงินสดตรงเมื่อหักคืนสดที่ลงทีหลัง — รอคุณหลิงกดอนุมัติ (กฎไม่อนุมัติให้เอง)"};
  }
  /* v0.9.5 (26 ต.ค.69): เทียบกองเงินสดปลีก (คุณ 1) กับยอดในชีต "ง-ส คุณ1" ทีละยอด
     ยอดในฟอร์ม = D.retailCash (ตรวจรายได้เก็บ detail.retail_cash ตอนอัปฟอร์ม ตั้งแต่ 26 ต.ค.69) · วันเก่าไม่มี → ประกอบกลับจาก detail.bill_audit.cash
       (บิลปลีกของวันนี้ − "ไม่มีในฟอร์ม" − ยอดบิล "ลงผิด" + ยอดที่ฟอร์มลง + "ไม่มีบิลคู่") — ผลตรวจอาจเก่ากว่าข้อมูล ACC ตอนนี้ จึงใช้ได้แค่ "พักเพิ่ม" ห้ามใช้ปล่อยบิล (src="audit" ไม่เปิด cashPartial · Codex r1)
     กลุ่มยอดที่บิลมากกว่าฟอร์ม = ส่งทั้งกลุ่ม (หลายใบยอดเท่ากัน ไม่เดาว่าใบไหน · เคส 24/10 ยอด 16 มี 1040/1049/00010 ฟอร์มมี 2 ครั้ง)
     ยอดในฟอร์มที่เหลือ จับคู่กับบิลในกลุ่มข้างบนที่ต่างไม่เกิน 1 (ลงผิด เช่น 317 กับบิล 317.50) · จับคู่ไม่ได้ = orphan (ชี้ตัวบิลไม่ได้)
     diff = บิลปลีก (ไม่รวมบิลผิดรูปแบบ) − ยอดในฟอร์มทั้งหมด · ไม่มีข้อมูลฟอร์มเลย = null */
  function rcMatch(cashC, bad, D){
    var items=(cashC||[]).filter(function(x){ return x.b.retail; }).map(function(x){ return {b:x.b, amt:r2(x.part)}; })
      .concat((bad||[]).filter(function(b){ return b.retail && b.out>0.01; }).map(function(b){ return {b:b, amt:r2(b.out), bad:true}; }));
    var K=function(v){ return r2(v).toFixed(2); }, form=null;
    var amtOk=function(v){ return (typeof v==="number" && isFinite(v)) || (typeof v==="string" && /^-?\d+(\.\d+)?$/.test(v.trim()) && isFinite(+v)); };
    if(Array.isArray(D.retailCash)){ if(!D.retailCash.every(amtOk)) return null; form=D.retailCash.map(function(v){ return r2(+v); }); } /* แถวเสียสักแถว = ใช้ยืนยันเงินไม่ได้ทั้งชุด */
    else if(D.billAudit && Array.isArray(D.billAudit.cash)){
      if(!D.billAudit.cash.every(function(c){ return c && typeof c==="object" && (c.kind==="nobill"? amtOk(c.amt) : amtOk(c.tot) && (c.kind!=="wrong" || amtOk(c.form))); })) return null;
      form=items.filter(function(it){ return it.amt>1; }).map(function(it){ return it.amt; }); /* ตรวจยอดบิลข้ามบิลยอด ≤1 (BA_TOL) — ยอดนั้นในฟอร์มขึ้นเป็น "ไม่มีบิลคู่" */
      var drop=function(v){ var i=form.indexOf(r2(v)); if(i<0) return false; form.splice(i,1); return true; }, okR=true;
      D.billAudit.cash.forEach(function(c){
        if(c.kind==="missing"){ if(!drop(c.tot)) okR=false; }
        else if(c.kind==="wrong"){ if(!drop(c.tot)) okR=false; form.push(r2(c.form)); }
        else if(c.kind==="nobill") form.push(r2(c.amt));
        else okR=false; });
      if(!okR) return null; /* ผลตรวจไม่ตรงกับบิลตอนนี้ (ACC เปลี่ยน) → ถือว่าไม่มีข้อมูล */
    }
    if(!form) return null;
    var P={}, F={}; items.forEach(function(it){ (P[K(it.amt)]=P[K(it.amt)]||[]).push(it); }); form.forEach(function(v){ F[K(v)]=(F[K(v)]||0)+1; });
    var groups=[], surplus=[];
    Object.keys(F).forEach(function(k){ var n=(F[k]||0)-((P[k]||[]).length); for(var i=0;i<n;i++) surplus.push(+k); });
    Object.keys(P).sort(function(a,b){ return +a - +b; }).forEach(function(k){ var L=P[k], m=F[k]||0; if(L.length<=m) return;
      var g={amt:+k, items:L, n:L.length, m:m, paired:[]};
      for(var u=0; u<L.length-m; u++){ var bi=-1; surplus.forEach(function(v,j){ if(Math.abs(v-g.amt)<=1 && (bi<0 || Math.abs(v-g.amt)<Math.abs(surplus[bi]-g.amt))) bi=j; }); if(bi>=0) g.paired.push(surplus.splice(bi,1)[0]); }
      var nos=L.map(function(it){ return (/^KM\d{4}-/.test(it.b.no)? it.b.no.slice(-4) : it.b.no)+(it.bad?" ผิดรูปแบบ":""); }).join(", ");
      if(g.n===1) g.why= g.paired.length? "ชีตเงินสดปลีกลง "+TH(g.paired[0])+" แต่บิล "+TH(g.amt)+" (ต่าง "+TH(g.amt-g.paired[0])+") — ให้แคชเชียร์แก้ฟอร์มแล้วอัปใหม่"
                                       : "ไม่มียอด "+TH(g.amt)+" ในชีตเงินสดปลีก (ง-ส คุณ1) — ให้แคชเชียร์ลงฟอร์มแล้วอัปใหม่";
      else g.why="บิลยอด "+TH(g.amt)+" มี "+g.n+" ใบ ("+nos+") ฟอร์มมี "+g.m+" ครั้ง — ไม่รู้ว่าใบไหน พักทั้งกลุ่ม"+(g.paired.length?" · ฟอร์มมียอดใกล้เคียง "+g.paired.map(TH).join(", "):"");
      groups.push(g); });
    var diff=r2(items.reduce(function(a,it){ return a+(it.bad?0:it.amt); },0)-form.reduce(function(a,v){ return a+v; },0));
    return {groups:groups, orphan:surplus, diff:diff, src:Array.isArray(D.retailCash)?"form":"audit"};
  }
  function preLbl(p,d0){ return p.other ? ("โอนเข้าบัญชีอื่น (มีสลิป) "+dmy(p.d)) : (p.d<d0 ? "โอนเข้ามาก่อน "+dmy(p.d) : "โอนเข้า "+dmy(p.d)+" (ลงมัดจำ)"); }
  function prevDays(iso,n){ var p=String(iso).split("-"); var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2])); d.setUTCDate(d.getUTCDate()-n); return d.toISOString().slice(0,10); }
  function dmy(iso){ var p=String(iso||"").slice(0,10).split("-"); return p.length===3? (+p[2])+"/"+(+p[1]) : String(iso||""); }
  function TH(n){ return r2(n).toLocaleString("th-TH",{minimumFractionDigits:0,maximumFractionDigits:2}); }

  function prevDay(iso){ var p=String(iso).split("-"); var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2])); d.setUTCDate(d.getUTCDate()-1); return d.toISOString().slice(0,10); }
  /* v0.5.8: CN ที่คืนเงิน (ช่องคืนสดจริง) ↔ รายจ่ายหมวด "โอนเงินคืนลูกค้า" ยอดเท่ากัน ±1 · ช่วง 3 วันก่อน–60 วันหลังวันใบลดหนี้ · 1 รายการต่อ 1 ใบ (ใกล้วันที่สุดก่อน)
     หลักเดียวกับหน้ารายละเอียดวัน (กฎ 15 ก.ย.69) — ใช้ได้ทั้งหน้าตัดบิลและกรอบใบนับเงินสด */
  function shiftISO(iso,n){ var p=String(iso).slice(0,10).split("-"); var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2])); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
  async function refundXfer(s, date, cns){
    var L=(cns||[]).filter(function(c){ return num(c.cash)>0.5; }); var out={amt:0, rows:[], open:[]}; if(!L.length||!s) return out;
    var ex=[]; try{ var r=await s.from("rev_expenses").select("exp_date,amount,description,ref,category").gte("exp_date",shiftISO(date,-3)).lte("exp_date",shiftISO(date,60)).ilike("category","%คืน%ลูกค้า%"); ex=(r&&r.data)||[]; }catch(e){ out.open=L.slice(); return out; }
    var t0=Date.parse(String(date).slice(0,10)); ex=ex.slice().sort(function(a,b){ return Math.abs(Date.parse(String(a.exp_date).slice(0,10))-t0)-Math.abs(Date.parse(String(b.exp_date).slice(0,10))-t0); });
    var used={}; L.forEach(function(c){ var i=ex.findIndex(function(x,j){ return !used[j] && Math.abs(num(x.amount)-num(c.cash))<=1; });
      if(i>=0){ used[i]=1; out.amt=r2(out.amt+num(c.cash)); out.rows.push({cn_no:c.cn_no||"", cust:c.cust||"", amt:num(c.cash), exp_date:String(ex[i].exp_date).slice(0,10), desc:ex[i].description||ex[i].ref||""}); } else out.open.push(c); });
    return out;
  }
  /* v0.11.4 แถวใบมัดจำ (RA) ในชีตโอนของฟอร์มรายรับ — ใช้เฉพาะฟอร์มที่ส่งแล้วและเป็นฉบับที่ผลตรวจยืนยัน (ไม่ได้แก้หลังยืนยัน) · ไม่ผ่าน = [] */
  function raRows(fc, confirmedAt, formRev){
    if(!fc || fc.status!=="submitted" || !Array.isArray(fc.xfer)) return []; var up=Date.parse(fc.updated_at||""), cf=Date.parse(confirmedAt||"");
    if(!(up<=cf) || !formRev || Date.parse(formRev)!==up) return [];
    var n=function(v){ return r2(num(String(v==null?"":v).replace(/,/g,""))); };
    return fc.xfer.filter(function(r){ return r && typeof r==="object"; }).map(function(r){ var kv=n(r.kp), ks=n(r.ks); return {ra:String(r.bill||"").toUpperCase().replace(/\s/g,""), knv:kv, ksk:ks, amt:r2(kv+ks)}; }).filter(function(x){ return /^RA\d{4}-\d{3,5}$/.test(x.ra) && x.amt>0; });
  }
  async function load(date){
    var s=SB(); if(!s) throw new Error("เชื่อม Supabase ไม่ได้");
    var PQ=pastQs(s, date); /* v0.9.9 ชุดข้อมูลเงินโอนก่อนวันเปิดบิล — ใช้ร่วมกับ pastFor */
    var q=await Promise.all([
      s.rpc("rev_cut_bills",{p_date:date}),
      s.from("rev_audit").select("status,detail,form_refund,confirmed_at").eq("date",date).maybeSingle(),
      s.from("rev_credit_bills").select("customer").eq("bill_date",date).eq("source","auto-form"),
      s.from("rev_daily").select("kplus_rows,bank_rows").eq("date",date).maybeSingle(),
      s.from("rev_cash_proof").select("amount,image_path,uploaded_at,uploaded_role").eq("date",date).maybeSingle(),
      s.from("rev_cut_approvals").select("*").eq("bill_date",date),
      s.from("rev_cash_other").select("amount").eq("date",date).eq("channel","cash"),
      s.from("rev_cash_proof_req").select("id").eq("date",date).eq("status","pending"),
      PQ[0], /* rev_daily ย้อน 7 วัน (pastQs) · v0.7.0 ย้อน 7 วัน หา K+ ของวันขายล่าสุด · v0.9.8 + สเตทเมนต์ (เงินโอนก่อนวันเปิดบิล) */
      null, /* q[9] rev_shop_cash_decl — ยิงทีหลังทีละคำสั่ง (ดู slowQ) */
      PQ[1], /* rev_audit ย้อน 7 วัน (pastQs) · v0.9.8 + ชีตโอนของวันก่อน (รายการที่อ้างยอดเงินไปแล้ว) */
      s.rpc("rev_cut_bills",{p_date:shiftISO(date,1)}), /* v0.8.0 บิลของวันถัดไป — หาเลขบิลแรก (จับบิลเปิดย้อนหลัง) */
      s.rpc("rev_cash_deposits",{p_date:date}), /* v0.8.1 มัดจำที่รับเป็นเงินสดวันนี้ */
      null, /* q[13] v0.9.2 ชื่อในชีตลงบัญชีของฟอร์ม (view rev_form_check) — ยิงทีหลัง */
      null, /* q[14] v0.9.4 รายการจากฟอร์มเข้าระบบหรือยัง (0 แถว = บันทึกไม่สำเร็จ) — ยิงทีหลัง */
      PQ[2], /* q[15] v0.9.8 เงินรอจับคู่ที่จับคู่แล้ว (ช่วง 7 วัน) */
      PQ[3], /* q[16] v0.9.8 มัดจำที่รับในช่วง 7 วัน */
      PQ[4], /* q[17] v0.9.8 ชีตโอนของวันหลัง (บิลวันหลังก็อ้างเงินย้อนหลังก้อนเดียวกันได้ · Codex r14) */
      PQ[5], /* q[18] v0.9.8 ใบที่อนุมัติด้วยเงินโอนก่อนวันเปิดบิลแล้ว */
      s.from("rev_cashier_form").select("status,credit:entries->credit,chqd:entries->chqd,scash:entries->scash,xfer:entries->xfer,oldc:entries->oldc,oldx:entries->oldx,upk:entries->upk,updated_at").eq("date",date).maybeSingle(), /* q[19] v0.11.0 + แท็บเช็ค ·  v0.10.1 แท็บลงบัญชีของฟอร์ม (เลขบิล + ยอด) + เวลาแก้ล่าสุด */
      s.from("rev_cash_carry").select("id,over_date,short_date,amount,reason").or("over_date.eq."+date+",short_date.eq."+date).order("id") /* q[20] v0.10.5 ยกยอดเงินสดข้ามวัน (คู่ +X/−X) */
    ]);
    /* v0.9.5b (26 ต.ค.69): rev_form_check / rev_shop_cash_decl ช้า (~3.6 วินาทีต่อคำสั่ง — จับคู่ชื่อ ACC ทั้งตาราง) · เดิมยิงพร้อมกัน 3 คำสั่ง + คำสั่งอื่น → เกินเวลา 8 วินาที ฐานตัดทิ้ง
       (เคส 24/10 เปิดการ์ด 15:03 ถูกตัด 5 คำสั่ง → ไม่รู้รายชื่อลงบัญชี นับบิลลงบัญชีเป็นเงินสด 49,261.5 · ตัวอนุมัติอัตโนมัติไม่บันทึกเพราะ loadErr)
       → ยิงหลังคำสั่งอื่นเสร็จ ทีละคำสั่ง ลองซ้ำ 1 ครั้ง · รายชื่อลงบัญชี + จำนวนแถวมาจากคำสั่งเดียว (แถวทุกหมวดของวันนั้น) · ยังไม่ได้ = error → loadErr เหมือนเดิม */
    /* ผลต้องเป็นรายการ (data null = ถือว่าโหลดไม่ได้ ลองซ้ำ) · ฟอร์มเช็กต้องได้แถวครบเท่าจำนวนจริง (count exact) กันผลถูกตัดที่เพดานแถวของ API แล้วรายชื่อลงบัญชีหายเงียบ (Codex r3) */
    async function slowQ(fn, ok){ var r=null; for(var a=0;a<2;a++){ try{ r=await fn(); }catch(e){ r={error:e}; } if(r && !r.error && ok(r)) return r; } return {error:(r&&r.error)||new Error("ข้อมูลไม่ครบ")}; }
    q[9]=await slowQ(function(){ return s.rpc("rev_shop_cash_decl",{p_date:date}); }, function(r){ return Array.isArray(r.data); });
    var fcOk=function(r){ return Array.isArray(r.data) && typeof r.count==="number" && r.count===r.data.length; };
    var fc=await slowQ(function(){ return s.rpc("rev_form_check_day",{p_date:date},{count:"exact"}).select("section,declared_customer,acc_customer,compare_amount,declared_amount"); }, fcOk); /* v0.11.2 + compare_amount (ยอดลงบัญชีต่อชื่อ) */
    if(fc.error && /PGRST202|42883/.test(String(fc.error.code||"")+" "+String(fc.error.message||""))) /* v0.9.11 ฐานยังไม่มีฟังก์ชันวันเดียว → view เดิม */
      fc=await slowQ(function(){ return s.from("rev_form_check").select("section,declared_customer,acc_customer,compare_amount,declared_amount",{count:"exact"}).eq("form_date",date); }, fcOk);
    var scDecl=[]; /* v0.11.2 r3 แถวร้านค้าเงินสดที่ยืนยันแล้ว (ยอดทีละแถว) */
    if(fc.error){ q[13]={error:fc.error}; q[14]={error:fc.error}; }
    else { q[13]={data:fc.data.filter(function(x){ return x && x.section==="account"; })}; q[14]={count:fc.count};
      scDecl=fc.data.filter(function(x){ return x && x.section==="shop_cash"; }).map(function(x){ return {name:String(x.acc_customer||x.declared_customer||""), amt:num(x.declared_amount)}; }); }
    var nxt=((q[11]&&!q[11].error&&Array.isArray(q[11].data))? q[11].data : []).map(function(b){ return String(b.no||""); }).filter(Boolean).sort();
    var nxtErr=false; /* v0.9.0 โหลดบิลวันถัดไปไม่ได้ → ตัวอนุมัติอัตโนมัติไม่บันทึกทั้งวัน (จับบิลเปิดย้อนหลังไม่ได้) */
    for(var ni=2; ni<=3 && !nxt.length; ni++){ try{ var nq=await s.rpc("rev_cut_bills",{p_date:shiftISO(date,ni)}); if(!nq.error && Array.isArray(nq.data)) nxt=nq.data.map(function(b){ return String(b.no||""); }).filter(Boolean).sort(); else nxtErr=true; }catch(e){ nxtErr=true; } } /* วันถัดไปร้านปิด → ดูวันถัดไปอีก */
    /* v0.4.6 (3 ต.ค.69): บิลหลังตัดรอบ 15:30 ลงวันที่วันถัดไป → K+ ที่เข้าหลัง 15:30 ของเมื่อวาน เป็นเงินของบิลวันนี้ (เคส KM6910-0054 72 บาท โอน 1/10 16:55) */
    /* v0.7.0: ไล่ย้อนจากเมื่อวาน หาวันแรกที่มีรายงาน K+ (วันจันทร์ข้ามวันอาทิตย์ที่ร้านปิด ไปวันเสาร์)
       ข้ามได้เฉพาะวันที่ปิดจริง = rev_audit สถานะ "วันหยุด" หรือ ACC ไม่มีบิลขายเลย
       วันขายที่ยังไม่มี K+ → หยุด ไม่ถอยไปวันเก่ากว่า (กันเงิน K+ ก้อนที่เป็นของบิลวันนั้นถูกเสนอให้บิลวันนี้ซ้ำ) */
    var kLate=[], kLateWarn=null, kLateDay=null;
    var byD={}, auD={}; ((q[8]&&q[8].data)||[]).forEach(function(r){ byD[r.date]=r; }); ((q[10]&&q[10].data)||[]).forEach(function(a){ auD[a.date]=a; });
    for(var ki=1; ki<=7; ki++){ var kd=shiftISO(date,-ki), kr=byD[kd];
      if(kr && (kr.kplus_rows||[]).length){ kLate=kr.kplus_rows.filter(function(x){ var m=String(x.t||"").match(/(\d{1,2}):(\d{2})/); return m && (+m[1]*60+ +m[2])>=15*60+30; }).map(function(x){ return num(x.amt); }); kLateDay=kd; break; }
      var closed=(auD[kd] && auD[kd].status==="วันหยุด");
      if(!closed){ try{ var kb=await s.rpc("rev_cut_bills",{p_date:kd}); closed=!kb.error && Array.isArray(kb.data) && kb.data.length===0; }catch(e){ closed=false; } }
      if(!closed){ kLateWarn="ยังไม่มีรายงาน K+ ของ "+dmy(kd)+" (เงินโอนหลัง 15:30 ของวันนั้นเป็นของบิลวันนี้)"; break; } }
    var au=(q[1]&&q[1].data)||null, dd=(q[3]&&q[3].data)||{}, det=(au&&au.detail)||{};
    var pre=await preMoney(s, date, det.xfer||[]);
    var past=pastMoney(date, q[8], q[10], q[15], q[16], kLateDay, q[17], q[18]);
    /* v0.9.4: ฟังก์ชันบันทึกรายการจากฟอร์มลบแล้วใส่ใหม่ทั้งชุดต่อวัน → นับทุกหมวดของวันนั้น (โอน/ลงบัญชี/ร้านค้าเงินสด/บิลเก่า/UPK) · 0 แถว ทั้งที่ฟอร์มมีลงบัญชีหรือรายการโอน = ไม่เข้าระบบ
       (ไม่ดูแถวลูกหนี้ auto-form — แถวลูกค้าปลีกเลขบิลอาจเข้าได้แม้รายชื่อร้านไม่เข้า) */
    var declN=(q[14]&&!q[14].error&&typeof q[14].count==="number")? q[14].count : null, formAcct=num(det.form_acct);
    var declMissing=(det.form_cash!=null && declN===0 && (formAcct>0.5 || (det.xfer||[]).length>0));
    /* v0.10.1 แท็บลงบัญชีของฟอร์ม — ใช้เฉพาะเมื่อ (1) ยอดรวมแท็บ = ยอดลงบัญชีในผลตรวจที่ยืนยันแล้ว (form_acct) ±1 (Codex r1)
       และ (2) ฟอร์มไม่ได้ถูกแก้หลังยืนยันวัน (updated_at ≤ detail.saved_at · Codex r2) · ไม่ผ่าน = ไม่ใช้ คิดทางเดิม (บิลมัดจำพักรอตรวจ) */
    var fcD=(q[19]&&q[19].data)||{}, fcAll=(Array.isArray(fcD.credit)? fcD.credit : []).filter(function(r){ return r && typeof r==="object"; });
    var fcSum=r2(fcAll.reduce(function(a,r){ return a+num(r.amt); },0)), fcUp=Date.parse(fcD.updated_at||""), fcSv=Date.parse(det.saved_at||"");
    var fcStale=fcAll.length>0 && (det.form_acct==null || Math.abs(fcSum-formAcct)>1 || !(fcUp<=fcSv));
    var fcRows=fcStale? [] : fcAll.map(function(r){ return {bill:billKey(r.bill), amt:num(r.amt)}; }).filter(function(r){ return /^KM\d{4}-\d{4}$/.test(r.bill) && r.amt>0; });
    /* v0.11.0 แท็บเช็คของบิลวันนี้ — ใช้เมื่อฟอร์มส่งแล้ว + ยอดเช็ครวม = ที่ผลตรวจยืนยันไว้ (form_chq) + ฟอร์มไม่ได้แก้หลังยืนยัน · ไม่ผ่าน = บิลเช็คพักทั้งหมด (ไม่ถือเป็นเงินสด) */
    var cqAll=(Array.isArray(fcD.chqd)? fcD.chqd : []).filter(function(r){ return r && typeof r==="object" && !Array.isArray(r); });
    var cqRows=cqAll.map(function(r){ return chqRow(r, date); }).filter(function(c){ return c.bill || c.amt>0; });
    var cqSum=r2(cqRows.reduce(function(a,c){ return a+(c.amt>0? c.amt : 0); },0));
    var cqStale=!cqRows.length? null : fcD.status!=="submitted"? "ฟอร์มรายรับยังไม่ได้กดส่ง" : det.form_chq==null? "ผลตรวจที่ยืนยันไว้ยังไม่มียอดเช็ค (ดึงฟอร์มใหม่ในหน้าตรวจรายได้แล้วยืนยันวันอีกครั้ง)"
      : Math.abs(cqSum-num(det.form_chq))>0.01? "ยอดเช็คในฟอร์ม "+TH(cqSum)+" ไม่ตรงกับที่ยืนยันไว้ "+TH(num(det.form_chq))+" (ดึงฟอร์มใหม่แล้วยืนยันวันอีกครั้ง)" : !(fcUp<=fcSv)? "ฟอร์มถูกแก้หลังยืนยันผลตรวจ (ดึงฟอร์มใหม่แล้วยืนยันวันอีกครั้ง)"
      : !cqSameAsAudit(cqRows, det.chq_rows)? "รายการเช็คในฟอร์ม (เลขบิล/ยอด) ไม่ตรงกับที่ยืนยันไว้ (ดึงฟอร์มใหม่แล้วยืนยันวันอีกครั้ง)" : null; /* Codex r7: saved_at เปลี่ยนได้จากการแก้ผลตรวจ → เทียบรายบิลด้วย */
    var raX=raRows(fcD, au&&au.confirmed_at, det.form_rev), cnRa=[], raClaims=[]; /* v0.11.4 · โหลดไม่ได้ = พักตามเดิม */
    if(raX.length){ try{ var rqs=await Promise.all([ s.rpc("rev_cn_ra_links",{p_date:date}), s.from("rev_pending").select("amount,status,matched_bill_no").gte("date",shiftISO(date,-7)).lte("date",shiftISO(date,1)).neq("status","open") /* เผื่อเงินเข้าคาบเกี่ยววัน — ยอดซ้ำวันใกล้กันที่ผูกแล้ว = พักไว้ก่อน */ ]);
      rqs.forEach(function(r){ if(!r || r.error || !Array.isArray(r.data)) throw ((r&&r.error)||new Error("no data")); }); raClaims=rqs[1].data; cnRa=rqs[0].data; }catch(e){ cnRa=[]; console.warn("RevCut.cnRa",e); } }
    var CK=cqRows.length? await chqCheck(s, date) : {map:{}, err:null};
    /* Codex r2 #2: เลขบิลที่ฟอร์มลงในกล่องอื่นของวันนี้ด้วย (ร้านค้าเงินสด/โอน/ลงบัญชี — อ่านจากฟอร์มตรง ไม่ขึ้นกับผลตรวจ) → บิลแท็บเช็คที่ซ้ำกล่องอื่น = พัก */
    var cqOther={}; ["scash","xfer","credit","oldc","oldx","upk"].forEach(function(k){ (Array.isArray(fcD[k])? fcD[k] : []).forEach(function(r){ if(k==="oldx" && r && r.chq===true) return; var bk=r && typeof r==="object"? billKey(r.bill) : ""; if(bk) cqOther[bk]=1; }); }); /* Codex r3 #2 + บิลเก่า/UPK */
    var rfOn=String(date)>=REFUND_FROM;
    var rfx=rfOn? {amt:0, rows:[], open:[]} : await refundXfer(s, date, det.cns||[]);
    var RFD=rfOn? await refundData(s, date) : {};
    return {
      date:date, status:au?au.status:null, auditAt:(au&&au.confirmed_at)||null, /* v0.10.7 เวลายืนยันผลตรวจ — จับใบคืนเงินที่ลงทีหลัง */ nextFirst:nxt[0]||null, nextNos:nxt,
      retailCash:(Array.isArray(det.retail_cash)? det.retail_cash : null), billAudit:(det.bill_audit||null), /* v0.9.5 ยอดในชีต ง-ส คุณ1 / ผลตรวจยอดบิล (ใช้ rcMatch) */
      formAcct:formAcct, declMissing:declMissing, /* v0.9.4 · นับไม่ได้ (q[14] error) = loadErr → ตัวอนุมัติอัตโนมัติไม่บันทึกทั้งวันอยู่แล้ว */
      raCash:((q[12]&&!q[12].error&&Array.isArray(q[12].data))? q[12].data : []),
      bills:(q[0]&&q[0].data)||[],
      xfer:det.xfer||[], cash:(det.form_cash!=null?num(det.form_cash):null),
      otherSum:((q[6]&&q[6].data)||[]).reduce(function(s2,x){ return s2+num(x.amount); },0), oldCash:num(det.form_old_cash), refund:num(det.form_refund_cash!=null?det.form_refund_cash:(au&&au.form_refund)),
      /* v0.9.1 (23 ต.ค.69): ตั้งแต่ตรวจรายได้ v0.6.0 แถวลงบัญชีที่มีแต่ชื่อร้านไม่ถูกเก็บใน rev_credit_bills แล้ว (ลูกหนี้ดึงจาก ACC)
         → อ่านชื่อจากรายการที่แคชเชียร์แจ้ง (rev_form_declared ส่วนลงบัญชี) ด้วย · เคส 22/10 บิล 0941 ส่งเสริมบริการ 760 ถูกพักเป็นเงินสด */
      acct:((q[2]&&q[2].data)||[]).map(function(x){ return x.customer; }).concat(((q[13]&&q[13].data)||[]).reduce(function(a,x){ return a.concat([x.acc_customer, x.declared_customer]); },[]).filter(function(n){ return /^KM\d{4}-\d{4}/i.test(String(n||"").trim()) || norm(n).length>=3; })).filter(Boolean), /* ชื่อสั้นเกิน (เช่น "1") จับผิดร้าน */
      /* v0.10.1 (2 พ.ย.69): แถวลงบัญชีที่มีเลขบิลในฟอร์มรายรับในโปรแกรม — ชีตลงบัญชีฝั่งลูกค้าปลีก (เลขบิล) ไม่เข้า rev_form_declared และฟอร์มในโปรแกรมไม่ได้ลง rev_credit_bills ให้ (เคส 1374 31/10) */
      formCredit:fcRows, fcStale:fcStale,
      /* v0.11.2 r2 ยอดลงบัญชีต่อชื่อจากรายการที่ยืนยันแล้ว (ใช้แยกว่าบิลไหนของลูกค้าเป็นลงบัญชี เมื่อมีบิลในแท็บร้านค้าเงินสดด้วย) */
      scDecl:scDecl,
      acctRows:((q[13]&&q[13].data)||[]).map(function(x){ return {name:String(x.acc_customer||x.declared_customer||""), amt:num(x.compare_amount)}; }).filter(function(x){ return x.name && x.amt>0; }),
      /* v0.11.2 แท็บร้านค้าเงินสด (เลขบิล KM/RA + ยอด) — ใช้เมื่อฟอร์มส่งแล้วและไม่ได้แก้หลังยืนยันผลตรวจ (updated_at ≤ saved_at) · ไม่ผ่าน = [] คิดทางเดิม */
      /* r4 (Codex r3): ผูกกับเวอร์ชันฟอร์มที่ผลตรวจยืนยันจริง — detail.form_rev (เวลาแก้ฟอร์มที่หน้าตรวจรายได้ดึงมาตอน "บันทึกส่งข้อมูลทั้งหมด" ซึ่งเขียนรายการแจ้ง rev_form_declared ใหม่ด้วย) ต้องเท่ากับ updated_at ปัจจุบันพอดี
         · ฐานกันอีกชั้น: ฟอร์มแก้หลังตรวจ = rev_form_stale → ห้ามบันทึกอนุมัติ (rev_cut_appr_stale_guard) จนกว่าจะดึงฟอร์มใหม่แล้วบันทึก */
      formScash:(fcD.status==="submitted" && fcUp<=fcSv && typeof det.form_rev==="string" && Date.parse(det.form_rev)===fcUp && Array.isArray(fcD.scash))? fcD.scash.filter(function(r){ return r && typeof r==="object" && !Array.isArray(r); }).map(function(r){ return {bill:billKey(r.bill), amt:num(r.amt)}; }).filter(function(r){ return /^(KM|RA)\d{4}-\d{4}$/.test(r.bill) && r.amt>0; }) : [],
      raX:raX, cnRa:cnRa, raClaims:raClaims, /* v0.11.4 */
      chqd:cqRows, chqStale:cqStale, chqCk:CK, chqOther:cqOther, /* v0.11.0 */
      /* v0.10.5 ยกยอดเงินสดข้ามวัน: วันนี้เป็นวันส่งเกิน = +ยอด · วันส่งขาด = −ยอด · โหลดไม่ได้ = null (q[20] error → loadErr ด้วย) */
      carry:((q[20]&&!q[20].error&&Array.isArray(q[20].data))? r2(q[20].data.reduce(function(a,x){ return a+(x.over_date===date? num(x.amount) : x.short_date===date? -num(x.amount) : 0); },0)) : null),
      carryRows:((q[20]&&!q[20].error&&Array.isArray(q[20].data))? q[20].data : []),
      kp:(dd.kplus_rows||[]).map(function(x){ return num(x.amt); }).concat(kLate),
      bk:(dd.bank_rows||[]).filter(function(x){ return num(x.dep)>0; }).map(function(x){ return num(x.dep); }),
      bkOwn:(dd.bank_rows||[]).filter(function(x){ return x && num(x.dep)>0.005 && !x.kp && !/เช็คเลขที่/.test(String(x.detail||"")); }).map(function(x){ return num(x.dep); }), /* v0.10.0 เงินโอนเข้ากสิกรตรง (ไม่ใช่ K+ ไม่ใช่เช็คขึ้นเงิน) — บิลเก่าในฟอร์มช่องกสิกร */
      loadErr:q.map(function(x,i){ return (!x||x.error||(i===11&&nxtErr))? i : -1; }).filter(function(i){ return i>=0; }), /* v0.9.0 ส่วนไหนโหลดไม่ได้ → ตัวอนุมัติอัตโนมัติไม่บันทึกทั้งวัน */
      kLateWarn:kLateWarn, hasK:!!(dd.kplus_rows&&dd.kplus_rows.length), hasB:!!(dd.bank_rows&&dd.bank_rows.length),
      shop:((q[9]&&!q[9].error&&Array.isArray(q[9].data))? q[9].data : null),
      proof:(q[4]&&q[4].data)||null, proofPending:((q[7]&&q[7].data)||[]).length, proofEdits:await proofEdits(s,date), auditRev:(au&&au.confirmed_at)? date+"|"+au.confirmed_at : null, /* 16 พ.ย.69: รอบผลตรวจที่ใช้คำนวณ → ใส่ในแถวอนุมัติ (ฐานตรวจ) */
      appr:(q[5]&&q[5].data)||[],
      pre:pre, past:past, refundXfer:rfx.amt, refundXferRows:rfx.rows, cnRefundOpen:rfx.open,
      refundOn:rfOn, refunds:RFD.rows||[], refundDeps:RFD.deps||[], raValid:RFD.raValid||{}, refundPhoto:RFD.photo||null, refundErr:RFD.err||null, cnValid:RFD.cnValid||{}, refundWd:RFD.wd||[], cnReal:(RFD.cnReal||null), cnRealErr:(RFD.cnRealErr||null), cnRealMissing:!!RFD.cnRealMissing,
      cnCash:(det.cns||[]).reduce(function(m,c){ var k=String(c.bill||"").trim(), v=num(c.cash); if(k&&v>0) m[k]=r2((m[k]||0)+v); return m; },{})
    };
  }
  /* v0.4.9 (8 ต.ค.69): ลูกค้าโอนเงินเข้าบัญชีมาก่อนวันออกบิล → การเงินลงทะเบียนมัดจำ (rev_deposits) แล้วจับคู่กับเลขบิล
     ชีตโอนของวันออกบิลลงบิลนั้นเป็นเงินโอน แต่ K+/สเตทเมนต์ของวันนั้นไม่มียอดนี้ (เข้าไปแล้ววันก่อน) → เดิมพักว่า "หาเงินโอนเข้าไม่เจอ"
     เคสจริง: KM6910-0118 รุ่งชัย 12,325 · KM6910-0119 คุณเต๋า 36,480 — เงินเข้ากสิกร 2/10 บิลออก 3/10
     นับให้เฉพาะเมื่อ (1) ทะเบียนมัดจำผูกเลขบิลนี้ (2) วันที่เงินเข้าก่อนวันบิล (3) เจอยอดนั้นจริงในสเตทเมนต์/K+ ของวันที่เงินเข้า
     · ข้ามแถวโอนที่มีเลข RA (มัดจำใน ACC หักจากบิลไปแล้ว) */
  /* 16 พ.ย.69 คุณหลิง: แคชเชียร์แก้ยอดใบนับเองได้ (ไม่ต้องอนุมัติ) → การ์ดตัดบิลบอกว่ายอดนี้เคยถูกแก้ · อ่านไม่ได้/ยังไม่มีตาราง = [] (ไม่ขวางการ์ด) */
  async function proofEdits(s,date){ try{ var r=await s.from("rev_cash_proof_log").select("old_amount,new_amount,by_role,at").eq("date",date).eq("action","update").eq("amount_changed",true).order("id"); return (!r.error&&Array.isArray(r.data))? r.data.filter(function(x){ return Math.abs(num(x.old_amount)-num(x.new_amount))>0.009; }) : []; }catch(e){ return []; } }
  /* v0.7.0 (20 ต.ค.69): ข้อมูลกล่องคืนเงินของวัน — แถวคืนเงิน · รูปล่าสุด · ใบลดหนี้ที่มีจริงใน ACC · ยอดเงินออกในสเตทเมนต์ (วันนั้น–3 วันถัดไป) ไว้ตรวจโอนคืน */
  async function refundData(s, date){
    var o={rows:[], deps:[], raValid:{}, billName:{}, photo:null, err:null, cnValid:{}, wd:[], cnReal:null, cnRealErr:null, cnRealMissing:false};
    try{
      var q=await Promise.all([ s.from("rev_cash_refund").select("*").eq("date",date).order("id"), s.from("rev_cash_refund_proof").select("image_path,uploaded_at,uploaded_role").eq("date",date).order("id",{ascending:false}).limit(1) ]);
      if(q[0].error) throw q[0].error; if(q[1].error) throw q[1].error;
      /* v0.10.4: แยกแถว "เก็บเป็นมัดจำ" (pay deposit) ออกจาก rows — ทุกที่ที่ใช้ rows (ยอดรวมเทียบฟอร์ม · รูปใบคืนเงิน · กล่องคืนเงิน) ไม่นับเป็นเงินออก */
      var all=q[0].data||[]; o.rows=all.filter(function(x){ return x.pay!=="deposit"; }); o.deps=all.filter(function(x){ return x.pay==="deposit"; }); o.photo=(q[1].data||[])[0]||null;
      if(o.deps.length){ var ras=o.deps.map(function(x){ return x.ra_no; }).filter(Boolean), bns=o.deps.map(function(x){ return String(x.bill_no||"").trim(); }).filter(Boolean);
        var ra=await s.rpc("rev_cashier_form_acc",{p_date:date,p_extra:ras.concat(bns)}); if(ra.error) throw ra.error;
        ((ra.data&&ra.data.deps)||[]).forEach(function(d){ if(ras.indexOf(d[0])>=0) o.raValid[d[0]]={total:+d[4]||0, name:String(d[3]||""), date:String(d[1]||"").slice(0,10)}; });
        o.billName={}; ((ra.data&&ra.data.bills)||[]).forEach(function(b){ if(bns.indexOf(b[0])>=0) o.billName[b[0]]=String(b[3]||""); }); } /* r4: ชื่อลูกค้าบิล ให้กล่องคืนเงินในหน้าตรวจรายได้ตรวจแบบเดียวกับ classify */
      if(all.some(function(x){ return x.kind==="cn"; })){ var c=await s.rpc("rev_refund_cn_check",{p_cns:all.filter(function(x){ return x.kind==="cn"; }).map(function(x){ return x.cn_no; })}); if(c.error) throw c.error; (c.data||[]).forEach(function(z){ o.cnValid[z.cn]=z; });
        /* v0.10.6 คืนเงินจริงต่อบิลที่ CN ตัดหนี้ · ฐานยังไม่มีฟังก์ชัน/อ่านไม่ได้ = cnReal null → กติกาเดิม (ไม่พักเพิ่ม ไม่ปล่อยเพิ่ม) */
        try{ var cr=await s.rpc("rev_cn_real_refund",{p_date:date}); if(cr.error){ if(cr.error.code==="PGRST202"||cr.status===404) o.cnRealMissing=true; throw cr.error; } if(!Array.isArray(cr.data)) throw new Error("ข้อมูลคืนเงินจริงผิดรูป"); o.cnReal=cr.data; }catch(e2){ o.cnRealErr=(e2&&e2.message)||String(e2); } }
      if(o.rows.some(function(x){ return x.pay==="transfer"; })){ var w=await s.from("rev_daily").select("bank_rows").gte("date",date).lte("date",shiftISO(date,3)); if(w.error) throw w.error;
        (w.data||[]).forEach(function(r){ (r.bank_rows||[]).forEach(function(x){ if(num(x.wd)>0) o.wd.push(num(x.wd)); }); }); }
    }catch(e){ console.warn("RevCut.refundData",e); o.err=(e&&e.message)||String(e); }
    return o;
  }
  /* v0.9.8 (28 ต.ค.69): เงินโอนก่อนวันเปิดบิล — เงินย้อนหลัง 7 วัน (K+ + สเตทเมนต์กสิกรที่ไม่ใช่ยอดโอน K+ เข้าบัญชี) และ "รายการที่อ้างยอดไปแล้ว"
     rows = [{d, ch:"kp"|"bk", amt}] · K+ หลัง 15:30 ของวันที่ใช้เป็นเงินวันนี้ (kLateDay) ไม่นับซ้ำ
     claims = ยอดในชีตโอนของวันเหล่านั้น (ทุกแถว รวมแถว RA · แต่ละช่อง + รวมแถว) + ยอดรวมหลายแถวของลูกค้าเดียวกันในวันเดียวกัน (โอนก้อนเดียวจ่ายหลายบิล)
              + เงินรอจับคู่ที่จับคู่แล้ว + มัดจำที่รับในช่วงนั้น · เผื่อไว้ก่อน (อ้างเกิน = พักให้คนเลือก ไม่ปล่อย)
     โหลดส่วนไหนไม่ได้ = null → ไม่ใช้กติกานี้ (พักแบบเดิม) */
  /* ยอดที่ชีตโอนของวันหนึ่งอ้าง: แต่ละช่อง + รวมแถว + ผลรวมหลายแถวของลูกค้าเดียวกัน (โอนก้อนเดียวจ่ายหลายบิล) · ลูกค้าเดียวเกิน 10 แถว = any (เงินทุกก้อนอาจถูกใช้ · Codex r13 #5) */
  function xferClaims(d, xfer, why){ var out=[], byC={}, gen=[];
    (xfer||[]).forEach(function(x){ if(!x) return; var kv=num(x.knv), ks=num(x.ksk), t=r2(kv+ks), bill=String(x.bill||"").trim();
      [kv,ks,t].forEach(function(v,i){ if(v>0.5 && !(i===2 && (!(kv>0)||!(ks>0)))) out.push({d:d, sh:1, amt:r2(v), bill:bill, why:why}); });
      var ck=String(x.cust||"")||bill; if(t>0.5) (genCus(x.cust)? gen : (byC[ck]=byC[ck]||[])).push({amt:t, kv:kv, ks:ks, bill:bill}); }); /* v0.11.3 ข้อ 1: "คุณ 1" ไม่รวมหลายแถว (แถวเดี่ยวด้านบนยังเป็นคู่แข่ง) */
    Object.keys(byC).forEach(function(k){ var L=byC[k]; if(L.length<2) return;
      if(L.length>10){ out.push({d:d, sh:1, any:true, amt:0, bill:L.map(function(x){ return x.bill; }).join(","), why:why+"ลูกค้าเดียวหลายแถว"}); return; }
      /* ผลรวมทุกชุด ≥2 แถว: ยอดรวม + รวมเฉพาะช่อง K+ + รวมเฉพาะช่องกสิกร (โอนก้อนเดียวแยกช่องข้ามแถว · Codex r17) */
      for(var m=1;m<(1<<L.length);m++){ var c=0, sm=0, sk=0, ss=0, bs=[]; for(var j=0;j<L.length;j++) if(m&(1<<j)){ c++; sm+=L[j].amt; sk+=L[j].kv; ss+=L[j].ks; bs.push(L[j].bill); }
        if(c>=2) [sm,sk,ss].forEach(function(v,i){ if(v>0.5 && !(i>0 && Math.abs(v-sm)<0.005)) out.push({d:d, sh:1, amt:r2(v), bill:bs.join(","), why:why+(i===0?"รวม":i===1?"รวมช่อง K+":"รวมช่องกสิกร")}); }); } });
    /* v0.11.3 r2 (Codex r1 #2): "คุณ 1" ไม่รวมทั้งวัน แต่ยังรวมเฉพาะบิลเลขติดกัน (ห่างกันไม่เกิน 5 · กติกาเดียวกับลูกค้าปลีกโอนก้อนเดียวหลายบิล) — ลูกค้าหน้าร้านคนเดียวจ่ายหลายบิลยังเป็นคู่แข่ง
       แถวที่เลขบิลอ่านไม่ได้ = ไม่รวม (แถวเดี่ยวยังเป็นคู่แข่ง) · หน้าต่างละไม่เกิน 8 แถว */
    var G=gen.map(function(x){ return {x:x, q:billSeq(x.bill)}; }).filter(function(g){ return g.q; }).sort(function(a,b){ return a.q.n-b.q.n; });
    G.forEach(function(g0, i0){ var W=[]; for(var j=i0+1;j<G.length;j++){ var g=G[j]; if(g.q.p===g0.q.p && g.q.n-g0.q.n<=5) W.push(g.x); }
      if(W.length>7){ out.push({d:d, sh:1, any:true, hard:1, amt:0, bill:[g0.x.bill].concat(W.map(function(x){ return x.bill; })).join(","), why:why+"ลูกค้าปลีกเลขบิลติดกันเกิน 8 แถว"}); return; } /* r3 (Codex r2): คิดไม่ครบ = พัก ไม่ตัดแถวทิ้ง · hard = ใบอนุมัติก็ข้ามไม่ได้ (Codex r3/r4) */
      for(var m2=1;m2<(1<<W.length);m2++){ var sm2=g0.x.amt, sk2=g0.x.kv, ss2=g0.x.ks, bs2=[g0.x.bill]; for(var k2=0;k2<W.length;k2++) if(m2&(1<<k2)){ sm2+=W[k2].amt; sk2+=W[k2].kv; ss2+=W[k2].ks; bs2.push(W[k2].bill); }
        [sm2,sk2,ss2].forEach(function(v,i){ if(v>0.5 && !(i>0 && Math.abs(v-sm2)<0.005)) out.push({d:d, sh:1, amt:r2(v), bill:bs2.join(","), why:why+"ลูกค้าปลีกเลขบิลติดกัน"+(i===0?"รวม":i===1?"รวมช่อง K+":"รวมช่องกสิกร")}); }); } });
    return out; }
  function pastMoney(date, qD, qA, qP, qR, kLateDay, qF, qX){
    var okQ=function(x){ return x && !x.error && Array.isArray(x.data); };
    if(!okQ(qD)||!okQ(qA)||!okQ(qP)||!okQ(qR)||!okQ(qF)||!okQ(qX)) return null;
    var rows=[], claims=[], rfBy={}, nz=function(s){ return String(s||"").replace(/['"]/g,"").slice(0,60); };
    qA.data.forEach(function(a){ if(a && Array.isArray(a.refunds)) rfBy[String(a.date).slice(0,10)]=a.refunds.filter(function(x){ return x; }).map(function(x){ return {amt:num(x.amt), detail:String(x.detail||""), used:false}; }); });
    qD.data.forEach(function(r){ if(!r||!r.date) return; var d=String(r.date).slice(0,10), rf=rfBy[d]||[];
      (r.kplus_rows||[]).forEach(function(x){ if(!x) return; var m=String(x.t||"").match(/(\d{1,2}):(\d{2})/), late=m && (+m[1]*60+ +m[2])>=15*60+30;
        if(d===kLateDay && late) return; if(num(x.amt)>0.5) rows.push({d:d, ch:"kp", amt:r2(x.amt)}); });
      (r.bank_rows||[]).forEach(function(x){ if(!(x && num(x.dep)>0.5 && !x.kp && !/เช็คเลขที่/.test(String(x.detail||"")))) return; /* เงินเช็คขึ้นเงิน ไม่ใช่เงินโอน (ไปทะเบียนเช็ค) */
        var k=rf.findIndex(function(z){ return !z.used && Math.abs(z.amt-num(x.dep))<0.01 && z.detail===nz(x.detail); }); if(k>=0){ rf[k].used=true; return; } /* ทำเครื่องหมายเงินคืนไว้ = ไม่ใช่เงินจ่ายบิล (Codex r15) */
        rows.push({d:d, ch:"bk", amt:r2(x.dep)}); }); });
    qA.data.concat(qF.data).forEach(function(a){ if(a && Array.isArray(a.xfer)) claims=claims.concat(xferClaims(String(a.date).slice(0,10), a.xfer, "ชีตโอน")); }); /* วันก่อน + วันหลัง (ถึง +7) */
    qP.data.forEach(function(p){ if(p && num(p.amount)>0.5) claims.push({d:String(p.date).slice(0,10), amt:r2(p.amount), bill:String(p.matched_bill_no||""), why:"เงินรอจับคู่"}); });
    qR.data.forEach(function(p){ if(p && num(p.amount)>0.5 && p.status!=="cancelled") claims.push({d:String(p.received_date).slice(0,10), amt:r2(p.amount), bill:String(p.matched_bill_no||""), why:"มัดจำ"}); });
    qX.data.forEach(function(a){ if(a && num(a.amount)>0.5) claims.push({d:String(a.bill_date).slice(0,10), amt:r2(a.amount), bill:String(a.bill_no||""), why:"อนุมัติแล้ว (โอนก่อนวันเปิดบิล)"}); });
    return {rows:rows, claims:claims};
  }
  /* v0.9.9: query ชุดเดียวกันทั้งการ์ด (load) และด่านโอนกสิกร (pastFor) — [rev_daily ย้อน 7 วัน, ชีตโอน+เงินคืนย้อน 7 วัน, เงินรอจับคู่ที่จับคู่แล้ว, มัดจำ, ชีตโอนวันหลัง, ใบอนุมัติโอนก่อนวันเปิดบิล] */
  function pastQs(s, date){ return [
    s.from("rev_daily").select("date,kplus_rows,bank_rows").lt("date",date).gte("date",shiftISO(date,-7)),
    s.from("rev_audit").select("date,status,xfer:detail->xfer,refunds:detail->refunds").lt("date",date).gte("date",shiftISO(date,-7)),
    s.from("rev_pending").select("date,amount,status,matched_bill_no").eq("status","matched").lt("date",date).gte("date",shiftISO(date,-7)),
    s.from("rev_deposits").select("amount,received_date,status,matched_bill_no").lt("received_date",date).gte("received_date",shiftISO(date,-7)),
    s.from("rev_audit").select("date,xfer:detail->xfer").gt("date",date).lte("date",shiftISO(date,7)),
    s.from("rev_cut_approvals").select("bill_no,bill_date,amount,status,evidence").neq("status","cancelled").ilike("evidence","%โอนก่อนวันเปิดบิล%").gte("bill_date",shiftISO(date,-7)).lte("bill_date",shiftISO(date,7))
  ]; }
  /* รายการที่อ้างยอดเดียวกับเงินย้อนหลัง P ของบิล no: ยกเว้นเฉพาะรายการเดี่ยวที่อ้างเลขบิลนี้ตรงตัว (ผลรวมหลายบิลที่มีบิลนี้ = ยังนับว่าแย่ง · Codex r13 #6)
     + วันที่ไหนมีแถวชีตโอนของลูกค้าเดียวกันมากเกินคิดผลรวม (any) = เงินของวันนั้นถือว่าอาจถูกใช้แล้ว (Codex r13 #5)
     + แถวชีตโอนวันนี้ของบิลอื่นยอดเท่ากันที่ไม่ได้จับเงินของวันนี้ (tToday = บิลที่จับเงินวันนี้ได้ · รวมบิลที่ตัด/อนุมัติแล้ว — อาจใช้เงินก้อนนี้ไปแล้ว · Codex r13 #3) */
  /* v0.11.3 (18 ธ.ค.69 คุณหลิงอนุมัติ): ข้อ 2 รายการจากชีตโอนวันที่ d (sh) อ้างได้เฉพาะเงินที่เข้าก่อนหรือในวัน d (ใช้กับ any ด้วย · ชีตวันนี้อ้างเงินย้อนหลังได้ทุกก้อน)
     (ข้อเทียบชื่อผู้โอนเพื่อข้าม any — คุณหลิงเลือกไม่เอา 18 ธ.ค.69) */
  function pastClaims(PM, P, no, date0, xfer, tToday){
    var inT=function(c, x){ return !c.sh || String(x.d)<=String(c.d); };
    var hitP=function(c){ return P.some(function(x){ return inT(c, x) && Math.abs(num(c.amt)-num(x.amt))<=1; }); }; /* คู่แข่ง = จับเงินก้อนที่พบได้ (เทียบกับยอดเงิน ไม่ใช่ยอดบิล — ขอบ ±1 · Codex r16) */
    var anyHit=function(c){ return c.any && P.some(function(x){ return inT(c, x); }); };
    return (PM.claims||[]).filter(function(c){ return (anyHit(c) || (!c.any && hitP(c))) && String(c.bill||"")!==no; }) /* any (ลูกค้าเดียวเกิน 10 แถว คิดผลรวมไม่ไหว) = พักทุกก้อน ไม่ว่าชีตวันไหน (ชีตวันหลังอ้างเงินย้อนหลังได้ · Codex r19) */
      .concat(xferClaims(date0, (xfer||[]).filter(function(x){ var bn=String(x&&x.bill||"").trim(); return x && (!bn || !tToday[bn]); }), "ชีตโอนวันนี้") /* แถวยังไม่ใส่เลขบิลก็เป็นคู่แข่ง (Codex r20) */.filter(function(c){ return (anyHit(c) || (!c.any && hitP(c))) && String(c.bill||"")!==no; })); /* สร้างจากแถววันนี้ทั้งหมด (รวมบิลนี้) แล้วยกเว้นเฉพาะรายการเดี่ยวของบิลนี้ — ผลรวมบิลนี้+บิลอื่นยังนับเป็นคู่แข่ง (Codex r18) */ /* รายช่อง + รวม + ผลรวมหลายแถวลูกค้าเดียวกัน (Codex r14/r15) */
  }
  async function pastFor(date){ var s=SB(); if(!s) return null; var q;
    try{ q=await Promise.all(pastQs(s, date)); }catch(e){ return null; }
    return pastMoney(date, q[0], q[1], q[2], q[3], null, q[4], q[5]); } /* kLateDay=null → K+ หลัง 15:30 ของวันก่อนนับเป็นเงินย้อนหลังด้วย (เจอหลายก้อนง่ายขึ้น = หักน้อยลง ไม่หักเกิน) */
  /* v0.9.9 (28 ต.ค.69 คุณหลิงสั่ง): ด่าน "โอนกสิกรในฟอร์มเกินสเตทเมนต์" (หน้ารายละเอียดวัน · ด่านกดยืนยัน · หน้าอัปไฟล์ · กระดิ่ง) หักบิลที่เงินเข้ามาก่อนวันเปิดบิล
     ด้วยกติกาเดียวกับการ์ด (pastMoney + pastClaims): ยอดอย่างเดียว ย้อน 7 วัน · เจอก้อนเดียว + ไม่มีรายการอื่นอ้าง = หัก · หลายก้อน/มีคนอ้าง = ไม่หัก (ธงขึ้นตามเดิม)
     หักเฉพาะบิลที่จ่ายช่องกสิกรล้วน (ไม่มี K+ ไม่มีแถว RA) และเงินก้อนนั้นอยู่ในสเตทเมนต์กสิกร · สเตทเมนต์วันนี้มียอดเท่าบิล = เงินวันนี้ ไม่หัก
     skip = บิลที่สูตรเดิมหักไปแล้ว/มีมัดจำผูก (กันหักซ้ำ) · ไม่มีแถวสเตทเมนต์วันนี้ / โหลดข้อมูลย้อนหลังไม่ได้ = ไม่หัก
     เข้มกว่าการ์ด: ไม่รู้ว่าบิลวันนี้ใบไหนจับเงินวันนี้ได้ → ทุกแถวชีตโอนวันนี้เป็นคู่แข่ง
     กติกาไม่ผ่าน (การ์ดพักให้คนเลือก) แต่บิลมีใบอนุมัติแล้ว (คุณหลิงเลือก หรือกฎอนุมัติ) ป้ายหลักฐานบอก "เข้ากสิกร <ยอด> … วันที่ <วัน/เดือน> … โอนก่อน(วัน)เปิดบิล"
       ตรงกับเงินกสิกรย้อนหลังก้อนเดียวของวันนั้น (ยอด ±1 = ยอดในฟอร์ม) = หัก (คนตัดสินแล้ว) · ไม่ผ่านทั้งสองทาง = ไม่หัก + บอกเหตุผล (held)
     เคส 27/10 KM6910-1115 9,325 เข้า 26/10 — ชีตโอน 20–22/10 มีลูกค้าปลีกเกิน 10 แถว (any) → การ์ดพัก · คุณหลิงอนุมัติในแชท 28/10 → หักด้วยใบอนุมัติ */
  async function pastAdj(date, xfer, brows, skip){
    var out={amt:0, rows:[], held:[], err:null}; skip=skip||{};
    try{
      if(!Array.isArray(brows) || !brows.length) return out;
      var today=brows.filter(function(r){ return r && num(r.dep)>0.5 && !r.kp; }).map(function(r){ return num(r.dep); });
      var by={}, order=[];
      (xfer||[]).forEach(function(x){ if(!x) return; var b=String(x.bill||"").trim(); if(!b) return;
        if(!by[b]){ by[b]={kv:0, ks:0, ra:false}; order.push(b); } by[b].kv+=num(x.knv); by[b].ks+=num(x.ksk); if(x.ra) by[b].ra=true; });
      var cands=order.filter(function(b){ var v=by[b], k=r2(v.ks); return !skip[b] && !v.ra && !(v.kv>0.005) && k>0.5 && !today.some(function(a){ return Math.abs(a-k)<=1; }); });
      if(!cands.length) return out;
      var s=SB(); if(!s){ out.err="เชื่อม Supabase ไม่ได้"; return out; }
      /* Codex r1: บิลต้องมีจริงใน ACC วันนั้น ยอดบิลตรงยอดโอนในฟอร์ม (±1 เหมือนการ์ด) · ไม่มีมัดจำผูกบิล (ทุกช่วงเวลา) · ใบอนุมัติที่อ้างเงินโอนก่อนเปิดบิล (ทุกบิล ±7 วัน ทั้ง 2 แบบคำ)
         โหลดส่วนไหนไม่ได้ = ไม่หักเลย (ธงขึ้นตามเดิม) · rev_cut_bills คืนรายการว่างให้ผู้ที่ไม่ใช่เจ้าของ/การเงิน = ไม่หัก */
      var lq=await Promise.all([
        s.rpc("rev_cut_bills",{p_date:date}),
        s.from("rev_deposits").select("matched_bill_no,status").in("matched_bill_no",cands),
        s.from("rev_cut_approvals").select("bill_no,bill_date,status,evidence").neq("status","cancelled").ilike("evidence","%โอนก่อน%เปิดบิล%").gte("bill_date",shiftISO(date,-7)).lte("bill_date",shiftISO(date,7)),
        s.from("rev_cut_approvals").select("bill_no,amount,method,status").in("bill_no",cands)
      ].map(function(p){ return Promise.resolve(p).catch(function(e){ return {error:e}; }); }));
      if(lq.some(function(r){ return !r || r.error || !Array.isArray(r.data); })){ out.err="โหลดบิล/มัดจำ/ใบอนุมัติไม่ได้"; return out; }
      var bl={}; lq[0].data.forEach(function(b){ if(b && b.no) bl[String(b.no)]=b; });
      var dp={}; lq[1].data.forEach(function(d){ if(d && d.status!=="cancelled") dp[String(d.matched_bill_no||"").trim()]=1; });
      var AL=lq[2].data.filter(function(a){ return a && a.status!=="cancelled"; });
      var ap={}; lq[3].data.forEach(function(a){ if(a && a.status!=="cancelled") (ap[a.bill_no]=ap[a.bill_no]||[]).push(a); });
      /* Codex r2: ยอดโอนในฟอร์มต้องเท่ายอดค้าง (out) แบบการ์ด — หรือบิลตัดแล้ว (out 0) ด้วยใบอนุมัติเงินโอนใบเดียวยอดเท่าฟอร์ม (เคส 1115 ตัด 9,325)
         ค้างบางส่วน / ตัดด้วยวิธีอื่น / ไม่มีใบอนุมัติ = ไม่หัก */
      var billOk=function(b){ var x=bl[b], k=r2(by[b].ks); if(!x || isNaN(parseFloat(x.out)) || Math.abs(num(x.tot)-k)>1) return false; var o=num(x.out);
        if(o>0.01) return Math.abs(o-k)<=1;
        var A=ap[b]||[]; return A.length===1 && A[0].status==="cut" && /เงินโอน/.test(String(A[0].method||"")) && !/สด/.test(String(A[0].method||"")) && Math.abs(num(A[0].amount)-k)<=1; };
      cands=cands.filter(function(b){ return !dp[b] && billOk(b); });
      if(!cands.length) return out;
      var PM=await pastFor(date); if(!PM){ out.err="โหลดข้อมูลย้อนหลังไม่ได้"; return out; }
      var evMoney=function(ev){ ev=String(ev||""); var m=/เข้ากสิกร\s*([\d,]+(?:\.\d+)?)/.exec(ev), dm=/วันที่\s*(\d{1,2})\/(\d{1,2})/.exec(ev);
        return (/โอนก่อน(?:วัน)?เปิดบิล/.test(ev) && m && dm)? {amt:num(m[1]), day:+dm[1], mon:+dm[2]} : null; };
      var sameDay=function(x, e){ var p=String(x.d).split("-"); return +p[2]===e.day && +p[1]===e.mon; };
      /* ใบอนุมัติของบิลอื่นที่อ้างเงินก้อนนี้ (ยอด+วันในป้ายหลักฐาน) = เงินถูกใช้แล้ว ไม่หัก — ใช้ทั้งทางกติกาการ์ดและทางใบอนุมัติ */
      var otherAppr=function(bill, x){ return AL.some(function(a){ var o=a.bill_no!==bill? evMoney(a.evidence) : null; return o && Math.abs(o.amt-num(x.amt))<=1 && sameDay(x, o); }); };
      var used={}, hold=[]; /* เงินก้อนเดียวหักให้บิลเดียว */
      var take=function(b, amt, x, appr){ used[x.d+"|"+r2(x.amt)]=1; out.rows.push({bill:b, amt:amt, d:x.d, appr:!!appr, src:"เข้ากสิกร "+TH(x.amt)+" วันที่ "+dmy(x.d)+" (โอนก่อนวันเปิดบิล"+(appr?" · อนุมัติแล้ว":"")+")"}); out.amt=r2(out.amt+amt); };
      cands.forEach(function(b){ var amt=r2(by[b].ks);
        var P=PM.rows.filter(function(x){ return Math.abs(num(x.amt)-amt)<=1; });
        if(!P.some(function(x){ return x.ch==="bk"; })) return; /* ไม่มีเงินกสิกรยอดนี้ย้อนหลัง = ไม่ใช่กรณีนี้ */
        var C=(P.length===1 && P[0].ch==="bk")? pastClaims(PM, P, b, date, xfer, {}) : null;
        if(C && !C.length && !otherAppr(b, P[0]) && !used[P[0].d+"|"+r2(P[0].amt)]){ take(b, amt, P[0], false); return; }
        hold.push({bill:b, amt:amt, P:P, why: (C && !C.length)? "เงินก้อนนี้มีใบอนุมัติของบิลอื่นอ้างแล้ว" : C? ("ยอดนี้มีรายการอื่นอ้างด้วย ("+C.slice(0,2).map(function(c){ return (c.why||"")+" "+dmy(c.d); }).join(", ")+")") : ("เจอยอด "+TH(amt)+" หลายก้อน ("+P.map(function(x){ return (x.ch==="kp"?"K+ ":"กสิกร ")+dmy(x.d); }).join(" / ")+")")}); });
      /* ใบอนุมัติของบิลนี้ (คุณหลิงเลือก หรือกฎอนุมัติ) ข้ามได้แค่ "เดาไม่ได้" (หลายก้อน · ลูกค้าเดียวเกิน 10 แถว)
         รายการที่อ้างยอดเดียวกันจริง (ชีตโอน/เงินรอจับคู่/มัดจำ/ใบอนุมัติบิลอื่น) ยังกันไว้ ธงขึ้นให้คนดู */
      hold.forEach(function(h){
        var mine=AL.filter(function(a){ return a.bill_no===h.bill; }), e=mine.length===1? evMoney(mine[0].evidence) : null;
        var X=(e && Math.abs(e.amt-h.amt)<=1)? h.P.filter(function(x){ return x.ch==="bk" && sameDay(x, e); }) : [];
        var ok=X.length===1 && !used[X[0].d+"|"+r2(X[0].amt)] && !otherAppr(h.bill, X[0]) && !pastClaims(PM, X, h.bill, date, xfer, {}).some(function(c){ return !c.any || c.hard; }); /* v0.11.3 r5 (Codex r4): any จากคิดผลรวมไม่ครบ (hard) ใบอนุมัติก็ข้ามไม่ได้ */
        if(ok) take(h.bill, h.amt, X[0], true); else out.held.push({bill:h.bill, amt:h.amt, why:h.why}); });
    }catch(e){ console.warn("RevCut.pastAdj",e); out={amt:0, rows:[], err:(e&&e.message)||String(e)}; }
    return out;
  }
  /* v0.9.10 (28 ต.ค.69 คุณหลิงเลือก "แยก 2 เรื่อง"): ด่าน "โอนกสิกรในฟอร์มเกินสเตทเมนต์" เดิมเทียบยอดรวม → เงินเข้าที่ฟอร์มไม่ได้ลง (เช่น 27/10 ฟินเฟอร์ 4,147.32)
     กลบเงินที่ฟอร์มลงแต่ไม่เข้า · ตอนนี้จับคู่รายแถว: แถวสเตทเมนต์ (โอนเข้าตรง ไม่ใช่ยอด K+) ↔ แถวชีตโอนช่องกสิกร
       ก่อนจับ: กันแถวสเตทเมนต์ที่สูตรเดิมอธิบายแล้ว (o.oth = ยอดบิลเก่า/มัดจำเงินเข้าวันนี้ ทีละก้อน ยอดตรง ±1 · Codex s1 #1)
                ลดยอดแถวชีตโอนตามที่สูตรเดิมหักฝั่งฟอร์มแล้ว (o.pre = {บิล: ยอด} มัดจำ/เงินโอนก่อนวันเปิดบิล · o.ra = {RA: ยอด} มัดจำ RA ที่เงินไม่เข้าวันนี้)
       จับ: ตรง ±1 → ผลรวมแถวลูกค้าเดียวกัน (≤10) → ผลรวมแถวใดก็ได้ (≤16) → แถวชีตโอนเดียว = ผลรวมแถวสเตทเมนต์ (≤16) · คู่ที่จับได้ = จ่ายครบ (Codex s1 #3)
     ธง = missSum (แถวชีตโอนที่เหลือ) · amt = แถวสเตทเมนต์ที่เหลือ (เงินที่ฟอร์มไม่ลง ไม่นับในธง)
     ค้นเกินกำหนด/ไม่มีแถวสเตทเมนต์ = ok:false → ผู้เรียกใช้สูตรเดิม · ฟังก์ชันล้วน ไม่ยิงฐาน — หน้ารายละเอียดวัน/ด่านยืนยัน/หน้าอัป/กระดิ่งใช้ตัวเดียวกัน */
  function subsetHit(vals, target, maxN){ /* vals [{i,c}] หน่วยสตางค์ · คืน index ≥2 ตัวที่รวมได้ target ±1 บาท · null = ไม่เจอ · undefined = ค้นเกินกำหนด */
    if(vals.length<2) return null; if(vals.length>maxN) return undefined;
    var v=vals.slice().sort(function(a,b){ return b.c-a.c; }), pick=[], res=null, steps=0, over=false;
    (function go(k, sum){ if(res||over) return; if(++steps>200000){ over=true; return; }
      if(pick.length>=2 && Math.abs(sum-target)<=100){ res=pick.slice(); return; }
      if(sum>target+100) return;
      for(var j=k; j<v.length && !res && !over; j++){ pick.push(v[j].i); go(j+1, sum+v[j].c); pick.pop(); } })(0, 0);
    return over? undefined : res; }
  function ksksplit(brows, xfer, o){
    o=o||{}; var out={ok:false, missSum:0, miss:[], amt:0, rows:[], othLeft:0};
    if(!Array.isArray(brows) || !brows.length || !Array.isArray(xfer) || !xfer.length || o.fks==null) return out;
    /* Codex s4 #2: แถวชีตโอนต้องครบตามยอดกสิกรรวมของฟอร์ม (±1) — ข้อมูลรายแถวไม่ครบ/หาย = กลับสูตรเดิม */
    if(Math.abs(xfer.reduce(function(t, x){ return t+(x? num(x.ksk) : 0); }, 0)-num(o.fks))>1) return out;
    var S=[], F=[], sU={}, cents=function(v){ return Math.round(num(v)*100); };
    brows.forEach(function(r, i){ if(r && num(r.dep)>0 && !r.kp) S.push({i:i, c:cents(r.dep), d:String(r.detail||"")}); });
    if(!S.length) return out; /* ไม่มีแถวโอนเข้าตรง (มีแต่ K+/ถอน) = สูตรเดิม (Codex s5 #1) */
    /* กันเงินบิลเก่า/มัดจำ (oth) ก่อน: แถวเดียวยอดตรง ±1 → ผลรวมหลายแถว (≤16) · กันไม่ครบ (เช่นมัดจำใช้บางส่วน = ส่วนหนึ่งของแถว) = ok:false กลับสูตรเดิม (Codex s3 #1 #2) */
    var othBad=false;
    (o.oth||[]).forEach(function(a){ var c=cents(a); if(!(c>0) || othBad) return; var s=null; S.forEach(function(x){ if(!s && !sU[x.i] && Math.abs(x.c-c)<=100) s=x; });
      if(s){ sU[s.i]=2; return; }
      var h=subsetHit(S.filter(function(x){ return !sU[x.i]; }).map(function(x){ return {i:x.i, c:x.c}; }), c, 16);
      if(h){ h.forEach(function(i){ sU[i]=2; }); return; }
      othBad=true; out.othLeft=r2(out.othLeft+c/100); });
    if(othBad) return out;
    /* Codex s17: ยอดแถวที่กันรวมต้องเท่ายอดเงินบิลเก่า/มัดจำรวม ±1 บาท (ไม่งั้นส่วนต่างหายไปจากธง) = สูตรเดิม */
    if(Math.abs(S.reduce(function(t, x){ return t+(sU[x.i]===2? x.c : 0); }, 0)-(o.oth||[]).reduce(function(t, a){ var c=cents(a); return t+(c>0? c : 0); }, 0))>100) return out;
    var pre={}, ra={}; Object.keys(o.pre||{}).forEach(function(k){ pre[k]=cents(o.pre[k]); }); Object.keys(o.ra||{}).forEach(function(k){ ra[k]=cents(o.ra[k]); });
    xfer.forEach(function(x, i){ if(!x) return; var c=cents(x.ksk); if(!(c>0)) return; var b=String(x.bill||"").trim(), r=String(x.ra||"").trim(), t;
      if(r && ra[r]>0){ t=Math.min(ra[r], c); ra[r]-=t; c-=t; }
      if(b && pre[b]>0){ t=Math.min(pre[b], c); pre[b]-=t; c-=t; }
      if(c>0) F.push({i:i, c:c, cust:String(x.cust||"")||b, bill:b}); }); /* ทุกยอดที่เหลือ > 0 (เกณฑ์ 1 บาทใช้กับผลรวมสุดท้ายเท่านั้น · Codex s7) */
    /* จับคู่ 1 รอบตามลำดับแถวที่ให้ · ยอดตรง ±1 ใช้จับคู่สูงสุด (augmenting path) ไม่ขึ้นกับลำดับ (Codex s2 #1) */
    var match=function(SL, FL){ var su={}, fu={}, bd=false, multi=false, G=[]; /* G = กลุ่มที่จับได้ [{f:[i], s:[i]}] — เก็บส่วนขาดในคู่ (Codex s10) */ Object.keys(sU).forEach(function(k){ su[k]=sU[k]; });
      /* ยอดตรง ±1 บาท: จับคู่จำนวนมากที่สุด แล้วเลือกชุดที่ส่วนขาดรวมน้อยที่สุด (ชอบคู่ตรงเป๊ะ) — min-cost flow (Codex s11/s12) */
      var own={}; /* own[f.i] = s.i */
      (function(){ var SA=SL.filter(function(s){ return !su[s.i]; }), m=SA.length, n=FL.length, N=m+n+2, T=N-1, E=[], adj=[], BIG=10000000;
        for(var v=0; v<N; v++) adj.push([]);
        var add=function(a, b, cost){ adj[a].push(E.length); E.push({to:b, cap:1, cost:cost}); adj[b].push(E.length); E.push({to:a, cap:0, cost:-cost}); };
        for(var x=0; x<m; x++) add(0, 1+x, 0);
        for(var y=0; y<n; y++) add(1+m+y, T, 0);
        for(x=0; x<m; x++) for(y=0; y<n; y++){ var d=FL[y].c-SA[x].c; if(Math.abs(d)<=100) add(1+x, 1+m+y, -BIG+(Math.abs(d)<=1? 0 : 1+(d>0? d : 0))); }
        for(var it=0; it<=Math.min(m, n); it++){ var dist=[], pe=[]; for(v=0; v<N; v++){ dist.push(Infinity); pe.push(-1); } dist[0]=0;
          for(var r=0, ch=true; r<N && ch; r++){ ch=false; for(v=0; v<N; v++){ if(dist[v]===Infinity) continue; adj[v].forEach(function(k){ var e=E[k]; if(e.cap>0 && dist[v]+e.cost<dist[e.to]){ dist[e.to]=dist[v]+e.cost; pe[e.to]=k; ch=true; } }); } }
          if(!(dist[T]<0)) break;
          for(v=T; v!==0; v=E[pe[v]^1].to){ E[pe[v]].cap-=1; E[pe[v]^1].cap+=1; } }
        for(x=0; x<m; x++) adj[1+x].forEach(function(k){ var e=E[k]; if(e.to>m && e.to<T && e.cap===0 && !(k&1)){ own[FL[e.to-1-m].i]=SA[x].i; su[SA[x].i]=1; } }); })();
      Object.keys(own).forEach(function(fi){ fu[fi]=1; su[own[fi]]=1; G.push({f:[+fi], s:[own[fi]]}); });
      var leftF=function(pred){ return FL.filter(function(f){ return !fu[f.i] && (!pred || pred(f)); }).map(function(f){ return {i:f.i, c:f.c}; }); };
      SL.forEach(function(s){ if(su[s.i]) return; var custs={}, h=null;
        FL.forEach(function(f){ if(!fu[f.i]) custs[f.cust]=1; });
        Object.keys(custs).some(function(c){ var r=subsetHit(leftF(function(f){ return f.cust===c; }), s.c, 10); if(r) h=r; return !!r; });
        if(!h){ h=subsetHit(leftF(), s.c, 16); if(h===undefined){ bd=true; h=null; } }
        if(h){ multi=true; h.forEach(function(i){ fu[i]=1; }); su[s.i]=1; G.push({f:h, s:[s.i]}); } });
      FL.forEach(function(f){ if(fu[f.i]) return; var L=SL.filter(function(s){ return !su[s.i]; }).map(function(s){ return {i:s.i, c:s.c}; });
        var h=subsetHit(L, f.c, 16); if(h===undefined){ bd=true; return; } if(h){ multi=true; fu[f.i]=1; h.forEach(function(i){ su[i]=1; }); G.push({f:[f.i], s:h}); } });
      var fc={}, sc={}; FL.forEach(function(f){ fc[f.i]=f.c; }); SL.forEach(function(x){ sc[x.i]=x.c; });
      var sh=G.reduce(function(t, g){ return t+g.f.reduce(function(a, i){ return a+fc[i]; }, 0)-g.s.reduce(function(a, i){ return a+sc[i]; }, 0); }, 0); sh=sh>0? sh : 0; /* ส่วนขาดสุทธิของคู่ที่จับได้ทั้งหมด (ขาดคู่หนึ่ง เกินอีกคู่ หักกันได้ = เท่าสูตรเดิมในส่วนที่จับได้ · Codex s10/s16) */
      var ms=FL.reduce(function(t, f){ return t+(fu[f.i]?0:f.c); }, 0)+sh;
      /* Codex s6: ผลรวมหลายแถวเลือกชุดแรก (ไม่ย้อนลองทุกแบบ) → ถ้าใช้ผลรวมแล้วยังเหลือทั้งแถวฟอร์มที่หาเงินไม่เจอ และแถวสเตทเมนต์ที่ไม่ได้จับ = จัดชุดอื่นอาจครบ พิสูจน์ไม่ได้ → ไม่ ok (สูตรเดิม) */
      if(multi && ms>100 && SL.some(function(s){ return !su[s.i]; })) bd=true;
      return {su:su, fu:fu, bad:bd, ms:ms, sh:sh}; };
    /* ผลรวมหลายแถวยังขึ้นกับลำดับ → ลอง 2 ลำดับ (ตามเดิม / กลับด้าน) เอาแบบที่หาเงินไม่เจอน้อยกว่า · ค้นเกินกำหนดทั้งคู่ = ไม่ ok */
    var A=match(S, F), Bm=match(S.slice().reverse(), F.slice().reverse());
    var M=A.bad? Bm : Bm.bad? A : (Bm.ms<A.ms? Bm : A);
    if(M.bad) return out;
    /* Codex s13/s14: ยังเหลือทั้งแถวฟอร์มที่หาเงินไม่เจอ และแถวสเตทเมนต์ที่ไม่ได้จับ → ตรวจกำกวมแบบหลายต่อหลาย:
       มีกลุ่มแถวฟอร์ม (มีแถวหาไม่เจอ ≥1) ที่ผลรวม = กลุ่มแถวสเตทเมนต์ (มีแถวเหลือ ≥1 · ไม่รวมแถวที่กันเป็นเงินบิลเก่า) ±1 บาท = จัดกลุ่มใหม่อาจอธิบายได้ → สูตรเดิม
       แถวฝั่งใดเกิน 16 แถว = ค้นไม่ไหว ถือว่ากำกวม → สูตรเดิม */
    if(M.ms>100 && S.some(function(x){ return !M.su[x.i]; })){
      var SN=S.filter(function(x){ return sU[x.i]!==2; });
      if(F.length>16 || SN.length>16) return out;
      if(M.sh>0) return out; /* มีส่วนขาดในคู่ที่จับได้ + มีเงินเหลือ = อาจเป็นโอนแบ่งก้อน → สูตรเดิม (Codex s15) */
      var sums=function(L, isKey){ var o=[]; for(var mk=1; mk<(1<<L.length); mk++){ var t=0, k=false; for(var q=0; q<L.length; q++) if(mk&(1<<q)){ t+=L[q].c; if(isKey(L[q])) k=true; } if(k) o.push(t); } return o.sort(function(a,b){ return a-b; }); };
      var FS=sums(F, function(f){ return !M.fu[f.i]; }), SS=sums(SN, function(x){ return !M.su[x.i]; });
      var amb=FS.some(function(v){ var lo=0, hi=SS.length; while(lo<hi){ var md=(lo+hi)>>1; if(SS[md]<v-100) lo=md+1; else hi=md; } return lo<SS.length && SS[lo]<=v+100; });
      if(amb) return out; }
    out.miss=F.filter(function(f){ return !M.fu[f.i]; }).map(function(f){ return {bill:f.bill, amt:f.c/100}; });
    if(M.sh>0) out.miss.push({bill:"(เงินเข้าน้อยกว่าฟอร์มในคู่ที่จับได้)", amt:M.sh/100});
    out.missSum=r2(out.miss.reduce(function(t, x){ return t+x.amt; }, 0));
    out.rows=S.filter(function(s){ return !M.su[s.i]; }).map(function(s){ return {amt:s.c/100, detail:s.d}; });
    out.amt=r2(out.rows.reduce(function(t, x){ return t+x.amt; }, 0));
    /* ด่านสุดท้าย (Codex s18): ยอดธง − เงินที่ฟอร์มไม่ลง ต้องเท่าสูตรเดิม ±1 บาท (ฟอร์ม − pre − ra − โอนเข้าตรงทั้งหมด + oth) — ค่าคลาดหลายจุดสะสมจนต่าง = สูตรเดิม
       → ผลแยก 2 เรื่องไม่มีทางซ่อนเงินหายมากกว่าสูตรเดิมเกิน 1 บาท */
    var sumO=function(m){ return Object.keys(m||{}).reduce(function(t, k){ var c=cents(m[k]); return t+(c>0? c : 0); }, 0); };
    var oldNet=cents(o.fks)-sumO(o.pre)-sumO(o.ra)-S.reduce(function(t, x){ return t+x.c; }, 0)+(o.oth||[]).reduce(function(t, a){ var c=cents(a); return t+(c>0? c : 0); }, 0);
    if(Math.abs(Math.round(out.missSum*100)-Math.round(out.amt*100)-oldNet)>100) return {ok:false, missSum:0, miss:[], amt:0, rows:[], othLeft:out.othLeft};
    out.ok=true;
    return out;
  }
  async function preMoney(s, date, xfer){
    var out={};
    try{
      var bills=[]; (xfer||[]).forEach(function(x){ var b=String(x.bill||"").trim(); if(b && !x.ra && (num(x.knv)>0||num(x.ksk)>0) && bills.indexOf(b)<0) bills.push(b); });
      if(!bills.length) return out;
      var dq=await s.from("rev_deposits").select("deposit_no,customer,amount,used_amount,received_date,matched_bill_no,status,note").in("matched_bill_no",bills);
      var deps=((dq&&dq.data)||[]).filter(function(d){ var rd=String(d.received_date||"").slice(0,10); return rd && rd<=date && d.status!=="cancelled" && d.status!=="refunded"; }); /* v0.5.6: รวมวันเดียวกับบิลด้วย */
      /* v0.5.6 (10 ต.ค.69): เงินที่ลูกค้าโอนเข้าบัญชีอื่น (ไม่ใช่ K+/กสิกรร้าน) แต่แนบสลิปติดธง "รับเข้าบัญชีอื่น" แล้ว = มีเงินจริง
         เคส KM6910-0308 โมเดิร์น ดี 20,300 — สลิปผูกบิลตรง หรือผูกผ่านมัดจำ (โน้ตมัดจำ "จากเงินรอจับคู่ MPxxxx") */
      var oq=await s.from("rev_pending").select("date,amount,match_batch,matched_bill_no,slip_path").eq("source","รับเข้าบัญชีอื่น").eq("status","matched").not("slip_path","is",null).lte("date",date).gte("date",prevDays(date,62));
      var oth=((oq&&oq.data)||[]).slice();
      function takeOth(pred){ var i=oth.findIndex(pred); if(i<0) return null; return oth.splice(i,1)[0]; }
      bills.forEach(function(b){ var p; while((p=takeOth(function(x){ return String(x.matched_bill_no||"").trim()===b; }))){ (out[b]=out[b]||[]).push({amt:r2(num(p.amount)), d:String(p.date).slice(0,10), other:true}); } });
      if(!deps.length) return out;
      var days=[]; deps.forEach(function(d){ var rd=String(d.received_date).slice(0,10); if(days.indexOf(rd)<0) days.push(rd); });
      var rq=await s.from("rev_daily").select("date,kplus_rows,bank_rows").in("date",days);
      var pool={}; ((rq&&rq.data)||[]).forEach(function(r){
        pool[r.date]=(r.bank_rows||[]).filter(function(x){ return num(x.dep)>0 && !x.kp; }).map(function(x){ return num(x.dep); })
          .concat((r.kplus_rows||[]).map(function(x){ return num(x.amt); })); });
      deps.forEach(function(d){
        var rd=String(d.received_date).slice(0,10), amt=r2(num(d.used_amount)>0? d.used_amount : d.amount), P=pool[rd]||[];
        if(amt<=0.5) return; var b=String(d.matched_bill_no).trim();
        var i=P.findIndex(function(v){ return Math.abs(v-r2(d.amount))<=1; });
        if(i>=0){ P.splice(i,1); (out[b]=out[b]||[]).push({amt:amt, d:rd, cust:d.customer||d.deposit_no||""}); return; }
        var mb=(String(d.note||"").match(/MP\d{6}-[A-Z0-9]+/)||[])[0];
        var op=mb && takeOth(function(x){ return x.match_batch===mb && Math.abs(num(x.amount)-num(d.amount))<=1; });
        if(op) (out[b]=out[b]||[]).push({amt:amt, d:rd, cust:d.customer||d.deposit_no||"", other:true});
      });
    }catch(e){ console.warn("RevCut.preMoney",e); }
    return out;
  }
  async function compute(date){ var D=await load(date); var R=classify(D); R.D=D;
    try{ R.fo=await formOld(date,R); }catch(e){ R.fo={date:date, rows:[], ready:[], hold:[], appr:[], done:[], chq:[], err:String((e&&e.message)||e)}; } /* v0.10.0 บิลเก่าในฟอร์ม */
    return R; }
  /* v0.4.7 (3 ต.ค.69): บิลเก่าที่มีเงินจ่ายเข้ามาในวันนี้ (เงินโอนที่จับคู่บิลแล้ว + เงินสดจากชีตบิลเก่า) — คุณหลิงสั่งเพิ่มหลังเคส 2/10 ตราช้าง/เจริญสินชัย หลุด
     แยกเป็น พร้อมตัด / อนุมัติแล้ว รอตัด / ตัดแล้ว · ตัดแล้ว = ACC ไม่ค้าง หรือ rev_cut_approvals status=cut */
  async function old(date){
    var s=SB(); if(!s) throw new Error("เชื่อม Supabase ไม่ได้");
    var r=await s.rpc("rev_cut_oldbills",{p_date:date}); if(r.error) throw r.error;
    /* v0.9.8 (28 ต.ค.69 คุณหลิงสั่ง): บิลเก่าที่ลูกค้าจ่ายด้วยเช็ควันนี้ (ฟอร์มรายรับ บิลเก่า-โอน ติ๊กเช็ค + เลขที่/ธนาคาร/วันที่บนเช็ค/รูป ครบ) = พร้อมตัด method "เช็ค" ไม่ต้องหาเงิน
       ฟังก์ชัน rev_cut_chequebills ยังไม่มีบนฐาน (ก่อนรัน SQL) = ไม่มีรายการเช็ค ทำงานแบบเดิม · โหลดผิดอย่างอื่น = แจ้ง (O.chqErr) ไม่ทำให้บิลเก่าอื่นหาย
       เช็คมาก่อน (บิลเดียวกันซ้ำในรายการเดิม = ใช้ของเช็ค) */
    var cq=null, chqErr=null; try{ cq=await s.rpc("rev_cut_chequebills",{p_date:date}); }catch(e){ cq={error:e}; }
    if(cq && cq.error){ var cc=String((cq.error&&cq.error.code)||""), cm=String((cq.error&&(cq.error.message||cq.error.code))||cq.error); if(!(cc==="PGRST202"||cc==="42883")) chqErr=cm; cq=null; } /* ฟังก์ชันยังไม่มี (ยังไม่รัน SQL) = เงียบ · อย่างอื่นแจ้ง (Codex r13 #10) */
    var CQ=(cq && Array.isArray(cq.data))? cq.data.filter(function(x){ return x && x.no && x.cheque && (x.method==="เช็ค" || x.method==="เงินโอน"); }) /* v0.11.0 เช็คเข้าบัญชี = เงินโอน */ : [], cqNo={}; CQ.forEach(function(x){ cqNo[x.no]=1; });
    var L=CQ.concat((r.data||[]).filter(function(x){ return !(x && cqNo[x.no]); })).map(function(x){ return {b:{no:x.no,name:x.name,date:x.date,out:r2(x.out),retail:false}, amt:r2(x.amt), method:x.method, src:x.src, grp:x.grp, wait:!!x.wait, cheque:x.cheque||null}; });
    var nos=L.map(function(x){return x.b.no;}), am={}, cx={};
    if(nos.length){ var a=await s.from("rev_cut_approvals").select("*").in("bill_no",nos); ((a&&a.data)||[]).forEach(function(z){ if(z.status!=="cancelled") am[z.bill_no]=z; else cx[z.bill_no]=z; }); }
    var O={ready:[],appr:[],done:[],wait:[],chqErr:chqErr};
    L.forEach(function(x){ var ap=am[x.b.no]; x.ap=ap||null;
      if((ap&&ap.status==="cut") || x.b.out<=0.01) O.done.push(x);
      else if(ap&&ap.status==="approved") O.appr.push(x);
      else if(x.wait) O.wait.push(x); /* v0.5.9 เงินเข้าแล้วแต่แคชเชียร์ยังไม่แจ้ง — เตือนอย่างเดียว ห้ามอนุมัติ */
      else if(x.amt>0.01){ x.apc=cx[x.b.no]||null; if(x.amt<x.b.out-0.01) x.src+=" · จ่ายบางส่วน "+TH(x.amt)+" จากค้าง "+TH(x.b.out); O.ready.push(x); } });
    return O;
  }
  /* v0.10.0 (31 ต.ค.69 คุณหลิงสั่ง "แก้ไขคำสั่งให้ตัดบิลเก่าที่อยู่ในฟอร์มด้วย") — บิลเก่าที่แคชเชียร์ลงแท็บ "บิลเก่า" ของฟอร์มรายรับวันไหน = อยู่ในรอบตัดของวันนั้น
     อ่าน rev_cashier_form.entries ของวันนั้น: oldc (เงินสด) · oldx (โอน — ช่อง ch = kplus/ksk · ติ๊กเช็ค = chq) · บิลเก่าที่ไม่อยู่ในฟอร์ม = ไม่แตะ
     ต่อบิล (รวมทุกแถวของบิล): ยอดในฟอร์มต้องเท่ายอดค้าง ACC (หลังใบลดหนี้/เพิ่มหนี้) ±0.01 · ไม่เท่า = พักรอคุณหลิง (ขาด = จ่ายบางส่วน/โอนขาด · เกิน = ข้ามใบนั้น)
       โอน = ต้องเจอยอดในบัญชีที่แถวเลือก (K+ หรือสเตทเมนต์กสิกรโอนเข้าตรง) ของวันนั้น จากเงินที่บิลของวันยังไม่ได้ใช้ (R.poolLeft) · แถวเก่าไม่เลือกบัญชี = ลอง K+ ก่อนแล้วกสิกร
         ไม่เจอรายบิล → ลูกค้าร้านค้า (รหัสเดียวกัน บัญชีเดียวกัน) ลองยอดรวมทุกบิลที่ยังไม่เจอเป็นก้อนเดียว · ลูกค้าปลีกไม่รวม (กติกาเดิม: ลูกค้าปลีกโอนก้อนเดียวหลายบิล = พัก)
       เงินสด = ใบนับเงินสดตรงยอดที่ต้องมี + ด่านเงินสดของวันผ่าน + ยอดเงินสดบิลเก่าในฟอร์มตรงกับที่ตรวจรายได้บันทึกไว้ (form_old_cash)
       เช็ค = ไม่คิดที่นี่ (ทางเดิม rev_cut_chequebills · คุณหลิงกดในการ์ด) · จ่ายผสมเงินสด+โอนในบิลเดียว = พัก
     บิลที่อนุมัติ/ตัดแล้วจองเงินของตัวเองจากกองก่อน (กันบิลอื่นยอดเท่ากันมาใช้ซ้ำ) · เงินรอจับคู่ของวันนั้นที่จับคู่/ปิดกับบิลอื่นไปแล้ว (รวม K+ ตัดรอบ → บิลวันถัดไป) = ถูกอ้างแล้ว ไม่ใช้
     ใบพร้อมตัด → แถว rev_cut_approvals (bill_date = วันที่บิลเก่า · receipt_group OB<วันที่ฟอร์ม>-F<เลขบิลแรก เช่น F6908-1127>: ลูกค้าร้านค้าเดียวกัน+วิธีจ่ายเดียวกัน = ใบเสร็จเดียว · ลูกค้าปลีกใบละใบเสร็จ) */
  function obTag(d0){ return "OB"+String(+String(d0).slice(0,4)+543).slice(2)+String(d0).slice(5,7)+String(d0).slice(8,10); }
  function beDmy(iso){ var p=String(iso||"").slice(0,10).split("-"); return p.length===3? (+p[2])+"/"+(+p[1])+"/"+(+p[0]+543) : String(iso||""); }
  async function formOldLoad(s, date){
    var X={date:date, form:null, outs:{}, dupOut:{}, appr:{}, cx:{}, claims:[], err:null};
    try{
      var f=await s.from("rev_cashier_form").select("oldc:entries->oldc,oldx:entries->oldx").eq("date",date).maybeSingle();
      if(f.error) throw f.error;
      var fd=f.data||{};
      if((fd.oldc!=null && !Array.isArray(fd.oldc)) || (fd.oldx!=null && !Array.isArray(fd.oldx))) throw new Error("แท็บบิลเก่าในฟอร์มอ่านไม่ได้");
      X.form={oldc:fd.oldc||[], oldx:fd.oldx||[]};
      var nos=[]; X.form.oldc.concat(X.form.oldx).forEach(function(r){ var k=r&&typeof r==="object"? billKey(r.bill) : ""; if(/^KM\d{4}-\d{4}$/.test(k) && nos.indexOf(k)<0) nos.push(k); });
      var q=await Promise.all([
        nos.length? s.from("acc_bill_outstanding").select("doc_no,doc_date,cus_id,c_name,outstanding").in("doc_no",nos) : {data:[]},
        nos.length? s.from("rev_cut_approvals").select("bill_no,status,amount,method,approved_role,receipt_group,evidence").in("bill_no",nos) : {data:[]},
        s.from("rev_pending").select("amount,source,status,matched_bill_no").eq("date",date).in("status",["matched","owner_closed"]),
        /* ใบที่อนุมัติจากบิลเก่าของรายรับวันนี้ (ทุกทาง: กฎ/เจ้าของ/เช็ค/แชท) — ตรวจว่าฟอร์มยังตรงกับที่อนุมัติ · ใบที่ไม่อยู่ในฟอร์มแล้วยังจองเงินไว้ (Codex r1 #2) */
        s.from("rev_cut_approvals").select("bill_no,bill_date,status,amount,method,approved_role,receipt_group,evidence").like("receipt_group",obTag(date)+"-%").neq("status","cancelled").lt("bill_date",date) /* v0.11.0 เฉพาะบิลเก่า (เช็คของบิลวันนี้ใช้ป้าย OB<วันนี้>-Q ด้วย) */
      ]);
      q.forEach(function(r){ if(!r || r.error || !Array.isArray(r.data)) throw ((r&&r.error)||new Error("โหลดข้อมูลบิลเก่าไม่ครบ")); });
      q[0].data.forEach(function(o){ var k=String(o.doc_no||"").trim(); if(X.outs[k]) X.dupOut[k]=1; X.outs[k]=o; });
      q[1].data.forEach(function(a){ if(a.status==="cancelled") X.cx[a.bill_no]=a; else if(X.appr[a.bill_no]) X.dupOut[a.bill_no]=1; else X.appr[a.bill_no]=a; });
      X.claims=q[2].data; X.dayAppr=q[3].data;
      X.chqCk=(X.form.oldx||[]).some(function(r){ return r && r.chq===true; })? await chqCheck(s, date) : {map:{}, err:null}; /* v0.11.0 */
    }catch(e){ X.err=String((e&&(e.message||e.code))||e); }
    return X;
  }
  function formOldPick(R, X){
    var D=(R&&R.D)||{}, d0=String(D.date||"").slice(0,10);
    var O={date:d0, rows:[], ready:[], hold:[], appr:[], done:[], chq:[], drift:[], err:(X&&X.err)||null};
    if(!X || X.err || !X.form) { if(!O.err) O.err="ไม่มีข้อมูลบิลเก่าในฟอร์ม"; return O; }
    var amtOf=function(v){ var t=String(v==null?"":v).replace(/,/g,"").trim(); return /^\d+(\.\d+)?$/.test(t)? r2(+t) : NaN; };
    var eq=function(a,b){ return Math.abs(r2(a)-r2(b))<=0.01; };
    var pick=function(pool,a){ var i=pool.findIndex(function(v){ return eq(v,a); }); if(i<0) return false; pool.splice(i,1); return true; };
    /* กองเงินที่เหลือ: K+ = ที่บิลของวันไม่ได้ใช้ · กสิกร = โอนเข้าตรง (ไม่ใช่ K+/เช็ค) ที่ยังเหลือ
       classify เก็บกองกสิกรเป็นยอดล้วน (รวม K+ เข้าบัญชี/เช็ค) → คิดแบบเลวสุด: ยอดไหนถูกใช้ไป n ก้อน ถือว่าเป็นโอนเข้าตรงก่อน (Codex r1 #3)
       โอนเข้าตรงยอด v ที่ยังใช้ได้ = จำนวนโอนเข้าตรงยอด v − จำนวนยอด v ที่ classify ใช้ไป (ยอดตรงตัว) */
    var PL=(R&&R.poolLeft)||{kp:[],bk:[]}, kp=(PL.kp||[]).map(r2), bk=[];
    var cnt=function(L,v){ return L.reduce(function(c,x){ return c+(r2(x)===r2(v)?1:0); },0); };
    var bkAll=(D.bk||[]).map(r2), bkLeft=(PL.bk||[]).map(r2), own=(D.bkOwn||[]).map(r2), seenV={};
    own.forEach(function(v){ if(seenV[v]) return; seenV[v]=1; var used=Math.max(0, cnt(bkAll,v)-cnt(bkLeft,v)), n=Math.min(cnt(own,v)-used, cnt(bkLeft,v)); for(var i=0;i<n;i++) bk.push(v); });
    var B={}, order=[], oldcSum=0;
    var addRow=function(r, kind){
      if(!r || typeof r!=="object") return;
      var raw=String(r.bill==null?"":r.bill).trim(), a=amtOf(r.amt), k=billKey(raw);
      if(!raw && (r.amt==null || String(r.amt).trim()==="")) return;
      if(/^RA/i.test(k)) return; /* มัดจำ — ไม่ใช่บิลให้ตัด */
      if(kind==="c" && isFinite(a)) oldcSum=r2(oldcSum+a);
      if(!/^KM\d{4}-\d{4}$/.test(k)){ O.hold.push({b:{no:raw||"(ไม่มีเลขบิล)", name:"", out:isFinite(a)?a:0}, amt:isFinite(a)?a:0, why:"เลขบิลในแท็บบิลเก่าไม่ใช่รูปแบบ KM — ให้แคชเชียร์แก้ฟอร์ม"}); return; }
      var e=B[k]; if(!e){ e=B[k]={no:k, cash:0, chq:0, cq:[], x:{kplus:0, ksk:0}, none:[], oddV:[], bad:null, odd:false}; order.push(k); }
      if(!isFinite(a) || !(a>0)){ (e.badV=e.badV||[]).push(String(r.amt)); e.badV.sort(); e.bad="ยอดในฟอร์มอ่านไม่ได้ ("+e.badV.join(", ")+")"; return; } /* หลายแถว = เรียงคงที่ (Codex r1 #5) */
      if(kind==="c"){ e.cash=r2(e.cash+a); return; }
      if(r.chq===true){ e.chq=r2(e.chq+a); e.cq.push(chqRow(r, d0)); return; }
      var ch=r.ch; if(ch==="kplus"||ch==="ksk") e.x[ch]=r2(e.x[ch]+a); else if(ch==null || ch==="") e.none.push(a); else { e.odd=true; (e.oddV=e.oddV||[]).push(a); } /* v0.11.1 ยอดของแถวช่องบัญชีแปลก = ยังขอเงินได้ทั้ง 2 กอง (ผู้แย่งเงิน) */
    };
    (X.form.oldc||[]).forEach(function(r){ addRow(r,"c"); });
    (X.form.oldx||[]).forEach(function(r){ addRow(r,"x"); });
    /* เงินรอจับคู่ของวันนั้นที่คนจับคู่/ปิดไปแล้ว — ออกจากกองกลางเสมอ (Codex r1 #1)
       ก้อนที่จับคู่บิลเก่าในฟอร์มนี้ = เงินเฉพาะของบิลพวกนั้น (ใช้ได้เมื่อยอดตรงกับบิลเดียว หรือรวมทุกบิลในฟอร์มที่ก้อนนั้นอ้าง พอดี · บัญชีต้องตรงกับแถว) · ก้อนอื่น = ถูกอ้างแล้ว ไม่ใช้ */
    var EM=[];
    (X.claims||[]).forEach(function(p){ var src=String(p.source||""); if(/อื่น|เงินสด/.test(src)) return;
      var a=r2(num(p.amount)), ch=/K\+/.test(src)? "kplus" : "ksk";
      var got=pick(ch==="kplus"? kp : bk, a); /* v0.11.1 กลับเป็นแบบเดิม (หยิบก้อนแรกที่ต่าง ±0.01 ตามลำดับกองเงิน ซึ่งไม่ขึ้นกับลำดับแถว) — Codex OLDBILL-TIE r5 */ /* ไม่มีเงินจริงเหลือในกอง (บิลของวันใช้ไปแล้ว/รายงานไม่มี) = ไม่ใช่หลักฐาน (Codex r2 #1) */
      var all=String(p.matched_bill_no||"").split(/\s*,\s*/).map(billKey).filter(Boolean);
      /* ใช้เป็นเงินเฉพาะบิลได้เมื่อทุกบิลที่ก้อนนั้นอ้างอยู่ในฟอร์มนี้ — อ้างบิลนอกฟอร์มด้วย = ถูกอ้างแล้ว ไม่ใช้ (Codex r3 #2) */
      if(got && p.status==="matched" && all.length && all.every(function(n){ return !!B[n]; })) EM.push({amt:a, ch:ch, bills:all.filter(function(n,i){ return all.indexOf(n)===i; }), used:false, src:src}); });
    /* ใบที่อนุมัติจากบิลเก่าของรายรับวันนี้แล้ว แต่ฟอร์มตอนนี้ไม่ตรงกับที่อนุมัติ (ยอด/วิธีจ่ายเปลี่ยน หรือแถวหายจากฟอร์ม)
       = ไม่รู้ว่าเงินก้อนไหนถูกใช้ไปแล้ว → วันนี้ไม่อนุมัติบิลเก่าในฟอร์มเพิ่มเอง (Codex r1 #2) */
    var cqKind=function(e){ var k=(e.cq[0]||{}).kind; return e.cq.every(function(c){ return c.kind===k; })? k : ""; }; /* v0.11.0 */
    var methodOf=function(e){ var xs=r2(e.x.kplus+e.x.ksk+e.none.reduce(function(s2,a){ return s2+a; },0)); var k=(e.cash>0?1:0)+(xs>0?1:0)+(e.chq>0?1:0);
      return k!==1? "ผสม" : e.cash>0? "เงินสด" : e.chq>0? (cqKind(e)==="cash"? "เช็ค" : cqKind(e)==="acct"? "เงินโอน" : "ผสม") : "เงินโอน"; }; /* v0.11.0 เช็คเข้าบัญชี = ใบเสร็จเงินโอน */
    var totOf=function(e){ return r2(e.cash+e.chq+e.x.kplus+e.x.ksk+e.none.reduce(function(s2,a){ return s2+a; },0)); };
    var sigOf=function(e){ return "kp="+r2(e.x.kplus)+";ks="+r2(e.x.ksk)+";nn="+e.none.map(r2).sort(function(a,b){ return a-b; }).join("+")+";c="+r2(e.cash)+";q="+r2(e.chq); };
    O.drift=[]; O.dayAppr=(X.dayAppr||[]).map(function(a){ return {bill_no:a.bill_no, status:a.status, approved_role:a.approved_role, receipt_group:a.receipt_group}; });
    (X.dayAppr||[]).forEach(function(a){ var no=billKey(a.bill_no), e=B[no];
      if(!e || e.bad || e.odd || methodOf(e)!==a.method || !eq(totOf(e), num(a.amount))){ O.drift.push(no); return; }
      if(a.method==="เช็ค" || /^เช็ค /.test(String(a.evidence||""))) return; /* เช็คไม่ใช้เงินในกอง K+/สเตทเมนต์ (v0.11.0 รวมเช็คเข้าบัญชีที่อนุมัติเป็นเงินโอน) */
      var m=/\[ฟอร์ม ([^\]]+)\]/.exec(String(a.evidence||""));
      if(!m || m[1]!==sigOf(e)) O.drift.push(no); }); /* ช่องบัญชี/สัดส่วนเปลี่ยน หรือใบไม่มีลายเซ็น (Codex r2 #2) */
    var lbl={kplus:"K+", ksk:"กสิกร"}, poolOf=function(ch){ return ch==="kplus"? kp : bk; };
    var emLbl=function(m){ return "เงินรอจับคู่ "+m.src+" "+TH(m.amt)+" ที่จับคู่บิลนี้แล้ว ("+dmy(d0)+")"; };
    var emTake=function(no, ch, need){ for(var i=0;i<EM.length;i++){ var m=EM[i]; if(m.used || m.ch!==ch || m.bills.length!==1 || m.bills[0]!==no || !eq(m.amt,need)) continue; m.used=true; return m; } return null; };
    /* หาเงินเป็นชุด: รายบิล → เงินรอจับคู่ก้อนเดียวหลายบิล → ลูกค้าร้านค้าโอนรวม (ทั้งหมดภายในชุดเดียวกัน) */
    /* v0.11.1 (4 ธ.ค.69 คุณหลิง "ต่อเลย" — เปิดลากแถวแท็บบิลเก่า): ผลต้องไม่ขึ้นกับลำดับแถวในฟอร์ม
       เดิม: หาเงินทีละบิลตามลำดับแถว → บิลเก่ายอดเท่ากันหลายใบแย่งเงินก้อนเดียว = แถวบนได้ก่อน
       ใหม่: (1) เงินรอจับคู่ที่ผูกบิลไว้ก่อน (2) แถวที่เลือกบัญชี K+/กสิกร ทุกบิล (3) แถวไม่เลือกบัญชี (ลอง K+ แล้วกสิกร)
         ยอด v ในกองเดียวกันมีคนขอหลายใบมากกว่าเงินที่มี (มีเงินอย่างน้อย 1 ก้อน) = แย่งเงิน → พักทุกใบที่ขอยอดนั้น รอคุณหลิงเลือก
         + กันเงินยอดนั้นไว้ทั้งหมด (ไม่ให้บิลอื่น/โอนรวมเอาไปใช้ — กองที่เหลือเท่ากับแบบเดิม) · เงินไม่มีเลย/พอทุกใบ = เหมือนเดิม
         ลูกค้าร้านค้าโอนรวม: หลายกลุ่มยอดรวมเท่ากันแย่งก้อนเดียว = พักทุกกลุ่มเช่นกัน */
    var tieMark=function(L, chTxt, v, have){ var nos=[]; L.forEach(function(w){ if(nos.indexOf(w.no)<0) nos.push(w.no); });
      var txt="บิลเก่ายอดเท่ากัน "+nos.length+" ใบ ("+nos.map(function(n){ return n.slice(-4); }).join(", ")+") แย่งเงิน"+chTxt+" "+TH(v)+" ที่มี "+have+" ก้อน ("+dmy(d0)+") — พักทุกใบ รอคุณหลิงเลือกว่าเงินเป็นของใบไหน";
      nos.forEach(function(no){ B[no].tie=txt; }); };
    var matchSet=function(set){
      set=set.slice().sort(); /* ลำดับคงที่ตามเลขบิล ไม่ใช่ลำดับแถว */
      var spec=[], nn=[];
      set.forEach(function(no){ var e=B[no]; e.src=[]; e.miss={}; e.noneMiss=[]; e.tie=null; e.shareHold=null; e.combo=null; e.sK={}; e.sN=[];
        /* v0.11.1: บิลที่จะพักเพราะข้อมูลผิด/เช็คปน ยังขอเงินตามแถวที่อ่านได้ (เป็นผู้แย่งเงิน) — เงินก้อนนั้นอาจเป็นของบิลนี้ ห้ามบิลอื่นเอาไปตัด (Codex OLDBILL-TIE r2) */
        ["kplus","ksk"].forEach(function(ch){ var need=e.x[ch]; if(!(need>0)) return; var m;
          if((m=emTake(no,ch,need))){ e.sK[ch]=lbl[ch]+" "+TH(need)+" · "+emLbl(m); return; }
          spec.push({no:no, ch:ch, v:r2(need)}); });
        e.none.slice().sort(function(a,b){ return a-b; }).forEach(function(a, i){ var m;
          if((m=emTake(no,"kplus",a)||emTake(no,"ksk",a))) e.sN[i]=TH(a)+" · "+emLbl(m)+" (ฟอร์มไม่ได้เลือกบัญชี)";
          else nn.push({no:no, v:r2(a), i:i}); });
        (e.oddV||[]).slice().sort(function(a,b){ return a-b; }).forEach(function(a){ nn.push({no:no, v:r2(a), i:-1}); }); /* แถวช่องบัญชีแปลก: กินเงินยอดตัวเองถ้ามี ไม่ทำหลักฐาน */
      });
      var byKey=function(L,kf){ var G={}, ks=[]; L.forEach(function(w){ var k=kf(w); if(!G[k]){ G[k]=[]; ks.push(k); } G[k].push(w); }); return ks.map(function(k){ return G[k]; }); };
      var pickX=function(P,v){ var i=P.findIndex(function(x){ return r2(x)===r2(v); }); if(i<0) return false; P.splice(i,1); return true; }; /* นับ/หยิบ/กัน ใช้ยอดตรงตัว (สตางค์) เกณฑ์เดียวกัน (Codex r1 #1) */
      /* v0.11.1 (Codex OLDBILL-TIE r4): ของเดิมจับเงินยอดต่างได้ ±0.01 → นับ/หยิบ/กันแบบใกล้เคียง (ตรงตัวก่อน) · ยอดที่ห่างกันไม่เกิน 0.02 = ชุดเดียวกัน (เงินก้อนเดียวอาจเข้าได้หลายยอด) */
      var cntN=function(P,v){ return P.filter(function(x){ return eq(x,v); }).length; };
      var pickN=pick; /* หยิบแบบเดิมทุกตัวอักษร (ก้อนแรกในกองที่ต่าง ±0.01) — ในชุดยอดเดียว ทุกใบขอยอดเดียวกัน จึงไม่ขึ้นกับว่าใบไหนหยิบ (Codex r5) */
      var clus=function(vs){ vs=vs.slice().sort(function(a,b){ return a-b; }); var C=[]; vs.forEach(function(v){ var c=C[C.length-1]; if(c && Math.abs(v-c[c.length-1])<=0.02+1e-9) c.push(v); else C.push([v]); }); return C; };
      var nBills=function(L){ var o={}; L.forEach(function(w){ o[w.no]=1; }); return Object.keys(o).length; };
      var hit=function(w, ch){ var e=B[w.no];
        if(w.i==null) e.sK[ch]=lbl[ch]+" "+TH(w.v)+" (เจอใน"+(ch==="kplus"?"รายงาน K+":"สเตทเมนต์กสิกร")+" "+dmy(d0)+")";
        else if(w.i>=0) e.sN[w.i]=(ch==="kplus"? "K+ "+TH(w.v)+" (ฟอร์มไม่ได้เลือกบัญชี ระบบเจอใน K+ " : "กสิกร "+TH(w.v)+" (ฟอร์มไม่ได้เลือกบัญชี ระบบเจอในสเตทเมนต์ ")+dmy(d0)+")"; };
      var vals=[]; spec.concat(nn).forEach(function(w){ if(vals.indexOf(w.v)<0) vals.push(w.v); });
      var one=function(v){
        var A=spec.filter(function(w){ return w.v===v && w.ch==="kplus"; }), Bq=spec.filter(function(w){ return w.v===v && w.ch==="ksk"; }), N=nn.filter(function(w){ return w.v===v; });
        var p=cntN(kp,v), q=cntN(bk,v);
        /* กองที่ไม่มีเงินยอดนี้เลย = แถวที่เลือกกองนั้นหาไม่เจอแน่นอน (ไม่ใช่คนแย่ง) */
        if(!p){ A.forEach(function(w){ B[w.no].miss.kplus=v; }); A=[]; }
        if(!q){ Bq.forEach(function(w){ B[w.no].miss.ksk=v; }); Bq=[]; }
        var give=function(L, P, ch){ L.forEach(function(w){ if(pickN(P,v)) hit(w,ch); else B[w.no].miss[ch]=v; }); };
        if(!N.length){ /* ไม่มีแถวไม่เลือกบัญชีเชื่อม 2 กอง = K+ กับกสิกรแยกกันตัดสิน (Codex r1 #2) */
          [[A,kp,"kplus",p],[Bq,bk,"ksk",q]].forEach(function(z){ var L=z[0], P=z[1], ch=z[2], h=z[3]; if(!L.length) return;
            if(L.length>h && nBills(L)>1){ while(pickN(P,v)){} tieMark(L, " "+lbl[ch], v, h); return; } /* แย่งเงิน = พักทุกใบ + กันเงินยอดนี้ในกองนั้นไว้ทั้งหมด */
            give(L, P, ch); }); return; }
        var C=A.concat(Bq).concat(N);
        var fits=A.length<=p && Bq.length<=q && N.length<=(p-A.length)+(q-Bq.length)
          && !(A.length && A.length+N.length>p); /* Codex OLDBILL-TIE r6: แถวไม่เลือกบัญชีลอง K+ ก่อน — ของเดิมถ้าแถวไม่เลือกบัญชีอยู่บน อาจกิน K+ ของใบที่เลือก K+ ได้ = ไม่รู้ว่าก้อน K+ ของใบไหน → พักทุกใบ */
        if(!fits && (p+q)>0 && nBills(C)===1 && A.length && A.length+N.length>p){ /* บิลเดียวมีทั้งแถว K+ และแถวไม่เลือกบัญชียอดเดียวกัน เงิน K+ ไม่พอทุกแถว — ของเดิมผลขึ้นกับลำดับแถว → พัก */
          while(pickN(kp,v)){} while(pickN(bk,v)){}
          B[C[0].no].tie="บิลนี้มีแถว K+ กับแถวไม่เลือกบัญชี ยอด "+TH(v)+" เท่ากัน แต่ K+ มีแค่ "+p+" ก้อน ("+dmy(d0)+") — ไม่รู้ว่าก้อนไหนเป็นของแถวไหน พักรอคุณหลิง"; return; }
        if(!fits && (p+q)>0 && nBills(C)>1){ /* แถวไม่เลือกบัญชีใช้ได้ทั้ง 2 กอง = แย่งกันทั้งชุด → พักทุกใบที่ขอยอดนี้ + กันเงินยอดนี้ทั้ง 2 กอง */
          while(pickN(kp,v)){} while(pickN(bk,v)){}
          tieMark(C, " "+(p&&q? "K+/กสิกร" : p? "K+" : "กสิกร"), v, p+q); return; }
        /* พอทุกใบ หรือเป็นของบิลเดียว: แถวเลือกบัญชีก่อน แล้วแถวไม่เลือกบัญชี (K+ ก่อนกสิกร) */
        give(A, kp, "kplus"); give(Bq, bk, "ksk");
        N.forEach(function(w){ if(pickN(kp,v)) hit(w,"kplus"); else if(pickN(bk,v)) hit(w,"ksk"); else if(w.i>=0) B[w.no].noneMiss.push(v); });
      };
      clus(vals).forEach(function(cv){
        if(cv.length===1) return one(cv[0]);
        /* ยอดต่างกันไม่เกินสตางค์หลายยอดในชุดเดียว (หายากมาก): หลายบิล + มีเงินในช่วงนั้น = ไม่รู้ว่าก้อนไหนของใบไหน → พักทุกใบ + กันเงินช่วงนั้น · บิลเดียว = ทำทีละยอดเหมือนเดิม */
        var C=spec.concat(nn).filter(function(w){ return cv.indexOf(w.v)>=0; }), inR=function(x){ return cv.some(function(v){ return eq(x,v); }); };
        var h=kp.filter(inR).length+bk.filter(inR).length;
        if(h>0){ /* บิลเดียวหลายแถวยอดใกล้กันก็พัก: ของเดิมหยิบ ±0.01 ตามลำดับแถว ผลขึ้นกับลำดับ (Codex OLDBILL-TIE r7) */ [kp,bk].forEach(function(P){ for(var i=P.length-1;i>=0;i--) if(inR(P[i])) P.splice(i,1); });
          var nos=[]; C.forEach(function(w){ if(nos.indexOf(w.no)<0) nos.push(w.no); }); nos.sort();
          var txt="บิลเก่ายอดใกล้กัน (ต่างกันไม่เกินสตางค์) "+nos.length+" ใบ ("+nos.map(function(n){ return n.slice(-4); }).join(", ")+") ยอด "+cv.map(TH).join(" / ")+" แย่งเงินที่มี "+h+" ก้อน ("+dmy(d0)+") — พักทุกใบ รอคุณหลิงเลือก";
          nos.forEach(function(no){ B[no].tie=txt; }); return; }
        cv.forEach(one); });
      set.forEach(function(no){ var e=B[no]; if(!e.sK) return; ["kplus","ksk"].forEach(function(ch){ if(e.sK[ch]) e.src.push(e.sK[ch]); }); e.sN.forEach(function(t){ if(t) e.src.push(t); }); e.noneMiss.sort(function(a,b){ return a-b; }); });
      set.forEach(function(no){ var e=B[no]; if(e.tie){ e.miss={}; e.noneMiss=[]; } }); /* ใบที่แย่งเงิน ไม่เข้าโอนรวม/เงินรอจับคู่หลายบิล (พักแน่นอน) */
      /* เงินรอจับคู่ก้อนเดียวที่คนจับคู่หลายบิลเก่าในฟอร์มไว้ — ทุกบิลที่ก้อนนั้นอ้างต้องอยู่ในชุดนี้และยังไม่เจอเงินช่องเดียวกัน รวมแล้วพอดี + ลูกค้าร้านค้ารหัสเดียวกัน */
      EM.forEach(function(m){ if(m.used || m.bills.length<2) return;
        if(!m.bills.every(function(no){ return set.indexOf(no)>=0 && B[no].miss && B[no].miss[m.ch]>0; })) return;
        var L=m.bills, cus=L.map(function(no){ var o=X.outs[no]; return o&&o.cus_id? String(o.cus_id) : ""; });
        if(!cus[0] || cus[0]===RETAIL_CUS || cus.some(function(c){ return c!==cus[0]; })){ L.forEach(function(no){ B[no].combinedHold=true; }); return; } /* ลูกค้าปลีก/ต่างลูกค้า = ไม่รวม (Codex r2 #3) */
        var sum=r2(L.reduce(function(s2,no){ return s2+B[no].miss[m.ch]; },0)); if(!eq(sum,m.amt)) return;
        m.used=true; L.forEach(function(no){ B[no].combined=true; B[no].combo=(B[no].combo||[]).concat(L); B[no].src.push(lbl[m.ch]+" "+TH(B[no].miss[m.ch])+" · "+emLbl(m)+" (รวม "+L.map(function(n){ return n.slice(-4); }).join("+")+")"); delete B[no].miss[m.ch]; }); });
      /* ลูกค้าร้านค้าโอนก้อนเดียวจ่ายหลายบิลเก่า (รหัสลูกค้าเดียวกัน บัญชีเดียวกัน ทุกบิลในชุดที่ยังไม่เจอ รวมเป็นก้อนเดียว) — ไม่ลองชุดย่อย (ไม่เดา) */
      var G={}; set.forEach(function(no){ var e=B[no], o=X.outs[no]; if(!o || !o.cus_id || o.cus_id===RETAIL_CUS || !e.miss) return;
        Object.keys(e.miss).forEach(function(ch){ var k=o.cus_id+"|"+ch; (G[k]=G[k]||[]).push(no); }); });
      var GL=Object.keys(G).map(function(k){ var L=G[k], ch=k.split("|")[1]; return {L:L, ch:ch, sum:r2(L.reduce(function(s2,no){ return s2+B[no].miss[ch]; },0))}; }).filter(function(g){ return g.L.length>=2; });
      /* ตัดสินทุกกลุ่มพร้อมกันก่อนใช้เงิน (Codex OLDBILL-TIE r2): (1) หาคีย์ที่แย่งเงิน → พักทุกบิลในกลุ่มนั้น (2) กลุ่มที่มีบิลถูกพัก = ไม่ใช้ทั้งกลุ่ม (ซ้ำจนนิ่ง) (3) กลุ่มที่เหลือค่อยหยิบเงิน */
      var GK=[]; ["kplus","ksk"].forEach(function(ch){ var Lc=GL.filter(function(g){ return g.ch===ch; });
        clus(Lc.map(function(g){ return g.sum; }).filter(function(v,i,a){ return a.indexOf(v)===i; })).forEach(function(cv){ GK.push(Lc.filter(function(g){ return cv.indexOf(g.sum)>=0; })); }); }); /* ยอดรวมห่างกันไม่เกิน 0.02 = ชุดเดียวกัน (Codex r4) */
      GK.forEach(function(GG){ var ch=GG[0].ch, sums=GG.map(function(g){ return g.sum; }), inR=function(x){ return sums.some(function(v){ return eq(x,v); }); };
        var have=poolOf(ch).filter(inR).length, multi=sums.some(function(v){ return v!==sums[0]; });
        GG.tied=(have>0 && (GG.length>have || multi)); GG.have=have; GG.inR=inR; });
      GK.forEach(function(GG){ if(!GG.tied) return; var ch=GG[0].ch, sum=GG[0].sum, have=GG.have, P=poolOf(ch);
          var txt="ลูกค้าร้านค้า "+GG.length+" ราย โอนรวมยอด"+(GG.some(function(g){ return g.sum!==sum; })? "ใกล้กัน "+GG.map(function(g){ return TH(g.sum); }).sort().join(" / ") : "เท่ากัน "+TH(sum))+" แย่งเงิน "+lbl[ch]+" ที่มี "+have+" ก้อน ("+dmy(d0)+") — พักทุกใบ รอคุณหลิงเลือก";
          GG.forEach(function(g){ g.L.forEach(function(no){ B[no].tie=txt; }); }); for(var i=P.length-1;i>=0;i--) if(GG.inR(P[i])) P.splice(i,1); });
      var dropped=true; while(dropped){ dropped=false; GL.forEach(function(g){ if(g.drop) return; if(g.L.some(function(no){ return !!B[no].tie; })){ g.drop=true; dropped=true; } }); }
      GK.forEach(function(GG0){ if(GG0.tied) return;
        var GG=GG0.filter(function(g){ return !g.drop; }); if(!GG.length) return;
        var ch=GG[0].ch, sum=GG[0].sum;
        GG.forEach(function(g){ var L=g.L;
        if(pickN(poolOf(ch),sum)) L.forEach(function(no){ var e=B[no]; e.combined=true; e.combo=(e.combo||[]).concat(L); e.src.push(lbl[ch]+" โอนรวม "+TH(sum)+" (จ่ายบิล "+L.map(function(n){ return n.slice(-4); }).join("+")+" · เจอใน"+(ch==="kplus"?"รายงาน K+":"สเตทเมนต์กสิกร")+" "+dmy(d0)+")"); delete e.miss[ch]; }); }); });
      /* เงินรอจับคู่ก้อนเดียวหลายบิลที่ใช้ไปแล้ว แต่มีบิลในก้อนถูกพักแย่งเงินภายหลัง = บิลอื่นในก้อนพักด้วย (ไม่ใช้หลักฐานร่วมที่ไม่ครบชุด) */
      EM.forEach(function(m){ if(!m.used || m.bills.length<2) return; var t=m.bills.filter(function(no){ return B[no] && B[no].tie; }); if(!t.length) return;
        m.bills.forEach(function(no){ if(B[no] && !B[no].tie) B[no].shareHold="ใช้เงินรอจับคู่ก้อนเดียวกับบิล "+t.map(function(n){ return n.slice(-4); }).join(", ")+" ที่ถูกพักเพราะแย่งเงิน — พักด้วย รอคุณหลิง"; }); });
    };
    /* ขั้น 1: บิลที่อนุมัติ/ตัดแล้วจองเงินของตัวเองครบทุกแบบก่อน (รวมโอนรวม) · จองไม่ครบ = ไม่รู้ว่าเงินก้อนไหนเป็นของใบนั้น → ไม่อนุมัติใบใหม่ (Codex r3 #1)
       ขั้น 2: บิลใหม่หาเงินจากที่เหลือ */
    var done1=order.filter(function(no){ return !!X.appr[no]; }), new2=order.filter(function(no){ return !X.appr[no]; });
    matchSet(done1);
    done1.forEach(function(no){ var e=B[no], a=X.appr[no]; if(a.method==="เช็ค" || a.method==="เงินสด" || /^เช็ค /.test(String(a.evidence||""))) return;
      if(e.bad || e.odd || e.tie || e.shareHold || Object.keys(e.miss||{}).length || (e.noneMiss||[]).length){ if(O.drift.indexOf(no)<0) O.drift.push(no); } });
    matchSet(new2);
    /* จัดกลุ่มผล */
    var cashOk=!!(R && R.proofOk && !R.cashGate && eq(oldcSum, num(D.oldCash)));
    var cashWhy=!(R&&R.proofOk)? "ใบนับเงินสดยังไม่ตรงยอดที่ต้องมี" : (R&&R.cashGate)? "ด่านเงินสดของวันยังไม่ผ่าน" : "เงินสดบิลเก่าในฟอร์ม "+TH(oldcSum)+" ไม่ตรงกับที่ตรวจรายได้บันทึกไว้ "+TH(num(D.oldCash))+" — ให้ดึงฟอร์มใหม่";
    var readyBy={};
    order.forEach(function(no){ var e=B[no], o=X.outs[no], ap=X.appr[no], xs=r2(e.x.kplus+e.x.ksk+e.none.reduce(function(s2,a){ return s2+a; },0)), tot=r2(e.cash+xs+e.chq);
      var b={no:no, name:o?String(o.c_name||""):"", date:o?String(o.doc_date||"").slice(0,10):null, out:o?r2(o.outstanding):0, cus:o?o.cus_id:null, retail:!!(o&&o.cus_id===RETAIL_CUS)};
      var hold=function(why){ O.hold.push({b:b, amt:tot, why:why}); };
      if(ap && ap.status==="cut"){ O.done.push({b:b, amt:tot, ap:ap}); return; }
      if(ap && ap.status==="approved"){ O.appr.push({b:b, amt:tot, ap:ap}); return; }
      if(X.dupOut[no]) return hold("เลขบิลซ้ำใน ACC/รายการอนุมัติ — ต้องตรวจเอง");
      if(e.bad) return hold(e.bad);
      if(e.chq>0 && (e.cash>0 || xs>0)) return hold("เช็คปนกับเงินสด/โอนในบิลเดียว — รอคุณหลิง");
      if(!o) return hold("ไม่พบบิลนี้ในบิลค้างของ ACC (เลขบิลผิด หรือ ACC ยังไม่ซิงก์)");
      if(!b.date || b.date>=d0) return hold("บิลวันที่ "+dmy(b.date)+" ไม่ใช่บิลเก่า (ลงในแท็บบิลเก่า) — ให้แคชเชียร์ย้ายไปช่องของวัน");
      if(!(b.out>0.01)){ O.done.push({b:b, amt:tot}); return; }
      if(X.cx[no]) return hold("เคยยกเลิกการอนุมัติ — รอคุณหลิงกดเอง");
      if(e.odd) return hold("ช่อง \"เข้าบัญชี\" ในฟอร์มอ่านไม่ได้ — ให้แคชเชียร์เลือก K+/กสิกรใหม่");
      if(!eq(tot,b.out)) return hold(tot<b.out? "ฟอร์ม "+TH(tot)+" น้อยกว่ายอดค้าง ACC "+TH(b.out)+" (จ่ายบางส่วน/โอนขาด) — พักรอคุณหลิง" : "ฟอร์ม "+TH(tot)+" มากกว่ายอดค้าง ACC "+TH(b.out)+" — ข้ามใบนี้ ให้ตรวจ");
      if(e.cash>0 && xs>0) return hold("จ่ายผสมเงินสด+โอนในบิลเดียว — รอคุณหลิง");
      var method, src;
      /* v0.11.0 (20 พ.ย.69 คุณหลิงสั่ง): บิลเก่าจ่ายด้วยเช็ค ข้อมูลครบ + รูป + ยอดตรง = พร้อมตัดตามกฎ (เดิมรอคุณหลิงกดในการ์ด) */
      if(e.chq>0){ var J=chqJudge(e.cq.slice().sort(function(p,q){ var x=JSON.stringify(p), y=JSON.stringify(q); return x<y?-1:x>y?1:0; }), b.out, X.chqCk, d0, " (บิลเก่า-โอน)"); /* v0.11.1 เรียงแถวเช็คให้คงที่ ข้อความหลักฐานไม่ขึ้นกับลำดับแถว (Codex OLDBILL-TIE r8) */ if(!J.ok) return hold("🧾 "+J.why);
        if(O.drift.length){ O.driftHeld=(O.driftHeld||0)+1; return hold("ฟอร์มบิลเก่าวันนี้ไม่ตรงกับที่อนุมัติไว้แล้ว (บิล "+O.drift.map(function(n){ return n.slice(-4); }).join(", ")+" ยอด/วิธีจ่ายเปลี่ยน หรือแถวหาย) — ระบบไม่รู้ว่าเงินก้อนไหนใช้ไปแล้ว ไม่อนุมัติเพิ่มเอง รอคุณหลิง"); }
        var itq={b:b, amt:b.out, method:J.method, src:J.src, gk:"Q|"+J.c.bank+"|"+J.c.key, sig:sigOf(e), chq:true}; O.ready.push(itq);
        O.rows.push({bill_date:b.date, bill_no:no, customer:b.name||null, amount:b.out, method:J.method, evidence:J.src+" · [ฟอร์ม "+itq.sig+"]", status:"approved", approved_role:AUTO_ROLE, receipt_group:obTag(d0)+"-Q"}); return; }
      if(e.cash>0){ if(!cashOk) return hold("เงินสดบิลเก่า "+TH(e.cash)+" — "+cashWhy); method="เงินสด"; src="ฟอร์มรายรับบิลเก่า "+dmy(d0)+" เงินสด "+TH(e.cash)+" · ใบนับเงินสดตรงกับยอดที่ต้องมี"; }
      else {
        if(e.tie) return hold(e.tie);
        if(e.shareHold) return hold(e.shareHold);
        var miss=["kplus","ksk"].filter(function(ch){ return ch in e.miss; }).map(function(ch){ return lbl[ch]+" "+TH(e.miss[ch]); }).concat(e.noneMiss.map(function(a){ return TH(a)+" (ไม่ได้เลือกบัญชี)"; }));
        if(miss.length && e.combinedHold) return hold("เงินรอจับคู่ก้อนเดียวจับคู่หลายบิลของลูกค้าปลีก/ต่างลูกค้า — รอคุณหลิงดูก่อน");
        if(miss.length) return hold("หาเงินโอน "+miss.join(" + ")+" ไม่เจอใน K+/สเตทเมนต์กสิกรของ "+dmy(d0)+" (เงินที่เหลือหลังบิลของวัน) — พักรอคุณหลิง");
        if(b.retail && e.combined) return hold("ลูกค้าปลีกโอนก้อนเดียวจ่ายหลายบิล — รอคุณหลิงดูก่อน");
        method="เงินโอน"; src="ฟอร์มรายรับบิลเก่า "+dmy(d0)+" "+e.src.join(" + ");
      }
      if(O.drift.length){ O.driftHeld=(O.driftHeld||0)+1; return hold("ฟอร์มบิลเก่าวันนี้ไม่ตรงกับที่อนุมัติไว้แล้ว (บิล "+O.drift.map(function(n){ return n.slice(-4); }).join(", ")+" ยอด/วิธีจ่ายเปลี่ยน หรือแถวหาย) — ระบบไม่รู้ว่าเงินก้อนไหนใช้ไปแล้ว ไม่อนุมัติเพิ่มเอง รอคุณหลิง"); }
      var gk=b.retail? "R|"+no : String(b.cus)+"|"+method;
      var it={b:b, amt:b.out, method:method, src:src, gk:gk, sig:sigOf(e)}; O.ready.push(it); (readyBy[gk]=readyBy[gk]||[]).push(it);
    });
    /* v0.11.1 (Codex OLDBILL-TIE r3): ใบที่ได้เงินจากหลักฐานร่วม (โอนรวม/เงินรอจับคู่หลายบิล) แต่มีบิลในชุดถูกพัก (เหตุใดก็ได้) = พักด้วย ซ้ำจนนิ่ง */
    var isReady=function(no){ return O.ready.some(function(it){ return !it.chq && it.b.no===no; }); }, moved=true;
    while(moved){ moved=false;
      O.ready.slice().forEach(function(it){ var e=B[it.b.no]; if(it.chq || !e || !e.combo) return;
        var bad=e.combo.filter(function(n){ return n!==it.b.no && !isReady(n); }); if(!bad.length) return;
        O.ready.splice(O.ready.indexOf(it),1); var L=readyBy[it.gk]; if(L) L.splice(L.indexOf(it),1);
        O.hold.push({b:it.b, amt:it.amt, why:"ใช้เงินโอนรวม/เงินรอจับคู่ก้อนเดียวกับบิล "+bad.filter(function(n,i){ return bad.indexOf(n)===i; }).sort().map(function(n){ return n.slice(-4); }).join(", ")+" ที่ถูกพัก — พักด้วย รอคุณหลิง"}); moved=true; }); }
    Object.keys(readyBy).forEach(function(gk){ if(!readyBy[gk].length) delete readyBy[gk]; });
    var tag=obTag(d0);
    Object.keys(readyBy).forEach(function(gk){ var L=readyBy[gk].slice().sort(function(a,b){ return a.b.no<b.b.no?-1:1; }), grp="F"+L[0].b.no.slice(2); /* เลขบิลเต็ม (ไม่รวม KM) — เลขท้ายซ้ำข้ามเดือนไม่ชนกลุ่ม (Codex r4) */
      L.forEach(function(it){ it.grp=grp; O.rows.push({bill_date:it.b.date, bill_no:it.b.no, customer:it.b.name||null, amount:it.amt, method:it.method, evidence:it.src+" · รายรับวันที่ "+beDmy(d0)+" · [ฟอร์ม "+it.sig+"]", status:"approved", approved_role:AUTO_ROLE, receipt_group:tag+"-"+grp}); }); });
    return O;
  }
  async function formOld(date, R){ var s=SB(); if(!s) return {date:date, rows:[], ready:[], hold:[], appr:[], done:[], chq:[], err:"เชื่อม Supabase ไม่ได้"};
    return formOldPick(R, await formOldLoad(s, date)); }
  /* v0.9.0 (22 ต.ค.69) ตัดบิลอัตโนมัติ ขั้นที่ 2 — คุณหลิงอนุมัติวิธี "ก. หน้าตรวจรายได้บันทึกให้เอง"
     คัดเฉพาะบิลของวัน (R.t + R.c) ที่ cutbill ขึ้น "พร้อมตัด" → แถวสำหรับ rev_cut_approvals (approved_role = auto-rule)
     ไม่คัด (รอคุณหลิงกดเหมือนเดิม): ทุกใบที่พักไว้ (อยู่ใน R.h อยู่แล้ว) · ลูกค้าปลีกโอนก้อนเดียวหลายบิล (grp + retail)
       · บิลที่มีแถวใน rev_cut_approvals แล้ว (รวมที่เคยยกเลิก — ไม่อนุมัติซ้ำให้เอง) · บิลเก่าทางเดิม (RevCut.old — เงินรอจับคู่/เช็ค ยังให้คุณหลิงกด)
     v0.10.0: บิลเก่าในแท็บบิลเก่าของฟอร์มวันนี้ที่ formOldPick ขึ้นพร้อมตัด → oldRows (ด่านทั้งวันชุดเดียวกัน)
     ทั้งวัน: ยังไม่กดยืนยันผลตรวจ · ไม่มี K+ / สเตทเมนต์ · K+ วันก่อนยังไม่ครบ · โหลดข้อมูลส่วนไหนไม่ได้ · มีเลขบิลในชีตโอนที่หาไม่เจอ
       · บิลก่อนวันเริ่มใช้ (AUTO_FROM) หรือเก่าเกิน AUTO_MAX_DAYS วัน (เปิดดูวันเก่าที่ "ตรวจแล้ว" ต้องไม่อนุมัติบิลค้างของวันนั้นเอง) → ไม่คัดเลย */
  var AUTO_ROLE="auto-rule", AUTO_METHODS=["เงินสด","เงินโอน","เงินโอน + เงินสด","เช็ค"]; /* v0.11.0 + เช็ค (เฉพาะใบที่มาจากแถวเช็ค) */
  var AUTO_FROM="2026-10-22", AUTO_MAX_DAYS=7;
  var LOAD_PART=["บิล ACC","ผลตรวจ","ลงบัญชี","K+/สเตทเมนต์","ใบนับเงินสด","รายการอนุมัติ","รายรับอื่น","คำขอแก้ยอดเงินสด","K+ วันก่อน","เงินสดร้านค้า","สถานะวันก่อน","บิลวันถัดไป","มัดจำเงินสด","ชื่อลงบัญชีจากฟอร์ม","รายการจากฟอร์ม","เงินรอจับคู่ 7 วัน","มัดจำ 7 วัน","ชีตโอนวันหลัง","อนุมัติเงินโอนก่อนวันเปิดบิล","แท็บลงบัญชีของฟอร์ม"];
  function bkkToday(nowMs){ return new Date((nowMs==null?Date.now():nowMs)+7*3600e3).toISOString().slice(0,10); }
  function autoPick(R, nowMs){
    var D=(R&&R.D)||{}, why=[], d0=String(D.date||"").slice(0,10);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d0)) why.push("ไม่รู้วันที่");
    else {
      if(d0<AUTO_FROM) why.push("บิลก่อนวันเริ่มใช้ตัดอัตโนมัติ ("+dmy(AUTO_FROM)+")");
      else if(d0<shiftISO(bkkToday(nowMs),-AUTO_MAX_DAYS)) why.push("บิลเก่าเกิน "+AUTO_MAX_DAYS+" วัน");
      if(d0>=bkkToday(nowMs)) why.push("ยังไม่จบวัน");
    }
    if(D.status!=="ตรวจแล้ว") why.push("วันนี้ยังไม่ได้กดยืนยันผลตรวจ");
    if(!D.hasK) why.push("ยังไม่มีรายงาน K+");
    if(!D.hasB) why.push("ยังไม่มีสเตทเมนต์");
    if(D.kLateWarn) why.push(D.kLateWarn);
    if(!Array.isArray(D.loadErr)) why.push("โหลดข้อมูลบางส่วนไม่ได้");
    else if(D.loadErr.length) why.push("โหลดข้อมูลไม่ได้: "+D.loadErr.map(function(i){ return (LOAD_PART[i]||"ส่วนที่ "+i)+" (#"+i+")"; }).join(", "));
    if(D.refundErr) why.push("โหลดกล่องคืนเงินไม่ได้");
    if(R && Array.isArray(R.unk) && R.unk.length) why.push("มีเลขบิลในชีตโอนที่หาไม่เจอ "+R.unk.length+" รายการ");
    if(why.length) return {ok:false, why:why.join(" · "), rows:[], skip:[], oldRows:[], oldWhy:""};
    var seen={}; (D.appr||[]).forEach(function(a){ if(a && a.bill_no) seen[a.bill_no]=a; });
    var rows=[], skip=[], dup={};
    (R.t||[]).concat(R.c||[]).forEach(function(x){
      var b=(x&&x.b)||{}, no=String(b.no||"");
      if(!no || dup[no]) return; dup[no]=1;
      if(x.grp && b.retail){ skip.push({b:b, why:"ลูกค้าปลีกโอนก้อนเดียวจ่ายหลายบิล — รอคุณหลิงดูก่อน"}); return; }
      if(seen[no]){ var _pk=seen[no].status==="cancelled" && String(seen[no].cut_note||"").indexOf("พักไว้ ")===0 && (seen[no].approved_role===AUTO_ROLE||seen[no].approved_role==="auto-recheck"); /* 17 พ.ย.69 */
        skip.push({b:b, why: _pk? "พักไว้เพราะแคชเชียร์แก้ฟอร์ม — เมื่อบันทึกผลตรวจล่าสุดแล้ว ระบบจะลองอนุมัติคืนให้ถ้าผ่านกฎ ตอนเปิดหน้าตรวจรายได้ (เว้นรอบอย่างน้อย 30 นาที) หรือกดเองได้" : seen[no].status==="cancelled"? "เคยยกเลิกการอนุมัติ — รอคุณหลิงกดเอง" : "มีรายการอนุมัติอยู่แล้ว"}); return; }
      if(typeof b.out!=="number" || !isFinite(b.out) || !(r2(b.out)>0.01) || AUTO_METHODS.indexOf(x.method)<0 || (x.method==="เช็ค" && !x.chq) || (x.chq && x.rg!==obTag(d0)+"-Q")){ skip.push({b:b, why:"ยอด/วิธีจ่ายไม่อยู่ในกฎ"}); return; }
      rows.push({bill_date:d0, bill_no:no, customer:b.name||null, amount:r2(b.out), method:x.method, evidence:x.src||null, status:"approved", approved_role:AUTO_ROLE, receipt_group:(x.chq? x.rg : null)}); /* v0.11.0 เช็ค = ป้าย OB<วัน>-Q (ฐานใส่เลขทะเบียนเช็คต่อท้าย) */
    });
    /* v0.10.0 บิลเก่าในฟอร์มของวันนี้ที่พร้อมตัด (formOldPick) — ใช้ด่านทั้งวันชุดเดียวกับบิลของวัน · bill_date = วันที่บิลเก่า · ตรวจว่าผลเป็นของวันนี้ */
    var FO=R.fo||null, oldRows=[], oldWhy="";
    if(!FO) oldWhy="ยังไม่ได้คิดบิลเก่าในฟอร์ม";
    else if(FO.err) oldWhy="บิลเก่าในฟอร์ม: "+FO.err;
    else if(FO.date!==d0) oldWhy="ผลบิลเก่าไม่ใช่ของวันนี้";
    else oldRows=(FO.rows||[]).filter(function(x){ return x && !dup[x.bill_no] && x.approved_role===AUTO_ROLE && (String(x.receipt_group||"").indexOf(obTag(d0)+"-F")===0 || (String(x.receipt_group||"")===obTag(d0)+"-Q" && /^เช็ค /.test(String(x.evidence||"")))) && x.bill_date && x.bill_date<d0 && AUTO_METHODS.indexOf(x.method)>=0 && (x.method!=="เช็ค" || String(x.receipt_group||"")===obTag(d0)+"-Q") && r2(x.amount)>0.01; });
    return {ok:true, why:"", rows:rows, skip:skip, oldRows:oldRows, oldWhy:oldWhy};
  }
  window.RevCut={ raRows:raRows, ksksplit:ksksplit, pastMoney:pastMoney, pastClaims:pastClaims, pastFor:pastFor, pastAdj:pastAdj, autoPick:autoPick, AUTO_ROLE:AUTO_ROLE, AUTO_FROM:AUTO_FROM, classify:classify, load:load, refundXfer:refundXfer, refundData:refundData, cnExcess:cnExcess, cnExcessTxt:cnExcessTxt, CN_FROM:CN_FROM, REFUND_FROM:REFUND_FROM, compute:compute, old:old, formOld:formOld, formOldPick:formOldPick, obTag:obTag, TH:TH, num:num, r2:r2, RETAIL_CUS:RETAIL_CUS };
})();
