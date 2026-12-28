# Thai Keyboard (Decky plugin) | คีย์บอร์ดภาษาไทยสำหรับ Steam Deck

![Steam's on-screen keyboard with the Thai layout](docs/images/thai-keyboard.png)

## ภาษาไทย

คีย์บอร์ดภาษาไทย (เกษมณี) สำหรับ Steam Deck, ROG Ally และเครื่องเล่นเกมพกพา SteamOS อื่น ๆ
เพิ่มภาษาไทยเข้าไปในคีย์บอร์ดบนจอของ Steam ใน Gaming mode ไว้ข้างกับ layout ที่ติดมากับ Steam

### ทำไมถึงทำ

คีย์บอร์ดบนจอของ Steam ไม่มี layout ภาษาไทย พอใช้เครื่องพกพาใน Gaming mode จึงพิมพ์ไทยในช่องค้นหา
ของ Steam, แชต, หน้าร้านค้า หรือเว็บเบราว์เซอร์ไม่ได้ ต้องต่อคีย์บอร์ดจริง หรือจำใจพิมพ์เป็นอังกฤษ

plugin นี้ถูกทำมาเพื่ออุดช่องว่างตรงนี้ เป็นโปรเจกต์โอเพนซอร์สเล็ก ๆ จากชุมชน ไม่ได้ทำโดยและไม่เกี่ยวข้องกับ Valve

### เหมาะกับใคร

- คนไทยที่ใช้ Steam Deck, ROG Ally หรือเครื่องพกพา SteamOS ใน Gaming mode
- คนที่ค้นหาเกม คุยกับเพื่อน หรือเล่นเว็บบนเครื่อง และอยากพิมพ์ไทยโดยไม่ต้องต่อคีย์บอร์ด
- นักพัฒนาที่อยากได้ตัวอย่างการเพิ่ม layout ให้คีย์บอร์ดของ Steam ผ่าน Decky

### ได้อะไร

- **ภาษาไทยอยู่ในที่ปกติ** ขึ้นในเมนู **Settings > Keyboard > Select Active Keyboard Layouts** ของ Steam เอง
  และสลับด้วยปุ่มรูปโลกเหมือน layout อื่น
- **layout มาตรฐาน** เกษมณี (TIS 820-2538) ที่คนส่วนใหญ่คุ้นจากคีย์บอร์ดจริง
- **ใช้นอก Steam ได้ด้วย** ทดสอบแล้วใน Google Chrome นอกเหนือจากช่องพิมพ์ใน Steam
- **ไม่แก้ไฟล์ของ Steam** plugin เพิ่ม layout ตอน Steam ทำงาน กด Reset แล้วถอนการติดตั้ง Steam จะกลับเป็นเหมือนเดิม
- **ฟรีและโอเพนซอร์ส** (BSD-3-Clause) พร้อมบันทึกเหตุผลของการตัดสินใจแต่ละข้อใน
  [decisions log](docs/DECISIONS.md) (อังกฤษ)

> วิธีติดตั้ง วิธีใช้ และข้อควรรู้ด้านล่างเป็นภาษาอังกฤษ

---

## English

Thai (Kedmanee) keyboard layout for the Steam Deck, ROG Ally and other SteamOS handhelds. Adds
Thai to the on-screen keyboard in Steam Gaming mode, next to the built-in layouts.

### Why this exists

Steam's on-screen keyboard has no Thai layout. On a handheld in Gaming mode, that means you cannot
type Thai in Steam search, Steam chat, the store or the web browser. You would have to plug in a
physical keyboard, or write in English instead.

This plugin fills that gap. It is a small, open-source community project, not made by or
affiliated with Valve.

### Who it is for

- Thai speakers who use a Steam Deck, ROG Ally or other SteamOS handheld in Gaming mode.
- People who search for games, chat with friends or browse the web on the device and want to type
  in Thai without a physical keyboard.
- Developers who want a working example of adding a layout to Steam's keyboard through Decky.

### What you get

- **Thai in the normal place.** It shows up in Steam's own **Settings > Keyboard > Select Active
  Keyboard Layouts** menu and switches with the globe key, like any built-in layout.
- **The standard layout.** Kedmanee (TIS 820-2538), the Thai layout most people already know from
  physical keyboards.
- **Works outside Steam too.** Tested in Google Chrome as well as Steam's own text fields.
- **Does not modify Steam's files.** The plugin adds the layout while Steam runs. Reset it, uninstall
  it, and Steam is left as it was.
- **Free and open source** (BSD-3-Clause), with the reasons behind each design choice written down
  in the [decisions log](docs/DECISIONS.md).

## Install
...