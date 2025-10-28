# Gestor de Cobro de Cursos Universitarios

Aplicación para la gestión y automatización del cobro de cursos universitarios a través de WhatsApp.

## Stack

- **Frontend:** React + TypeScript + Tailwind
- **Backend:** FastAPI + Python
- **Bases de Datos:** SQLite + Qdrant

## Estructura

```
.
├── backend/         # FastAPI
├── frontend/        # React + Vite
├── .claude/         # Sistema de agentes de Claude Code
└── .cloud/          # Documentación de features
```

## Desarrollo con Claude Code

Este proyecto usa un sistema de agentes especializados.

**Para Claude Code:** Lee `claude.md`

**Para humanos:** Lee `.claude/prompts/project.md` para arquitectura completa

## Ejecutar el Proyecto

### Backend
```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm run dev
```

## Features Implementados

- ✅ f1_exemplo - Input con botón que envía contenido al backend
"# claude_subagentes" 
