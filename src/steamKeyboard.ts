// Adds the Thai layout to the list that Steam's on-screen keyboard and its
// "Select Active Keyboard Layouts" menu both read.
//
// Steam's minified names change with every build, so everything here is found
// by shape, never by name. Steam's own keys (Shift, Enter, bottom row...) are
// read from its QWERTY layout at runtime; none of Valve's code is copied.
import kedmanee from "./layouts/thai-kedmanee.json";

/** A key with its own label. The other fields belong to Steam. */
interface KeySpec {
  key: string;
  label?: unknown;
}
/** A character key is a string or an array of [normal, shift]; special keys are plain objects. */
type Key = string | KeySpec | Array<string | KeySpec> | null | undefined;
type Row = Key[];

interface LayoutEntry {
  name: string;
  layout: number;
  locToken: string;
  rgLayout: (options: unknown) => Row[];
}

interface KeyboardSettings {
  GetKeyboardLayoutSettings(): { currentLayout: number; selectedLayouts: number[] };
  SetKeyboardLayout(layout: number): void;
  SetValidKeyboardLayouts(layouts: number[]): void;
}

/** Steam stores this number in its settings: changing it makes users enable Thai again. */
export const THAI_LAYOUT_ID = 1000;
const QWERTY_LAYOUT_ID = 0;

const THAI_ROWS = kedmanee.rows;

/** Thai vowels and tone marks that sit above or below a consonant. */
const COMBINING_MARK = /^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]$/;
const DOTTED_CIRCLE = "\u25CC";

/** Searches the variables of every Steam UI module that Decky has mapped. */
export function findInSteam<T>(matches: (value: any) => boolean): T | undefined {
  // Not part of @decky/ui's typed API: its find helpers only see exports, and
  // the layout list is not exported.
  const scopes: Map<string, Record<string, unknown>> | undefined = (window as any).DFLModules
    ?.moduleScopes;
  if (!scopes) return undefined;

  for (const scope of scopes.values()) {
    for (const name of Object.keys(scope)) {
      try {
        const value = scope[name];
        if (matches(value)) return value as T;
      } catch {
        // Some variables throw when read; they are not what we look for.
      }
    }
  }
  return undefined;
}

const findLayouts = () =>
  findInSteam<LayoutEntry[]>(
    (v) =>
      Array.isArray(v) &&
      v[0]?.name === "qwerty" &&
      typeof v[0].locToken === "string" &&
      typeof v[0].rgLayout === "function",
  );

const findSettings = () =>
  findInSteam<KeyboardSettings>(
    (v) =>
      typeof v?.GetKeyboardLayoutSettings === "function" &&
      typeof v.SetKeyboardLayout === "function" &&
      typeof v.SetValidKeyboardLayouts === "function",
  );

const isCharacterKey = (key: Key) => typeof key === "string" || Array.isArray(key);

/** Shows a lone vowel or tone mark on a dotted circle. The typed text stays the bare mark. */
function toKey(char: string): string | KeySpec {
  return COMBINING_MARK.test(char) ? { key: char, label: DOTTED_CIRCLE + char } : char;
}

/** Puts the Thai characters into QWERTY's grid and keeps Steam's special keys. */
function toThaiRows(qwertyRows: Row[]): Row[] {
  return qwertyRows.map((row, rowIndex) => {
    const thaiRow = THAI_ROWS[rowIndex];
    if (!thaiRow) return row; // the bottom row
    let next = 0;
    return row.map((key) => {
      if (!isCharacterKey(key)) return key;
      const [, normal, shift] = thaiRow[next++];
      return [toKey(normal), toKey(shift)];
    });
  });
}

/** True when Steam's grid still has one place for each Thai key. */
function gridMatches(qwertyRows: Row[]): boolean {
  return THAI_ROWS.every(
    (thaiRow, i) => qwertyRows[i]?.filter(isCharacterKey).length === thaiRow.length,
  );
}

export type AddResult = "added" | "layouts-not-found" | "grid-changed";

/** Adds Thai to Steam's layout list. Changes nothing if Steam does not look as expected. */
export function addThaiLayout(): AddResult {
  const layouts = findLayouts();
  if (!layouts) return "layouts-not-found";

  const qwerty = layouts[0];
  if (!gridMatches(qwerty.rgLayout({}))) return "grid-changed";

  removeThaiLayout(); // a previous load may have left its entry
  layouts.push({
    name: "thai_kedmanee",
    layout: THAI_LAYOUT_ID,
    locToken: kedmanee.name, // Steam shows text that is not a token as it is
    rgLayout: (options) => toThaiRows(qwerty.rgLayout(options)),
  });
  return "added";
}

/**
 * Removes Thai from the list but keeps the user's choice in Steam's settings,
 * so Thai is still on after a plugin update. Without the entry Steam uses QWERTY.
 */
export function removeThaiLayout(): void {
  const layouts = findLayouts();
  const index = layouts?.findIndex((entry) => entry.layout === THAI_LAYOUT_ID) ?? -1;
  if (index >= 0) layouts!.splice(index, 1);
}

/** Whether Thai is on in "Select Active Keyboard Layouts"; undefined if unknown. */
export function isThaiEnabled(): boolean | undefined {
  return findSettings()?.GetKeyboardLayoutSettings().selectedLayouts.includes(THAI_LAYOUT_ID);
}

/** Clears our layout number from Steam's settings, for use before uninstalling. */
export function clearThaiFromSettings(): void {
  const settings = findSettings();
  if (!settings) return;

  const { currentLayout, selectedLayouts } = settings.GetKeyboardLayoutSettings();
  const others = selectedLayouts.filter((layout) => layout !== THAI_LAYOUT_ID);
  if (others.length === 0) others.push(QWERTY_LAYOUT_ID); // an empty list means "all layouts"
  if (currentLayout === THAI_LAYOUT_ID) settings.SetKeyboardLayout(others[0]);
  settings.SetValidKeyboardLayouts(others);
}
