# Thai Keyboard (Decky plugin)

[ภาษาไทย](README.th.md)

Adds a Thai (Kedmanee) layout to the on-screen keyboard in Steam Gaming mode, next to the
built-in layouts.

![Steam's on-screen keyboard with the Thai layout](docs/images/thai-keyboard.png)

## Install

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

## Use

Open the on-screen keyboard and press the globe key in the bottom row to switch to Thai.

| Key | What it does in Thai |
|-----|----------------------|
| Shift | Upper character for one key. Press again to cancel. |
| Caps | Locks the upper characters. Press Caps or Shift to unlock. |
| L2 (hold) | Upper characters while held. |

Other layouts keep Steam's own Shift and Caps.

## Uninstall

1. Open Decky, select **Thai Keyboard**, then **Reset**. This turns Thai off in Steam's settings.
2. In Decky's settings, open **Plugins**, select `...` next to **Thai Keyboard**, then
   **Uninstall**.

## Good to know

- Version 0.0.2 was tested on one handheld (SteamOS 3.9.10, Decky Loader 4.0.0): Steam search,
  Steam chat, the store and Google Chrome. Typing in games is not tested.
- A Steam update can break the plugin. If its page in Decky says "Not working", it has changed
  nothing in Steam.
- Most of the code was written with AI (Claude) and tested on a real device by the author.

## Security

This is about Steam and Decky, not about this plugin's code: while **CEF Remote Debugging** is on in
Steam's Developer settings, anyone on the same network may be able to control the Steam interface
without a password.

The plugin does not turn this setting on or use it directly. On the test device, however, Decky
disappeared when it was turned off. If you need to keep it on, use only networks you trust, and turn
it off before you join public Wi-Fi. Decky and Thai came back after it was turned on again.

## Build

Requires Node.js and pnpm 9. For how the plugin works, see the
[decisions log](docs/DECISIONS.md).

```bash
pnpm install
pnpm build
```

## License

BSD-3-Clause, based on the
[Decky plugin template](https://github.com/SteamDeckHomebrew/decky-plugin-template).
This plugin contains only its own code; it does not copy or redistribute Valve code.
