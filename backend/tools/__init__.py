# ADDED: the Tool Call Rendering page's agent.py imports these names from a `tools` package whose
# __init__ no page shows. get_weather_impl is the Code tab's tools/weather.py (verbatim); the page's
# get_weather is the only tool this harness exercises. The other names exist so the import works and
# fail loudly if the agent ever calls them (their Code-tab modules need data and helpers never shown).
from typing import Any

from .weather import get_weather_impl

RENDER_A2UI_TOOL_SCHEMA: dict[str, Any] = {"name": "render_a2ui", "parameters": {"type": "object", "properties": {}}}


def _not_shown(*_args: Any, **_kwargs: Any) -> Any:
    raise NotImplementedError("not shown on the doc page")


query_data_impl = manage_sales_todos_impl = get_sales_todos_impl = _not_shown
schedule_meeting_impl = search_flights_impl = build_a2ui_operations_from_tool_call = _not_shown

__all__ = [
    "get_weather_impl", "query_data_impl", "manage_sales_todos_impl", "get_sales_todos_impl",
    "schedule_meeting_impl", "search_flights_impl", "build_a2ui_operations_from_tool_call",
    "RENDER_A2UI_TOOL_SCHEMA",
]
