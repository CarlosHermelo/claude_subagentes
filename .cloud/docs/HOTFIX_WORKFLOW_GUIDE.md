# Guía de Workflow - Fase D: Hotfixes

**Documento:** Guía práctica para ejecutar hotfixes siguiendo el workflow de Planning
**Versión:** 1.0.0
**Fecha:** 2025-10-27

---

## 🔧 ¿Cuándo usar la Fase D?

La Fase D se activa cuando:
- Un bug se detecta **después** de completar la Fase C (Validación)
- Un error se encuentra durante testing manual
- Un problema se reporta en producción
- Se necesita un refinamiento no considerado en el planning original

---

## 🎯 Decisión: ¿Hotfix Simple o Complejo?

### Hotfix Simple
**Usar cuando:**
- ✅ Bug localizado (1-2 archivos)
- ✅ Corrección obvia
- ✅ No requiere cambios arquitecturales
- ✅ Tiempo estimado < 30 minutos

**Ejemplos:**
- Error de ruta en API (`/api/v1` faltante)
- Typo en nombre de variable
- Configuración CORS incorrecta
- Puerto mal configurado
- Color o texto incorrecto en UI

### Hotfix Complejo
**Usar cuando:**
- ⚠️ Bug afecta múltiples componentes
- ⚠️ Requiere análisis de arquitectura
- ⚠️ 3 o más archivos afectados
- ⚠️ Tiempo estimado > 1 hora

**Ejemplos:**
- Bug en lógica de negocio que afecta frontend y backend
- Error de sincronización de estado
- Problema de performance que requiere optimización
- Bug de seguridad que requiere rehacer autenticación

---

## 🚀 Modalidad 1: Hotfix Simple

### Agentes Involucrados
```
@agent-principal (único)
```

### Proceso Paso a Paso

#### 1. Usuario Reporta el Bug
```
Usuario: "Tengo un error al enviar el contenido"
```

#### 2. Agente Principal Crea Context Session
```markdown
# .cloud/sessions/[feature]_hotfix_001_context_session.md

## Metadata
- Parent Feature: f1_exemplo (FEAT-001)
- Modalidad: HOTFIX SIMPLE
- Agentes: @agent-principal
- Estimación: 15 minutos
```

#### 3. FASE A - Diagnóstico (por @agent-principal)
```
@agent-principal:
├── Lee el código del frontend
├── Lee el código del backend
├── Identifica la causa raíz
└── Documenta en el hotfix context_session
```

#### 4. FASE B - Corrección (por @agent-principal)
```
@agent-principal:
├── Aplica el cambio mínimo necesario
├── Actualiza 1-2 archivos
└── Documenta cambios en hotfix context_session
```

#### 5. FASE C - Validación (por @agent-principal)
```
@agent-principal:
├── Pide al usuario que pruebe manualmente
├── Usuario confirma: "Funciona!"
└── Marca hotfix como completado
```

#### 6. Sincronización de Documentación
```
@agent-principal:
├── Actualiza [feature]_context_session.md
│   └── Agrega sección "Hotfixes Post-Validación"
└── Documenta lecciones aprendidas
```

### Ejemplo Real: HOTFIX-001 (f1_exemplo)

**Comando del usuario:**
> "Tengo un error al enviar el contenido"

**Acciones ejecutadas:**
1. ✅ Diagnosticó: Ruta del API incorrecta
2. ✅ Corrigió: 1 línea en `frontend/src/services/f1_exemplo.ts`
3. ✅ Validó: Usuario confirmó que funciona
4. ✅ Documentó: Creó hotfix context_session y actualizó feature original

**Archivos creados:**
- `.cloud/sessions/f1_exemplo_hotfix_001_context_session.md`
- `.cloud/docs/f1_exemplo/FASE_D_REFINAMIENTO.md`

**Archivos actualizados:**
- `.cloud/sessions/f1_ejemplo_context_session.md` (agregada sección de hotfix)
- `frontend/src/services/f1_exemplo.ts` (corrección aplicada)

**Tiempo total:** ~15 minutos

---

## 🔥 Modalidad 2: Hotfix Complejo

### Agentes Involucrados
```
@agent-principal + subagentes especializados + @agent-qa
```

### Proceso Paso a Paso

#### 1. Usuario Reporta el Bug
```
Usuario: "Cuando dos usuarios envían contenido al mismo tiempo,
se duplican los items en la lista del frontend"
```

