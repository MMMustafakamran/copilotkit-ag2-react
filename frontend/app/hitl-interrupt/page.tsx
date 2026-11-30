"use client";
// ADDED: the HITL page's interrupt step shows `Page()` with `useInterrupt` and `// ...` for the rest, but
// no provider, chat or agent registration. The doc's Page is mounted next to a chat on the agent that
// owns tools.py's save_favorite_city (backend/pages/hitl_interrupt, registered as "hitl-interrupt").
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { Page } from "./interrupt-page";

export default function HitlInterruptDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="hitl-interrupt">
      <Page />
      <div style={{ height: "100vh" }}>
        <CopilotChat agentId="hitl-interrupt" />
      </div>
    </CopilotKit>
  );
}
