# Preguntas de cierre - EC3 F2 A10

## 1. ¿Qué diferencia existe entre una falla de red y una respuesta HTTP 404?

En una falla de red no llega ninguna respuesta (la API está apagada o no hay conexión) y fetch rechaza la promesa. En un 404 la API sí contestó, solo que dice que el recurso no existe. Por eso en el detalle un 404 muestra "Tarea no encontrada" y una falla de red muestra el error con Reintentar.

## 2. ¿Por qué debe comprobarse response.ok después de fetch?

Porque fetch solo falla cuando no hay respuesta. Un 404, 422 o 500 llega como respuesta normal y si no reviso response.ok trataría el cuerpo del error como si fueran datos. En http.service, si response.ok es falso lanzo un HttpError con el código y el mensaje de la API.

## 3. ¿Qué responsabilidad tiene http.service.ts?

Hacer la solicitud con fetch, agregar los encabezados Accept y Content-Type, leer el JSON, aceptar el 204 sin cuerpo y convertir cualquier error en un HttpError. No sabe nada de tareas ni de componentes.

## 4. ¿Qué responsabilidad tiene task.api.service.ts?

Tener las rutas y los métodos de tareas: listTasks, getTaskById, createTask, updateTask y deleteTask. Arma los parámetros con URLSearchParams y usa httpRequest, así los componentes no construyen direcciones ni repiten JSON.stringify.

## 5. ¿Por qué VITE_API_URL no debe contener credenciales?

Porque Vite mete las variables VITE_ dentro del JavaScript que descarga el navegador y cualquiera puede verlas. Solo tiene la ruta pública /api; la cadena de Atlas y las contraseñas se quedan en el .env del Backend.

## 6. ¿Qué problema resuelve el proxy de Vite durante el desarrollo?

El Frontend corre en el puerto 5173 y la API en el 3000, que son orígenes distintos y el navegador bloquearía las solicitudes por CORS. Con el proxy el navegador le pide /api al mismo 5173 y Vite lo reenvía al 3000.

## 7. ¿Por qué el proxy no sustituye la configuración de producción?

Porque el proxy solo existe mientras corre pnpm dev. El build es solo archivos estáticos y no tiene servidor de Vite, así que en producción VITE_API_URL debe apuntar directo a la API y el Backend debe permitir el origen con CORS.

## 8. ¿Qué función cumple AbortController?

Cancela la solicitud anterior cuando cambia la búsqueda, el filtro, el orden o la página. Así, si una respuesta vieja llega tarde, no reemplaza a la más nueva. En las pruebas al escribir rápido varias solicitudes salieron como canceladas.

## 9. ¿Por qué la ruta de detalle consulta la tarea por id?

Porque la lista solo tiene las 5 tareas de la página actual. Si abro o recargo /tasks/:id directamente, la tarea puede no estar cargada; con GET /api/tasks/:id siempre se obtiene de la API.

## 10. ¿Por qué el formulario se limpia únicamente después de un POST satisfactorio?

Porque si la API falla y limpio el campo, el usuario pierde lo que escribió. onAddTask regresa true o false y solo con true se borra el título.

## 11. ¿Qué ventaja ofrece separar la consulta remota de los componentes visuales?

Los componentes quedan más simples y solo muestran datos. La lógica de cargar, cancelar y reintentar está en useTaskList y las solicitudes en los servicios, así en la Actividad 11 solo tengo que agregar el token en esas capas.

## 12. ¿Qué cambio fue más difícil y cómo comprobaste que funcionaba?

Lo más difícil fue pasar de una lista local a una remota: cada cambio ahora es asíncrono y hay que esperar la respuesta antes de cerrar la edición o volver a consultar. Lo comprobé recargando la página después de crear, editar y eliminar, y viendo que los cambios seguían porque venían de Atlas. También detuve la API para ver el mensaje de error y que Reintentar recuperara la lista.
