#!/usr/bin/env bash
# CHANGED: starts the AG2-React harness on its ports (never 3000/8000).
#   8171 quickstart agent (backend/run_ag_ui.py, "Connect your own AG2 agent"; doc port 8000)
#   8172-8174 page agents (see the PAGE AGENTS block below)
#   3170 Next.js frontend; Copilot Runtime at /api/copilotkit (AGENT_URL in frontend/.env.local)
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env uvicorn run_ag_ui:app --host 0.0.0.0 --port 8171 > ../logs/backend-8171.log 2>&1) &
# ── PAGE AGENTS: one line per page backend (ports 8172-8174)
(cd backend && uv run --env-file .env uvicorn group_a:app --host 0.0.0.0 --port 8172 > ../logs/backend-8172.log 2>&1) &  # chat, look and feel, threads, frontend tools
(cd backend && uv run --env-file .env uvicorn group_b:app --host 0.0.0.0 --port 8173 > ../logs/backend-8173.log 2>&1) &  # generative UI
(cd backend && uv run --env-file .env uvicorn group_c:app --host 0.0.0.0 --port 8174 > ../logs/backend-8174.log 2>&1) &  # shared state, HITL, sub-agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3170.log 2>&1) &
wait
