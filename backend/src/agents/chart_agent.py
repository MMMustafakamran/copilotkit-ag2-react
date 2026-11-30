# Doc: frontend-tools and generative-ui/tool-based (same file on both pages), src/agents/chart_agent.py:
# the "Nothing to wire on the agent" and "Tell the model when to call it" blocks, verbatim.
# CHANGED: the page shows the agent block first and the SYSTEM_PROMPT block second; SYSTEM_PROMPT is
# placed after the imports so it is defined before the agent uses it.
from ag2 import Agent
from ag2.ag_ui import AGUIStream
from ag2.config import OpenAIResponsesConfig

SYSTEM_PROMPT = (
    "You are a data visualization assistant. "
    "When the user asks for a chart, call `render_bar_chart` with a "
    "concise title and a `data` array of `{label, value}` items. "
    "Keep chat responses brief and let the chart do the talking."
)

chart_agent = Agent(
    name="chart_agent",
    prompt=SYSTEM_PROMPT,
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
    tools=[],
)

chart_stream = AGUIStream(chart_agent)
