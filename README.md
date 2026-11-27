# Administrador de tareas - Frontend

Aplicación desarrollada con React, TypeScript, Vite, React Router y PNPM
para administrar tareas en Diseño Frontend con Frameworks.

## Funciones actuales

- Navegación SPA sin recargar la página.
- Página de inicio con el resumen de tareas.
- Administración de tareas en `/tasks`.
- Detalle de cada tarea mediante una ruta dinámica.
- Página 404 para direcciones y tareas inexistentes.
- Operaciones CRUD de tareas.
- Validación al registrar y editar.
- Búsqueda por título, filtro por estado y ordenamiento.
- Persistencia mediante localStorage.
- Paginación de cinco resultados por página.
- Eliminación de todas las tareas completadas.
- Interfaz adaptable.

## Rutas

| Ruta | Página | Responsabilidad |
|---|---|---|
| `/` | HomePage | Presentar la aplicación y su resumen |
| `/tasks` | TasksPage | Administrar la colección completa |
| `/tasks/:taskId` | TaskDetailPage | Mostrar una tarea por su ID |
| `*` | NotFoundPage | Responder ante una ruta inexistente |

`BrowserRouter` envuelve la aplicación una sola vez en `main.tsx`. `AppLayout`
contiene el encabezado, la navegación, el `Outlet` y el pie de página. El menú
usa `NavLink` para marcar la sección activa. Al eliminar una tarea desde su
detalle, `useNavigate` regresa a `/tasks` con `replace`.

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

## Alcance

Esta versión utiliza almacenamiento local del navegador
(clave `task-manager.tasks`). Las tareas se conservan al recargar y al
cambiar de página, pero la búsqueda, el filtro, el orden y la página actual
regresan a su valor inicial. La API REST se integrará en la Actividad 10.

## Validación del título

El título es obligatorio, debe tener al menos 3 caracteres y no puede
superar 120. La misma regla (`validateTaskTitle`) se usa al registrar
y al editar.

## Estructura principal

```text
src/
├── components/   AppHeader, AppNavigation, AppFooter, TaskFilters,
│                 TaskForm, TaskItem, TaskList, TaskSummary,
│                 TaskActions, TaskPagination, TaskStatusBadge
├── data/         tasks.ts (tareas iniciales de respaldo)
├── layouts/      AppLayout.tsx
├── models/       task.interface.ts, task-view.types.ts
├── pages/        HomePage, TasksPage, TaskDetailPage, NotFoundPage
├── services/     task-query.service.ts, task-storage.service.ts
├── styles/       index.css
├── utils/        date.ts, task-validation.ts
├── App.tsx       estado principal, CRUD y rutas
└── main.tsx      BrowserRouter
```

## Modelo Task

Cada tarea contiene id, title, status, createdAt y updatedAt.
El estado solo puede ser `pending` o `completed` (tipo `TaskStatus`)
y las fechas se guardan como cadenas ISO.

## Tecnologías

React, TypeScript, Vite, PNPM, React Router 7.18.4, Web Storage, CSS,
Git y GitHub.
