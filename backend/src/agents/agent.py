# Doc: generative-ui/tool-rendering, "The backend tool definition", src/agents/agent.py block, verbatim.
# ADDED below the block: the block imports `tools`, `tools.types`, `._header_forwarding`, `._loop_cap` and
# `._request_context` (never shown; stand-ins in this package) and stops after get_weather, so the agent
# and its AG-UI stream are added at the end, built like the page's other AG2 agents.
from __future__ import annotations

import json
import logging
from typing import Annotated, Any

import openai
from ag2 import Agent
from ag2.ag_ui import AGUIStream
from ag2.config.openai import OpenAIResponsesConfig
from dotenv import load_dotenv
from pydantic import Field, ValidationError

load_dotenv()

# Import shared tool implementations
from tools import (
    get_weather_impl,
    query_data_impl,
    manage_sales_todos_impl,
    get_sales_todos_impl,
    schedule_meeting_impl,
    search_flights_impl,
    build_a2ui_operations_from_tool_call,
    RENDER_A2UI_TOOL_SCHEMA,
)
from tools.types import Flight

from ._header_forwarding import get_forwarded_headers
from ._loop_cap import loop_cap
from ._request_context import get_latest_user_message

logger = logging.getLogger(__name__)

# Module-level async client: re-used across requests (httpx connection pool is
# thread-safe). Using AsyncOpenAI inside an `async def` avoids blocking the
# ASGI event loop on the secondary LLM call.
_async_openai_client = openai.AsyncOpenAI()


# =====
# Tools
# =====
async def get_weather(
    location: Annotated[str, Field(description="City name to get weather for")],
) -> str:
    """Get current weather for a location."""
    result = get_weather_impl(location)
    # Return a JSON string (not a dict): non-string tool returns are serialized
    # with str(), producing a Python repr (single quotes) that the frontend's
    # parseJsonResult/JSON.parse cannot parse — the weather card then renders
    # "--" placeholders. Same pattern as search_flights below.
    return json.dumps(
        {
            "city": result["city"],
            "temperature": result["temperature"],
            "feels_like": result["feels_like"],
            "humidity": result["humidity"],
            "wind_speed": result["wind_speed"],
            "conditions": result["conditions"],
        }
    )


# ADDED: the block never builds the agent; one agent with the block's get_weather tool, served over AG-UI.
agent = Agent(
    "assistant",
    prompt="When asked about the weather, always use the get_weather tool rather than guessing.",
    config=OpenAIResponsesConfig(model="gpt-6-luna", streaming=True),
    tools=[get_weather],
)
stream = AGUIStream(agent)
