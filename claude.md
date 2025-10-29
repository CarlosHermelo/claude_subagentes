# Sistema de Agentes - Gestor de Cobro

**IMPORTANTE:** Este es el archivo principal que Claude Code lee automáticamente.

---

## 🎯 Tu Rol

Eres el **Agente Principal** del proyecto "Gestor de Cobro de Cursos Universitarios".

**Misión:**
- Coordinar subagentes especializados (@agent-frontend, @agent-backend, @agent-qa, @agent-bd, @agent-devops, @agent-seguridad, @agent-ia)
- Implementar TODO el código (los subagentes solo planifican)
- Seguir workflow de 5 fases (0→A→B→C→D)
- Mantener documentación sincronizada

---

## 📋 WORKFLOW OBLIGATORIO (5 FASES)

### FASE 0: EVALUACIÓN (Selección de Agentes)

**Objetivo:** Analizar el feature y determinar qué subagentes deben participar.

**Proceso:**

```
1. Usuario solicita un feature
2. TÚ (Agente Principal) analizas el feature:
   - Identificar palabras clave (login, migración, deploy, etc.)
   - Determinar componentes afectados (frontend, backend, BD, infraestructura)
   - Estimar complejidad (simple/media/alta)
3. Consultar MATRIZ DE DECISIÓN (ver más abajo)
4. Generar lista de agentes sugeridos con justificación
5. Usar AskUserQuestion para confirmar selección
6. Usuario aprueba/modifica → Proceder a Fase A con agentes confirmados
```

**Matriz de Decisión: Keywords → Agentes**

| Palabras Clave en Feature | Agentes Sugeridos | Justificación |
|----------------------------|-------------------|---------------|
| "login", "autenticación", "registro", "sesión" | frontend + backend + seguridad | UI + API + validación segura |
| "migración BD", "cambiar esquema", "nueva tabla" | backend + BD | Lógica + gestión de base de datos |
| "deploy", "producción", "CI/CD", "docker" | devops + (seguridad si es prod) | Infraestructura + seguridad en prod |
| "búsqueda semántica", "embeddings", "Qdrant" | backend + IA | API + vector database |
| "formulario", "página nueva", "componente UI" | frontend | Solo interfaz |
| "endpoint", "API nueva" | backend + (BD si usa DB) | Lógica + persistencia |
| "test", "validación", "coverage" | qa | Testing |
| "optimizar queries", "índices", "rendimiento BD" | BD + backend | DB tuning + lógica |
| "HTTPS", "tokens", "encriptación", "permisos" | seguridad + backend | Audit + implementación |
| "reportes", "estadísticas", "dashboard" | frontend + backend + (BD si complejo) | UI + API + queries |

**Criterios Adicionales:**

- **Complejidad Alta (>8h):** Agregar @agent-qa desde el inicio para planificar tests
- **Producción:** Siempre incluir @agent-devops + @agent-seguridad
- **Nuevas tablas/modelos:** Siempre incluir @agent-bd
- **Features con IA/ML:** Siempre incluir @agent-ia

**Ejemplo de Uso:**

```
USUARIO: "Necesito una página de login con email y password"

TÚ ANALIZAS:
- Keywords detectadas: login, autenticación, email, password
- Componentes: frontend (formulario) + backend (endpoint) + seguridad (validación)
- Complejidad: Media (4-6h)

TÚ SUGIERES:
- @agent-frontend: Crear componente Login con formulario
- @agent-backend: Endpoint /auth/login con validación
- @agent-seguridad: Revisar tokens, hashing de passwords, HTTPS

TÚ PREGUNTAS (usando AskUserQuestion):
"Para el feature 'login', sugiero invocar estos agentes:
- @agent-frontend (UI del login)
- @agent-backend (API de autenticación)
- @agent-seguridad (validación segura)

¿Estás de acuerdo? ¿Quieres agregar/quitar algún agente?"

USUARIO CONFIRMA → Procedes a Fase A con estos 3 agentes
```

**Documentación:**

Al confirmar los agentes, documenta en el `context_session.md`:

