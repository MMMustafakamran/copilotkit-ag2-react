# CHANGED: group C page agents on port 8174 (shared state, human-in-the-loop, sub-agents). Each page's
# agent.py is its own FastAPI app with `/chat`; mounted at /<page>, so its URL is /<page>/chat.
from fastapi import FastAPI

from harness_serve import mount

app = FastAPI()

mount(app, "group_c", "/shared-state", "pages.shared_state.agent", "app")
mount(app, "group_c", "/agent-readonly", "pages.agent_readonly.agent", "app")
mount(app, "group_c", "/hitl", "pages.hitl.agent", "app")
mount(app, "group_c", "/hitl-interrupt", "pages.hitl_interrupt.agent", "app")
mount(app, "group_c", "/subagents", "pages.subagents.agent", "app")
# Sub-agents demo (Code tab src/agents/subagents.py), at the path its Code-tab route calls.
mount(app, "group_c", "/subagents-demo", "src.agents.subagents", "subagents_app")
