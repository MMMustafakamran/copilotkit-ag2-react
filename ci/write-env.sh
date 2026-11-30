#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
# The quickstart's "Connect your own AG2 agent" agent (run_ag_ui.py, /chat) on its harness port.
printf 'AGENT_URL=http://localhost:8171/chat\n' > frontend/.env.local
# MCP Apps: the snippet's own override; its default AG2 MCP server is never shown, so the page's
# example server is used.
printf 'MCP_SERVER_URL=https://mcp.excalidraw.com/mcp\n' >> frontend/.env.local
# Threads pages (Intelligence): optional; without it those pages show the doc's no-key behaviour.
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local; fi
# Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
