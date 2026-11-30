"use client";
// ADDED: quickstart route; the page shows no UI for "Connect your own AG2 agent" (see layout.tsx).
import { CopilotSidebar } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <main>
      <CopilotSidebar />
    </main>
  );
}
