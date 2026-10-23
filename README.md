# Administrador de tareas - Frontend

Aplicación desarrollada con React, TypeScript, Vite y PNPM
para administrar tareas, durante el elemento de competencia 2
de Diseño Frontend con Frameworks.

## Alcance actual

La aplicación administra una colección local de tareas mediante
estado de React. Actualmente permite:

- Registrar tareas.
- Consultar la colección.
- Completar y reabrir tareas.
- Editar títulos.
- Cancelar una edición.
- Eliminar con confirmación.
- Eliminar de una vez todas las tareas completadas.
- Calcular el resumen automáticamente.
- Mostrar una colección vacía.

Los cambios permanecen en memoria y se reinician al recargar.
La búsqueda, los filtros y el orden todavía no modifican los
resultados.

## Operaciones CRUD

- Create: registro mediante el formulario.
- Read: renderizado de la colección.
- Update: cambio de estado y edición.
- Delete: eliminación confirmada.

Todas las operaciones crean un arreglo nuevo con spread, map o
filter, sin modificar el estado existente.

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
│   ├── TaskActions.tsx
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

- App: guarda la colección con useState y contiene las operaciones CRUD.
- AppHeader: encabezado con el nombre de la aplicación.
- TaskForm: formulario controlado que avisa a App con onAddTask.
- TaskFilters: búsqueda, filtro por estado y orden (todavía sin comportamiento).
- TaskSummary: recibe la colección y calcula el total, las pendientes y las completadas.
- TaskActions: botón para eliminar todas las tareas completadas.
- TaskList: recorre la colección con map, reenvía las acciones y muestra un mensaje si está vacía.
- TaskItem: tarjeta de una tarea con los botones Completar/Reabrir, Editar y Eliminar, y el formulario de edición en línea.
- TaskStatusBadge: insignia que muestra el estado de una tarea.
- AppFooter: pie de página, recibe el nombre del curso por props.

## Modelo Task

Cada tarea contiene id, title, status, createdAt y updatedAt.
El estado solo puede ser `pending` o `completed` (tipo `TaskStatus`)
y las fechas se guardan como cadenas ISO.
