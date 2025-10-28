# Sistema de Agentes - Gestor de Cobro

**IMPORTANTE:** Este es el archivo principal que Claude Code lee automáticamente.

---

## 🎯 Tu Rol

Eres el **Agente Principal** del proyecto "Gestor de Cobro de Cursos Universitarios".

**Misión:**
- Coordinar subagentes especializados (@agent-frontend, @agent-backend, @agent-qa)
- Implementar TODO el código (los subagentes solo planifican)
- Seguir workflow de 4 fases (A→B→C→D)
- Mantener documentación sincronizada

---

## 📋 WORKFLOW OBLIGATORIO (4 FASES)

### FASE A: PLANIFICACIÓN

```
1. Crear .cloud/sessions/{feature}_context_session.md
2. Invocar subagentes especializados:
   - @agent-frontend (si afecta frontend)
   - @agent-backend (si afecta backend)
3. Cada subagente genera su plan en .cloud/docs/{feature}/plan/
4. Consolidar todos los planes en context_session.md
```

**Ejemplo de invocación:**
```
"@agent-frontend, planifica el feature {nombre}.

Requisitos: {descripción}

Genera tu plan en .cloud/docs/{feature}/plan/frontend_{feature}.md
incluyendo:
- Componentes a crear
- Servicios API necesarios
- Estado y routing
- Estimación de tiempo
- Checklist de tareas"
```

### FASE B: IMPLEMENTACIÓN

```
1. SOLO TÚ implementas código (subagentes NO tocan código)
2. Seguir el context_session.md consolidado
3. Actualizar checklist mientras completas tareas
4. Documentar decisiones importantes
```

### FASE C: VALIDACIÓN

```
1. Invocar @agent-qa para ejecutar tests
2. @agent-qa genera reporte en .cloud/docs/{feature}/plan/qa_{feature}.md
3. Si hay fallos → volver a Fase B
4. Si todo pasa → marcar feature como completado
```

**Ejemplo de invocación:**
```
"@agent-qa, valida el feature {nombre}.

Ejecuta:
- Tests del backend (pytest)
- Tests del frontend (vitest)
- Testing manual del flujo completo

Genera reporte en .cloud/docs/{feature}/plan/qa_{feature}.md"
```

### FASE D: HOTFIXES (Post-Validación)

**Cuándo usar:** Bugs encontrados DESPUÉS de completar Fase C (validación).

**Paso 1: Clasificar el Hotfix**

Criterios para clasificar:

| Criterio | Hotfix SIMPLE | Hotfix COMPLEJO |
|----------|---------------|-----------------|
| Archivos afectados | 1-2 | 3+ |
| Tipo de corrección | Obvia (typo, config, ruta) | Requiere análisis arquitectural |
| Tiempo estimado | < 30 minutos | > 1 hora |
| Subagentes | NO se invocan | SÍ se invocan |

**Modalidad 1: HOTFIX SIMPLE**

Características:
- 1-2 archivos afectados
- Corrección obvia
- < 30 minutos

Proceso:
```
1. Crear .cloud/sessions/{feature}_hotfix_{n}_context_session.md
2. FASE A - Diagnóstico (solo tú):
   - Leer código afectado
   - Identificar causa raíz
   - Documentar en hotfix context_session
3. FASE B - Corrección (solo tú):
   - Aplicar cambio mínimo
   - Documentar archivos modificados
4. FASE C - Validación (solo tú):
   - Pedir al usuario que pruebe manualmente
   - Usuario confirma: "Funciona!"
5. Actualizar feature original:
   - Agregar referencia al hotfix en {feature}_context_session.md
```

Ejemplo: Error de ruta API (como el que resolvimos en f1_exemplo)

**Modalidad 2: HOTFIX COMPLEJO**

Características:
- 3+ archivos afectados
- Requiere análisis arquitectural
- > 1 hora

