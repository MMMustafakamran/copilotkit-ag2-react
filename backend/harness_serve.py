# CHANGED: how the group apps (8172-8174) serve each page's AG2 agent. No page shows a server that hosts
# several agents, so every page module is loaded in isolation (one broken module cannot take the others
# down; its traceback goes to the group's log) and exposed one of two ways:
#   serve(): an AGUIStream behind a POST route, exactly the quickstart's run_ag_ui.py `/chat` handler;
#   mount(): a page's own ASGI app (its FastAPI app with `/chat`, an A2UIServer, a build_asgi() app).
import importlib
import traceback

from fastapi import FastAPI, Header
from fastapi.responses import StreamingResponse

from ag2.ag_ui import RunAgentInput


def _load(group: str, module: str, attr: str):
    try:
        obj = getattr(importlib.import_module(module), attr)
        print(f"[{group}] loaded {module}.{attr}", flush=True)
        return obj
    except Exception:
        print(f"[{group}] FAILED {module}.{attr}", flush=True)
        traceback.print_exc()
        return None


def serve(app: FastAPI, group: str, path: str, module: str, attr: str) -> None:
    stream = _load(group, module, attr)
    if stream is None:
        return

    async def run_agent(message: RunAgentInput, accept: str | None = Header(None)) -> StreamingResponse:
        return StreamingResponse(
            stream.dispatch(message, accept=accept),
            media_type=accept or "text/event-stream",
        )

    app.add_api_route(path, run_agent, methods=["POST"], name=f"{group}{path}")


def mount(app: FastAPI, group: str, path: str, module: str, attr: str) -> None:
    sub = _load(group, module, attr)
    if sub is not None:
        app.mount(path, sub)
