// Changes how Shift and Caps behave while the Thai layout is in use.
//
// Steam's own Shift goes off -> one key -> locked -> off, and its Caps only
// upper-cases, which does nothing for Thai. For Thai only:
//   Shift: off <-> one key (a second press turns it off)
//   Caps:  locks and unlocks the upper characters
// Every other layout is passed on to Steam's own code.
import { findInSteam, THAI_LAYOUT_ID } from "./steamKeyboard";

// Steam's key states. HELD is a flag that is added while a finger is on the key.
const OFF = 0;
const ONE_KEY = 1;
const LOCKED = 2;
const HELD = 4;

type ToggleStates = Record<string, number> & { Shift: number; CapsLock: number };

interface KeyboardState {
  standardLayout?: { layout: number };
  toggleStates: ToggleStates;
}

/** The two methods of Steam's keyboard component that change Shift and Caps. */
interface Keyboard {
  state: KeyboardState;
  setState(update: (state: KeyboardState) => KeyboardState): void;
  /** Handles a key chosen with the controller or the mouse. */
  TypeKeyInternal(key: { strKey?: string }): unknown;
  /** Handles touch: works out the new states from the keys that are now touched. */
  ToggleStatesUpdate(
    states: ToggleStates,
    touched: Record<string, unknown> | null,
    typedWhileHeld: boolean,
  ): ToggleStates;
}

const withoutHeld = (state: number) => state & ~HELD;
const pressShift = (shift: number) => (withoutHeld(shift) === OFF ? ONE_KEY : OFF);
const pressCaps = (shift: number) => (withoutHeld(shift) === LOCKED ? OFF : LOCKED);

const isThai = (keyboard: Keyboard) => keyboard.state?.standardLayout?.layout === THAI_LAYOUT_ID;

const findKeyboard = () =>
  findInSteam<{ prototype: Keyboard }>(
    (v) =>
      typeof v === "function" &&
      typeof v.prototype?.TypeKeyInternal === "function" &&
      typeof v.prototype.ToggleStatesUpdate === "function",
  )?.prototype;

/**
 * Applies the Thai Shift and Caps rules. Returns a function that gives Steam its
 * own methods back, or undefined if the keyboard was not found (nothing is changed).
 */
export function patchThaiShift(): (() => void) | undefined {
  const keyboard = findKeyboard();
  if (!keyboard) return undefined;

  const steamTypeKey = keyboard.TypeKeyInternal;
  const steamToggleStates = keyboard.ToggleStatesUpdate;

  const typeKey: Keyboard["TypeKeyInternal"] = function (this: Keyboard, key) {
    const press = { Shift: pressShift, CapsLock: pressCaps }[key?.strKey ?? ""];
    if (!press || !isThai(this)) return steamTypeKey.call(this, key);

    this.setState((state) => ({
      ...state,
      toggleStates: {
        ...state.toggleStates,
        CapsLock: OFF,
        Shift: press(state.toggleStates.Shift),
      },
    }));
    return undefined;
  };

  const toggleStates: Keyboard["ToggleStatesUpdate"] = function (
    this: Keyboard,
    states,
    touched,
    typedWhileHeld,
  ) {
    const result = steamToggleStates.call(this, states, touched, typedWhileHeld);
    // A key held while typing is a momentary Shift; Steam already turns it off.
    if (!isThai(this) || typedWhileHeld) return result;

    const released = (key: string) => (states[key] & HELD) !== 0 && !touched?.[key];
    if (released("Shift")) result.Shift = pressShift(states.Shift);
    if (released("CapsLock")) {
      result.CapsLock = OFF; // Shift's lock is used instead
      result.Shift = pressCaps(states.Shift);
    }
    return result;
  };

  keyboard.TypeKeyInternal = typeKey;
  keyboard.ToggleStatesUpdate = toggleStates;

  return () => {
    // Leave the methods alone if something else has wrapped them since.
    if (keyboard.TypeKeyInternal === typeKey) keyboard.TypeKeyInternal = steamTypeKey;
    if (keyboard.ToggleStatesUpdate === toggleStates) keyboard.ToggleStatesUpdate = steamToggleStates;
  };
}