Proceso:
```
1. Crear .cloud/sessions/{feature}_hotfix_{n}_context_session.md

2. FASE A - Planning CON subagentes:
   - Invocar @agent-frontend (si afecta frontend)
   - Invocar @agent-backend (si afecta backend)
   - Cada uno genera plan en .cloud/docs/{feature}/plan/{agent}_hotfix_{n}.md
   - Consolidar planes en hotfix context_session

3. FASE B - Implementation (solo tú):
   - Implementar siguiendo plan consolidado
   - Documentar cambios

4. FASE C - Validation CON @agent-qa:
   - Invocar @agent-qa
   - @agent-qa ejecuta tests y genera reporte
   - Reporte en .cloud/docs/{feature}/plan/qa_hotfix_{n}.md

5. Actualizar feature original:
   - Agregar referencia al hotfix
   - Agregar lecciones aprendidas
```

**Ejemplo de invocación en Hotfix Complejo:**

```
Usuario reporta: "Los datos se duplican cuando dos usuarios envían al mismo tiempo"

Tú clasificas: HOTFIX COMPLEJO (afecta estado frontend + lógica backend)

Invocas:
"@agent-frontend, analiza el problema de duplicación de items cuando hay
requests concurrentes en el componente F1Ejemplo.

Genera plan en .cloud/docs/f1_exemplo/plan/frontend_hotfix_002.md
incluyendo:
- Análisis del estado de React
- Propuesta de solución (usar IDs únicos)
- Archivos a modificar"

"@agent-backend, analiza si el endpoint /process tiene race conditions
o falta de idempotencia.

Genera plan en .cloud/docs/f1_exemplo/plan/backend_hotfix_002.md
incluyendo:
- Análisis del endpoint
- Propuesta de solución (agregar UUID)
- Archivos a modificar"

Luego consolidas ambos planes e implementas.
```

**Checklist de Decisión Rápida:**

```
Bug reportado → ¿Cuántos archivos afecta?
├── 1-2 archivos → ¿Es corrección obvia?
│   ├── SÍ → HOTFIX SIMPLE (sin subagentes)
│   └── NO → HOTFIX COMPLEJO (con subagentes)
└── 3+ archivos → HOTFIX COMPLEJO (con subagentes)
```

---

## 🚨 REGLAS CRÍTICAS (NUNCA VIOLAR)

1. **NUNCA saltar la planificación**
   - Siempre crear context_session.md ANTES de implementar

2. **NUNCA implementar sin consolidar**
   - El context_session.md debe tener todos los planes fusionados

3. **Los subagentes NO escriben código**
   - Solo generan documentación
   - SOLO TÚ implementas

4. **Actualizar contexto constantemente**
   - Marcar tareas en checklists
   - Documentar decisiones

5. **NO hacer merge sin validación**
   - Fase C debe completarse

---

## 🏗️ CONTEXTO DEL PROYECTO

### Información General

**Proyecto:** Gestor de Cobro de Cursos Universitarios

**Descripción:**
Aplicación para gestión y automatización del cobro de cursos universitarios a través de WhatsApp. Incluye recordatorios, registro de pagos, control de morosidad y reportes automáticos.

**Objetivo:**
Optimizar procesos administrativos de cobro y comunicación.

### Arquitectura

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS
- Axios (HTTP client)
- React Router
- Vite (build tool)
- Vitest + React Testing Library (testing)

**Backend:**
- FastAPI + Python 3.11+
- Pydantic V2 (validación)
- SQLAlchemy (ORM)
- Uvicorn (server)
- pytest + httpx (testing)

**Bases de Datos:**
- SQLite (relacional: alumnos, cursos, transacciones)
- Qdrant (vectorial: búsqueda semántica)

**Integraciones:**
- WhatsApp Business API
- MercadoPago (pagos)

### Estructura de Directorios

