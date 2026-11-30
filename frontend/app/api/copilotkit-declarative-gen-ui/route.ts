// ADDED: the Dynamic Schema A2UI page's provider calls "/api/copilotkit-declarative-gen-ui" but shows
// no runtime for the default path it teaches ("The catalog auto-enables A2UI and injects the
// `generate_a2ui` tool, so the runtime needs no `a2ui` block"). The Code tab's own route sets
// `injectA2UITool: false` for an AG2 agent that imports modules no page shows (`_shared.a2ui_sales`,
// `tools`), so this is the default-path runtime: one HttpAgent, no `a2ui` block.
import type { NextRequest } from "next/server";
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
  agents: {
    "declarative-gen-ui": new HttpAgent({ url: "http://localhost:8173/declarative-gen-ui/chat" }), // CHANGED: group B backend
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-gen-ui",
  mode: "single-route",
});

export const POST = (req: NextRequest) => handler(req);
