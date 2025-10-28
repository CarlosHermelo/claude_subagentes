# tests/conftest.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

@pytest.fixture(scope="function")
def client():
    """Fixture para el cliente de pruebas"""
    with TestClient(app) as test_client:
        yield test_client