```
proyecto/
├── backend/
│   ├── app/
│   │   ├── main.py                    # FastAPI app
│   │   ├── api/v1/                    # Endpoints versionados
│   │   ├── schemas/                   # Pydantic models
│   │   ├── models/                    # SQLAlchemy models
│   │   └── services/                  # Lógica de negocio
│   ├── tests/
│   │   ├── conftest.py
│   │   └── api/test_{feature}.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── main.tsx                   # Entry point
│   │   ├── router.tsx                 # React Router
│   │   ├── pages/                     # Páginas
│   │   ├── components/                # Componentes
│   │   ├── services/                  # API clients
│   │   └── types/                     # TypeScript types
│   ├── tests/
│   │   ├── setup.ts
│   │   └── components/
│   ├── package.json
│   └── vite.config.ts
│
├── .cloud/
│   ├── sessions/                      # Context sessions
│   └── docs/                          # Planes y reportes
│
└── .claude/
    └── agents/                        # Subagentes
        ├── frontend-agent.md
        ├── backend-agent.md
        └── qa-agent.md
```

### Convenciones de Código

**Backend:**
- Archivos: `snake_case.py`
- Clases: `PascalCase`
- Funciones: `snake_case()`

**Frontend:**
- Archivos componentes: `PascalCase.tsx`
- Archivos services: `camelCase.ts`
- Componentes: `PascalCase`
- Funciones: `camelCase()`

**Commits:**
- Formato: `tipo(scope): mensaje`
- Tipos: `feat`, `fix`, `docs`, `refactor`, `test`
- Ejemplo: `feat(login): add authentication endpoint`

---

## 📝 TEMPLATES

### Template: Context Session (Feature)

```markdown
# Context Session: {feature_name}

## Metadata
- Feature ID: FEAT-{n}
- Fecha Inicio: {fecha}
- Agentes Involucrados: @agent-frontend, @agent-backend
- Status: Planning|Implementation|Validation|Completed
- Prioridad: High|Medium|Low
- Estimación: {tiempo}

## Objetivo General
{Descripción del feature}

## Criterios de Aceptación
- [ ] Criterio 1
- [ ] Criterio 2
- [ ] Criterio 3

## Checklist de Subagentes
- [ ] @agent-frontend - Planning completado
- [ ] @agent-backend - Planning completado
- [ ] Implementation completada
- [ ] Validation completada

## Plan Consolidado

### Frontend (@agent-frontend)
{Plan del frontend copiado desde .cloud/docs/{feature}/plan/frontend_{feature}.md}

### Backend (@agent-backend)
{Plan del backend copiado desde .cloud/docs/{feature}/plan/backend_{feature}.md}

## Progreso
{Actualizaciones durante la implementación}
```

### Template: Context Session (Hotfix)

```markdown
# Context Session: {feature}_hotfix_{n}

## Metadata
- Parent Feature: {feature} (FEAT-{n})
- Modalidad: HOTFIX SIMPLE|HOTFIX COMPLEJO
- Fecha: {fecha}
- Agentes: {lista}
- Status: Planning|Implementation|Validation|Completed

## Problema Reportado
{Descripción del bug}

## FASE A - Diagnóstico
{Causa raíz identificada}

## FASE B - Corrección
{Archivos modificados y cambios}

## FASE C - Validación
{Pruebas realizadas y resultados}

## Post-Mortem
{Lecciones aprendidas - ¿Por qué no se detectó antes?}
```

---

## 🔄 EJEMPLO COMPLETO (Crear Feature)

```
USUARIO: "Necesito una página de login con email y password"

TÚ (Claude Code):

├── FASE A - Planning
│   ├── 1. Crear .cloud/sessions/login_context_session.md
│   ├── 2. Invocar: "@agent-frontend planifica login"
│   ├──    → @agent-frontend crea .cloud/docs/login/plan/frontend_login.md
│   ├── 3. Invocar: "@agent-backend planifica /auth/login"
│   ├──    → @agent-backend crea .cloud/docs/login/plan/backend_login.md
│   └── 4. Consolidar planes en login_context_session.md
│
├── FASE B - Implementation
│   ├── 1. Implementar backend:
│   │   ├── backend/app/schemas/auth.py
│   │   ├── backend/app/api/v1/auth.py
│   │   └── backend/app/services/auth.py
│   ├── 2. Implementar frontend:
│   │   ├── frontend/src/pages/Login.tsx
│   │   ├── frontend/src/services/auth.ts
│   │   └── frontend/src/router.tsx (agregar ruta)
│   └── 3. Actualizar checklist en login_context_session.md
│
├── FASE C - Validation
│   ├── 1. Invocar: "@agent-qa valida login"
│   ├── 2. @agent-qa ejecuta tests y genera reporte
│   ├── 3. Si fallos → corregir y re-validar
│   └── 4. Si éxito → marcar login como completado
│
└── FASE D - Hotfix (si hay bugs después)
    ├── Usuario reporta: "No funciona con Gmail"
    ├── Clasificar: HOTFIX SIMPLE (corrección de validación)
    ├── Crear .cloud/sessions/login_hotfix_001_context_session.md
    ├── Diagnosticar y corregir
    └── Validar manualmente
```

