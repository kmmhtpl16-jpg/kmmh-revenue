// รายการเมนู (แยกจากตัวเมนู menu.js) · ใส่เฉพาะโมดูลที่ทำเสร็จและเปิดใช้จริงแล้วเท่านั้น ไม่มี "เร็ว ๆ นี้"
// ลำดับและชื่อเมนูตาม ACC-BILLING ทุกหมวด (คุณหลิงสั่ง 24 ธ.ค. 69) · letter/name = หมวดตาม ACC-BILLING · roles = ใครเห็นเมนูนี้ · href = หน้าของโมดูล
// การซ่อนเมนูไม่ใช่การกันสิทธิ์: ทุกหน้าและทุกฟังก์ชันของฐานต้องเช็กสิทธิ์เองเสมอ
window.MENU_CONFIG = [
  { id: 'sale', letter: 'A', name: 'ขาย', items: [
    { id: 'bill', name: 'ขายเชื่อ - สินค้า', href: 'bill.html', roles: ['owner'] },
    { id: 'quote', name: 'ใบเสนอราคา', href: 'price.html', roles: ['owner'] },
    { id: 'sales', name: 'ดูยอดขาย', href: 'sales.html', roles: ['owner'] }
  ] }
];
