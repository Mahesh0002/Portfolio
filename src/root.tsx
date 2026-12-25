import LeftPanel from "./left-panel";
import RightPanel from "./right-panel";

import "./styles/globals.css";
import "./styles/tokens.css";
import "./styles/typography.css";

export default function Root() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-canvas text-primary">
      <LeftPanel />
      <RightPanel />
    </div>
  );
}
