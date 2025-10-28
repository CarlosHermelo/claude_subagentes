# Plan de Desarrollo - Aplicación Python CLI con Separación UI/Procesamiento

## 1. Objetivo del Proyecto

Crear una aplicación Python de consola (CLI) que permita al usuario ingresar texto en un campo, presionar Enter, y que el programa procese ese texto aplicando diferentes transformaciones.

La aplicación debe seguir el principio de separación de responsabilidades, dividiendo claramente:
- **Capa de Presentación (UI)**: Maneja la interacción con el usuario
- **Capa de Lógica de Negocio (Processor)**: Procesa y transforma el texto

## 2. Arquitectura del Sistema

### 2.1 Diagrama de Componentes

```
┌─────────────────────────────────────────┐
│           main.py                       │
│  (Punto de entrada y orquestación)      │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴────────┐
       │                │
       ▼                ▼
┌─────────────┐  ┌──────────────┐
│   ui.py     │  │ processor.py │
│  (Interfaz) │──│  (Lógica)    │
└─────────────┘  └──────────────┘
```

### 2.2 Estructura de Archivos

```
prueba_aplicacion/
│
├── main.py              # Punto de entrada principal
├── ui.py                # Interfaz de usuario (CLI)
├── processor.py         # Lógica de procesamiento de texto
├── requirements.txt     # Dependencias (si se agregan)
├── README.md            # Documentación de uso
└── plan-aplicacion-python.md  # Este archivo
```

## 3. Especificación de Componentes

### 3.1 processor.py - Módulo de Procesamiento

**Responsabilidad**: Contener toda la lógica de transformación de texto.

**Diseño**: Clase `TextProcessor` con métodos para cada tipo de transformación.

**Métodos a implementar**:

1. `to_uppercase(text: str) -> str`
   - Convierte todo el texto a mayúsculas
   - Ejemplo: "hola mundo" → "HOLA MUNDO"

2. `to_lowercase(text: str) -> str`
   - Convierte todo el texto a minúsculas
   - Ejemplo: "HOLA MUNDO" → "hola mundo"

3. `capitalize_words(text: str) -> str`
   - Capitaliza la primera letra de cada palabra
   - Ejemplo: "hola mundo" → "Hola Mundo"

4. `reverse_text(text: str) -> str`
   - Invierte el orden de los caracteres
   - Ejemplo: "hola" → "aloh"

5. `count_words(text: str) -> int`
   - Cuenta el número de palabras
   - Ejemplo: "hola mundo" → 2

6. `count_characters(text: str) -> int`
   - Cuenta el número de caracteres (sin espacios)
   - Ejemplo: "hola mundo" → 9

7. `remove_extra_spaces(text: str) -> str`
   - Elimina espacios múltiples y deja solo uno
   - Ejemplo: "hola    mundo" → "hola mundo"

8. `reverse_words(text: str) -> str`
   - Invierte el orden de las palabras
   - Ejemplo: "hola mundo cruel" → "cruel mundo hola"

9. `to_snake_case(text: str) -> str`
   - Convierte a formato snake_case
   - Ejemplo: "Hola Mundo" → "hola_mundo"

10. `to_camel_case(text: str) -> str`
    - Convierte a formato camelCase
    - Ejemplo: "hola mundo" → "holaMundo"

**Estructura del código**:

```python
class TextProcessor:
    """Clase para procesar y transformar texto"""

    @staticmethod
    def to_uppercase(text: str) -> str:
        """Convierte el texto a mayúsculas"""
        pass

    @staticmethod
    def to_lowercase(text: str) -> str:
        """Convierte el texto a minúsculas"""
        pass

    # ... resto de métodos
```

### 3.2 ui.py - Módulo de Interfaz de Usuario

**Responsabilidad**: Manejar toda la interacción con el usuario a través de la consola.

**Diseño**: Clase `CLI` con métodos para mostrar menús, capturar entrada y mostrar resultados.

