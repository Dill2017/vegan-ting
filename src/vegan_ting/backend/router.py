from __future__ import annotations

from fastapi import HTTPException

from .core import create_router
from .models import (
    VersionOut,
    FoodItemOut,
    FoodImpactOut,
    FoodListOut,
    FoodComparisonOut,
    SourceOut,
    SourcesListOut,
    AnalogyDescriptionOut,
    AnalogiesDescriptionsOut,
    ComparisonRequest,
    ImpactAnalogies,
    WaterAnalogies,
    CO2Analogies,
    LandAnalogies,
)
from .food_data import (
    FOOD_ITEMS,
    FOOD_ITEMS_BY_ID,
    SOURCES,
    ANALOGY_DESCRIPTIONS,
    compute_analogies,
)

router = create_router()


@router.get("/version", response_model=VersionOut, operation_id="version")
async def version():
    return VersionOut.from_metadata()


@router.get("/foods", response_model=FoodListOut, operation_id="listFoods")
async def list_foods():
    items = [
        FoodItemOut(
            id=f.id,
            name=f.name,
            emoji=f.emoji,
            category=f.category,
            water_litres_per_kg=f.water_litres_per_kg,
            co2_kg_per_kg=f.co2_kg_per_kg,
            land_m2_per_kg=f.land_m2_per_kg,
            serving_grams=f.serving_grams,
            source_notes=f.source_notes,
        )
        for f in FOOD_ITEMS
    ]
    return FoodListOut(items=items)


@router.get(
    "/foods/{food_id}/impact",
    response_model=FoodImpactOut,
    operation_id="getFoodImpact",
)
async def get_food_impact(food_id: str, quantity_kg: float = 1.0):
    food = FOOD_ITEMS_BY_ID.get(food_id)
    if not food:
        raise HTTPException(status_code=404, detail=f"Food item '{food_id}' not found")
    if quantity_kg <= 0 or quantity_kg > 1000:
        raise HTTPException(status_code=400, detail="quantity_kg must be between 0 and 1000")

    raw = compute_analogies(food, quantity_kg)
    return FoodImpactOut(
        food=FoodItemOut(
            id=food.id,
            name=food.name,
            emoji=food.emoji,
            category=food.category,
            water_litres_per_kg=food.water_litres_per_kg,
            co2_kg_per_kg=food.co2_kg_per_kg,
            land_m2_per_kg=food.land_m2_per_kg,
            serving_grams=food.serving_grams,
            source_notes=food.source_notes,
        ),
        quantity_kg=quantity_kg,
        analogies=ImpactAnalogies(
            water=WaterAnalogies(**raw["water"]),
            co2=CO2Analogies(**raw["co2"]),
            land=LandAnalogies(**raw["land"]),
        ),
    )


@router.post(
    "/compare",
    response_model=FoodComparisonOut,
    operation_id="compareFoods",
)
async def compare_foods(request: ComparisonRequest):
    results: list[FoodImpactOut] = []
    for item in request.items:
        food = FOOD_ITEMS_BY_ID.get(item.food_id)
        if not food:
            raise HTTPException(
                status_code=404, detail=f"Food item '{item.food_id}' not found"
            )
        raw = compute_analogies(food, item.quantity_kg)
        results.append(
            FoodImpactOut(
                food=FoodItemOut(
                    id=food.id,
                    name=food.name,
                    emoji=food.emoji,
                    category=food.category,
                    water_litres_per_kg=food.water_litres_per_kg,
                    co2_kg_per_kg=food.co2_kg_per_kg,
                    land_m2_per_kg=food.land_m2_per_kg,
                    serving_grams=food.serving_grams,
                    source_notes=food.source_notes,
                ),
                quantity_kg=item.quantity_kg,
                analogies=ImpactAnalogies(
                    water=WaterAnalogies(**raw["water"]),
                    co2=CO2Analogies(**raw["co2"]),
                    land=LandAnalogies(**raw["land"]),
                ),
            )
        )
    return FoodComparisonOut(items=results)


@router.get("/sources", response_model=SourcesListOut, operation_id="listSources")
async def list_sources():
    return SourcesListOut(
        sources=[
            SourceOut(
                id=s.id,
                title=s.title,
                author=s.author,
                year=s.year,
                url=s.url,
                description=s.description,
            )
            for s in SOURCES
        ]
    )


@router.get(
    "/analogies",
    response_model=AnalogiesDescriptionsOut,
    operation_id="listAnalogies",
)
async def list_analogies():
    return AnalogiesDescriptionsOut(
        analogies=[
            AnalogyDescriptionOut(key=key, **val)
            for key, val in ANALOGY_DESCRIPTIONS.items()
        ]
    )
