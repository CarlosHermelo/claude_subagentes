# tests/api/test_f1_exemplo.py
from fastapi import status
import pytest

class TestF1ExemploEndpoint:
    """Tests para el endpoint /api/v1/f1-exemplo/process"""

    def test_process_content_success(self, client):
        """Test: Envío exitoso de contenido"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": "Hola mundo"}
        )

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert data["content"] == "Hola mundo"
        assert "timestamp" in data
        assert data["timestamp"] is not None

    def test_process_content_with_spaces(self, client):
        """Test: Contenido con espacios al inicio y final se trimea"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": "  Contenido con espacios  "}
        )

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert data["content"] == "Contenido con espacios"

    def test_process_content_empty(self, client):
        """Test: Contenido vacío retorna error 422"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": ""}
        )

        assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY

    def test_process_content_whitespace_only(self, client):
        """Test: Solo espacios en blanco retorna error 422"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": "   "}
        )

        assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY
        data = response.json()
        assert "detail" in data

    def test_process_content_too_long(self, client):
        """Test: Contenido muy largo retorna error 422"""
        long_content = "a" * 501
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": long_content}
        )

        assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY

    def test_process_content_max_length_valid(self, client):
        """Test: Contenido de 500 caracteres exactos es válido"""
        valid_content = "a" * 500
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": valid_content}
        )

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert len(data["content"]) == 500

    def test_process_content_special_characters(self, client):
        """Test: Caracteres especiales se procesan correctamente"""
        special_content = "Contenido con ñ, á, é, í, ó, ú y símbolos !@#$%"
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": special_content}
        )

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert data["content"] == special_content

    def test_process_content_missing_field(self, client):
        """Test: Request sin campo 'content' retorna error 422"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={}
        )

        assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY

    def test_process_content_invalid_type(self, client):
        """Test: Campo 'content' con tipo incorrecto retorna error 422"""
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": 123}  # Número en lugar de string
        )

        assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY

    def test_process_content_unicode(self, client):
        """Test: Emojis y caracteres unicode se procesan correctamente"""
        unicode_content = "Hola 👋 mundo 🌍"
        response = client.post(
            "/api/v1/f1-exemplo/process",
            json={"content": unicode_content}
        )

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert data["content"] == unicode_content


class TestF1ExemploHealthChecks:
    """Tests para endpoints de salud"""

    def test_root_endpoint(self, client):
        """Test: Endpoint raíz retorna mensaje"""
        response = client.get("/")

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert "message" in data

    def test_health_endpoint(self, client):
        """Test: Health check retorna status healthy"""
        response = client.get("/health")

        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert data["status"] == "healthy"
