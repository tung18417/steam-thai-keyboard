# Thai Keyboard (Decky plugin)

[ภาษาไทย](README.th.md)

Thai (Kedmanee) keyboard layout for the Steam Deck, ROG Ally and other SteamOS handhelds. Adds
Thai to the on-screen keyboard in Steam Gaming mode, next to the built-in layouts.

![Steam's on-screen keyboard with the Thai layout](docs/images/thai-keyboard.png)

## Why this exists

Steam's on-screen keyboard has no Thai layout. On a handheld in Gaming mode, that means you cannot
type Thai in Steam search, Steam chat, the store or the web browser. You would have to plug in a
physical keyboard, or write in English instead.

This plugin fills that gap. It is a small, open-source community project, not made by or
affiliated with Valve.

## Who it is for

- Thai speakers who use a Steam Deck, ROG Ally or other SteamOS handheld in Gaming mode.
- People who search for games, chat with friends or browse the web on the device and want to type
  in Thai without a physical keyboard.
- Developers who want a working example of adding a layout to Steam's keyboard through Decky.

## What you get

- **Thai in the normal place.** It shows up in Steam's own **Settings > Keyboard > Select Active
  Keyboard Layouts** menu and switches with the globe key, like any built-in layout.
- **The standard layout.** Kedmanee (TIS 820-2538), the Thai layout most people already know from
  physical keyboards.
- **Works outside Steam too.** Tested in Google Chrome as well as Steam's own text fields.
- **Does not modify Steam's files.** The plugin adds the layout while Steam runs. Reset it, uninstall
  it, and Steam is left as it was.
- **Free and open source** (BSD-3-Clause), with the reasons behind each design choice written down
  in the [decisions log](docs/DECISIONS.md).