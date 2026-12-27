# Thai on-screen keyboard for Steam Gaming mode (Decky plugin)

## Rules
- Reply to the user in Thai; write code, comments and docs in English.
- Small steps; show a plan before editing files.
- Our own code only: never copy or redistribute Valve code.

## Goal
Add "Thai (Kedmanee)" as a normal entry in Steam's
Settings > Keyboard > "Select Active Keyboard Layouts" menu (next to English QWERTY,
Dvorak, Colemak, US International, Bulgarian...). Turning it on should add Thai to the
on-screen keyboard's layout switcher, like any built-in layout.
Non-commercial; distributed as a Decky Loader plugin.

## Why a plugin
The Steam client is closed source, so forking SteamOS does not help. Decky injects
React/TS into Steam's CEF UI (Python backend, JSON-RPC over WebSocket), so it can
patch UI components and data.

## Device
- Handheld with an Xbox button (ROG Ally-style) running Steam Gaming mode.
- OS: SteamOS (confirmed by user 2026-12-20). Decky Loader installed.
- Dev machine: Mac (Node + pnpm). Test on the handheld over SSH + Chromium CEF debugger.

## Key references (from web research, Dec 2026; re-check when used)
- Template: github.com/SteamDeckHomebrew/decky-plugin-template
- UI lib: @decky/ui (afterPatch, wrapReactType, wrapReactClass)
- Route patching guide: wiki.deckbrew.xyz/plugin-dev/route-patching
- CEF remote debugger: http://DEVICE_IP:8081 from a Chromium browser (trusted network only).
  Needs Developer Mode + "CEF Remote Debugging" enabled.
- Plugin store requires a license header + template license.

## Plan
0. Device setup (the user does this; Claude gives steps, never downloads or runs installers):
   confirm OS (SteamOS or Bazzite), install Decky Loader, enable Developer Mode +
   CEF Remote Debugging, note the device IP. Status: done.
1. Inspect (no code): in the CEF debugger find
   - where the layout list in that menu comes from (data array? IDs?),
   - where each layout's key definitions live (use Bulgarian as a non-Latin reference),
   - how the enabled set is saved (Steam setting with layout IDs?),
   - how a key press reaches the focused input (UI layer only, or via the Steam client).
   Report findings before writing code.
2. Layout spec: `src/layouts/thai-kedmanee.json` (draft done; fit it to the real key grid).
3. Scaffold the plugin from the template.
4. Patch: inject the menu entry and register the layout definition.
5. Persistence: if Steam drops unknown layout IDs, the plugin stores its own enabled
   flag and re-injects at startup.
6. Fallback UX: toggle in the plugin's Quick Access panel.
7. Fallback project: feature request to Valve if keys cannot reach the input.

## Risks
- The menu or the layout data may not be patchable.
- Typed Thai may not reach the input field (input may not be handled only in the UI).
- Steam updates may break the patch.
- Thai combining marks (e.g. ิ ี ่ ้ ั) must render on key caps and compose correctly.

## Verification
- Thai shows in the menu, can be turned on, and survives a Steam restart and a reboot.
- Type "ที่นี่" and "กั้น" in Steam search, chat, the web browser and one app outside Steam; check
  the characters. Typing in a game is not required (see D20 in `docs/DECISIONS.md`).
- Turning it off or uninstalling the plugin leaves Steam unchanged.

## Findings (inspection 2026-12-20, device <DEVICE_IP>, Decky installed)
Steam UI no longer exposes `webpackChunksteamui`; it loads ES modules. Decky maps them in
`window.DFLModules.moduleScopes` (Map: module file -> exported vars). Minified names below
change with every Steam build: find things by shape, never by name.

- **Layout registry**: an array of
  `{ name, layout, locToken, rgLayout, rgKeycodes? }` (34 entries), in the big
  `chunk~5ad53110ba.js`. It IS reachable at runtime through Decky's module scopes
  (found by `Array.isArray(v) && v[0]?.name === 'qwerty' && v[0]?.locToken`).
  - `layout` is a numeric enum: 0-34 used (21 is unused; it sits between Swedish and Turkish and
    Steam already has a `#KeyboardLayout_Thai` string, so Valve may have reserved it). We use
    1000 for Thai to avoid clashing with future Valve layouts.
  - `locToken` like `#KeyboardLayout_Bulgarian`; text that is not a token is
    shown as it is, so Thai uses the plain label "Thai (Kedmanee)".
  - The menu lists the array filtered by `entry => hasIBus || !needsIBus(entry.layout)`
    (CJK layouts need IBus; Thai does not).
