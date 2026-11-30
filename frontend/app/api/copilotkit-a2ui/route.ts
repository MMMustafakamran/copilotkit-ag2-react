// Doc: generative-ui/a2ui, "Serve A2UI from an AG2 agent", app/api/copilotkit/route.ts, verbatim
// except the CHANGED lines (own path, so the quickstart runtime at /api/copilotkit stays as it is).
import { HttpAgent } from "@ag-ui/client";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: "http://localhost:8173/a2ui/" }), // CHANGED: server.py runs under group B on 8173 (doc: http://localhost:8000/)
  },
  a2ui: {},
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui", // CHANGED: doc "/api/copilotkit"
  mode: "single-route",
});

export { handler as POST };
