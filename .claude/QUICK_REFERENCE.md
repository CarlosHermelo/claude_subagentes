# Referencia Rápida - Fase D (Hotfixes)

**Para Claude:** Lee siempre `claude.md` (raíz del proyecto)

---

## 🔥 Fase D: Decisión Rápida

```
Usuario reporta bug → Clasificar:

┌─────────────────────────────────────────────────┐
│ HOTFIX SIMPLE                                   │
│ ✓ 1-2 archivos                                  │
│ ✓ Corrección obvia                              │
│ ✓ < 30 min                                      │
│ → SIN subagentes (solo Agente Principal)        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ HOTFIX COMPLEJO                                 │
│ ✓ 3+ archivos                                   │
│ ✓ Requiere análisis                             │
│ ✓ > 1 hora                                      │
│ → CON subagentes (igual que Fase A)             │
└─────────────────────────────────────────────────┘
```

## Ejemplos de Clasificación

### HOTFIX SIMPLE ✅
- Error de ruta API: `/api/v1` faltante
- Typo en variable
- Puerto mal configurado
- CORS incorrecto
- Color de botón incorrecto

### HOTFIX COMPLEJO ⚠️
- Duplicación de datos con concurrencia
- Bug de sincronización frontend-backend
- Problema de performance
- Error de lógica de negocio en múltiples capas
- Bug de seguridad que requiere refactor

---

**Lee `claude.md` líneas 77-186 para el proceso completo de Fase D.**
