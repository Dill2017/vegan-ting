from __future__ import annotations

from pydantic import BaseModel, Field
from .. import __version__


class VersionOut(BaseModel):
    version: str

    @classmethod
    def from_metadata(cls):
        return cls(version=__version__)


class WaterAnalogies(BaseModel):
    total_litres: float
    showers: float
    baths: float
    kettle_boils: float


class CO2Analogies(BaseModel):
    total_kg: float
    car_miles: float
    flights_london_edinburgh: float
    smartphone_charges: float


class LandAnalogies(BaseModel):
    total_m2: float
    football_pitches: float
    tennis_courts: float


class ImpactAnalogies(BaseModel):
    water: WaterAnalogies
    co2: CO2Analogies
    land: LandAnalogies


class FoodItemOut(BaseModel):
    id: str
    name: str
    emoji: str
    category: str
    water_litres_per_kg: float
    co2_kg_per_kg: float
    land_m2_per_kg: float
    serving_grams: float
    source_notes: str


class FoodImpactOut(BaseModel):
    food: FoodItemOut
    quantity_kg: float
    analogies: ImpactAnalogies


class FoodComparisonOut(BaseModel):
    items: list[FoodImpactOut]


class AnalogyDescriptionOut(BaseModel):
    key: str
    singular: str
    plural: str
    icon: str
    description: str


class SourceOut(BaseModel):
    id: str
    title: str
    author: str
    year: int
    url: str | None
    description: str


class FoodListOut(BaseModel):
    items: list[FoodItemOut]


class SourcesListOut(BaseModel):
    sources: list[SourceOut]


class AnalogiesDescriptionsOut(BaseModel):
    analogies: list[AnalogyDescriptionOut]


class ComparisonRequestItem(BaseModel):
    food_id: str
    quantity_kg: float = Field(default=1.0, gt=0, le=1000)


class ComparisonRequest(BaseModel):
    items: list[ComparisonRequestItem] = Field(min_length=1, max_length=10)
