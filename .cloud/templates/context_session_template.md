# Context Session: [Feature Name]

## Metadata
- **Feature ID**: FEAT-XXX
- **Fecha Inicio**: YYYY-MM-DD
- **Agentes Involucrados**: @agent-frontend, @agent-backend, @agent-qa
- **Status**: [Planning | Implementation | Validation | Completed]
- **Prioridad**: [High | Medium | Low]
- **Estimación**: X horas/días

## Objetivo General

[Descripción detallada del feature a implementar]

**Problema que resuelve:**
[Descripción del problema actual]

**Solución propuesta:**
[Cómo este feature soluciona el problema]

**Criterios de Aceptación:**
- [ ] Criterio 1
- [ ] Criterio 2
- [ ] Criterio 3

## Checklist de Subagentes

- [ ] @agent-frontend - Planning completado
- [ ] @agent-backend - Planning completado
- [ ] @agent-qa - Planning completado
- [ ] Implementation completada
- [ ] Validation completada

## Plan Consolidado

### Frontend (@agent-frontend)

**Ubicación del plan:** `.cloud/docs/[feature]/plan/frontend_[feature].md`

**Tareas:**
- [ ] Tarea frontend 1
- [ ] Tarea frontend 2
- [ ] Tarea frontend 3

**Componentes a crear/modificar:**
- `components/`
- `pages/`
- `hooks/`

**Dependencias:**
- Requiere endpoints del backend: [listar]

### Backend (@agent-backend)

**Ubicación del plan:** `.cloud/docs/[feature]/plan/backend_[feature].md`

**Tareas:**
- [ ] Tarea backend 1
- [ ] Tarea backend 2
- [ ] Tarea backend 3

**Endpoints a crear:**
- `GET /api/v1/...`
- `POST /api/v1/...`

**Modelos/Schemas:**
- `models/`
- `schemas/`

**Servicios:**
- `services/`

**Migraciones:**
- [ ] Crear migración: [descripción]

### QA (@agent-qa)

**Ubicación del plan:** `.cloud/docs/[feature]/plan/qa_[feature].md`

**Tareas:**
- [ ] Tarea QA 1
- [ ] Tarea QA 2
- [ ] Tarea QA 3

**Tests a crear:**
- Frontend: `tests/components/`
- Backend: `tests/api/`

**Objetivos de cobertura:**
- Frontend: 80%+
- Backend: 80%+

## Progreso

### 2025-XX-XX HH:MM - Inicio de Planificación

**Estado:** Planning iniciado

**Acciones:**
- Context session creado
- Subagentes invocados

---

### [Fecha] - [Evento]

**Estado:** [Planning | Implementation | Validation]

**Completado:**
- [x] Tarea completada 1
- [x] Tarea completada 2

**En Progreso:**
- [ ] Tarea en progreso (XX%)

**Bloqueado:**
- [ ] Tarea bloqueada - Razón: [descripción]

**Decisiones Tomadas:**
- Decisión 1: [justificación]
- Decisión 2: [justificación]

**Notas:**
[Cualquier observación relevante]

---

## Implementación

### Archivos Creados

**Frontend:**
- `path/to/file.tsx` - [descripción]
- `path/to/file.ts` - [descripción]

**Backend:**
- `app/path/to/file.py` - [descripción]
- `alembic/versions/XXX_description.py` - [migración]

**Tests:**
- `tests/path/to/test.py` - [descripción]

### Cambios en Archivos Existentes

- `archivo.tsx` - [qué se modificó]
- `archivo.py` - [qué se modificó]

### Comandos Ejecutados

```bash
# Frontend
npm install [package]
npm run dev

# Backend
pip install [package]
alembic revision --autogenerate -m "descripción"
alembic upgrade head
uvicorn app.main:app --reload

# Tests
pytest tests/
npm run test
```

## Validación

### QA Report

**Ubicación:** `.cloud/docs/[feature]/plan/qa_[feature].md`

**Test Results:**
```
Frontend Tests:
  ✓ Test 1
  ✓ Test 2
  ✗ Test 3 (Bug #XXX)

Backend Tests:
  ✓ Test 1
  ✓ Test 2

Total: XX passed, XX failed
```

**Coverage:**
- Frontend: XX%
- Backend: XX%

**Bugs Found:**
- [ ] Bug #001: [descripción] - [Severity: Critical | High | Medium | Low]
- [ ] Bug #002: [descripción] - [Severity]

**Status:** [✓ PASSED | ✗ FAILED | ⚠ PASSED WITH ISSUES]

## Cierre

### Status Final

**Estado:** [✓ COMPLETED | ✗ CANCELLED | ⚠ COMPLETED WITH PENDING ITEMS]

**Fecha Completado:** YYYY-MM-DD

**Duración Total:** XX horas/días

### Resumen

**Implementado:**
- ✓ Funcionalidad 1
- ✓ Funcionalidad 2
- ✓ Funcionalidad 3

**Tests:**
- Total tests: XX
- Tests pasando: XX
- Cobertura promedio: XX%

**Métricas:**
- Líneas de código agregadas: +XXX
- Archivos creados: XX
- Archivos modificados: XX

### Pendientes (si aplica)

- [ ] Tarea pendiente 1
- [ ] Tarea pendiente 2

### Mejoras Futuras

- Mejora sugerida 1
- Mejora sugerida 2

### Lecciones Aprendidas

**Qué funcionó bien:**
- [Observación positiva]

**Qué mejorar:**
- [Área de mejora]

**Recomendaciones:**
- [Recomendación para futuros features]

## Referencias

**Issues relacionados:**
- Issue #XXX: [descripción]

**PRs/Commits:**
- PR #XXX: [título]
- Commit: [hash] - [mensaje]

**Documentación:**
- [Link a docs]

**Context Sessions relacionados:**
- `.cloud/sessions/related-feature_context_session.md`

---

**Creado por:** [Nombre del agente/developer]
**Última actualización:** YYYY-MM-DD HH:MM:SS
**Versión del template:** 1.0.0
