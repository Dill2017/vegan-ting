from __future__ import annotations
from typing import Annotated, AsyncGenerator, TypeAlias
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, Request

from ._base import LifespanDependency
from ._config import AppConfig, logger
from ._headers import HeadersDependency

try:
    from databricks.sdk import WorkspaceClient

    _HAS_DATABRICKS = True
except ImportError:
    _HAS_DATABRICKS = False
    WorkspaceClient = None  # type: ignore[assignment,misc]


class _ConfigDependency(LifespanDependency):
    @asynccontextmanager
    async def lifespan(self, app: FastAPI) -> AsyncGenerator[None, None]:
        app.state.config = AppConfig()
        logger.info(f"Starting app with configuration:\n{app.state.config}")
        yield

    @staticmethod
    def __call__(request: Request) -> AppConfig:
        return request.app.state.config


class _WorkspaceClientDependency(LifespanDependency):
    @asynccontextmanager
    async def lifespan(self, app: FastAPI) -> AsyncGenerator[None, None]:
        if _HAS_DATABRICKS:
            try:
                app.state.workspace_client = WorkspaceClient()
            except Exception:
                logger.warning(
                    "Databricks WorkspaceClient not available — running in standalone mode"
                )
                app.state.workspace_client = None
        else:
            logger.info("databricks-sdk not installed — running in standalone mode")
            app.state.workspace_client = None
        yield

    @staticmethod
    def __call__(request: Request):  # type: ignore[override]
        return request.app.state.workspace_client


def _get_user_ws(
    headers: HeadersDependency,
):
    if not _HAS_DATABRICKS:
        raise ValueError("Databricks SDK not available in standalone mode")

    if not headers.token:
        raise ValueError(
            "OBO token is not provided in the header X-Forwarded-Access-Token"
        )

    return WorkspaceClient(
        token=headers.token.get_secret_value(), auth_type="pat"
    )


ConfigDependency: TypeAlias = Annotated[AppConfig, _ConfigDependency.depends()]

ClientDependency: TypeAlias = Annotated[object, _WorkspaceClientDependency.depends()]

UserWorkspaceClientDependency: TypeAlias = Annotated[object, Depends(_get_user_ws)]
