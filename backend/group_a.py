# CHANGED: group A page agents on port 8172 (prebuilt components, look and feel, chat, threads,
# frontend tools, programmatic control). See harness_serve.py.
from fastapi import FastAPI

from harness_serve import serve

app = FastAPI()

# ADDED: these pages show only frontend code and give no AG2 agent; stand-in: stand_in.py, one path
# per agent name the page uses. "default" is the agent every page without an agent prop talks to.
for _name in [
    "default", "agentic_chat", "prebuilt-sidebar", "prebuilt-popup", "chat-customization-css", "chat-slots",
    "headless-simple", "headless-complete", "multimodal-demo", "voice", "voice/", "threads", "programmatic_control",
]:
    serve(app, "group_a", f"/{_name}", "stand_in", "stream")

# Frontend Tools page: its own src/agents/chart_agent.py.
serve(app, "group_a", "/frontend_tools", "src.agents.chart_agent", "chart_stream")