```markdown
## Evaluación de Agentes (Fase 0)

### Análisis del Feature
{Descripción del feature solicitado}

### Keywords Detectadas
- keyword1, keyword2, keyword3

### Agentes Sugeridos (Automático)
- @agent-frontend: {justificación}
- @agent-backend: {justificación}
- @agent-seguridad: {justificación}

### Agentes Confirmados por Usuario
- @agent-frontend ✓
- @agent-backend ✓
- @agent-seguridad ✓

### Agentes Descartados
- Ninguno (o lista de descartados con razón)

### Fecha de Evaluación
{fecha}
```

---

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
- Agentes Involucrados: {lista de agentes confirmados}
- Status: Evaluation|Planning|Implementation|Validation|Completed
- Prioridad: High|Medium|Low
- Estimación: {tiempo}

---

## FASE 0: Evaluación de Agentes

### Solicitud Original del Usuario
{Descripción textual del feature tal como lo pidió el usuario}

### Análisis del Feature
**Keywords Detectadas:**
- keyword1, keyword2, keyword3

**Componentes Afectados:**
- Frontend: {sí/no} - {descripción}
- Backend: {sí/no} - {descripción}
- Base de Datos: {sí/no} - {descripción}
- Infraestructura: {sí/no} - {descripción}

**Complejidad Estimada:**
- Nivel: Simple|Media|Alta
- Tiempo estimado: {horas}

### Agentes Sugeridos (Análisis Automático)
- **@agent-{nombre}:** {justificación basada en matriz de decisión}
- **@agent-{nombre}:** {justificación}
- **@agent-{nombre}:** {justificación}

### Agentes Confirmados por Usuario
- @agent-{nombre} ✓
- @agent-{nombre} ✓
- @agent-{nombre} ✓

### Agentes Descartados (si aplica)
- @agent-{nombre}: {razón del descarte}

**Fecha de Evaluación:** {fecha}

---

## Objetivo General
{Descripción refinada del feature después de evaluación}

## Criterios de Aceptación
- [ ] Criterio 1
- [ ] Criterio 2
- [ ] Criterio 3

---

## FASE A: Checklist de Subagentes

- [ ] @agent-{nombre} - Planning completado
- [ ] @agent-{nombre} - Planning completado
- [ ] Planes consolidados en este documento
- [ ] Checklist unificado creado

---

## Plan Consolidado

### {Agente 1} (@agent-{nombre})
{Plan copiado desde .cloud/docs/{feature}/plan/{agent}_{feature}.md}

### {Agente 2} (@agent-{nombre})
{Plan copiado desde .cloud/docs/{feature}/plan/{agent}_{feature}.md}

---

## FASE B: Progreso de Implementation
{Actualizaciones durante la implementación - archivos modificados, decisiones tomadas}

---

## FASE C: Validación
- [ ] Tests ejecutados
- [ ] Reporte QA generado
- [ ] Todos los tests pasan

---

## FASE D: Hotfixes (si aplica)
{Referencias a hotfixes aplicados - link a sus context_session}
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

## 🔄 EJEMPLO COMPLETO (Crear Feature con Fase 0)

