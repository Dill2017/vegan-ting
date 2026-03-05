# vegan-ting

See the true environmental cost of your food. Compare water use, CO₂ emissions and land use between animal products and plant-based alternatives — with real-world analogies that make the numbers meaningful.

## What it does

Pick any animal product and a plant-based swap to see the environmental impact per serving:

- **Water use** — shown as number of showers (65L each)
- **CO₂ emissions** — shown as miles driven in an average UK car
- **Land use** — shown as tennis courts or football pitches

## Data sources

All environmental impact data is sourced from UK research institutions:

| Source | Data used |
|--------|-----------|
| [The Guardian / IME (2013)](https://www.theguardian.com/news/datablog/2013/jan/10/how-much-water-food-production-waste) | Water consumption per kg for common foodstuffs |
| [WWF-UK / Cranfield University (2009)](https://assets.wwf.org.uk/downloads/how_low_report_1.pdf) | CO₂ emissions (kg CO₂e/kg) and land use data from life cycle assessments |
| Cranfield University (Defra IS0205, 2006) | Primary LCA data for UK food commodities |
| IME "Global Food: Waste Not, Want Not" (2013) | Water footprint data |
| [Poore & Nemecek (2018)](https://www.science.org/doi/10.1126/science.aaq0216) | Plant milk environmental data |
| [WRAP UK](https://wrap.org.uk) | UK food waste and environmental impact data |

## Development

```bash
# Start dev servers (backend + frontend + OpenAPI watcher)
apx dev start

# Check status
apx dev status

# View logs
apx dev logs

# Run type checks
apx dev check

# Stop servers
apx dev stop
```

The app runs at `http://localhost:9004` with:
- Backend API at `/api`
- Frontend served at `/`

## Tech stack

- **Backend**: FastAPI (Python)
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui
- **Routing**: TanStack Router
- **Data fetching**: TanStack Query with auto-generated OpenAPI client
- **Built with**: [apx](https://github.com/databricks-solutions/apx)
