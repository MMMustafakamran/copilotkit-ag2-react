"use client";
// ADDED: the Sub-agents page shows agent.py (the coordinator) and SubagentPanel (useAgent "my_agent"),
// but no page or chat to start a run. The panel is mounted next to a chat on the same agent.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { SubagentPanel } from "./components/agent-panel";

export default function SubagentsPanelDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="my_agent">
      <div style={{ display: "flex", height: "100vh" }}>
        <div style={{ width: 320, padding: 16, borderRight: "1px solid #ddd" }}>
          <SubagentPanel />
        </div>
        <div style={{ flex: 1 }}>
          <CopilotChat agentId="my_agent" />
        </div>
      </div>
    </CopilotKit>
  );
}
