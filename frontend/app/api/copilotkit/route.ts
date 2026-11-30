// Doc: quickstart, "Connect your own AG2 agent": "Register the agent in your Copilot Runtime with
// `new HttpAgent({ url: "http://localhost:8000/chat" })`". The page shows no runtime file; the
// runtime around that line is the Next.js App Router handler (ADDED).
import { HttpAgent } from "@ag-ui/client";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import type { NextRequest } from "next/server";
// CHANGED: guide pages target other agent names; registered from these group files (no doc step does it).
import { harnessAgents as ga } from "../../../harness/agents-a";
import { harnessAgents as gb } from "../../../harness/agents-b";
import { harnessAgents as gc } from "../../../harness/agents-c";

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: the page names no agent id; registered as "quickstart" (the quickstart route asks for it).
    quickstart: new HttpAgent({
      url: process.env.AGENT_URL ?? "http://localhost:8000/chat", // CHANGED: AGENT_URL=http://localhost:8171/chat in .env.local (never 8000)
    }),
    // ADDED: "default" (the id every page without an agent prop uses): the stand-in agent on 8172.
    default: new HttpAgent({ url: "http://localhost:8172/default" }),
    ...ga, ...gb, ...gc, // CHANGED
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
  mode: "single-route",
});

export const POST = (req: NextRequest) => handler(req);
