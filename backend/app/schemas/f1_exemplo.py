# app/schemas/f1_exemplo.py
from pydantic import BaseModel, Field, field_validator
from datetime import datetime

class F1ExemploInput(BaseModel):
    """Schema para recibir contenido del frontend"""
    content: str = Field(
        ...,
        min_length=1,
        max_length=500,
        description="Contenido ingresado por el usuario"
    )

    @field_validator('content')
    @classmethod
    def validate_content(cls, v: str) -> str:
        """Validar que el contenido no sea solo espacios en blanco"""
        if not v.strip():
            raise ValueError('El contenido no puede estar vacío')
        return v.strip()

class F1ExemploResponse(BaseModel):
    """Schema para retornar al frontend"""
    content: str = Field(..., description="Contenido procesado")
    timestamp: datetime = Field(
        ...,
        description="Timestamp de cuando se procesó"
    )

    model_config = {"json_schema_extra": {
        "example": {
            "content": "Hola mundo",
            "timestamp": "2025-01-27T10:30:00Z"
        }
    }}
