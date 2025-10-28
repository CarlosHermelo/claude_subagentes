# Sistema de Agentes - Guía de Uso

## Introducción

Este proyecto utiliza un sistema de **3 agentes especializados** para el desarrollo de aplicaciones web full-stack con React + FastAPI. Cada agente tiene responsabilidades específicas y trabaja en conjunto para construir una aplicación de calidad.

## Los 3 Agentes

### 1. Frontend Agent (React)
**Archivo**: `agents/frontend-agent.md`

**Responsabilidades**:
- Desarrollo de componentes React
- Gestión de estado (Context, Zustand, React Query)
- Integración con APIs
- UI/UX con Tailwind CSS
- Routing y navegación

**Cuándo usar**: Cuando necesites crear o modificar componentes de interfaz, páginas, hooks, o cualquier código del cliente.

### 2. Backend Agent (FastAPI)
**Archivo**: `agents/backend-agent.md`

**Responsabilidades**:
- Desarrollo de APIs REST
- Modelos de datos y BD (SQLAlchemy)
- Autenticación y seguridad
- Validación con Pydantic
- Lógica de negocio

**Cuándo usar**: Cuando necesites crear endpoints, modelos de base de datos, servicios, o cualquier lógica del servidor.

### 3. QA Agent (Testing)
**Archivo**: `agents/qa-agent.md`

**Responsabilidades**:
- Tests unitarios (frontend y backend)
- Configuración de testing
- Reportes de cobertura
- Identificación de bugs
- Validación de funcionalidad

**Cuándo usar**: Después de implementar features, para escribir tests o cuando necesites validar que todo funcione correctamente.

## Cómo Usar los Agentes

### Opción 1: Con Claude Code (AI Assistant)

Si estás usando Claude Code, puedes invocar a los agentes mediante el sistema de prompts:

```
"Actuando como Frontend Agent, crea un componente de login con validación de formularios"

"Actuando como Backend Agent, crea un endpoint para registro de usuarios"

"Actuando como QA Agent, escribe tests para el componente de login"
```

O puedes pedirle a Claude que lea el archivo del agente correspondiente:

```
"Lee agents/frontend-agent.md y ayúdame a crear un componente de tabla de usuarios"
```

### Opción 2: Como Guía de Referencia

Usa los archivos markdown como documentación y guía:

1. Abre el archivo del agente que necesites
2. Revisa la sección correspondiente a tu tarea
3. Sigue los patrones y ejemplos de código
4. Consulta los comandos y configuraciones

### Opción 3: Workflow Colaborativo

Para features complejas, involucra a múltiples agentes en secuencia:

**Ejemplo: Implementar sistema de autenticación**

1. **Backend Agent** - Crear endpoints de login/registro y JWT
   ```
   - Leer: agents/backend-agent.md (sección Authentication)
   - Crear: app/api/v1/auth.py
   - Crear: app/core/security.py
   ```

2. **Frontend Agent** - Crear formularios y gestión de sesión
   ```
   - Leer: agents/frontend-agent.md (sección Forms)
   - Crear: src/components/LoginForm.tsx
   - Crear: src/hooks/useAuth.ts
   ```

3. **QA Agent** - Escribir tests de autenticación
   ```
   - Leer: agents/qa-agent.md (sección Backend Tests)
   - Crear: tests/api/test_auth.py
   - Crear: frontend/tests/components/LoginForm.test.tsx
   ```

## Estructura del Proyecto

```
prueba_aplicacion/
├── agents/                      # Documentación de agentes
│   ├── README.md               # Este archivo
│   ├── frontend-agent.md       # Agente Frontend
│   ├── backend-agent.md        # Agente Backend
│   └── qa-agent.md             # Agente QA
├── frontend/                    # Aplicación React
│   ├── src/
│   ├── tests/
│   └── package.json
├── backend/                     # API FastAPI
│   ├── app/
│   ├── tests/
│   └── requirements.txt
└── .env.example                # Plantilla de variables de entorno
```

## Inicialización del Proyecto

### 1. Setup Frontend (React + Vite)

```bash
# Crear proyecto
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install

# Dependencias adicionales
npm install react-router-dom @tanstack/react-query axios zustand
npm install react-hook-form zod @hookform/resolvers
npm install -D tailwindcss postcss autoprefixer
npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom jsdom

# Inicializar Tailwind
npx tailwindcss init -p

# Iniciar dev server
npm run dev
```

Ver detalles completos en: `agents/frontend-agent.md`

### 2. Setup Backend (FastAPI + Python)

```bash
# Crear entorno virtual
mkdir backend && cd backend
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install fastapi uvicorn[standard]
pip install sqlalchemy alembic psycopg2-binary
pip install python-jose[cryptography] passlib[bcrypt]
pip install pydantic-settings python-dotenv
pip install pytest pytest-asyncio httpx

# Crear requirements.txt
pip freeze > requirements.txt

# Iniciar servidor
uvicorn app.main:app --reload --port 8000
```

Ver detalles completos en: `agents/backend-agent.md`

### 3. Configurar Variables de Entorno

```bash
# Copiar plantilla
cp .env.example frontend/.env.local
cp .env.example backend/.env

# Editar con tus valores
# - DATABASE_URL
# - SECRET_KEY
# - etc.
```

## Flujos de Trabajo Comunes

### Crear una Nueva Feature

1. **Planificación**
   - Define qué necesitas en frontend y backend
   - Identifica modelos de datos, endpoints, componentes

2. **Backend First**
   - Backend Agent: Crea modelos en `app/models/`
   - Backend Agent: Crea schemas en `app/schemas/`
   - Backend Agent: Implementa services en `app/services/`
   - Backend Agent: Crea endpoints en `app/api/v1/`
   - Backend Agent: Crea migración con Alembic

