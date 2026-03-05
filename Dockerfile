FROM python:3.11-slim

WORKDIR /app

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

COPY pyproject.toml uv.lock .python-version ./
COPY src/ src/

# Install only dependencies (skip installing the project itself to avoid
# dynamic versioning needing git). The source is on PYTHONPATH instead.
RUN uv sync --frozen --no-dev --no-install-project

ENV PYTHONPATH=/app/src
ENV PORT=10000
EXPOSE 10000

CMD ["uv", "run", "--no-project", "uvicorn", "vegan_ting.backend.app:app", "--host", "0.0.0.0", "--port", "10000"]
