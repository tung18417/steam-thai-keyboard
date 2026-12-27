import { useState } from "react";
import { ButtonItem, Field, PanelSection, PanelSectionRow, staticClasses } from "@decky/ui";
import { definePlugin } from "@decky/api";
import { FaKeyboard } from "react-icons/fa";

import {
  addThaiLayout,
  AddResult,
  clearThaiFromSettings,
  isThaiEnabled,
  removeThaiLayout,
} from "./steamKeyboard";
import { patchThaiShift } from "./thaiShift";

const PROBLEMS: Record<Exclude<AddResult, "added">, string> = {
  "layouts-not-found": "Steam's keyboard layouts were not found. A Steam update may have moved them.",
  "grid-changed": "Steam's keyboard grid has changed, so the Thai keys no longer fit.",
};

function Content({ result }: { result: AddResult }) {
  const [enabled, setEnabled] = useState(isThaiEnabled);

  if (result !== "added") {
    return (
      <PanelSection title="Not working">
        <PanelSectionRow>
          <div>{PROBLEMS[result]} Nothing in Steam was changed.</div>
        </PanelSectionRow>
      </PanelSection>
    );
  }

  return (
    <PanelSection>
      <PanelSectionRow>
        <Field
          label="Thai (Kedmanee)"
          description="Turn it on or off in Settings > Keyboard > Select Active Keyboard Layouts."
        >
          {enabled ? "On" : "Off"}
        </Field>
      </PanelSectionRow>
      <PanelSectionRow>
        <ButtonItem
          layout="below"
          disabled={!enabled}
          description="Use this before you uninstall the plugin. It turns Thai off in Steam's settings."
          onClick={() => {
            clearThaiFromSettings();
            setEnabled(isThaiEnabled());
          }}
        >
          Reset
        </ButtonItem>
      </PanelSectionRow>
    </PanelSection>
  );
}

export default definePlugin(() => {
  const result = addThaiLayout();
  // Optional: without it Thai still works, with Steam's own Shift.
  const unpatchShift = result === "added" ? patchThaiShift() : undefined;
  console.log(`[thai-keyboard] loaded: ${result}, Thai Shift: ${unpatchShift ? "on" : "off"}`);

  return {
    name: "Thai Keyboard",
    titleView: <div className={staticClasses.Title}>Thai Keyboard</div>,
    content: <Content result={result} />,
    icon: <FaKeyboard />,
    onDismount() {
      unpatchShift?.();
      removeThaiLayout();
      console.log("[thai-keyboard] unloaded");
    },
  };
});
