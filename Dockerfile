FROM python:3.11-slim

WORKDIR /app

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

COPY pyproject.toml uv.lock .python-version ./
COPY src/ src/

RUN uv sync --frozen --no-dev 2>/dev/null || uv sync --no-dev

ENV PORT=10000
EXPOSE 10000

CMD ["uv", "run", "uvicorn", "vegan_ting.backend.app:app", "--host", "0.0.0.0", "--port", "10000"]
