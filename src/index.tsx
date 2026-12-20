import { PanelSection, PanelSectionRow, staticClasses } from "@decky/ui";
import { definePlugin } from "@decky/api";
import { FaKeyboard } from "react-icons/fa";

import kedmanee from "./layouts/thai-kedmanee.json";

// Placeholder panel. The layout injection into Steam's keyboard
// (see CLAUDE.md > Findings) is not implemented yet.
function Content() {
  return (
    <PanelSection title="Thai Keyboard">
      <PanelSectionRow>
        <div>Layout: {kedmanee.name}</div>
      </PanelSectionRow>
      <PanelSectionRow>
        <div>Status: not active yet (scaffold only)</div>
      </PanelSectionRow>
    </PanelSection>
  );
}

export default definePlugin(() => {
  console.log("[thai-keyboard] loaded");

  return {
    name: "Thai Keyboard",
    titleView: <div className={staticClasses.Title}>Thai Keyboard</div>,
    content: <Content />,
    icon: <FaKeyboard />,
    onDismount() {
      console.log("[thai-keyboard] unloaded");
    },
  };
});