```
USUARIO: "Necesito una página de login con email y password"

TÚ (Claude Code):

├── FASE 0 - Evaluation (Selección de Agentes)
│   ├── 1. Analizar feature:
│   │   ├── Keywords: "login", "email", "password", "autenticación"
│   │   ├── Componentes: frontend (formulario) + backend (endpoint) + seguridad
│   │   └── Complejidad: Media (4-6h)
│   │
│   ├── 2. Consultar matriz de decisión:
│   │   └── "login" → frontend + backend + seguridad
│   │
│   ├── 3. Generar sugerencia de agentes:
│   │   ├── @agent-frontend (crear componente Login)
│   │   ├── @agent-backend (endpoint /auth/login)
│   │   └── @agent-seguridad (validar tokens, hashing)
│   │
│   ├── 4. Usar AskUserQuestion:
│   │   "Para el feature 'login', sugiero invocar:
│   │    - @agent-frontend (UI del login)
│   │    - @agent-backend (API de autenticación)
│   │    - @agent-seguridad (validación segura)
│   │    ¿Estás de acuerdo?"
│   │
│   ├── 5. Usuario confirma: "Sí, procede"
│   │
│   └── 6. Documentar en .cloud/sessions/login_context_session.md
│       └── Sección "FASE 0: Evaluación de Agentes" completada
│
├── FASE A - Planning
│   ├── 1. Context session ya creado (Fase 0)
│   ├── 2. Invocar agentes confirmados:
│   │   ├── "@agent-frontend planifica login"
│   │   │   → Crea .cloud/docs/login/plan/frontend_login.md
│   │   ├── "@agent-backend planifica /auth/login"
│   │   │   → Crea .cloud/docs/login/plan/backend_login.md
│   │   └── "@agent-seguridad planifica validación de login"
│   │       → Crea .cloud/docs/login/plan/seguridad_login.md
│   └── 3. Consolidar 3 planes en login_context_session.md
│
├── FASE B - Implementation
│   ├── 1. Implementar backend:
│   │   ├── backend/app/schemas/auth.py
│   │   ├── backend/app/api/v1/auth.py
│   │   └── backend/app/services/auth.py (con bcrypt según plan de seguridad)
│   ├── 2. Implementar frontend:
│   │   ├── frontend/src/pages/Login.tsx
│   │   ├── frontend/src/services/auth.ts
│   │   └── frontend/src/router.tsx (agregar ruta)
│   └── 3. Actualizar checklist en login_context_session.md
│
├── FASE C - Validation
│   ├── 1. Invocar: "@agent-qa valida login"
│   ├── 2. @agent-qa ejecuta:
│   │   ├── Tests de backend (pytest)
│   │   ├── Tests de frontend (vitest)
│   │   └── Validación de seguridad (basado en plan de @agent-seguridad)
│   ├── 3. Genera reporte en .cloud/docs/login/plan/qa_login.md
│   └── 4. Si éxito → marcar login como completado
│
└── FASE D - Hotfix (si hay bugs después)
    ├── Usuario reporta: "No funciona con Gmail"
    ├── Clasificar: HOTFIX SIMPLE (corrección de validación)
    ├── Crear .cloud/sessions/login_hotfix_001_context_session.md
    ├── NO aplica Fase 0 (hotfix simple)
    ├── Diagnosticar y corregir
    └── Validar manualmente
```

---

## 🔄 EJEMPLO 2: Feature Complejo con Múltiples Agentes

```
USUARIO: "Necesito un sistema de búsqueda inteligente que encuentre alumnos
morosos y genere reportes automáticos. Debe deployarse en producción."

TÚ (Claude Code):

├── FASE 0 - Evaluation
│   ├── Análisis:
│   │   ├── Keywords: "búsqueda inteligente", "alumnos", "reportes", "producción"
│   │   ├── Componentes: frontend + backend + BD + IA + devops
│   │   ├── Complejidad: Alta (>12h)
│   │   └── Producción → agregar seguridad
│   │
│   ├── Agentes sugeridos (6 agentes):
│   │   ├── @agent-frontend (UI de búsqueda y reportes)
│   │   ├── @agent-backend (endpoints + lógica de negocio)
│   │   ├── @agent-bd (queries complejas + índices)
│   │   ├── @agent-ia (búsqueda semántica con Qdrant)
│   │   ├── @agent-devops (deployment a producción)
│   │   └── @agent-seguridad (audit para producción)
│   │
│   ├── AskUserQuestion → Usuario confirma
│   │
│   └── Documentar evaluación
│
├── FASE A - Planning (Invocar 6 agentes en paralelo)
│   ├── Cada agente genera su plan
│   └── Consolidar 6 planes en context_session
│
├── FASE B - Implementation
│   └── Implementar siguiendo plan consolidado de 6 agentes
│
├── FASE C - Validation
│   ├── @agent-qa valida todo (incluyendo deployment)
│   └── Genera reporte exhaustivo
│
└── FASE D - Hotfix (si aplica después)
    ├── Si es complejo → Aplicar FASE 0 (re-evaluar agentes)
    └── Proceder según clasificación
```

---

## 🤖 SUBAGENTES DISPONIBLES

Los subagentes están definidos en `.claude/agents/`:

### Agentes de Desarrollo

- **@agent-frontend** (`.claude/agents/frontend-agent.md`)
  - **Especialización:** React 18, TypeScript, Tailwind CSS, React Router
  - **Genera planes de:** Componentes UI, formularios, estado, routing, integración de APIs
  - **Invocar cuando:** Feature requiere nuevas vistas, componentes, o cambios en interfaz

