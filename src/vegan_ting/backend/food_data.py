"""
Environmental impact data for food items.

Sources:
- Water: Institution of Mechanical Engineers (IME) via The Guardian, 2013
  https://www.theguardian.com/news/datablog/2013/jan/10/how-much-water-food-production-waste
- CO2: Cranfield University / WWF-UK "How Low Can We Go?" report, 2009
  https://assets.wwf.org.uk/downloads/how_low_report_1.pdf
- Land use: WWF-UK "How Low Can We Go?" report, Table 18 & Table 28
- Additional: DEFRA / WRAP UK food waste statistics
"""

from __future__ import annotations

from dataclasses import dataclass

SHOWER_LITRES = 65.0  # UK average 8-minute shower
BATH_LITRES = 80.0
AVG_CAR_KG_CO2_PER_MILE = 0.271  # UK average car ~170g/km
LONDON_EDINBURGH_FLIGHT_KG_CO2 = 194.0  # one-way economy
FOOTBALL_PITCH_HECTARES = 0.714  # FIFA standard pitch
TENNIS_COURT_M2 = 260.0  # doubles court
SMARTPHONE_CHARGES_KG_CO2 = 0.00849  # ~8.49g CO2 per charge (UK grid)
KETTLE_BOIL_LITRES = 1.5


@dataclass
class FoodItem:
    id: str
    name: str
    emoji: str
    category: str  # "animal" or "plant"
    water_litres_per_kg: float
    co2_kg_per_kg: float
    land_m2_per_kg: float  # square metres
    serving_grams: float  # typical UK serving size
    source_notes: str