#### 2. Agente Principal Crea Context Session
```markdown
# .cloud/sessions/[feature]_hotfix_002_context_session.md

## Metadata
- Parent Feature: f1_exemplo (FEAT-001)
- Modalidad: HOTFIX COMPLEJO
- Agentes: @agent-principal, @agent-frontend, @agent-backend, @agent-qa
- Estimación: 2-3 horas
```

#### 3. FASE A - Planning con Subagentes

**Paso 3.1: Agente Principal Invoca Subagentes**
```
@agent-principal:
"@agent-frontend analiza el problema de duplicación de items
en el estado de React cuando múltiples requests concurrentes
llegan al mismo tiempo. Genera tu plan en
.cloud/docs/f1_exemplo/plan/frontend_hotfix_002.md"

"@agent-backend analiza si el endpoint /process tiene race
conditions o falta de idempotencia. Genera tu plan en
.cloud/docs/f1_exemplo/plan/backend_hotfix_002.md"
```

**Paso 3.2: Subagentes Generan Planes**
```
@agent-frontend crea:
└── .cloud/docs/f1_exemplo/plan/frontend_hotfix_002.md
    ├── Análisis: Estado no usa IDs únicos
    ├── Solución propuesta: Agregar UUID a cada item
    └── Archivos a modificar: F1Ejemplo.tsx, f1_exemplo.ts

@agent-backend crea:
└── .cloud/docs/f1_exemplo/plan/backend_hotfix_002.md
    ├── Análisis: Endpoint no genera IDs únicos
    ├── Solución propuesta: Agregar campo 'id' con UUID
    └── Archivos a modificar: f1_exemplo.py, schemas
```

**Paso 3.3: Agente Principal Consolida**
```
@agent-principal:
├── Lee ambos planes
├── Fusiona en una solución coherente
├── Actualiza hotfix_002_context_session.md con checklist consolidado
└── Plan listo para implementación
```

#### 4. FASE B - Implementation (Solo @agent-principal)

```
@agent-principal implementa siguiendo el plan consolidado:
├── Backend:
│   ├── Agrega 'id: UUID' al schema F1ExemploResponse
│   ├── Genera UUID en el endpoint /process
│   └── Actualiza tests para verificar ID único
├── Frontend:
│   ├── Agrega campo 'id' a la interface ContentItem
│   ├── Usa 'id' como key en lugar de index
│   └── Actualiza tests para verificar IDs
└── Documenta cada cambio en hotfix context_session
```

#### 5. FASE C - Validation (por @agent-qa)

**Paso 5.1: Agente Principal Invoca QA**
```
@agent-principal:
"@agent-qa ejecuta la suite completa de tests para hotfix_002.
Verifica especialmente:
- Tests de concurrencia
- Tests de unicidad de IDs
- Tests de duplicación de items
Genera reporte en .cloud/docs/f1_exemplo/plan/qa_hotfix_002.md"
```

**Paso 5.2: @agent-qa Ejecuta Tests**
```
@agent-qa:
├── Ejecuta tests del backend
├── Ejecuta tests del frontend
├── Prueba manualmente con requests concurrentes
├── Verifica que no hay duplicados
└── Genera reporte completo
```

**Paso 5.3: Análisis de Resultados**
```
Si tests pasan:
├── @agent-qa marca validación como exitosa
└── Continuar a paso 6

Si tests fallan:
├── @agent-qa documenta fallos en reporte
├── Volver a FASE B para corregir
└── Re-ejecutar FASE C
```

#### 6. Sincronización de Documentación

```
@agent-principal:
├── Actualiza [feature]_context_session.md
│   └── Agrega HOTFIX-002 a sección de correcciones
├── Actualiza qa_[feature].md
│   └── Agrega resultados de re-validación
├── Documenta lecciones aprendidas
│   └── "Necesitamos IDs únicos para evitar duplicados"
└── Marca hotfix como completado
```

---

## 📋 Cómo Invocar Subagentes en la Fase D

### Sintaxis de Invocación

#### Para Hotfix Simple (NO requiere invocación)
```
Usuario: "Tengo un error X"
  ↓
@agent-principal maneja todo directamente
  ↓
Sin invocación de subagentes
```

#### Para Hotfix Complejo (SÍ requiere invocación)

**Invocar Frontend:**
```
@agent-principal:
"@agent-frontend, analiza el problema de [descripción del bug]
en el componente [nombre]. Necesito que generes un plan en
.cloud/docs/[feature]/plan/frontend_hotfix_[n].md que incluya:
- Análisis del problema
- Causa raíz
- Solución propuesta
- Archivos a modificar
- Estimación de tiempo"
```

