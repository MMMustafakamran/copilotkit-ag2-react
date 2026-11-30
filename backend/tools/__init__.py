# ADDED: src/agents/agent.py (Tool Call Rendering page) imports these from a `tools` package no page shows.
# Stand-ins: get_weather_impl returns fixed mock weather (the only one the page's get_weather calls);
# the others exist so the import line works and are never called by the page's agent.
from typing import Any

RENDER_A2UI_TOOL_SCHEMA: dict[str, Any] = {"name": "render_a2ui", "parameters": {"type": "object", "properties": {}}}


def get_weather_impl(location: str) -> dict[str, Any]:
    return {"city": location, "temperature": 68, "feels_like": 66, "humidity": 55, "wind_speed": 10, "conditions": "Sunny"}


def _not_shown(*_args: Any, **_kwargs: Any) -> Any:
    raise NotImplementedError("not shown on the doc page")


query_data_impl = manage_sales_todos_impl = get_sales_todos_impl = _not_shown
schedule_meeting_impl = search_flights_impl = build_a2ui_operations_from_tool_call = _not_shown
