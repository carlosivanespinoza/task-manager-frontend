# Preguntas de cierre EC3 F3 A11

## 1. ¿Qué diferencia existe entre autenticación y autorización?

Autenticación es saber quién eres: el login comprueba el correo y la contraseña y entrega un token. Autorización es qué puedes hacer con esa identidad: un user puede crear y editar, pero solo un admin puede eliminar. Por eso un user con sesión válida recibe 403 al intentar borrar.

## 2. ¿Qué información guarda sessionStorage y qué información no debe guardar?

Solo guarda el accessToken en la clave `task-manager.access-token`. No guarda la contraseña, el correo ni el objeto del usuario; el usuario se pide a /auth/me cada vez que se recarga.

## 3. ¿Por qué se consulta /api/auth/me al recargar?

Porque tener un token guardado no significa que siga siendo válido: puede haber expirado o estar alterado. /me lo valida en la API y regresa el usuario con su rol actual. Solo si responde 200 la sesión pasa a authenticated.

## 4. ¿Por qué el Frontend no debe confiar en decodificar un JWT sin verificarlo?

Porque cualquiera puede cambiar el contenido de un JWT en el navegador, por ejemplo ponerse role admin. Solo el Backend tiene el secreto para verificar la firma, así que la identidad confiable es la que regresa la API.

## 5. ¿Qué responsabilidad tiene AuthProvider?

Guardar el estado de la sesión (status, user y token) y tener las operaciones login, register, logout y retrySession. También restaura la sesión con /me al cargar y registra el manejador que cierra la sesión cuando llega un 401.

## 6. ¿Qué beneficio ofrece useAuth?

Cualquier componente obtiene la sesión con una línea sin pasar user y token por props en muchos niveles. Además avisa con un error si se usa fuera de AuthProvider.

## 7. ¿Qué representa el estado checking?

Que existe un token guardado y /me todavía lo está validando. Mientras tanto las guardas muestran "Validando la sesión..." en lugar de redirigir a login o mostrar las tareas antes de tiempo.

## 8. ¿Qué diferencia existe entre 401 y 403?

401 significa que la solicitud no trae una identidad aceptable (sin token, token alterado o expirado); ahí se cierra la sesión local. 403 significa que la identidad sí es válida pero no tiene permiso; ahí la sesión sigue y solo se muestra que la operación no está permitida.

## 9. ¿Por qué ProtectedRoute no sustituye la seguridad del Backend?

Porque solo decide qué pantalla se muestra en el navegador. Alguien podría mandar una solicitud directa a la API sin usar la interfaz. La API sigue revisando el token en cada solicitud de tareas.

## 10. ¿Por qué ocultar Eliminar a user no constituye autorización?

Porque es solo visual. En la prueba mandé un DELETE manual con el token de user y la API respondió 403. El permiso real lo pone requireRole('admin') en el Backend.

## 11. ¿Por qué un cambio de rol exige iniciar sesión de nuevo?

Porque el rol va dentro del JWT que se firmó al hacer login. Cuando cambié la cuenta a admin con `pnpm role:set`, el token anterior todavía decía user; al iniciar sesión otra vez la API emitió un token nuevo con role admin.

## 12. ¿Qué ocurre realmente al seleccionar Cerrar sesión?

Se borra el token de sessionStorage y se limpia el estado de React, así la aplicación ya no lo usa y regresa a /login. Pero el JWT no se revoca en el servidor: si alguien tuviera una copia seguiría funcionando hasta que expire.

## 13. ¿Qué riesgo conserva sessionStorage ante XSS?

Cualquier JavaScript que corra en la misma página puede leer sessionStorage. Si alguien lograra inyectar un script, podría robar el token. Una solución más segura serían cookies HttpOnly, que JavaScript no puede leer.

## 14. ¿Por qué las tareas todavía no pertenecen a un usuario específico?

Porque el modelo Task del Backend no tiene un campo userId. La autorización actual es por rol, no por dueño, así que todas las cuentas autenticadas ven la misma colección.

## 15. ¿Qué dificultad encontraste al integrar la sesión y cómo la resolviste?

Después del login la aplicación iba a /tasks aunque yo había intentado abrir otra ruta. El problema era que al cambiar el estado a authenticated, PublicOnlyRoute redirigía a /tasks antes de que LoginPage navegara a la ruta guardada. Lo resolví haciendo que PublicOnlyRoute también use la ruta guardada en location.state. También tuve que enviar confirmPassword en el registro porque mi Backend lo exige, y cambiar /me en el Backend para que regrese el usuario completo.
