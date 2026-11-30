# ADDED: the guide pages that show only frontend code give no AG2 agent. Stand-in: a plain AG2 agent
# built the way the quickstart's run_ag_ui.py builds one (same model), with a neutral prompt, so a
# page's own frontend tools and components are the only thing that shapes the answer.
from ag2 import Agent
from ag2.ag_ui import AGUIStream
from ag2.config import OpenAIResponsesConfig

agent = Agent(
    name="assistant",
    prompt="You are a helpful assistant. Use the tools the app gives you when they fit the request.",
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
)

stream = AGUIStream(agent)