**Invocar Backend:**
```
@agent-principal:
"@agent-backend, analiza el problema de [descripción del bug]
en el endpoint [ruta]. Necesito que generes un plan en
.cloud/docs/[feature]/plan/backend_hotfix_[n].md que incluya:
- Análisis del problema
- Causa raíz
- Solución propuesta
- Archivos a modificar
- Consideraciones de seguridad/performance
- Estimación de tiempo"
```

**Invocar QA (siempre en hotfix complejo):**
```
@agent-principal:
"@agent-qa, valida la corrección del hotfix [n] para [feature].
Ejecuta:
- Suite completa de tests (backend + frontend)
- Tests específicos de [área afectada]
- Testing manual del flujo [nombre del flujo]
Genera reporte en .cloud/docs/[feature]/plan/qa_hotfix_[n].md"
```

---

## 🎯 Checklist de Decisión

**Cuando un usuario reporta un bug, usa esta checklist:**

```
[ ] 1. ¿Es un bug post-validación? (después de Fase C)
      → Sí: Continuar con Fase D
      → No: Volver a Fase B o C según corresponda

[ ] 2. ¿Cuántos archivos afecta?
      → 1-2 archivos: HOTFIX SIMPLE
      → 3+ archivos: HOTFIX COMPLEJO

[ ] 3. ¿Es una corrección obvia?
      → Sí: HOTFIX SIMPLE
      → No: HOTFIX COMPLEJO

[ ] 4. ¿Requiere análisis de arquitectura?
      → No: HOTFIX SIMPLE
      → Sí: HOTFIX COMPLEJO

[ ] 5. ¿Tiempo estimado?
      → < 30 min: HOTFIX SIMPLE
      → > 1 hora: HOTFIX COMPLEJO
```

**Resultado:**
- **HOTFIX SIMPLE:** Solo @agent-principal, sin invocar subagentes
- **HOTFIX COMPLEJO:** Invocar subagentes según área afectada

---

## 📊 Comparación de Modalidades

| Aspecto | Hotfix Simple | Hotfix Complejo |
|---------|---------------|-----------------|
| **Agentes** | Solo @agent-principal | @agent-principal + subagentes + @agent-qa |
| **Archivos** | 1-2 | 3+ |
| **Tiempo** | < 30 min | > 1 hora |
| **Planning** | Diagnóstico directo | Planes de subagentes + consolidación |
| **Implementation** | @agent-principal | @agent-principal |
| **Validation** | Manual por usuario | @agent-qa con tests automatizados |
| **Documentación** | Context session + actualizar feature | Context session + planes de subagentes + reporte QA + actualizar feature |

---

## 🎓 Ejemplos Prácticos

### Ejemplo 1: Hotfix Simple ✅
**Bug:** "El botón está deshabilitado cuando debería estar habilitado"

**Clasificación:**
- 1 archivo afectado (componente React)
- Corrección obvia (lógica de disabled incorrecta)
- < 15 minutos

**Proceso:**
```
@agent-principal:
├── Diagnóstico: disabled={!input} debería ser disabled={loading || !input.trim()}
├── Corrección: 1 línea en F1Ejemplo.tsx
├── Validación: Usuario prueba manualmente
└── Documentación: Actualiza context_session
```

**Sin invocación de subagentes** ✅

### Ejemplo 2: Hotfix Complejo ⚠️
**Bug:** "Los datos no se sincronizan correctamente entre tabs del navegador"

**Clasificación:**
- Múltiples archivos afectados (estado, API, storage)
- Requiere implementar WebSocket o localStorage
- 2-3 horas estimadas

**Proceso:**
```
@agent-principal:
├── Crea hotfix_003_context_session.md
├── Invoca @agent-frontend: "Analiza sincronización de estado"
├── Invoca @agent-backend: "Evalúa si necesitamos WebSocket"
├── Consolida planes
├── Implementa solución
└── Invoca @agent-qa: "Valida sincronización entre tabs"
```

**Con invocación de subagentes** ⚠️

---

## 💡 Mejores Prácticas

1. **Siempre clasificar primero:** Simple vs Complejo
2. **No invocar subagentes innecesariamente:** Si es simple, @agent-principal maneja todo
3. **Documentar TODO:** Incluso hotfixes simples necesitan context_session
4. **Actualizar feature original:** Siempre agregar referencia al hotfix
5. **Lecciones aprendidas:** Documentar por qué no se detectó antes
6. **Sincronizar:** Mantener toda la documentación actualizada

---

**Versión:** 1.0.0
**Última actualización:** 2025-10-27
**Mantenido por:** Agente Principal
