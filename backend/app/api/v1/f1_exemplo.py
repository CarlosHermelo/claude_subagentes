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
        # Log del contenido recibido
        logger.info(f"Contenido recibido: {data.content}")

        # Procesar contenido (en este caso, solo lo retornamos)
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
