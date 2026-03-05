from pathlib import Path

app_name = "vegan-ting"
app_entrypoint = "vegan_ting.backend.app:app"
app_slug = "vegan_ting"
api_prefix = "/api"
dist_dir = Path(__file__).parent / "__dist__"