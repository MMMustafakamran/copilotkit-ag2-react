/**
 * Group C pages (shared state, HITL, WebMCP, sub-agents) of docs.copilotkit.ai/ag2.
 * Page agents: backend/group_c.py on 8174, registered in frontend/harness/agents-c.ts.
 */
export const PAGES_C = [
  {
    id: 'shared-state', name: 'Shared State - read and write', videoName: 'SharedState',
    docPath: 'shared-state', route: 'shared-state-read-write',
    ideFile: 'backend/pages/shared_state/agent.py', startLine: 1, endLine: 42,
    extraTabs: [{ filePath: 'frontend/app/shared-state-read-write/page.tsx', startLine: 40, endLine: 70 }],
    prompt: 'Remember that I love hiking. Also, what is my name?',
    waitAfterPromptMs: 20000,
  },
  {
    id: 'rendering-in-app', name: 'Shared State - Render agent state in your app', videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: 'shared-state/rendering-in-app',
    ideFile: 'frontend/components/Canvas.tsx', startLine: 20, endLine: 54,
    extraTabs: [{ filePath: 'frontend/app/shared-state/rendering-in-app/page.tsx', startLine: 1, endLine: 17 }],
    prompt: 'Hi! What can you see?',
  },
  {
    id: 'agent-readonly', name: 'Shared State - Agent Read-Only Context', videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: 'readonly-state-agent-context',
    ideFile: 'backend/pages/agent_readonly/agent.py', startLine: 1, endLine: 52,
    extraTabs: [{ filePath: 'frontend/app/readonly-state-agent-context/page.tsx', startLine: 1, endLine: 74 }],
    prompt: 'Who are my colleagues?',
  },
  {
    id: 'human-in-the-loop', name: 'Human in the Loop - useHumanInTheLoop', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: 'hitl-in-chat',
    ideFile: 'frontend/app/hitl-in-chat/page.tsx', startLine: 51, endLine: 77,
    extraTabs: [{ filePath: 'backend/pages/hitl/agent.py', startLine: 1, endLine: 42 }],
    prompt: 'Please book an intro call with the sales team to discuss pricing.',
  },
  {
    id: 'human-in-the-loop-interrupt', name: 'Human in the Loop - interrupts (ApprovalRequired)', videoName: 'HumanInTheLoopInterrupt',
    docPath: 'human-in-the-loop', route: 'hitl-interrupt',
    ideFile: 'backend/pages/hitl_interrupt/tools.py', startLine: 1, endLine: 23,
    extraTabs: [
      { filePath: 'backend/pages/hitl_interrupt/agent.py', startLine: 1, endLine: 30 },
      { filePath: 'frontend/app/hitl-interrupt/interrupt-page.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Save Lisbon to my favorites',
  },
  {
    id: 'governed-actions', name: 'Human in the Loop - Governed Actions', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: 'human-in-the-loop/governed-actions',
    ideFile: 'frontend/app/human-in-the-loop/governed-actions/governed.tsx', startLine: 20, endLine: 60,
    prompt: 'Send an email to bob@example.com saying the invoice is paid. Ask for approval first with approve_governed_action (verdict require_approval).',
  },
  {
    id: 'webmcp', name: 'Browser Agents - WebMCP', videoName: 'WebMcp',
    docPath: 'webmcp', route: 'webmcp',
    ideFile: 'frontend/app/webmcp/OrderSearch.tsx', startLine: 1, endLine: 35,
    prompt: 'Which of my orders are shipped?',
  },
  {
    id: 'subagents', name: 'Multi-Agent - Sub-Agents (agent.py + SubagentPanel)', videoName: 'Subagents',
    docPath: 'multi-agent/subagents', route: 'subagents-panel',
    ideFile: 'backend/pages/subagents/agent.py', startLine: 1, endLine: 55,
    extraTabs: [{ filePath: 'frontend/app/subagents-panel/components/agent-panel.tsx', startLine: 1, endLine: 43 }],
    prompt: 'Research how long CopilotKit has supported threads, then write one short paragraph about it.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'subagents-demo', name: 'Multi-Agent - Sub-Agents (demo)', videoName: 'SubagentsDemo',
    docPath: 'multi-agent/subagents', route: 'subagents',
    ideFile: 'backend/src/agents/subagents.py', startLine: 1, endLine: 236,
    prompt: 'Write a short blog post about why cats are great.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
