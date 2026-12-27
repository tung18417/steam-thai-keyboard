# Decisions log: steam-thai-keyboard

Self-contained summary of what was decided and why, so the project can be discussed
in another chat without re-reading the code. Last updated: 2026-12-27.

## Project in one paragraph
A non-commercial Decky Loader plugin that adds "Thai (Kedmanee)" as a normal entry in
Steam Gaming mode's Settings > Keyboard > "Select Active Keyboard Layouts" menu, so Thai
appears in the on-screen keyboard's layout switcher like any built-in layout.
Repo: https://github.com/tung18417/steam-thai-keyboard (branch `main`).

## Working rules
- Replies to the user in Thai; code, comments and docs in English.
- Small steps; show a plan before editing files.
- Only our own code: never copy or redistribute Valve code.

## Decisions

| # | Decision | Why | Alternatives rejected |
|---|----------|-----|-----------------------|
| D1 | Build a **Decky Loader plugin** (React/TS frontend + Python backend). | The Steam client is closed source; forking SteamOS does not help. Decky injects code into Steam's CEF UI, so UI data can be patched. | Fork SteamOS; ask Valve only. |
| D2 | Target the **built-in layout menu**, not a separate keyboard. | Best UX: Thai behaves like every other layout. | Own overlay keyboard (kept as fallback, D9). |
| D3 | **Kedmanee (TIS 820-2538)** as the layout. Only a small JSON spec, no custom design. | Standard Thai layout; its row key counts (13/13/11/10) match Steam's grid, so no keys move. | Designing our own layout first; Pattachote. |
| D4 | Layout data lives in `src/layouts/thai-kedmanee.json` as rows of `[qwertyKey, normal, shift]`. | Maps almost 1:1 onto Steam's row format; easy to review. | Hard-coding keys in TSX. |
| D5 | **Find Steam internals by shape, never by minified name.** | Minified names (e.g. `rX`, `sX`) change with every Steam build. | Hard-coded export names. |
| D6 | Reuse Steam's special keys and bottom row **at runtime** (read from an existing entry, e.g. Bulgarian). | Avoids copying Valve code into our repo. | Copying Valve's row definitions. |
| D7 | Thai layout number: a **high unused value (e.g. 1000)**. | Valve uses 0-34; a high number avoids future clashes. | Slot 21: free, but possibly reserved by Valve for Thai. |
| D8 | **Persistence**: rely on Steam's own settings; the plugin only re-adds the entry at startup. | Tested: layout 1000 survives a Steam restart. | Our own enabled flag (not needed). |
| D9 | **Fallback UX**: toggle in the plugin's Quick Access panel if the menu cannot be patched. Not needed: the menu works. | Would have kept the project useful if D2 failed. | — |
| D10 | **Fallback project**: feature request to Valve if typed keys cannot reach inputs. | Last resort. | — |
| D11 | Scaffold from `SteamDeckHomebrew/decky-plugin-template`; drop `backend/`, `flake.nix`, `flake.lock`, `.envrc`. | Official template; unused parts removed. | Writing build setup from scratch. |
| D12 | License **BSD-3-Clause** (template license kept, our copyright line added). Author: "steam-thai-keyboard contributors". | Plugin store requires the template license; no personal name in metadata. | — |
| D13 | `tsconfig.json`: `resolveJsonModule` + `skipLibCheck`. | Import the layout JSON; avoid errors from library type files. | — |
| D14 | Use `npx pnpm@9` on the Mac; no global installs. | pnpm was not installed. | — |
| D15 | Safety: the user installs Decky, enters tokens/passwords, and approves live tests on the device. Claude does not. | Security rules; device is the user's. | — |
| D16 | On unload, remove only the list entry and keep the user's choice in Steam's settings. A **Reset** button clears it before uninstalling. | Decky unloads the plugin on every update; clearing then would turn Thai off each time. | Clearing the setting on every unload. |
| D17 | Show lone vowels and tone marks on a dotted circle (`◌ั`) on key caps only. | They were small and hard to read on the device. | Bare marks. |
| D18 | Work on the `dev` branch; merge into `main` only for a release. | User's choice. | Working on `main`. |
| D19 | Keep Steam's Shift cycle (off, one-shot, locked) for now; a Thai-only two-press Shift comes later on `shift_fix`. | It needs a patch of the keyboard component, which is more fragile than adding data. | Fixing it together with the main feature. |
| D20 | Typing in a game is **not** a pass criterion; typing in an app outside Steam is (Google Chrome: passed). | People who chat in games usually have a real keyboard, and most games on the test device probably have no text field. Limit: games are untested, so no promise that every game accepts Thai. | Testing with Left 4 Dead 2 chat or console. |
| D21 | Thai-only Shift rules (replaces D19): Shift is off <-> one-shot, Caps locks the upper characters. Done by wrapping two methods of Steam's keyboard component; if they are not found, Steam's own Shift stays. | Three presses to get back to the first layer was confusing, and Caps did nothing for Thai. | Changing Shift for every layout; also wrapping the left-stick-click shortcut (bound per instance, more fragile). |
| D22 | Distribute through **GitHub Releases** as a ZIP file, not the Decky plugin store. | The store does not accept AI-written code (checked 2026-12-27), and most of this code was written with AI. | Submitting to the store; rewriting the plugin by hand. |