FOOD_ITEMS: list[FoodItem] = [
    # --- Animal products ---
    FoodItem(
        id="beef",
        name="Beef",
        emoji="\U0001f969",
        category="animal",
        water_litres_per_kg=15_415,
        co2_kg_per_kg=12.14,
        land_m2_per_kg=25.0,
        serving_grams=150,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK production. Land: WWF Table 28 (arable + forage + grass).",
    ),
    FoodItem(
        id="lamb",
        name="Lamb",
        emoji="\U0001f356",
        category="animal",
        water_litres_per_kg=10_412,
        co2_kg_per_kg=14.61,
        land_m2_per_kg=103.8,
        serving_grams=150,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK sheep meat. Land: WWF Table 28 (high due to hill grazing).",
    ),
    FoodItem(
        id="pork",
        name="Pork",
        emoji="\U0001f953",
        category="animal",
        water_litres_per_kg=5_988,
        co2_kg_per_kg=4.45,
        land_m2_per_kg=7.1,
        serving_grams=150,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK pig meat. Land: WWF Table 28.",
    ),
    FoodItem(
        id="chicken",
        name="Chicken",
        emoji="\U0001f357",
        category="animal",
        water_litres_per_kg=4_325,
        co2_kg_per_kg=2.84,
        land_m2_per_kg=6.5,
        serving_grams=150,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK poultry. Land: WWF Table 28.",
    ),
    FoodItem(
        id="cheese",
        name="Cheese",
        emoji="\U0001f9c0",
        category="animal",
        water_litres_per_kg=3_178,
        co2_kg_per_kg=8.55,
        land_m2_per_kg=8.9,
        serving_grams=40,
        source_notes="Water: IME/Guardian. CO2: derived from Cranfield milk data (~7.2kg milk per kg cheese). Land: derived from milk land use.",
    ),
    FoodItem(
        id="butter",
        name="Butter",
        emoji="\U0001f9c8",
        category="animal",
        water_litres_per_kg=5_553,
        co2_kg_per_kg=9.80,
        land_m2_per_kg=11.0,
        serving_grams=10,
        source_notes="Water: IME/Guardian. CO2: derived from Cranfield milk data. Land: derived from milk land use.",
    ),
    FoodItem(
        id="eggs",
        name="Eggs",
        emoji="\U0001f95a",
        category="animal",
        water_litres_per_kg=3_265,
        co2_kg_per_kg=2.94,
        land_m2_per_kg=5.6,
        serving_grams=120,
        source_notes="Water: IME (196L per egg, ~60g each = 3,265L/kg). CO2: Cranfield/WWF. Land: WWF Table 28.",
    ),
    FoodItem(
        id="milk",
        name="Milk (whole)",
        emoji="\U0001f95b",
        category="animal",
        water_litres_per_kg=1_020,
        co2_kg_per_kg=1.19,
        land_m2_per_kg=1.21,
        serving_grams=250,
        source_notes="Water: IME (255L per 250ml glass). CO2: Cranfield/WWF. Land: WWF Table 28.",
    ),
    FoodItem(
        id="chocolate",
        name="Chocolate",
        emoji="\U0001f36b",
        category="animal",
        water_litres_per_kg=17_196,
        co2_kg_per_kg=3.64,
        land_m2_per_kg=18.9,
        serving_grams=40,
        source_notes="Water: IME/Guardian (highest water use). CO2: derived from cocoa bean data (Cranfield/WWF). Land: from cocoa land use data.",
    ),
    # --- Plant-based ---
    FoodItem(
        id="tofu",
        name="Tofu",
        emoji="\U0001f9c6",
        category="plant",
        water_litres_per_kg=2_523,
        co2_kg_per_kg=2.0,
        land_m2_per_kg=3.4,
        serving_grams=150,
        source_notes="Water: derived from soybean data. CO2: WWF report (Muroyama et al. tofu production study). Land: from soy LUC table.",
    ),
    FoodItem(
        id="lentils",
        name="Lentils",
        emoji="\U0001fad8",
        category="plant",
        water_litres_per_kg=1_250,
        co2_kg_per_kg=1.06,
        land_m2_per_kg=10.1,
        serving_grams=75,
        source_notes="CO2: Cranfield/WWF RoW data. Land: WWF LUC Table 18. Water: Water Footprint Network (UK context).",
    ),
    FoodItem(
        id="chickpeas",
        name="Chickpeas",
        emoji="\U0001fad8",
        category="plant",
        water_litres_per_kg=1_600,
        co2_kg_per_kg=0.80,
        land_m2_per_kg=14.8,
        serving_grams=75,
        source_notes="CO2: Cranfield/WWF RoW data. Land: WWF LUC Table 18. Water: Water Footprint Network.",
    ),
    FoodItem(
        id="beans",
        name="Beans (dried)",
        emoji="\U0001fad8",
        category="plant",
        water_litres_per_kg=1_500,
        co2_kg_per_kg=0.61,
        land_m2_per_kg=14.0,
        serving_grams=75,
        source_notes="CO2: Cranfield/WWF RoE data. Land: WWF LUC Table 18. Water: Water Footprint Network.",
    ),
    FoodItem(
        id="rice",
        name="Rice",
        emoji="\U0001f35a",
        category="plant",
        water_litres_per_kg=2_497,
        co2_kg_per_kg=3.50,
        land_m2_per_kg=2.4,
        serving_grams=75,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF RoW (includes methane from paddy). Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="potatoes",
        name="Potatoes",
        emoji="\U0001f954",
        category="plant",
        water_litres_per_kg=287,
        co2_kg_per_kg=0.26,
        land_m2_per_kg=0.6,
        serving_grams=200,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK data. Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="bread",
        name="Bread (wheat)",
        emoji="\U0001f35e",
        category="plant",
        water_litres_per_kg=1_608,
        co2_kg_per_kg=0.52,
        land_m2_per_kg=3.5,
        serving_grams=80,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK milling wheat. Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="pasta",
        name="Pasta (dry)",
        emoji="\U0001f35d",
        category="plant",
        water_litres_per_kg=1_849,
        co2_kg_per_kg=0.63,
        land_m2_per_kg=3.5,
        serving_grams=100,
        source_notes="Water: IME/Guardian. CO2: derived from wheat data. Land: derived from wheat.",
    ),
    FoodItem(
        id="tomatoes",
        name="Tomatoes",
        emoji="\U0001f345",
        category="plant",
        water_litres_per_kg=214,
        co2_kg_per_kg=1.30,
        land_m2_per_kg=0.4,
        serving_grams=80,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF (Spanish/RoE, lower than UK greenhouse at 3.79). Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="apples",
        name="Apples",
        emoji="\U0001f34e",
        category="plant",
        water_litres_per_kg=822,
        co2_kg_per_kg=0.32,
        land_m2_per_kg=0.8,
        serving_grams=150,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK data. Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="bananas",
        name="Bananas",
        emoji="\U0001f34c",
        category="plant",
        water_litres_per_kg=790,
        co2_kg_per_kg=1.33,
        land_m2_per_kg=0.6,
        serving_grams=120,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF RoW data (includes transport). Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="cabbage",
        name="Cabbage",
        emoji="\U0001f96c",
        category="plant",
        water_litres_per_kg=237,
        co2_kg_per_kg=0.22,
        land_m2_per_kg=0.5,
        serving_grams=100,
        source_notes="Water: IME/Guardian. CO2: Cranfield/WWF UK brassicas. Land: WWF LUC Table 18.",
    ),
    FoodItem(
        id="oats",
        name="Oats",
        emoji="\U0001f963",
        category="plant",
        water_litres_per_kg=1_788,
        co2_kg_per_kg=0.38,
        land_m2_per_kg=4.8,
        serving_grams=40,
        source_notes="CO2: Cranfield/WWF UK data. Land: WWF LUC Table 18. Water: Water Footprint Network.",
    ),
    FoodItem(
        id="peas",
        name="Peas (green)",
        emoji="\U0001fad1",
        category="plant",
        water_litres_per_kg=595,
        co2_kg_per_kg=0.29,
        land_m2_per_kg=1.4,
        serving_grams=80,
        source_notes="CO2: Cranfield/WWF UK data. Land: WWF LUC Table 18. Water: Water Footprint Network.",
    ),
    FoodItem(
        id="nuts_mixed",
        name="Mixed Nuts",
        emoji="\U0001f95c",
        category="plant",
        water_litres_per_kg=4_134,
        co2_kg_per_kg=0.88,
        land_m2_per_kg=7.9,
        serving_grams=30,
        source_notes="CO2: Cranfield/WWF RoW data (misc. nuts). Land: WWF LUC Table 18. Water: Water Footprint Network.",
    ),
    FoodItem(
        id="oat_milk",
        name="Oat Milk",
        emoji="\U0001f95b",
        category="plant",
        water_litres_per_kg=482,
        co2_kg_per_kg=0.36,
        land_m2_per_kg=0.72,
        serving_grams=250,
        source_notes="CO2: Poore & Nemecek (2018) via BBC/WRAP. Water: derived from oat data (lower processing). Land: derived from oat data.",
    ),
    FoodItem(
        id="soy_milk",
        name="Soy Milk",
        emoji="\U0001f95b",
        category="plant",
        water_litres_per_kg=297,
        co2_kg_per_kg=0.44,
        land_m2_per_kg=0.66,
        serving_grams=250,
        source_notes="CO2: Poore & Nemecek (2018) via BBC/WRAP. Water: Water Footprint Network. Land: from soy data.",
    ),
]


