# ADDED: `tools.types` (WeatherResult, Flight) is imported by the Code tab's tools/weather.py and agent.py;
# no page shows it. WeatherResult is read with result["city"], so a TypedDict.
from typing import TypedDict

from pydantic import BaseModel


class WeatherResult(TypedDict):
    city: str
    temperature: int
    humidity: int
    wind_speed: int
    feels_like: int
    conditions: str


class Flight(BaseModel):
    airline: str = ""
    airlineLogo: str = ""
    flightNumber: str = ""
    origin: str = ""
    destination: str = ""
    date: str = ""
    departureTime: str = ""
    arrivalTime: str = ""
    duration: str = ""
    status: str = ""
    statusColor: str = ""
    price: str = ""
    currency: str = ""
