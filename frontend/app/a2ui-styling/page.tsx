"use client";
// ADDED: the Styling page themes A2UI surfaces but has no agent or page of its own; the surfaces come
// from the A2UI page's AG2 server (A2UIServer, basic catalog), the same chat as /a2ui-ag2.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui">
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