3. **Frontend Integration**
   - Frontend Agent: Crea servicios API en `src/services/`
   - Frontend Agent: Implementa hooks con React Query
   - Frontend Agent: Crea componentes UI
   - Frontend Agent: Agrega rutas en router

4. **Testing**
   - QA Agent: Tests de API en `backend/tests/api/`
   - QA Agent: Tests de servicios en `backend/tests/unit/`
   - QA Agent: Tests de componentes en `frontend/tests/components/`
   - QA Agent: Verifica cobertura de código

5. **Integración**
   - Prueba flujo completo
   - Verifica errores en consola
   - Testea con datos reales

### Debug de Problemas

#### Frontend no se conecta al Backend
1. **Frontend Agent**: Verifica `VITE_API_URL` en `.env.local`
2. **Backend Agent**: Verifica configuración CORS en `app/main.py`
3. **Backend Agent**: Asegúrate de que el servidor esté corriendo
4. Revisa la consola del navegador para errores de red

#### Tests Fallando
1. **QA Agent**: Revisa configuración en `vitest.config.ts` o `pytest.ini`
2. **QA Agent**: Verifica que los mocks estén correctamente configurados
3. **QA Agent**: Ejecuta tests en modo verbose (`-v`) para más detalles
4. Lee el stack trace completo del error

#### Errores de Base de Datos
1. **Backend Agent**: Verifica que PostgreSQL esté corriendo
2. **Backend Agent**: Revisa `DATABASE_URL` en `.env`
3. **Backend Agent**: Ejecuta migraciones: `alembic upgrade head`
4. **Backend Agent**: Revisa logs del servidor

## Checklist de Desarrollo

### Antes de Comenzar
- [ ] Leer el archivo del agente correspondiente
- [ ] Entender la estructura del proyecto
- [ ] Verificar que el entorno de desarrollo esté listo

### Durante el Desarrollo
- [ ] Seguir los patrones establecidos en los agentes
- [ ] Mantener separación de responsabilidades
- [ ] Documentar código complejo
- [ ] Hacer commits frecuentes

### Antes de Finalizar
- [ ] Ejecutar linter (ESLint/Ruff)
- [ ] Ejecutar formatter (Prettier/Black)
- [ ] Ejecutar tests
- [ ] Verificar cobertura de código
- [ ] Probar en el navegador/API docs

## Recursos por Agente

### Frontend Agent
- **Docs**: React, Vite, Tailwind CSS, React Query
- **Testing**: Vitest, React Testing Library
- **Tools**: Chrome DevTools, React DevTools

### Backend Agent
- **Docs**: FastAPI, SQLAlchemy, Pydantic, Alembic
- **Testing**: pytest, httpx
- **Tools**: Swagger UI (http://localhost:8000/docs)

### QA Agent
- **Docs**: pytest, Vitest, Testing Library
- **Testing**: Coverage reports, Test runners
- **Tools**: Vitest UI, pytest-cov

## Comunicación entre Agentes

### Frontend ↔ Backend
- **Contratos de API**: Backend define schemas que Frontend consume
- **Tipos compartidos**: Mantener sincronizados TypeScript types con Pydantic schemas
- **CORS**: Backend debe permitir origen del Frontend
- **Error Handling**: Acordar estructura de errores HTTP

### Frontend ↔ QA
- **Test IDs**: Frontend usa `data-testid` para facilitar testing
- **Componentes testables**: Separar lógica de presentación
- **Mocks**: QA configura MSW basado en APIs del Backend

### Backend ↔ QA
- **Fixtures**: Backend provee factories para datos de prueba
- **Test DB**: QA usa SQLite in-memory para tests rápidos
- **Coverage**: Ambos buscan 80%+ de cobertura

## Tips de Productividad

1. **Usa los ejemplos de código**: Copia y adapta los patrones de los agentes
2. **Consulta regularmente**: Los archivos de agentes son tu documentación
3. **Mantén la estructura**: Sigue la organización de carpetas recomendada
4. **Testea temprano**: No dejes tests para el final
5. **Documenta decisiones**: Agrega comentarios en código complejo

## Preguntas Frecuentes

### ¿Debo seguir exactamente la estructura recomendada?
Sí, especialmente al inicio. La estructura está diseñada para ser escalable y mantenible. Puedes adaptarla cuando entiendas bien el sistema.

### ¿Puedo mezclar responsabilidades de agentes?
Evítalo. La separación existe por buenas razones: mantenibilidad, testing, y trabajo en equipo.

### ¿Qué agente uso para configuración general?
- **Configuración de build**: Frontend Agent
- **Variables de entorno**: Backend Agent (para secretos) o Frontend Agent (para configs públicas)
- **CI/CD**: QA Agent (testing) + ambos (deployment)

### ¿Cómo manejo autenticación?
1. Backend Agent: JWT tokens, endpoints de auth
2. Frontend Agent: Login form, token storage, auth context
3. QA Agent: Tests de login, protected routes

## Próximos Pasos

1. **Inicializa el proyecto** siguiendo las instrucciones de setup
2. **Lee el agente que necesites** para tu primera tarea
3. **Implementa una feature simple** para familiarizarte (ej: CRUD básico)
4. **Escribe tests** para esa feature
5. **Itera y mejora** según aprendas

## Soporte

Si necesitas ayuda:
1. Lee el archivo del agente correspondiente
2. Revisa los ejemplos de código
3. Consulta la documentación oficial de las tecnologías
4. Busca en la sección de "Recursos Útiles" de cada agente

---

**Recuerda**: Los agentes son herramientas para ayudarte a ser más productivo y mantener consistencia en el código. ¡Úsalos como guía y adapta según tus necesidades!
