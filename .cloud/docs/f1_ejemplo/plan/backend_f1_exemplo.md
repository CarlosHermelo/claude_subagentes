# Backend Plan: f1_exemplo

## Metadata
- **Agente**: @agent-backend
- **Feature ID**: FEAT-001
- **Fecha**: 2025-01-27
- **Estimación**: 1 hora

## Resumen

Crear un endpoint REST en FastAPI que reciba contenido de texto desde el frontend, lo procese/valide, y retorne el contenido con un timestamp.

## Checklist de Tareas

### Tareas Principales

- [ ] Crear archivo de schemas `f1_exemplo.py`
  - Schema `F1ExemploInput` con validación
  - Schema `F1ExemploResponse` con timestamp

- [ ] Crear endpoint en `api/v1/f1_exemplo.py`
  - Endpoint POST `/process`
  - Recibir y validar input
  - Generar timestamp
  - Retornar respuesta

- [ ] Registrar router en `main.py`
  - Importar router de f1_exemplo
  - Incluir con prefijo `/api/v1/f1-exemplo`

- [ ] Documentación del endpoint
  - Docstring descriptivo
  - Ejemplos en OpenAPI

### Tareas Opcionales

- [ ] Agregar logging del contenido recibido
- [ ] Validar longitud máxima del contenido
- [ ] Sanitizar contenido (eliminar caracteres especiales)

## Detalles de Implementación

### Estructura de Archivos

```
backend/app/
├── api/
│   └── v1/
│       └── f1_exemplo.py          # Nuevo endpoint
├── schemas/
│   └── f1_exemplo.py              # Nuevos schemas
└── main.py                        # Modificar (registrar router)
```

### Código de Referencia

#### 1. Schemas (schemas/f1_exemplo.py)

```python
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
```

#### 2. Endpoint (api/v1/f1_exemplo.py)

```python
# app/api/v1/f1_exemplo.py
from fastapi import APIRouter, HTTPException, status
from datetime import datetime
from app.schemas.f1_exemplo import F1ExemploInput, F1ExemploResponse
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post(
    "/process",
    response_model=F1ExemploResponse,
    status_code=status.HTTP_200_OK,
    summary="Procesar contenido",
    description="Recibe contenido del frontend y lo retorna con timestamp"
)
def process_content(data: F1ExemploInput) -> F1ExemploResponse:
    """
    Procesa el contenido recibido del frontend.

    - **content**: Texto ingresado por el usuario

    Retorna el contenido con un timestamp de procesamiento.
    """
    try:
        # Log del contenido recibido (opcional)
        logger.info(f"Contenido recibido: {data.content}")

        # Procesar contenido (en este caso, solo lo retornamos)
        # Aquí podrías agregar lógica adicional:
        # - Guardar en base de datos
        # - Procesar con IA
        # - Validaciones adicionales
        processed_content = data.content

        # Generar timestamp
        current_timestamp = datetime.utcnow()

        # Crear respuesta
        response = F1ExemploResponse(
            content=processed_content,
            timestamp=current_timestamp
        )

        logger.info(f"Contenido procesado exitosamente: {processed_content}")

        return response

    except ValueError as e:
        logger.error(f"Error de validación: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Error inesperado: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error interno del servidor"
        )
```

#### 3. Registro en Main (main.py)

```python
# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1 import f1_exemplo  # Importar nuevo router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="API Backend - Gestor de Cobro"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(
    f1_exemplo.router,
    prefix="/api/v1/f1-exemplo",
    tags=["f1-exemplo"]
)

@app.get("/")
def root():
    return {"message": "API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
```

## Dependencias

### Requiere del Frontend:

**Request esperado:**
```json
POST /api/v1/f1-exemplo/process
{
  "content": "Hola mundo"
}
```

### Dependencias Técnicas:

**Librerías ya instaladas:**
- FastAPI
- Pydantic
- Uvicorn

**No requiere instalaciones adicionales**

## Consideraciones Técnicas

### Validación
- `content` no puede estar vacío (min_length=1)
- `content` no puede exceder 500 caracteres (max_length=500)
- Se elimina whitespace al inicio y final
- Se valida que no sea solo espacios en blanco

