"use client";
// ADDED: the A2UI page's AG2 section ("Serve A2UI from an AG2 agent") shows the server and the runtime
// route but no page; "A2UI surfaces from your AG2 agent now render in the chat" — a plain chat on it.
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
