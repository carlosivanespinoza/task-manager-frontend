# Administrador de tareas - Frontend

Aplicación desarrollada durante el elemento de competencia 2
de Diseño Frontend con Frameworks.

## Tecnologías

- React
- TypeScript
- Vite
- PNPM
- CSS

## Alcance actual

La versión actual contiene la estructura visual del Administrador
de tareas y tres tareas de demostración (una completada y dos
pendientes). Los formularios, filtros y acciones todavía no tienen
comportamiento, por eso los botones están deshabilitados.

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
```

## Compilación

```bash
pnpm build
```

## Componentes principales

- AppHeader: encabezado con el nombre de la aplicación.
- TaskForm: formulario visual para registrar una tarea.
- TaskFilters: búsqueda, filtro por estado y orden.
- TaskSummary: resumen con el total, pendientes y completadas (recibe números por props).
- TaskList: lista con las tres tareas de demostración.
- TaskItem: tarjeta de una tarea, recibe el título y el estado por props.
- AppFooter: pie de página, recibe el nombre del curso por props.

## Estructura

```text
src/
├── components/
│   ├── AppFooter.tsx
│   ├── AppHeader.tsx
│   ├── TaskFilters.tsx
│   ├── TaskForm.tsx
│   ├── TaskItem.tsx
│   ├── TaskList.tsx
│   └── TaskSummary.tsx
├── styles/
│   └── index.css
├── App.tsx
└── main.tsx
```