## Environment
- Device: ROG Ally-style handheld (Xbox button), **SteamOS**, Decky Loader installed,
  Developer Mode + CEF Remote Debugging on, IP <DEVICE_IP> (local network).
- Dev machine: Mac, Node + pnpm (via npx). Inspection via CEF debugger at
  `http://<DEVICE_IP>:8081` (Chrome DevTools Protocol).

## Findings that drive the design (2026-12-20)
- Steam UI uses ES modules (no `webpackChunksteamui`). Decky exposes them in
  `window.DFLModules.moduleScopes` (Map: module file -> exports).
- **Layout registry**: array of 34 `{ name, layout, locToken, rgLayout, rgKeycodes? }`.
  Find with `Array.isArray(v) && v[0]?.name === 'qwerty' && v[0]?.locToken`.
  Menu shows entries where `hasIBus || !needsIBus(layout)` (Thai needs no IBus).
- **Row format**: `rgLayout = e => [row, row, row, row, bottomRow(e)]`; keys are
  `'ж'`, `['1','!']` (normal, shift) or `{ key, label, type, extended_keys }`.
- **Settings**: `GetKeyboardLayoutSettings()` -> `{ currentLayout, selectedLayouts[] }`;
  `SetKeyboardLayout(n)`, `SetValidKeyboardLayouts([...])` save via `StoreObject`.
- **Typing**: each key calls `SteamClient.Input.ControllerKeyboardSendText(text)`.
  **Tested**: sending "ก", " ", "ก","ั","้","น" one by one into Steam search showed
  "ก กั้น" correctly (combining marks compose). With the installed plugin, Thai also works in
  Google Chrome, outside the Steam UI (2026-12-27). Games: not tested (D20).
- **In-memory test (2026-12-27)**: Thai showed in the menu, could be turned on and switched to,
  and typed "ที่นี่ กั้น" correctly on the real on-screen keyboard. The setting survived a restart.

## Status
- Done: inspection, layout JSON, in-memory test on the device, restart test.
- Done on `dev`: `src/steamKeyboard.ts` (adds and removes the layout) and the Quick Access
  panel (status, Reset). Builds; logic passed a dry run on a copy of the real layout list.
- Done on the device with the installed plugin (0.0.1): menu entry, typing in Steam search, the
  store web page and Google Chrome, dotted-circle key caps, Steam restart, and a SteamOS update
  (3.9.8 -> 3.9.10; the Steam client build did not change).
- Typing in Steam chat (0.0.2): passed.
- Not tested: a Steam client update with the plugin installed, games.
- Reset button and uninstalling (0.0.2): passed, checked by the user on the device. Steam's stored
  settings were not read through the debugger while the plugin was uninstalled.
- Merged into `dev` (0.0.2): the Thai Shift rules (D21). Installed over 0.0.1 and
  passed on the device; applied again after a Steam restart.

## Next steps
1. Check the plugin again when the Steam client version changes.

## Open questions
- Do game text fields accept Thai? Not required (D20).
- Can port 8081 (Steam's CEF Remote Debugging) be closed to the network while Decky keeps working?
  Turning the setting off in Steam made Decky disappear on the test device. The READMEs warn about it.
- Do long-press extras (`extended_keys`) help for rare Thai characters?

## Verification (definition of done)
- Thai shows in the menu, can be turned on, survives a Steam restart and a reboot.
- "ที่นี่" and "กั้น" type correctly in Steam search, chat, the web browser and one app
  outside Steam (D20).
- Turning it off or uninstalling the plugin leaves Steam unchanged.
