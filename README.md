# Administrador de tareas - Frontend

Aplicación desarrollada con React, TypeScript, Vite y PNPM
para administrar tareas, durante el elemento de competencia 2
de Diseño Frontend con Frameworks.

## Alcance actual

La aplicación permite visualizar una colección local de tareas
mediante componentes React.

Actualmente incluye:

- Modelo de tarea con TypeScript.
- Cinco tareas locales.
- Renderizado mediante map.
- Uso de claves estables.
- Estados pendiente y completada.
- Resumen calculado.
- Mensaje para una colección vacía.
- Diseño adaptable.

Los formularios, eventos y operaciones CRUD se implementarán
en actividades posteriores, por eso los botones están deshabilitados.

## Tecnologías

- React
- TypeScript
- Vite
- PNPM
- CSS
- Git y GitHub

## Instalación

```bash
pnpm install
```

## Ejecución

```bash
pnpm dev
```

## Validación

```bash
pnpm lint
pnpm build
```

## Estructura principal

- components: componentes visuales.
- data: colección local de tareas.
- models: tipos e interfaces.
- styles: estilos globales.
- docs: preguntas y documentación.

```text
src/
├── components/
│   ├── AppFooter.tsx
│   ├── AppHeader.tsx
│   ├── TaskFilters.tsx
│   ├── TaskForm.tsx
│   ├── TaskItem.tsx
│   ├── TaskList.tsx
│   ├── TaskStatusBadge.tsx
│   └── TaskSummary.tsx
├── data/
│   └── tasks.ts
├── models/
│   └── task.interface.ts
├── styles/
│   └── index.css
├── App.tsx
└── main.tsx
```

## Componentes principales

- AppHeader: encabezado con el nombre de la aplicación.
- TaskForm: formulario visual para registrar una tarea.
- TaskFilters: búsqueda, filtro por estado y orden.
- TaskSummary: recibe la colección y calcula el total, las pendientes y las completadas.
- TaskList: recorre la colección con map y muestra un mensaje si está vacía.
- TaskItem: tarjeta de una tarea, recibe el objeto Task completo.
- TaskStatusBadge: insignia que muestra el estado de una tarea.
- AppFooter: pie de página, recibe el nombre del curso por props.

## Modelo Task

Cada tarea contiene id, title, status, createdAt y updatedAt.
El estado solo puede ser `pending` o `completed` (tipo `TaskStatus`)
y las fechas se guardan como cadenas ISO.
