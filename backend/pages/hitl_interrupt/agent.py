# ADDED: the HITL page says "Serve the agent with AGUIStream as usual" after tools.py but shows no agent
# for save_favorite_city. Built and served the way the page's agent.py (useHumanInTheLoop step) does.
from fastapi import FastAPI, Header
from fastapi.responses import StreamingResponse

from ag2 import Agent
from ag2.ag_ui import AGUIStream, RunAgentInput
from ag2.config import OpenAIResponsesConfig

from .tools import save_favorite_city

agent = Agent(
    name="assistant",
    prompt="When the user asks to save a city, call `save_favorite_city`.",
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
    tools=[save_favorite_city],
)

stream = AGUIStream(agent)
app = FastAPI()

@app.post("/chat")
async def run_agent(
    message: RunAgentInput,
    accept: str | None = Header(None),
) -> StreamingResponse:
    return StreamingResponse(
        stream.dispatch(message, accept=accept),
        media_type=accept or "text/event-stream",
    )
