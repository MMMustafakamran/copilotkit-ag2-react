// CHANGED: agent names the guide pages use but no doc step registers.
// Group B (generative UI), backend/group_b.py on 8173.
import { HttpAgent } from "@ag-ui/client";
export const harnessAgents: Record<string, HttpAgent> = {
  "gen-ui-tool-based": new HttpAgent({ url: "http://localhost:8173/tool-based" }), // generative-ui/tool-based
  "tool-rendering": new HttpAgent({ url: "http://localhost:8173/tool-rendering" }), // generative-ui/tool-rendering (per-tool)
  "tool-rendering-default-catchall": new HttpAgent({ url: "http://localhost:8173/tool-rendering" }), // same page, default catch-all
  "tool-rendering-custom-catchall": new HttpAgent({ url: "http://localhost:8173/tool-rendering" }), // same page, custom catch-all
};
