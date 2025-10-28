// src/router.tsx
import { createBrowserRouter } from 'react-router-dom';
import { F1Ejemplo } from './pages/F1Ejemplo';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Gestor de Cobro</h1>
        <p className="text-gray-600">Aplicación de gestión de cobros universitarios</p>
        <div className="mt-6">
          <a href="/f1-ejemplo" className="text-blue-500 hover:underline">
            → Ir a F1 Ejemplo
          </a>
        </div>
      </div>
    ),
  },
  {
    path: '/f1-ejemplo',
    element: <F1Ejemplo />,
  },
]);
