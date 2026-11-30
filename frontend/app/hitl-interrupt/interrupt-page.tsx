"use client"; // HARNESS: hooks need a client file
// Doc: human-in-the-loop, "Approve a tool call with interrupts" page.tsx, verbatim.
import { useInterrupt } from "@copilotkit/react-core/v2";

export function Page() {
  useInterrupt({
    render: ({ interrupt, resolve }) => (
      <div>
        <p>{interrupt?.message ?? "The assistant needs your confirmation."}</p>
        <button onClick={() => resolve(true)}>Approve</button>
        <button onClick={() => resolve(false)}>Reject</button>
      </div>
    ),
  });

  // ...
}