- **Layout format**: `rgLayout` is `e => [row, row, row, row, bottomRow(e)]`. A row holds
  special-key constants (Backspace, Tab, Caps, Enter, Shift) plus keys written as
  - `'ж'` (single char),
  - `['1', '!']` (normal, shift),
  - `{ key, label, type, extended_keys }` (custom label / long-press extras).
  Our `src/layouts/thai-kedmanee.json` maps onto this almost 1:1. Reuse Steam's own
  special-key constants and bottom row by reading them from an existing entry at runtime
  (e.g. copy the Bulgarian rows' first/last items), so we do not copy Valve code.
- **Settings**: `GetKeyboardLayoutSettings()` returns `{ currentLayout, selectedLayouts[] }`.
  `SetKeyboardLayout(n)` and `SetValidKeyboardLayouts([...])` save them as a JS object in
  Steam's machine storage (`StoreObject`), not as a C++ enum check that we saw.
  User settings are saved automatically (MobX autorun on `Save`).
  - TESTED 2026-12-27: layout 1000 survives a Steam restart, both as enabled and as current.
    While the entry is missing from the list, Steam falls back to QWERTY.
- **Typing**: each key press calls `SteamClient.Input.ControllerKeyboardSendText(text)`
  (Backspace/Enter/arrows are mapped to control chars first). Text is a plain string, so
  Thai characters should pass through.
  - TESTED 2026-12-20: sending "ก", " ", then "ก","ั","้","น" one call each into the Steam
    search field showed "ก กั้น" correctly (marks composed). Steam UI: works.
  - TESTED 2026-12-27 with the installed plugin: typing Thai works in Google Chrome, which runs
    outside the Steam UI. Games: not tested.
- **On-screen QWERTY grid (seen on device)**: row 1 = 13 keys + Backspace; row 2 = Tab +
  13 keys (q..\); row 3 = Caps + 11 keys + Enter/Search; row 4 = Shift + 10 keys + Shift;
  bottom = emoji, space, arrows, Paste, layout switch. Same key counts as
  `src/layouts/thai-kedmanee.json` (13/13/11/10), so Kedmanee fits without moving keys.
- Layout switcher cycles through `selectedLayouts` (or all, if empty) via `SetKeyboardLayout`.
- **In-memory test 2026-12-27 (via the debugger)**: pushing our entry into the registry showed
  "Thai (Kedmanee)" in the menu; it could be turned on, reached with the layout key, and typed
  "ที่นี่ กั้น" correctly in Steam search.
- Decky's `findModuleExport` does not find the registry (it is not exported); search
  `DFLModules.moduleScopes` instead. This still worked after a Steam update changed the file hash.
- **Key caps**: `{ key, label }` works inside a `[normal, shift]` pair, so lone vowels and tone
  marks get a dotted circle on the cap while the typed text stays the bare mark.
- **Shift is Steam's own cycle, in every layout**: off -> one-shot -> locked -> off. Holding L2 is
  a momentary Shift. Caps only upper-cases, so it does nothing for Thai.
  `src/thaiShift.ts` changes this for Thai only: Shift is off <-> one-shot, Caps locks the upper
  characters (it uses Shift's lock, so the Shift key lights up).
  - State is `toggleStates` on the keyboard component: 0 off, 1 one-shot, 2 locked, +4 while touched.
    `TypeKeyInternal` changes it for controller and mouse, `ToggleStatesUpdate` for touch. Both are
    plain prototype methods, so they can be wrapped.
  - The left-stick-click shortcut for Caps is in `OnGamepadButtonUp`, which is bound per instance.
    It is not wrapped, so that shortcut still does nothing for Thai.
  - TESTED 2026-12-27 in memory on the device: Thai Shift and Caps by touch and controller, L2,
    and unchanged English Shift and Caps all passed.

- **Security: CEF debugger port (seen on the test device, 2026-12-27)**: Steam's CEF Remote Debugging
  exposes port 8081 to the local network without a password.
  - Turning it off in Steam also made Decky disappear; turning it on again brought back Decky, the
    plugin and the Thai setting.
  - Decky's own "Allow Remote CEF Debugging" switch was off, but port 8081 still answered from
    another computer. Decky itself uses port 8080, which did not answer from the network.
  - The plugin neither opens a port nor needs 8081.

## Status (2026-12-27)
- Work happens on `dev`; `main` holds what is released. 0.0.2 is the first release version.
- Distributed through GitHub Releases, not the Decky store (see D22 in `docs/DECISIONS.md`).
- Plugin code written (`src/steamKeyboard.ts`, `src/index.tsx`); it builds, and its logic passed a
  dry run on a copy of the device's real layout list.
- Installed on the device through Decky (0.0.1). Passed: menu entry, typing in Steam search, the
  store web page and Google Chrome, dotted-circle key caps, Steam restart.
- SteamOS update 3.9.8 -> 3.9.10: passed. Plugin, layout entry and setting were all kept. The Steam
  client build stayed the same (1797911173), so a client update with the plugin installed is
  still untested.
- Reset button and uninstalling (0.0.2): passed, checked by the user on the device. Steam's stored
  settings were not read through the debugger while the plugin was uninstalled.
- Typing in Steam chat (0.0.2): passed.
- Not tested: Steam client update, games.
- Shift change (version 0.0.2, merged into `dev`): installed over 0.0.1 and passed on the device; it is
  applied again after a Steam restart, and the Thai setting was kept.