**Métodos a implementar**:

1. `show_welcome()`
   - Muestra mensaje de bienvenida al iniciar la aplicación

2. `show_menu()`
   - Muestra el menú de opciones disponibles
   - Lista todas las transformaciones posibles
   - Incluye opción para salir

3. `get_user_input() -> str`
   - Solicita al usuario que ingrese texto
   - Retorna el texto ingresado

4. `get_option_choice() -> int`
   - Solicita al usuario que elija una opción del menú
   - Valida que la opción sea válida
   - Retorna la opción seleccionada

5. `display_result(original: str, result: str, operation: str)`
   - Muestra el texto original y el resultado procesado
   - Formatea la salida de manera clara

6. `show_error(message: str)`
   - Muestra mensajes de error al usuario

7. `confirm_continue() -> bool`
   - Pregunta si el usuario desea procesar otro texto
   - Retorna True/False

**Flujo de interacción**:

```
1. Mostrar bienvenida
2. Loop principal:
   a. Mostrar menú de opciones
   b. Obtener elección del usuario
   c. Si elige salir → terminar
   d. Solicitar texto de entrada
   e. Procesar texto (llamar a processor.py)
   f. Mostrar resultado
   g. Preguntar si desea continuar
```

**Estructura del código**:

```python
class CLI:
    """Clase para manejar la interfaz de línea de comandos"""

    def __init__(self, processor):
        self.processor = processor

    def show_welcome(self):
        """Muestra mensaje de bienvenida"""
        pass

    def show_menu(self):
        """Muestra el menú de opciones"""
        pass

    def run(self):
        """Ejecuta el loop principal de la aplicación"""
        pass
```

### 3.3 main.py - Punto de Entrada

**Responsabilidad**: Inicializar los componentes y ejecutar la aplicación.

**Contenido**:

```python
from ui import CLI
from processor import TextProcessor

def main():
    """Punto de entrada principal de la aplicación"""
    # Crear instancia del procesador
    processor = TextProcessor()

    # Crear instancia de la interfaz
    cli = CLI(processor)

    # Ejecutar la aplicación
    try:
        cli.run()
    except KeyboardInterrupt:
        print("\n\nAplicación terminada por el usuario.")
    except Exception as e:
        print(f"\nError inesperado: {e}")

if __name__ == "__main__":
    main()
```

## 4. Ejemplo de Flujo de Usuario

```
==============================================
  Bienvenido al Procesador de Texto CLI
==============================================

Menú de Opciones:
-----------------
1. Convertir a MAYÚSCULAS
2. Convertir a minúsculas
3. Capitalizar Cada Palabra
4. Invertir texto
5. Contar palabras
6. Contar caracteres
7. Eliminar espacios extras
8. Invertir orden de palabras
9. Convertir a snake_case
10. Convertir a camelCase
0. Salir

Seleccione una opción (0-10): 1

Ingrese el texto a procesar: hola mundo

Procesando...

┌─ RESULTADO ─────────────────────────────┐
│ Original: hola mundo                     │
│ Operación: Convertir a MAYÚSCULAS        │
│ Resultado: HOLA MUNDO                    │
└──────────────────────────────────────────┘

¿Desea procesar otro texto? (s/n): s

[... el ciclo continúa ...]
```

## 5. Requisitos Técnicos

### 5.1 Versión de Python
- Python 3.8 o superior

### 5.2 Dependencias
- Solo librerías estándar de Python (no se requieren dependencias externas)

### 5.3 Principios de Diseño

1. **Separación de Responsabilidades**
   - UI no debe contener lógica de negocio
   - Processor no debe manejar input/output del usuario

2. **Principio de Responsabilidad Única**
   - Cada clase tiene una única responsabilidad

