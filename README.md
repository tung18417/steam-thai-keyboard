# Thai Keyboard (Decky plugin)

Adds a Thai (Kedmanee) layout to the Steam Gaming mode on-screen keyboard, so it can be
turned on in Settings > Keyboard > "Select Active Keyboard Layouts".

While Thai is in use, a second press of Shift turns it off again, and Caps locks the upper
characters. Other layouts keep Steam's own Shift and Caps.

Status: early development. Version 0.0.2 was tested as an installed plugin on a SteamOS
handheld. Typing Thai worked in Steam search, the store and Google Chrome (with 0.0.1). Games are not tested.
See `CLAUDE.md` for findings and the plan.

## Build

Requires Node.js and pnpm 9.

```bash
pnpm install
pnpm build
```

## License

BSD-3-Clause, based on the
[Decky plugin template](https://github.com/SteamDeckHomebrew/decky-plugin-template).
This plugin contains only its own code; it does not copy or redistribute Valve code.
