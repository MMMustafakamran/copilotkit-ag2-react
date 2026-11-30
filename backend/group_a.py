# CHANGED: group A page agents on port 8172 (prebuilt components, look and feel, chat, threads,
# frontend tools, programmatic control). See harness_serve.py.
from fastapi import FastAPI

from harness_serve import serve

app = FastAPI()

# ADDED: these pages show only frontend code and give no AG2 agent; stand-in: the quickstart's own
# agent (run_ag_ui.py, "Connect your own AG2 agent"), one path per agent name the page uses.
for _name in [
    "agentic_chat", "prebuilt-sidebar", "prebuilt-popup", "chat-customization-css", "chat-slots",
    "headless-simple", "headless-complete", "multimodal-demo", "voice", "voice/", "threads", "programmatic_control",
]:
    serve(app, "group_a", f"/{_name}", "run_ag_ui", "stream")

# Frontend Tools page: its own src/agents/chart_agent.py.
serve(app, "group_a", "/frontend_tools", "src.agents.chart_agent", "chart_stream")
