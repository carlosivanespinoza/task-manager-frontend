# Evidencias EC3 F3 A11

## Entorno

- Rama: `ec3-a11-autenticacion`
- React: 19.3
- React Router: 7.18.4
- URL local del Frontend: http://localhost:5173
- URL local del Backend: http://localhost:3000 (`task-api-express`, rama `ec3-a11-sesion-frontend`)

## Casos

| Caso | HTTP | Resultado | Evidencia |
|---|---:|---|---|
| Registro válido | 201 | Correcto, rol `user` y regreso a /login con el correo | Captura de registro |
| Correo duplicado | 409 | Correcto, `USER_EMAIL_EXISTS` con mensaje | Captura de correo duplicado |
| Contraseñas diferentes | Sin solicitud | Correcto, mensaje local | Captura de registro |
| Login inválido | 401 | Correcto, no se guarda token | Captura de login incorrecto |
| Login válido | 200 | Correcto, nombre, rol y Cerrar sesión | Captura de tareas como user |
| /auth/me | 200 | Correcto al recargar /tasks y /tasks/:taskId | Registro de solicitudes |
| /tasks sin token | 401 | La API responde 401; el Frontend no consulta sin sesión y redirige a /login | Captura de redirección |
| CRUD con user | 2xx | Correcto: POST 201 y PATCH 200 | Captura de CRUD como user |
| DELETE con user | 403 | Correcto, `FORBIDDEN` y la sesión permanece | Registro de solicitudes |
| DELETE con admin | 204 | Correcto, la lista se actualiza | Captura de admin |
| Token alterado | 401 | Correcto, se elimina el token y se pide login | Captura de token alterado |
| API detenida al validar | Error | Correcto, "No fue posible validar la sesión" con Reintentar | Captura sin API |

## Rutas y sesión

- Redirección a login: abrir /tasks sin sesión lleva a /login.
- Recuperación de la ruta intentada: con el token alterado en /tasks/:taskId, después del login se regresa al mismo detalle.
- Restauración después de recargar: GET /api/auth/me responde 200 y la ruta se conserva.
- Cierre y botón Atrás: la clave `task-manager.access-token` desaparece, se muestra /login y Atrás no representa /tasks.

## Calidad

- pnpm lint: sin advertencias ni errores.
- pnpm build: compilación correcta.
- Consola del navegador: solo los 401 y 403 provocados a propósito.

## Ajustes al contrato

- El Backend exige `confirmPassword` en el registro, por eso RegisterPage envía
  `name`, `email`, `password` y `confirmPassword`. La API lo compara y lo descarta.
- `GET /api/auth/me` del Backend devolvía solo `identity` (`userId`, `role`). En
  la rama `ec3-a11-sesion-frontend` del Backend ahora devuelve `data.user` y el
  límite de frecuencia se aplica solo a registro e inicio de sesión, porque /me se
  consulta en cada recarga.

## Protección de datos

Confirmo que las evidencias no muestran contraseñas, tokens completos,
JWT_SECRET ni MONGODB_URI. Las cuentas de prueba usan correos `@example.com`.
