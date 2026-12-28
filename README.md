# Thai Keyboard (Decky plugin) | คีย์บอร์ดภาษาไทยสำหรับ Steam Deck

![Steam's on-screen keyboard with the Thai layout](docs/images/thai-keyboard.png)

[ภาษาไทย](#ภาษาไทย) | [English](#english)

---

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

### วิธีติดตั้ง

ต้องมีเครื่อง SteamOS ที่ติดตั้ง [Decky Loader](https://decky.xyz) แล้ว plugin นี้ยังไม่อยู่ใน Decky store
Decky จึงแสดงคำเตือนตอนติดตั้ง

1. ดาวน์โหลด `steam-thai-keyboard.zip` จากหน้า
   [Releases](https://github.com/tung18417/steam-thai-keyboard/releases) ลงเครื่อง **ห้ามแตกไฟล์ zip**
2. ใน Gaming mode กดปุ่ม `...` เปิด Decky (ไอคอนปลั๊ก) แล้วเลือกไอคอนเฟือง
3. ใต้ **General** เปิด **Developer mode**
4. เปิดหัวข้อ **Developer** ข้าง **Install Plugin from ZIP File** เลือก **Browse** แล้วเลือกไฟล์ zip
5. อ่านคำเตือน เลือก **Continue** แล้วเลือก **Install**
6. ใน Steam ไปที่ **Settings > Keyboard > Select Active Keyboard Layouts** แล้วเปิด
   **Thai (Kedmanee)** อยู่ท้ายรายการ

   ![Thai (Kedmanee) turned on in Steam's layout menu](docs/images/layout-menu.png)

การอัปเดต: ติดตั้งไฟล์ zip เวอร์ชันใหม่ทับของเดิม การตั้งค่าของคุณจะยังอยู่

### วิธีใช้

เปิดคีย์บอร์ดบนจอ แล้วกดปุ่มรูปโลกในแถวล่างเพื่อสลับเป็นภาษาไทย

| ปุ่ม        | หน้าที่ในภาษาไทย                          |
| ----------- | ----------------------------------------- |
| Shift       | พิมพ์ตัวบนหนึ่งตัว กดอีกครั้งเพื่อยกเลิก  |
| Caps        | ล็อกตัวบน กด Caps หรือ Shift เพื่อปลดล็อก |
| L2 (กดค้าง) | พิมพ์ตัวบนตราบที่กดค้างไว้                |

layout อื่นยังใช้ Shift และ Caps แบบเดิมของ Steam

### วิธีถอนการติดตั้ง

1. เปิด Decky เลือก **Thai Keyboard** แล้วกด **Reset** เพื่อปิดภาษาไทยในการตั้งค่าของ Steam
2. ในการตั้งค่าของ Decky เปิด **Plugins** เลือก `...` ข้าง **Thai Keyboard** แล้วเลือก
   **Uninstall**

### ข้อควรรู้

- เวอร์ชัน 0.0.2 ทดสอบบนเครื่องพกพาหนึ่งเครื่อง (SteamOS 3.9.10, Decky Loader 4.0.0)
  ได้แก่ ค้นหาใน Steam, แชตของ Steam, หน้าร้านค้า และ Google Chrome **ยังไม่ได้ทดสอบการพิมพ์ในเกม**
- การอัปเดต Steam อาจทำให้ plugin ใช้ไม่ได้ ถ้าหน้า plugin ใน Decky ขึ้นว่า "Not working"
  แปลว่า plugin ไม่ได้เปลี่ยนอะไรใน Steam
- โค้ดส่วนใหญ่เขียนด้วย AI (Claude) และผู้พัฒนาเป็นคนทดสอบบนเครื่องจริง

### ความปลอดภัย

เรื่องนี้เป็นของ Steam และ Decky ไม่ใช่โค้ดของ plugin นี้: ขณะที่เปิด **CEF Remote Debugging** ใน
Developer settings ของ Steam คนที่อยู่ในเครือข่ายเดียวกันอาจควบคุมหน้า Steam ได้โดยไม่ต้องใช้รหัสผ่าน

plugin ไม่ได้เปิดการตั้งค่านี้และไม่ได้ใช้มันโดยตรง แต่บนเครื่องทดสอบ Decky หายไปเมื่อปิดการตั้งค่านี้
ถ้าต้องเปิดไว้ ให้ใช้เฉพาะเครือข่ายที่ไว้ใจได้ และปิดก่อนเชื่อมต่อ Wi-Fi สาธารณะ Decky และภาษาไทย
กลับมาใช้ได้เมื่อเปิดการตั้งค่านี้อีกครั้ง

### การ build

ต้องมี Node.js และ pnpm 9 ดูวิธีทำงานของ plugin ได้ที่ [decisions log](docs/DECISIONS.md)

```bash
pnpm install
pnpm build
```

### สัญญาอนุญาต

BSD-3-Clause อ้างอิงจาก
[Decky plugin template](https://github.com/SteamDeckHomebrew/decky-plugin-template)
plugin นี้มีเฉพาะโค้ดของตัวเอง ไม่ได้คัดลอกหรือแจกจ่ายโค้ดของ Valve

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

### Install

You need a SteamOS device with [Decky Loader](https://decky.xyz). This plugin is not on the Decky
store, so Decky shows a warning when you install it.

1. Download `steam-thai-keyboard.zip` from the
   [Releases page](https://github.com/tung18417/steam-thai-keyboard/releases) to the device.
   Do not unzip it.
2. In Gaming mode, press the `...` button, open Decky (the plug icon) and select the gear icon.
3. Under **General**, turn on **Developer mode**.
4. Open **Developer**. Next to **Install Plugin from ZIP File**, select **Browse** and choose the
   file.
5. Read the warning, select **Continue**, then **Install**.
6. In Steam's **Settings > Keyboard > Select Active Keyboard Layouts**, turn on
   **Thai (Kedmanee)**. It is at the end of the list.

   ![Thai (Kedmanee) turned on in Steam's layout menu](docs/images/layout-menu.png)

To update, install the new ZIP file over the old version. Your settings are kept.

### Use

Open the on-screen keyboard and press the globe key in the bottom row to switch to Thai.

| Key       | What it does in Thai                                       |
| --------- | ---------------------------------------------------------- |
| Shift     | Upper character for one key. Press again to cancel.        |
| Caps      | Locks the upper characters. Press Caps or Shift to unlock. |
| L2 (hold) | Upper characters while held.                               |

Other layouts keep Steam's own Shift and Caps.

### Uninstall

1. Open Decky, select **Thai Keyboard**, then **Reset**. This turns Thai off in Steam's settings.
2. In Decky's settings, open **Plugins**, select `...` next to **Thai Keyboard**, then
   **Uninstall**.

### Good to know

- Version 0.0.2 was tested on one handheld (SteamOS 3.9.10, Decky Loader 4.0.0): Steam search,
  Steam chat, the store and Google Chrome. Typing in games is not tested.
- A Steam update can break the plugin. If its page in Decky says "Not working", it has changed
  nothing in Steam.
- Most of the code was written with AI (Claude) and tested on a real device by the author.

### Security

This is about Steam and Decky, not about this plugin's code: while **CEF Remote Debugging** is on in
Steam's Developer settings, anyone on the same network may be able to control the Steam interface
without a password.

The plugin does not turn this setting on or use it directly. On the test device, however, Decky
disappeared when it was turned off. If you need to keep it on, use only networks you trust, and turn
it off before you join public Wi-Fi. Decky and Thai came back after it was turned on again.

### Build

Requires Node.js and pnpm 9. For how the plugin works, see the
[decisions log](docs/DECISIONS.md).

```bash
pnpm install
pnpm build
```

### License

BSD-3-Clause, based on the
[Decky plugin template](https://github.com/SteamDeckHomebrew/decky-plugin-template).
This plugin contains only its own code; it does not copy or redistribute Valve code.
