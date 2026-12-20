# Decisions log: steam-thai-keyboard

Self-contained summary of what was decided and why, so the project can be discussed
in another chat without re-reading the code. Last updated: 2026-12-20.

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
| D7 | Thai layout number: a **high unused value (e.g. 1000)**. | Valve uses 0-34; a high number avoids future clashes. | Reusing free slots 21 or 23. |
| D8 | **Persistence fallback**: if Steam drops unknown layout numbers, the plugin stores its own enabled flag and re-injects at startup. | Settings are saved as a JS object (`StoreObject`); survival of unknown numbers is untested. | — |
| D9 | **Fallback UX**: toggle in the plugin's Quick Access panel if the menu cannot be patched. | Keeps the project useful if D2 fails. | — |
| D10 | **Fallback project**: feature request to Valve if typed keys cannot reach inputs. | Last resort. | — |
| D11 | Scaffold from `SteamDeckHomebrew/decky-plugin-template`; drop `backend/`, `flake.nix`, `flake.lock`, `.envrc`. | Official template; unused parts removed. | Writing build setup from scratch. |
| D12 | License **BSD-3-Clause** (template license kept, our copyright line added). Author: "steam-thai-keyboard contributors". | Plugin store requires the template license; no personal name in metadata. | — |
| D13 | `tsconfig.json`: `resolveJsonModule` + `skipLibCheck`. | Import the layout JSON; avoid errors from library type files. | — |
| D14 | Use `npx pnpm@9` on the Mac; no global installs. | pnpm was not installed. | — |
| D15 | Safety: the user installs Decky, enters tokens/passwords, and approves live tests on the device. Claude does not. | Security rules; device is the user's. | — |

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
  "ก กั้น" correctly (combining marks compose). Games: not tested.

## Status
- Done: inspection, layout JSON (validated: 94 chars, no duplicates), plugin scaffold
  with placeholder Quick Access panel, pushed to GitHub (commit `bb1d0eb`).
  Thai code walkthrough PDF at `docs/code-walkthrough-th.pdf` (not committed).
- Not done: injecting the menu entry, registering the layout, persistence, cleanup on
  unload, installing the plugin on the device, testing in games.

## Next steps
1. In-memory test via the debugger: push a Thai entry into the layout registry and see
   whether it appears in the menu (lost on Steam restart; needs user's OK).
2. Check whether an unknown layout number in `selectedLayouts` survives a restart.
3. Implement in `src/index.tsx`: find registry by shape, build Thai rows from the JSON
   plus Steam's own special keys, inject on load, remove in `onDismount`.
4. Build, install on device, run the verification list.

## Open questions
- Will the menu show a label without a valid `locToken`? (May need a plain label.)
- Does Thai text reach game input fields?
- Do long-press extras (`extended_keys`) help for rare Thai characters?

## Verification (definition of done)
- Thai shows in the menu, can be turned on, survives a Steam restart and a reboot.
- "ที่นี่" and "กั้น" type correctly in Steam search, chat, the web browser and one game.
- Turning it off or uninstalling the plugin leaves Steam unchanged.
