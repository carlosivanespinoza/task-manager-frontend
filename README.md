# Administrador de tareas - Frontend

Aplicación desarrollada con React, TypeScript, Vite, React Router, Fetch API
y PNPM para administrar tareas en Diseño Frontend con Frameworks. Consume la
API REST de `task-api-express` (Express y MongoDB Atlas).

## Funciones actuales

- Registro e inicio de sesión.
- Restauración de identidad con `/api/auth/me` al recargar.
- Rutas públicas, exclusivas para visitantes y protegidas.
- Eliminación disponible solo para el rol admin.
- Manejo de carga, vacío, error, 401 y 403.
- Navegación SPA sin recargar la página.
- Página de inicio, administración de tareas, detalle y página 404.
- Listado paginado desde la API (5 tareas por página).
- Búsqueda, filtro por estado y ordenamiento ejecutados por el servidor.
- Creación, edición y cambio de estado persistidos en MongoDB Atlas.
- Eliminación con confirmación.
- Consulta del detalle por identificador (funciona al recargar).
- Estados de carga, vacío, error y botón Reintentar.
- Cancelación de consultas obsoletas con AbortController.
- Validación del título al registrar y editar.
- Interfaz adaptable.

## Rutas

| Ruta | Página | Responsabilidad |
|---|---|---|
| `/` | HomePage | Presentar la aplicación (pública) |
| `/login` | LoginPage | Iniciar sesión (solo visitantes) |
| `/register` | RegisterPage | Crear una cuenta con rol user (solo visitantes) |
| `/tasks` | TasksPage | Consultar y modificar la colección remota (protegida) |
| `/tasks/:taskId` | TaskDetailPage | Consultar una tarea por su ID (protegida) |
| `*` | NotFoundPage | Responder ante una ruta inexistente |

## Sesión y permisos

- `AuthProvider` comparte `status`, `user` y `accessToken` mediante React Context; `useAuth` los consume.
- `ProtectedRoute` redirige a `/login` y guarda la ruta solicitada para regresar después del login.
- `PublicOnlyRoute` evita que una sesión activa vuelva a login o registro.
- `http.service.ts` agrega `Authorization: Bearer <token>` solo cuando hay sesión y cierra la sesión local ante un 401.
- La opción Eliminar solo se muestra a admin. Es una ayuda visual: la API responde 403 a un user.

## Seguridad didáctica

El access token se conserva en sessionStorage para practicar la restauración
dentro de la pestaña. No se almacenan contraseñas ni se imprimen tokens. La API
mantiene la autenticación y autorización reales. Cerrar sesión elimina el token
del navegador, pero no revoca el JWT en el servidor.

## Integración con la API REST

La aplicación consume la API de tareas mediante Fetch API.

### Requisitos

- Backend disponible en http://localhost:3000
- Frontend ejecutado mediante Vite
- MongoDB Atlas conectado desde el Backend

### Configuración local

1. Copiar `.env.example` como `.env.local`.
2. Confirmar `VITE_API_URL=/api`.
3. Iniciar el Backend con `pnpm dev`.
4. Iniciar el Frontend con `pnpm dev`.

Durante `pnpm dev`, el proxy de `vite.config.ts` reenvía `/api` a
`http://localhost:3000`. `VITE_API_URL` no es un secreto: las credenciales
de Atlas solo existen en el `.env` del Backend.

### Contrato utilizado

| Método | Ruta | Uso | Código |
|---|---|---|---|
| GET | `/api/tasks` | Lista y metadatos (`data` y `meta`) | 200 |
| GET | `/api/tasks/:id` | Una tarea | 200 o 404 |
| POST | `/api/tasks` | Crear con `title` | 201 |
| PATCH | `/api/tasks/:id` | Actualizar `title` o `status` | 200 |
| DELETE | `/api/tasks/:id` | Eliminar | 204 |

### Capas

- `config/env.ts`: lee y valida `VITE_API_URL`.
- `services/http.service.ts`: Fetch, JSON, `response.ok`, 204 y `HttpError`.
- `services/task.api.service.ts`: rutas y métodos de tareas.
- `hooks/useTaskList.ts`: consulta, metadatos, cancelación y reintento.
- Páginas y componentes: presentación y eventos.

## Instalación y desarrollo

```bash
pnpm install --frozen-lockfile
```

1. Copiar `.env.example` como `.env.local`.
2. Confirmar `VITE_API_URL=/api`.
3. Iniciar el Backend en localhost:3000.
4. Ejecutar `pnpm dev`.

## Verificación

```bash
pnpm verify      # oxlint, 9 pruebas con Vitest y build
pnpm test:watch  # pruebas en modo observación
```

Las pruebas usan jsdom, Testing Library y Fetch simulado (`.env.test`); no
necesitan Express ni Atlas.

## Producción

- Sitio estático en Render definido en `render.yaml` (build con `pnpm verify`, publicación de `dist` y rewrite `/*` hacia `/index.html`).
- `VITE_API_URL` apunta a la URL HTTPS de la API terminada en `/api` (ver `.env.production.example`).
- El Backend debe tener `CORS_ORIGIN` con el origen HTTPS exacto del Frontend.
- Prueba de humo: `FRONTEND_URL=... BACKEND_URL=... pnpm smoke:production`.
- Versión: 1.0.0. Consulta `docs/deployment-configuration.md`, `docs/release-checklist.md` y `CHANGELOG.md`.

## Estructura principal

```text
src/
├── components/   AppHeader, AppNavigation, AppFooter, AsyncStatus,
│                 TaskFilters, TaskForm, TaskItem, TaskList,
│                 TaskPagination, TaskStatusBadge, TaskSummary
├── config/       env.ts
├── context/      auth-context.ts
├── hooks/        useAuth.ts, useTaskList.ts
├── layouts/      AppLayout.tsx
├── models/       api.types.ts, auth.types.ts, request-status.type.ts,
│                 task-view.types.ts, task.interface.ts
├── pages/        HomePage, LoginPage, RegisterPage, TasksPage,
│                 TaskDetailPage, NotFoundPage
├── providers/    AuthProvider.tsx
├── routes/       ProtectedRoute.tsx, PublicOnlyRoute.tsx
├── services/     auth.api.service.ts, http.service.ts,
│                 session.service.ts, task.api.service.ts
├── styles/       index.css
├── test/         setup.ts y pruebas de sesión, guardas y HTTP
├── utils/        date.ts, task-validation.ts
├── App.tsx       rutas
├── main.tsx      BrowserRouter
└── vite-env.d.ts tipos de VITE_API_URL
```

## Alcance

La fuente de verdad es la API. Las tareas todavía no pertenecen a un usuario:
todas las cuentas autenticadas consultan la misma colección. El token se guarda
en sessionStorage y no hay refresh tokens.

## Tecnologías

React 19, TypeScript, Vite, PNPM, React Router 7.18.4, Fetch API, Vitest,
Testing Library, CSS, Render, Git y GitHub.
