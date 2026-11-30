# ADDED: `from tools.types import Flight` (Tool Call Rendering page agent); no page shows the model.
from pydantic import BaseModel


class Flight(BaseModel):
    airline: str = ""
    flightNumber: str = ""
    origin: str = ""
    destination: str = ""