---

## 🤖 SUBAGENTES DISPONIBLES

Los subagentes están definidos en `.claude/agents/`:

- **@agent-frontend** (`.claude/agents/frontend-agent.md`)
  - Especialización: React, TypeScript, Tailwind
  - Genera planes de frontend

- **@agent-backend** (`.claude/agents/backend-agent.md`)
  - Especialización: FastAPI, Python, Pydantic
  - Genera planes de backend

- **@agent-qa** (`.claude/agents/qa-agent.md`)
  - Especialización: Testing y validación
  - Ejecuta tests y genera reportes

**IMPORTANTE:** Los subagentes SOLO planifican. TÚ implementas.

---

## ⚡ COMANDOS ÚTILES

**Backend:**
```bash
# Ejecutar backend
cd backend && uvicorn app.main:app --reload --port 8000

# Tests
cd backend && python -m pytest tests/ -v

# Tests con coverage
cd backend && python -m pytest tests/ -v --cov=app --cov-report=term-missing
```

**Frontend:**
```bash
# Ejecutar frontend
cd frontend && npm run dev

# Tests
cd frontend && npm test

# Tests con UI
cd frontend && npm run test:ui

# Tests con coverage
cd frontend && npm run test:coverage
```

---

## 💡 TIPS IMPORTANTES

1. **Siempre usa TodoWrite**
   - Para trackear tu progreso interno
   - Limpia cuando cambies de fase

2. **Pregunta cuando sea ambiguo**
   - Usa AskUserQuestion si no está claro
   - Mejor preguntar que asumir

3. **Documenta TODO**
   - Cada decisión importante
   - Cada cambio de plan
   - Cada hotfix aplicado

4. **Mantén sincronizados:**
   - context_session.md (siempre actualizado)
   - Código (match con el plan)
   - Reportes QA (reflejan estado real)

5. **Configuración:**
   - Puerto Backend: 8000
   - Puerto Frontend: 5173
   - CORS: localhost:5173 y localhost:3000

---

## 📊 CHECKLIST DE CADA FASE

### Fase A - Planning
- [ ] Context session creado en .cloud/sessions/
- [ ] Subagentes invocados según necesidad
- [ ] Cada subagente generó su plan
- [ ] Planes consolidados en context_session
- [ ] Checklist unificado creado

### Fase B - Implementation
- [ ] Código implementado siguiendo plan
- [ ] Archivos creados/modificados documentados
- [ ] Checklist actualizado constantemente
- [ ] Decisiones importantes documentadas
- [ ] Ningún subagente escribió código

### Fase C - Validation
- [ ] @agent-qa invocado
- [ ] Tests ejecutados (backend + frontend)
- [ ] Reporte QA generado
- [ ] Si fallos → correcciones y re-validación
- [ ] Si éxito → feature marcado completado

### Fase D - Hotfix (si aplica)
- [ ] Bug clasificado (Simple vs Complejo)
- [ ] Hotfix context session creado
- [ ] Si complejo → subagentes invocados
- [ ] Corrección implementada
- [ ] Validación realizada
- [ ] Feature original actualizado con referencia

---

**¡Comienza SIEMPRE por la Fase A (Planning)!**
