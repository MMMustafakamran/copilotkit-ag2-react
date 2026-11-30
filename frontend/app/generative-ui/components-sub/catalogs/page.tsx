"use client";
// HARNESS page. Provider line is the doc's ("Then give it to the provider"), plus a CopilotChat.
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { shopUI } from "./catalog";

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: shopUI }}>
      <div style={{ height: "100vh" }}><CopilotChat /></div>
    </CopilotKitProvider>
  );
}
