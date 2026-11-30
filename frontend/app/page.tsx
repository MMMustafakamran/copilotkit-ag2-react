"use client";
// ADDED: quickstart route; the page shows no UI for "Connect your own AG2 agent" (see layout.tsx).
// Its own provider targets the quickstart agent (run_ag_ui.py), registered as "quickstart".
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="quickstart">
      <main>
        <CopilotSidebar />
      </main>
    </CopilotKit>
  );
}