FOOD_ITEMS_BY_ID: dict[str, FoodItem] = {item.id: item for item in FOOD_ITEMS}


@dataclass
class Source:
    id: str
    title: str
    author: str
    year: int
    url: str | None
    description: str


SOURCES: list[Source] = [
    Source(
        id="guardian_water",
        title="How much water is needed to produce food and how much do we waste?",
        author="The Guardian / Simon Rogers",
        year=2013,
        url="https://www.theguardian.com/news/datablog/2013/jan/10/how-much-water-food-production-waste",
        description="Water footprint data from the Institution of Mechanical Engineers (IME) report 'Global food: waste not, want not'.",
    ),
    Source(
        id="wwf_how_low",
        title="How Low Can We Go? An assessment of greenhouse gas emissions from the UK food system and the scope to reduce them by 2050",
        author="Audsley, E., Brander, M., Chatterton, J., Murphy-Bokern, D., Webster, C., and Williams, A. (Cranfield University / WWF-UK)",
        year=2009,
        url="https://assets.wwf.org.uk/downloads/how_low_report_1.pdf",
        description="Comprehensive UK food chain GHG emissions audit based on life cycle assessment, including CO2 per kg for major commodities and land use data.",
    ),
    Source(
        id="cranfield_lca",
        title="Determining the environmental burdens and resource use in the production of agricultural and horticultural commodities",
        author="Williams, A., Audsley, E. and Sandars, D. (Cranfield University)",
        year=2006,
        url=None,
        description="Defra project IS0205. Primary life cycle assessment data for UK food commodities used in the WWF report.",
    ),
    Source(
        id="ime_report",
        title="Global Food: Waste Not, Want Not",
        author="Institution of Mechanical Engineers",
        year=2013,
        url=None,
        description="Report on global food waste estimating 30-50% of all food produced is wasted, with water footprint data for common foods.",
    ),
    Source(
        id="poore_nemecek",
        title="Reducing food's environmental impacts through producers and consumers",
        author="Poore, J. and Nemecek, T.",
        year=2018,
        url="https://www.science.org/doi/10.1126/science.aaq0216",
        description="Meta-analysis of ~38,700 farms covering environmental impacts of food production. Used for plant milk comparisons.",
    ),
    Source(
        id="wrap_uk",
        title="Food surplus and waste in the UK",
        author="WRAP (Waste and Resources Action Programme)",
        year=2023,
        url="https://wrap.org.uk/resources/report/food-surplus-and-waste-uk-key-facts",
        description="UK-specific data on food waste and its environmental impact.",
    ),
]


