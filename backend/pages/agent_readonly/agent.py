# Doc: shared-state/agent-readonly, agent.py (the full server block), verbatim.
import json
from typing import Annotated

from fastapi import FastAPI, Header
from fastapi.responses import StreamingResponse

from ag2 import Agent, Variable, tool
from ag2.ag_ui import AGUIStream, RunAgentInput
from ag2.config import OpenAIResponsesConfig

def get_readable(message: RunAgentInput, description: str):
    raw = next(
        (item.value for item in message.context if item.description == description),
        None,
    )
    if raw is None:
        return None
    # `useAgentContext` JSON-encodes objects and arrays, but passes a
    # plain string through untouched — so decoding is best-effort.
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return raw

@tool
def get_colleagues(
    colleagues: Annotated[list, Variable(default_factory=list)],
) -> list:
    """Return the current user's colleagues from CopilotKit readables."""
    return colleagues

agent = Agent(
    name="assistant",
    prompt="You are a helpful assistant that can help emailing colleagues.",
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
    tools=[get_colleagues],
)

stream = AGUIStream(agent)
app = FastAPI()

@app.post("/chat")
async def run_agent(
    message: RunAgentInput,
    accept: str | None = Header(None),
) -> StreamingResponse:
    colleagues = get_readable(message, "The current user's colleagues") or []
    return StreamingResponse(
        stream.dispatch(message, variables={"colleagues": colleagues}, accept=accept),
        media_type=accept or "text/event-stream",
    )
