# Historial de cambios

## [1.0.0] - 2026-11-27

### Agregado

- Navegación y rutas con React Router 7.18.4 (Actividad 9).
- Consumo completo de la API REST con Fetch, paginación y estados de interfaz (Actividad 10).
- Registro, inicio y cierre de sesión, restauración con /auth/me y permisos user/admin (Actividad 11).
- Pruebas con Vitest y Testing Library (9 casos) y orden `pnpm verify`.
- Configuración por ambiente y sitio estático para Render (`render.yaml`).
- Prueba de humo para producción (`pnpm smoke:production`).

### Corregido

- Al iniciar sesión se perdía la ruta solicitada porque PublicOnlyRoute redirigía a /tasks antes que LoginPage.
- Después de Cerrar sesión en una ruta protegida, el siguiente login abría la página del usuario anterior.
- Con la API detenida, el mensaje decía "La API respondió con un error"; ahora indica que no fue posible conectar.

### Verificado

- CRUD, filtros, paginación y detalle.
- Estados de carga, vacío y error.
- Respuestas 401, 403 y 204.
- Rutas profundas servidas con index.html desde el build.
- CORS con origen exacto y bloqueo de un origen no autorizado.

### Limitaciones

- Token en sessionStorage.
- Sin refresh tokens.
- Colección compartida de tareas.