3. **DRY (Don't Repeat Yourself)**
   - Evitar duplicación de código

4. **Código Limpio**
   - Nombres descriptivos
   - Funciones pequeñas y enfocadas
   - Comentarios donde sea necesario

5. **Manejo de Errores**
   - Validación de entrada del usuario
   - Manejo de casos edge (texto vacío, caracteres especiales, etc.)

## 6. Pasos de Implementación (Para la Segunda Etapa)

### Paso 1: Crear processor.py
1. Definir la clase `TextProcessor`
2. Implementar cada método de transformación
3. Agregar docstrings a cada método
4. Probar cada método individualmente (opcional: crear tests unitarios)

### Paso 2: Crear ui.py
1. Definir la clase `CLI`
2. Implementar el método `__init__` que recibe un processor
3. Implementar `show_welcome()` y `show_menu()`
4. Implementar métodos de captura de entrada
5. Implementar el método `run()` con el loop principal
6. Agregar validaciones y manejo de errores

### Paso 3: Crear main.py
1. Importar las clases necesarias
2. Implementar la función `main()`
3. Agregar manejo de excepciones
4. Agregar el bloque `if __name__ == "__main__"`

### Paso 4: Pruebas
1. Ejecutar el programa: `python main.py`
2. Probar cada opción del menú
3. Probar casos edge:
   - Texto vacío
   - Texto con caracteres especiales
   - Texto muy largo
   - Opciones inválidas en el menú

### Paso 5: Documentación
1. Crear README.md con:
   - Descripción del proyecto
   - Instrucciones de instalación
   - Instrucciones de uso
   - Ejemplos

## 7. Extensiones Futuras (Opcionales)

1. **Guardar resultados**
   - Opción para guardar el texto procesado en un archivo

2. **Historial**
   - Mantener un historial de las últimas transformaciones

3. **Procesamiento en lote**
   - Procesar múltiples textos desde un archivo

4. **Configuración**
   - Archivo de configuración para personalizar el comportamiento

5. **Nuevas transformaciones**
   - Detectar idioma
   - Contar vocales/consonantes
   - Eliminar acentos
   - Generar slug para URLs

6. **Interfaz gráfica**
   - Migrar a Tkinter o PyQt para una UI gráfica

7. **API REST**
   - Exponer las funcionalidades a través de Flask/FastAPI

## 8. Checklist de Implementación

Al implementar en la segunda etapa, verificar:

- [ ] `processor.py` creado con la clase `TextProcessor`
- [ ] Todos los métodos de transformación implementados
- [ ] `ui.py` creado con la clase `CLI`
- [ ] Menú interactivo funcionando
- [ ] Loop principal implementado
- [ ] `main.py` creado como punto de entrada
- [ ] Validación de entrada del usuario
- [ ] Manejo de errores básico
- [ ] Mensajes claros y formateados
- [ ] Posibilidad de salir del programa
- [ ] Código comentado y documentado
- [ ] Programa probado con diferentes inputs
- [ ] README.md creado (opcional)

## 9. Criterios de Éxito

La implementación será exitosa cuando:

1. El usuario puede ejecutar `python main.py` sin errores
2. Se muestra un menú claro con todas las opciones
3. El usuario puede ingresar texto y ver el resultado procesado
4. Todas las transformaciones funcionan correctamente
5. El usuario puede procesar múltiples textos sin reiniciar
6. El usuario puede salir del programa de manera ordenada
7. El código está organizado en 2 archivos separados (ui.py y processor.py)
8. No hay lógica de procesamiento en ui.py
9. No hay manejo de input/output en processor.py

## 10. Notas Adicionales

- Mantener el código simple y legible
- Usar type hints donde sea posible (Python 3.8+)
- Seguir PEP 8 para el estilo de código
- Agregar comentarios para explicar lógica compleja
- Considerar agregar logging para debugging futuro

---

**Este plan debe seguirse en la segunda etapa de implementación.**
**Cualquier duda o modificación debe documentarse antes de comenzar la codificación.**
