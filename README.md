# Administrador de tareas - Frontend

Aplicación desarrollada con React, TypeScript, Vite y PNPM
para administrar tareas, durante el elemento de competencia 2
de Diseño Frontend con Frameworks.

## Funciones actuales

- Operaciones CRUD de tareas.
- Validación al registrar y editar.
- Búsqueda por título.
- Filtro por estado.
- Ordenamiento de resultados.
- Persistencia mediante localStorage.
- Paginación de cinco resultados por página.
- Eliminación de todas las tareas completadas.
- Resumen calculado automáticamente.
- Interfaz adaptable.

## Alcance

Esta versión utiliza almacenamiento local del navegador
(clave `task-manager.tasks`). Las tareas se conservan al recargar,
pero la búsqueda, el filtro, el orden y la página actual regresan
a su valor inicial. La conexión con la API REST se realizará en el EC3.

## Operaciones CRUD

- Create: registro mediante el formulario.
- Read: renderizado de la colección.
- Update: cambio de estado y edición.
- Delete: eliminación confirmada.

Todas las operaciones crean un arreglo nuevo con spread, map o
filter, sin modificar el estado existente.

## Validación del título

El título es obligatorio, debe tener al menos 3 caracteres y no puede
superar 120. La misma regla (`validateTaskTitle`) se usa al registrar
y al editar.

## Tecnologías

- React
- TypeScript
- Vite
- PNPM
- Web Storage (localStorage)
- CSS
- Git y GitHub

## Ejecución

```bash
pnpm install
pnpm dev
```

## Validación técnica

```bash
pnpm lint
pnpm build
```

## Estructura principal

- components: componentes visuales.
- data: tareas iniciales de respaldo.
- models: tipos e interfaces.
- services: consulta de la vista y acceso a localStorage.
- utils: reglas de validación.
- styles: estilos globales.
- docs: preguntas y documentación.

```text
src/
├── components/
│   ├── AppFooter.tsx
│   ├── AppHeader.tsx
│   ├── TaskActions.tsx
│   ├── TaskFilters.tsx
│   ├── TaskForm.tsx
│   ├── TaskItem.tsx
│   ├── TaskList.tsx
│   ├── TaskPagination.tsx
│   ├── TaskStatusBadge.tsx
│   └── TaskSummary.tsx
├── data/
│   └── tasks.ts
├── models/
│   ├── task.interface.ts
│   └── task-view.types.ts
├── services/
│   ├── task-query.service.ts
│   └── task-storage.service.ts
├── styles/
│   └── index.css
├── utils/
│   └── task-validation.ts
├── App.tsx
└── main.tsx
```

## Componentes principales

- App: guarda la colección y los criterios de consulta, contiene las operaciones CRUD y sincroniza localStorage.
- AppHeader: encabezado con el nombre de la aplicación.
- TaskForm: formulario controlado con validación y mensajes accesibles.
- TaskFilters: búsqueda, filtro por estado, orden y botón para limpiar criterios.
- TaskSummary: calcula el total, las pendientes y las completadas con todas las tareas.
- TaskActions: botón para eliminar todas las tareas completadas.
- TaskList: muestra los resultados visibles o un mensaje cuando no hay resultados.
- TaskItem: tarjeta de una tarea con acciones y edición validada en línea.
- TaskPagination: botones Anterior y Siguiente con la página actual.
- TaskStatusBadge: insignia que muestra el estado de una tarea.
- AppFooter: pie de página, recibe el nombre del curso por props.

## Modelo Task

Cada tarea contiene id, title, status, createdAt y updatedAt.
El estado solo puede ser `pending` o `completed` (tipo `TaskStatus`)
y las fechas se guardan como cadenas ISO.
