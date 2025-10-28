# [Agente] Plan: [Feature Name]

## Metadata
- **Agente**: @agent-[frontend|backend|qa]
- **Feature ID**: FEAT-XXX
- **Fecha**: YYYY-MM-DD
- **Estimación**: X horas

## Resumen

[Breve descripción de lo que este agente debe planificar para el feature]

## Checklist de Tareas

### Tareas Principales

- [ ] Tarea principal 1
  - Subtarea 1.1
  - Subtarea 1.2
- [ ] Tarea principal 2
  - Subtarea 2.1
  - Subtarea 2.2
- [ ] Tarea principal 3

### Tareas Opcionales

- [ ] Tarea opcional 1
- [ ] Tarea opcional 2

## Detalles de Implementación

### [Sección específica del agente]

#### Para Frontend Agent:

**Componentes a crear:**
```
src/components/
  └── [feature]/
      ├── Component1.tsx
      ├── Component2.tsx
      └── index.ts
```

**Páginas:**
```
src/pages/
  └── FeaturePage.tsx
```

**Hooks:**
```
src/hooks/
  └── useFeature.ts
```

**Services:**
```
src/services/
  └── featureService.ts
```

**Types:**
```typescript
// src/types/feature.ts
export interface Feature {
  id: number;
  name: string;
  // ...
}
```

#### Para Backend Agent:

**Endpoints:**
```python
# app/api/v1/feature.py

@router.get("/")
def get_features():
    """Descripción"""
    pass

@router.post("/")
def create_feature(data: FeatureCreate):
    """Descripción"""
    pass
```

**Modelos:**
```python
# app/models/feature.py
class Feature(Base):
    __tablename__ = "features"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    # ...
```

**Schemas:**
```python
# app/schemas/feature.py
class FeatureBase(BaseModel):
    name: str

class FeatureCreate(FeatureBase):
    pass

class Feature(FeatureBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
```

**Services:**
```python
# app/services/feature_service.py
class FeatureService:
    @staticmethod
    def get_all(db: Session):
        return db.query(Feature).all()
```

**Migraciones:**
```bash
alembic revision --autogenerate -m "Add features table"
```

#### Para QA Agent:

**Tests Frontend:**
```typescript
// tests/components/Feature.test.tsx
describe('Feature Component', () => {
  it('should render correctly', () => {
    // Test implementation
  });
});
```

**Tests Backend:**
```python
# tests/api/test_feature.py
def test_get_features(client):
    response = client.get("/api/v1/features")
    assert response.status_code == 200
```

**Fixtures:**
```python
# tests/conftest.py
@pytest.fixture
def feature_data():
    return {...}
```

**Mocks:**
```typescript
// tests/mocks/handlers.ts
http.get('/api/v1/features', () => {
  return HttpResponse.json([...])
})
```

## Dependencias

### Requiere de otros agentes:

**De Frontend:**
- [Descripción de lo que se necesita del frontend]

**De Backend:**
- [Descripción de lo que se necesita del backend]
- Endpoints:
  - `GET /api/v1/resource`
  - `POST /api/v1/resource`

**De QA:**
- [Descripción de lo que se necesita de QA]

### Dependencias Técnicas:

**Librerías/Packages:**
```bash
# Frontend
npm install [package]

# Backend
pip install [package]
```

**Servicios Externos:**
- [Servicio externo 1]
- [Servicio externo 2]

**Base de Datos:**
- Tablas necesarias: [listar]
- Índices necesarios: [listar]

## Consideraciones Técnicas

### Performance
- [Consideraciones de rendimiento]

### Seguridad
- [Consideraciones de seguridad]

### Escalabilidad
- [Consideraciones de escalabilidad]

### Accesibilidad (Frontend)
- [Consideraciones de a11y]

### Validaciones (Backend)
- [Validaciones necesarias]

## Testing

### Casos de Prueba

1. **Caso de prueba 1**
   - **Given**: [precondición]
   - **When**: [acción]
   - **Then**: [resultado esperado]

2. **Caso de prueba 2**
   - **Given**: [precondición]
   - **When**: [acción]
   - **Then**: [resultado esperado]

### Edge Cases

- Edge case 1: [descripción]
- Edge case 2: [descripción]

### Coverage Target

- Objetivo de cobertura: XX%
- Áreas críticas que deben tener 100% coverage: [listar]

## Riesgos e Incertidumbres

### Riesgos Identificados

1. **Riesgo 1**: [descripción]
   - **Probabilidad**: [Alta | Media | Baja]
   - **Impacto**: [Alto | Medio | Bajo]
   - **Mitigación**: [cómo mitigarlo]

2. **Riesgo 2**: [descripción]
   - **Probabilidad**: [Alta | Media | Baja]
   - **Impacto**: [Alto | Medio | Bajo]
   - **Mitigación**: [cómo mitigarlo]

### Incertidumbres

- [ ] Incertidumbre 1 - Necesita clarificación
- [ ] Incertidumbre 2 - Necesita investigación

### Preguntas para el Product Owner

- Pregunta 1?
- Pregunta 2?

## Estimación Detallada

| Tarea | Estimación | Complejidad |
|-------|------------|-------------|
| Tarea 1 | X horas | [Alta\|Media\|Baja] |
| Tarea 2 | X horas | [Alta\|Media\|Baja] |
| Tarea 3 | X horas | [Alta\|Media\|Baja] |
| **Total** | **X horas** | |

**Notas sobre estimación:**
- [Factores que afectan la estimación]

## Criterios de Aceptación (Específicos del Agente)

### Funcionales
- [ ] Criterio funcional 1
- [ ] Criterio funcional 2

### Técnicos
- [ ] Código sigue el style guide
- [ ] Tests implementados y pasando
- [ ] Documentación actualizada
- [ ] No hay errores de linter
- [ ] Coverage alcanzado

### Performance
- [ ] Tiempo de respuesta < XXms
- [ ] Tamaño de bundle < XXKB (Frontend)
- [ ] Queries optimizadas (Backend)

## Notas Adicionales

[Cualquier nota adicional relevante para este plan]

## Referencias

- Documentación relevante: [links]
- Ejemplos similares: [links]
- Stack Overflow: [links útiles]

---

**Creado por:** @agent-[nombre]
**Fecha creación:** YYYY-MM-DD
**Última actualización:** YYYY-MM-DD
**Versión:** 1.0.0