### Performance
- Endpoint simple sin consultas a BD
- Respuesta inmediata (< 10ms)
- Sin procesamiento pesado

### Seguridad
- Validación de input con Pydantic
- Manejo de errores apropiado
- Logging de requests (sin datos sensibles)

### Escalabilidad
- Stateless endpoint (sin sesión)
- Puede escalar horizontalmente
- Si se requiere persistencia, agregar BD después

## Testing

### Casos de Prueba

1. **Envío exitoso**
   - **Given**: Request válido con `{"content": "Hola"}`
   - **When**: POST /api/v1/f1-exemplo/process
   - **Then**: Status 200, retorna content y timestamp

2. **Contenido vacío**
   - **Given**: Request con `{"content": ""}`
   - **When**: POST /api/v1/f1-exemplo/process
   - **Then**: Status 422, error de validación

3. **Solo espacios**
   - **Given**: Request con `{"content": "   "}`
   - **When**: POST /api/v1/f1-exemplo/process
   - **Then**: Status 400, error "El contenido no puede estar vacío"

4. **Contenido muy largo**
   - **Given**: Request con content > 500 caracteres
   - **When**: POST /api/v1/f1-exemplo/process
   - **Then**: Status 422, error de validación

### Código de Test (pytest)

```python
# tests/api/test_f1_exemplo.py
from fastapi import status

def test_process_content_success(client):
    """Test envío exitoso de contenido"""
    response = client.post(
        "/api/v1/f1-exemplo/process",
        json={"content": "Hola mundo"}
    )

    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["content"] == "Hola mundo"
    assert "timestamp" in data

def test_process_content_empty(client):
    """Test con contenido vacío"""
    response = client.post(
        "/api/v1/f1-exemplo/process",
        json={"content": ""}
    )

    assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY

def test_process_content_whitespace_only(client):
    """Test con solo espacios en blanco"""
    response = client.post(
        "/api/v1/f1-exemplo/process",
        json={"content": "   "}
    )

    assert response.status_code == status.HTTP_400_BAD_REQUEST

def test_process_content_too_long(client):
    """Test con contenido muy largo"""
    long_content = "a" * 501
    response = client.post(
        "/api/v1/f1-exemplo/process",
        json={"content": long_content}
    )

    assert response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY
```

## Estimación Detallada

| Tarea | Estimación | Complejidad |
|-------|------------|-------------|
| Crear schemas | 15 min | Baja |
| Crear endpoint | 20 min | Baja |
| Registrar router en main.py | 5 min | Baja |
| Testing manual con Swagger | 10 min | Baja |
| Escribir tests unitarios | 10 min | Baja |
| **Total** | **1h** | |

## Criterios de Aceptación

### Funcionales
- [ ] Endpoint recibe contenido correctamente
- [ ] Endpoint valida input
- [ ] Endpoint retorna content + timestamp
- [ ] Timestamp es UTC

### Técnicos
- [ ] Código sigue estándares de FastAPI
- [ ] Schemas con validación Pydantic
- [ ] Manejo de errores apropiado
- [ ] Logging implementado
- [ ] Documentación OpenAPI generada

### Performance
- [ ] Respuesta < 50ms
- [ ] Sin consultas a BD (para este ejemplo)

## Notas Adicionales

### Extensiones Futuras

Si este ejemplo evoluciona, se podría:

1. **Persistir en BD:**
```python
from app.models.f1_exemplo import F1ExemploEntry
from app.services.f1_exemplo_service import f1_exemplo_service

# En el endpoint
entry = f1_exemplo_service.create(db, data.content)
```

2. **Procesar con IA:**
```python
from app.services.openai_service import analyze_sentiment

sentiment = await analyze_sentiment(data.content)
```

3. **Validaciones adicionales:**
```python
from app.utils.content_validator import is_safe_content

if not is_safe_content(data.content):
    raise HTTPException(status_code=400, detail="Contenido no permitido")
```

Pero para este ejemplo simple, no es necesario.

---

**Creado por:** @agent-backend
**Fecha creación:** 2025-01-27
**Versión:** 1.0.0
