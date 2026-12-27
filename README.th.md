# Thai Keyboard (ปลั๊กอิน Decky)

[English](README.md)

เพิ่มแป้นพิมพ์ภาษาไทย (เกษมณี) ให้คีย์บอร์ดบนหน้าจอของ Steam ใน Gaming mode
โดยอยู่รวมกับแป้นภาษาอื่นที่ Steam มีให้

![คีย์บอร์ดบนหน้าจอของ Steam ที่ใช้แป้นภาษาไทย](docs/images/thai-keyboard.png)

## ติดตั้ง

ต้องมีเครื่องที่ใช้ SteamOS และติดตั้ง [Decky Loader](https://decky.xyz) แล้ว
ปลั๊กอินนี้ไม่ได้อยู่ใน store ของ Decky จึงมีคำเตือนขึ้นตอนติดตั้ง

1. ดาวน์โหลด `steam-thai-keyboard.zip` จาก
   [หน้า Releases](https://github.com/tung18417/steam-thai-keyboard/releases)
   มาไว้ในเครื่อง ไม่ต้องแตกไฟล์
2. ใน Gaming mode กดปุ่ม `...` เปิด Decky (ไอคอนรูปปลั๊ก) แล้วกดรูปเฟือง
3. ในหน้า **General** เปิด **Developer mode**
4. เข้าหน้า **Developer** ที่หัวข้อ **Install Plugin from ZIP File** กด **Browse** แล้วเลือกไฟล์
5. อ่านคำเตือน กด **Continue** แล้วกด **Install**
6. ใน Steam ไปที่ **Settings > Keyboard > Select Active Keyboard Layouts** แล้วเปิด
   **Thai (Kedmanee)** ซึ่งอยู่ท้ายรายการ

   ![เปิด Thai (Kedmanee) ในเมนูเลือกแป้นพิมพ์ของ Steam](docs/images/layout-menu.png)

ถ้าจะอัปเดต ให้ติดตั้งไฟล์ ZIP ใหม่ทับของเดิม การตั้งค่าจะยังอยู่

## ใช้งาน

เปิดคีย์บอร์ดบนหน้าจอ แล้วกดปุ่มรูปลูกโลกที่แถวล่างสุดเพื่อเปลี่ยนเป็นภาษาไทย

| ปุ่ม | การทำงานในภาษาไทย |
|------|-------------------|
| Shift | พิมพ์ตัวบน 1 ตัว กดอีกครั้งเพื่อยกเลิก |
| Caps | ล็อกตัวบน กด Caps หรือ Shift เพื่อปลดล็อก |
| L2 (กดค้าง) | พิมพ์ตัวบนตลอดที่กดค้าง |

ภาษาอื่นยังใช้ Shift และ Caps แบบเดิมของ Steam

## ถอนการติดตั้ง

1. เปิด Decky เลือก **Thai Keyboard** แล้วกด **Reset** เพื่อปิดภาษาไทยในการตั้งค่าของ Steam
2. ในหน้าตั้งค่าของ Decky เข้า **Plugins** กด `...` ท้ายรายการ **Thai Keyboard** แล้วเลือก
   **Uninstall**

## ควรรู้

- เวอร์ชัน 0.0.2 ทดสอบบนเครื่องเดียว (SteamOS 3.9.10, Decky Loader 4.0.0) ในช่องค้นหาของ Steam,
  Steam chat, หน้า store และ Google Chrome ยังไม่ได้ทดสอบพิมพ์ในเกม
- การอัปเดต Steam อาจทำให้ปลั๊กอินใช้ไม่ได้ ถ้าหน้าปลั๊กอินใน Decky ขึ้นว่า "Not working"
  แปลว่าปลั๊กอินไม่ได้เปลี่ยนอะไรใน Steam
- โค้ดส่วนใหญ่เขียนโดยใช้ AI (Claude) และผู้จัดทำทดสอบบนเครื่องจริง

## สัญญาอนุญาต

BSD-3-Clause ดูรายละเอียดใน [LICENSE](LICENSE)
