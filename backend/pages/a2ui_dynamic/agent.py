# ADDED: the Dynamic Schema A2UI page's default path (catalog on the provider, the runtime injects the
# A2UI tool) gives no AG2 agent; its "Agent setup" section only says to tell the model in its
# instructions when to call the tool. A plain AG2 agent with that instruction, served like the quickstart.
from fastapi import FastAPI, Header
from fastapi.responses import StreamingResponse

from ag2 import Agent
from ag2.ag_ui import AGUIStream, RunAgentInput
from ag2.config import OpenAIResponsesConfig

agent = Agent(
    name="assistant",
    prompt=(
        "Whenever an answer needs a dashboard, a card layout, or a chart, call the "
        "A2UI tool (`generate_a2ui` or `render_a2ui`) to draw it. Keep chat replies short."
    ),
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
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