ANALOGY_DESCRIPTIONS = {
    "showers": {
        "singular": "shower",
        "plural": "showers",
        "icon": "shower-head",
        "description": f"Based on an average UK shower using {SHOWER_LITRES:.0f} litres of water (8 minutes).",
    },
    "baths": {
        "singular": "bath",
        "plural": "baths",
        "icon": "bath",
        "description": f"Based on an average UK bath using {BATH_LITRES:.0f} litres of water.",
    },
    "car_miles": {
        "singular": "mile driven",
        "plural": "miles driven",
        "icon": "car",
        "description": f"Based on an average UK car emitting {AVG_CAR_KG_CO2_PER_MILE * 1000:.0f}g CO\u2082 per mile.",
    },
    "flights": {
        "singular": "London\u2013Edinburgh flight",
        "plural": "London\u2013Edinburgh flights",
        "icon": "plane",
        "description": f"Based on one-way economy flight emitting {LONDON_EDINBURGH_FLIGHT_KG_CO2:.0f} kg CO\u2082.",
    },
    "football_pitches": {
        "singular": "football pitch",
        "plural": "football pitches",
        "icon": "football",
        "description": f"Based on a standard FIFA football pitch ({FOOTBALL_PITCH_HECTARES} hectares / 7,140 m\u00b2).",
    },
    "tennis_courts": {
        "singular": "tennis court",
        "plural": "tennis courts",
        "icon": "tennis",
        "description": f"Based on a standard doubles tennis court ({TENNIS_COURT_M2} m\u00b2).",
    },
    "smartphone_charges": {
        "singular": "smartphone charge",
        "plural": "smartphone charges",
        "icon": "smartphone",
        "description": f"Based on ~{SMARTPHONE_CHARGES_KG_CO2 * 1000:.1f}g CO\u2082 per full charge (UK grid average).",
    },
    "kettle_boils": {
        "singular": "kettle boil",
        "plural": "kettle boils",
        "icon": "kettle",
        "description": f"Based on boiling {KETTLE_BOIL_LITRES}L of water using ~0.1 kWh.",
    },
}


def compute_analogies(food: FoodItem, quantity_kg: float) -> dict:
    water = food.water_litres_per_kg * quantity_kg
    co2 = food.co2_kg_per_kg * quantity_kg
    land = food.land_m2_per_kg * quantity_kg

    return {
        "water": {
            "total_litres": round(water, 1),
            "showers": round(water / SHOWER_LITRES, 1),
            "baths": round(water / BATH_LITRES, 1),
            "kettle_boils": round(water / KETTLE_BOIL_LITRES, 1),
        },
        "co2": {
            "total_kg": round(co2, 3),
            "car_miles": round(co2 / AVG_CAR_KG_CO2_PER_MILE, 1),
            "flights_london_edinburgh": round(co2 / LONDON_EDINBURGH_FLIGHT_KG_CO2, 3),
            "smartphone_charges": round(co2 / SMARTPHONE_CHARGES_KG_CO2, 0),
        },
        "land": {
            "total_m2": round(land, 2),
            "football_pitches": round(land / (FOOTBALL_PITCH_HECTARES * 10_000), 4),
            "tennis_courts": round(land / TENNIS_COURT_M2, 2),
        },
    }
