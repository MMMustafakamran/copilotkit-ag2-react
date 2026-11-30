// CHANGED: agent names the guide pages use but no doc step registers. Group C (8174, backend/group_c.py):
// each page's agent.py is mounted at /<page> and answers on its own `/chat` route.
import { HttpAgent } from "@ag-ui/client";
export const harnessAgents: Record<string, HttpAgent> = {
  "shared-state-read-write": new HttpAgent({ url: "http://localhost:8174/shared-state/chat" }), // shared-state
  "readonly-state-agent-context": new HttpAgent({ url: "http://localhost:8174/agent-readonly/chat" }), // shared-state/agent-readonly
  "hitl-in-chat": new HttpAgent({ url: "http://localhost:8174/hitl/chat" }), // human-in-the-loop (useHumanInTheLoop)
  "hitl-interrupt": new HttpAgent({ url: "http://localhost:8174/hitl-interrupt/chat" }), // human-in-the-loop (interrupts)
  my_agent: new HttpAgent({ url: "http://localhost:8174/subagents/chat" }), // multi-agent/subagents (agent.py + SubagentPanel)
  subagents: new HttpAgent({ url: "http://localhost:8174/subagents-demo/" }), // multi-agent/subagents (Code-tab demo)
};
