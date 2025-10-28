# Frontend Plan: f1_ejemplo

## Metadata
- **Agente**: @agent-frontend
- **Feature ID**: FEAT-001
- **Fecha**: 2025-01-27
- **Estimación**: 1.5 horas

## Resumen

Crear una página React interactiva que permita al usuario ingresar texto en un input, enviarlo al backend al presionar "Enter", y mostrar el contenido retornado debajo del input.

## Checklist de Tareas

### Tareas Principales

- [ ] Crear página principal `F1Ejemplo.tsx`
  - Estado para input actual
  - Estado para lista de contenidos enviados
  - Estado para loading y errores
  - Formulario con input y botón
  - Lista de contenidos mostrados

- [ ] Crear servicio API `f1_exemplo.ts`
  - Función para enviar contenido al backend
  - Manejo de errores de red

- [ ] Crear componente `InputDisplay.tsx` (opcional)
  - Componente reutilizable para el formulario
  - Props: onSubmit, loading, error

- [ ] Agregar ruta en `router.tsx`
  - Ruta: `/f1-ejemplo`
  - Lazy loading del componente

- [ ] Styling con Tailwind CSS
  - Input estilizado
  - Botón con estados (normal, hover, disabled)
  - Lista de items con diseño limpio
  - Mensajes de error en rojo
  - Indicador de loading

### Tareas Opcionales

- [ ] Animaciones de entrada para los items nuevos
- [ ] Limpiar input automáticamente después de enviar
- [ ] Agregar timestamp local en cada item

## Detalles de Implementación

### Estructura de Archivos

```
frontend/src/
├── pages/
│   └── F1Ejemplo.tsx              # Página principal
├── components/
│   └── f1_ejemplo/
│       └── InputDisplay.tsx       # Componente del formulario (opcional)
├── services/
│   └── f1_exemplo.ts              # Servicio API
└── router.tsx                     # Agregar ruta
```

### Código de Referencia

#### 1. Página Principal (F1Ejemplo.tsx)

```typescript
// src/pages/F1Ejemplo.tsx
import { useState } from 'react';
import { sendContent } from '@/services/f1_exemplo';

interface ContentItem {
  content: string;
  timestamp: string;
}

export const F1Ejemplo = () => {
  const [input, setInput] = useState('');
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await sendContent(input);
      setItems([...items, response]);
      setInput(''); // Limpiar input
    } catch (err) {
      setError('Error al enviar el contenido');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">F1 Ejemplo</h1>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ingresa algo..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? 'Enviando...' : 'Enter'}
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-2">{error}</p>
        )}
      </form>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Contenidos enviados:</h2>

        {items.length === 0 ? (
          <p className="text-gray-500 italic">No hay contenidos aún</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li
                key={index}
                className="p-4 bg-gray-50 border border-gray-200 rounded-lg"
              >
                <p className="text-gray-800">{item.content}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(item.timestamp).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
```

#### 2. Servicio API (f1_exemplo.ts)

```typescript
// src/services/f1_exemplo.ts
import { api } from './api';

export interface F1ExemploResponse {
  content: string;
  timestamp: string;
}

export const sendContent = async (content: string): Promise<F1ExemploResponse> => {
  const response = await api.post<F1ExemploResponse>('/f1-exemplo/process', {
    content,
  });

  return response.data;
};
```

#### 3. Router (router.tsx)

```typescript
// src/router.tsx
import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';

const F1Ejemplo = lazy(() => import('@/pages/F1Ejemplo').then(m => ({ default: m.F1Ejemplo })));

export const router = createBrowserRouter([
  // ... otras rutas
  {
    path: '/f1-ejemplo',
    element: <F1Ejemplo />,
  },
]);
```

## Dependencias

### Requiere del Backend:

**Endpoint:**
- `POST /api/v1/f1-exemplo/process`

**Request:**
```json
{
  "content": "string"
}
```

**Response:**
```json
{
  "content": "string",
  "timestamp": "2025-01-27T10:30:00Z"
}
```

### Dependencias Técnicas:

**Librerías ya instaladas:**
- React
- React Router
- Axios
- Tailwind CSS

**No requiere instalaciones adicionales**

## Consideraciones Técnicas

### Performance
- Usar estado local (no es necesario React Query para este ejemplo simple)
- Lista puede crecer sin límite (considerar paginación si escala)

### UX
- Deshabilitar input y botón mientras se envía
- Limpiar input automáticamente después de enviar
- Mostrar feedback visual de carga
- Mensajes de error claros

### Accesibilidad
- Input con label (aunque sea visualmente oculto)
- Botón con texto descriptivo
- Mensajes de error asociados al input

## Testing

### Casos de Prueba

1. **Renderizado inicial**
   - **Given**: La página carga por primera vez
   - **When**: Usuario visita /f1-ejemplo
   - **Then**: Se muestra input vacío, botón deshabilitado, mensaje "No hay contenidos aún"

2. **Envío exitoso**
   - **Given**: Usuario ingresa "Hola mundo"
   - **When**: Usuario presiona "Enter"
   - **Then**: Se muestra "Hola mundo" en la lista con timestamp

3. **Múltiples envíos**
   - **Given**: Usuario ya envió 2 items
   - **When**: Usuario envía un tercer item
   - **Then**: Los 3 items se muestran en la lista

4. **Error de red**
   - **Given**: Backend está caído
   - **When**: Usuario intenta enviar
   - **Then**: Se muestra mensaje de error, input no se limpia

### Edge Cases

- Input vacío → Botón deshabilitado
- Solo espacios en blanco → Botón deshabilitado
- Backend retorna error 500 → Mensaje de error visible
- Request muy lento → Indicador de loading visible

## Estimación Detallada

| Tarea | Estimación | Complejidad |
|-------|------------|-------------|
| Crear página F1Ejemplo.tsx | 30 min | Baja |
| Crear servicio API | 15 min | Baja |
| Agregar ruta en router | 5 min | Baja |
| Styling con Tailwind | 20 min | Baja |
| Manejo de errores y loading | 15 min | Media |
| Testing manual | 15 min | Baja |
| **Total** | **1h 40min** | |

## Criterios de Aceptación

### Funcionales
- [ ] Input acepta texto
- [ ] Botón "Enter" envía el contenido
- [ ] Contenido se muestra debajo del input
- [ ] Input se limpia después de enviar
- [ ] Múltiples envíos se acumulan en la lista

### Técnicos
- [ ] Código sigue convenciones de React
- [ ] Uso correcto de TypeScript
- [ ] Styling con Tailwind CSS
- [ ] Manejo de estados (loading, error)
- [ ] No hay errores en consola

### UX
- [ ] Botón deshabilitado cuando no hay texto
- [ ] Feedback visual durante loading
- [ ] Mensajes de error claros y visibles

## Notas Adicionales

Este es un ejemplo simple que no requiere:
- Estado global (Zustand/Redux)
- React Query (petición única, no cache necesario)
- Validación compleja de formularios

Para versiones futuras se podría agregar:
- Persistencia en localStorage
- Edición/eliminación de items
- Filtrado de contenidos
- Exportar lista a CSV

---

**Creado por:** @agent-frontend
**Fecha creación:** 2025-01-27
**Versión:** 1.0.0