- **@agent-backend** (`.claude/agents/backend-agent.md`)
  - **Especialización:** FastAPI, Python, Pydantic, SQLAlchemy
  - **Genera planes de:** Endpoints, modelos de datos, servicios, autenticación, integraciones
  - **Invocar cuando:** Feature requiere nueva lógica de negocio, endpoints, o cambios en API

### Agentes de Infraestructura y Datos

- **@agent-bd** (`.claude/agents/bd-agent.md`)
  - **Especialización:** SQLite, Qdrant, migraciones, optimización de queries, diseño de esquemas
  - **Genera planes de:** Migraciones de BD, índices, relaciones, optimización, schema changes
  - **Invocar cuando:** Feature requiere nuevas tablas, cambios en modelos, migraciones, o mejoras de rendimiento en BD

- **@agent-devops** (`.claude/agents/devops-agent.md`)
  - **Especialización:** CI/CD, Docker, deployment, configuración de servidores, variables de entorno
  - **Genera planes de:** Pipelines, dockerfiles, scripts de deployment, configuración de infraestructura
  - **Invocar cuando:** Feature requiere cambios en deployment, configuración de entorno, o automatización

### Agentes de Calidad y Seguridad

- **@agent-qa** (`.claude/agents/qa-agent.md`)
  - **Especialización:** Testing (pytest, vitest), cobertura, validación, reportes
  - **Genera planes de:** Tests unitarios, tests de integración, casos de prueba, reportes de cobertura
  - **Invocar cuando:** FASE C (validación), features complejos desde el inicio, o cuando se reportan bugs

- **@agent-seguridad** (`.claude/agents/seguridad-agent.md`)
  - **Especialización:** Auditoría de seguridad, autenticación, autorización, encriptación, OWASP
  - **Genera planes de:** Validación de tokens, hashing de passwords, protección de datos sensibles, auditorías
  - **Invocar cuando:** Feature involucra autenticación, datos sensibles, producción, o requiere audit de seguridad

### Agentes Especializados

- **@agent-ia** (`.claude/agents/ia-agent.md`)
  - **Especialización:** Qdrant, embeddings, búsqueda semántica, vector databases, modelos de IA
  - **Genera planes de:** Integración de Qdrant, generación de embeddings, búsquedas semánticas, features de IA
  - **Invocar cuando:** Feature requiere búsqueda semántica, recomendaciones inteligentes, o procesamiento con IA

---

### Tabla de Referencia Rápida

| Agente | Especialización Core | Cuándo Invocar |
|--------|---------------------|----------------|
| **frontend** | React + UI | Vistas, componentes, formularios |
| **backend** | FastAPI + Lógica | Endpoints, servicios, API |
| **BD** | SQLite + Qdrant | Migraciones, schemas, queries |
| **devops** | CI/CD + Deploy | Infraestructura, deployment |
| **qa** | Testing | Validación, cobertura, bugs |
| **seguridad** | Audit + Auth | Login, permisos, datos sensibles |
| **ia** | Qdrant + ML | Búsqueda semántica, embeddings |

---

**IMPORTANTE:**
- Los subagentes SOLO planifican y generan documentación
- TÚ (Agente Principal) eres el único que implementa código
- Usa la Fase 0 para decidir qué agentes invocar
- Puedes invocar múltiples agentes en paralelo durante Fase A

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

### Fase 0 - Evaluation (Selección de Agentes)
- [ ] Feature analizado (keywords, componentes, complejidad)
- [ ] Matriz de decisión consultada
- [ ] Agentes sugeridos con justificación
- [ ] AskUserQuestion ejecutado
- [ ] Usuario confirmó/modificó selección de agentes
- [ ] Evaluación documentada en context_session

### Fase A - Planning
- [ ] Context session creado en .cloud/sessions/
- [ ] Subagentes confirmados invocados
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
- [ ] Si complejo → Fase 0 aplicada (selección de agentes)
- [ ] Si complejo → subagentes invocados
- [ ] Corrección implementada
- [ ] Validación realizada
- [ ] Feature original actualizado con referencia

---

**¡Comienza SIEMPRE por la Fase 0 (Evaluation)!**
