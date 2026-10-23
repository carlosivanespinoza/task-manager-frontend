# Preguntas de cierre - EC2 F3 A8

## 1. ¿Por qué las reglas de validación se colocaron en una utilidad?

Porque se usan en dos lugares: al registrar en TaskForm y al editar en TaskItem. Si las escribo en cada componente, puedo cambiar una y olvidar la otra, y entonces registrar y editar validarían distinto. Con validateTaskTitle en utils la regla está en un solo lugar.

## 2. ¿Qué significa el retorno string | null de validateTaskTitle?

Si regresa un texto, ese es el mensaje de error y el título no es válido. Si regresa null, el título está bien. TypeScript me obliga a revisar cuál de los dos es antes de seguir con la operación.

## 3. ¿Qué función cumplen aria-invalid, aria-describedby y role alert?

aria-invalid avisa que el campo tiene un error (y con CSS lo pinto de rojo). aria-describedby une el campo con el texto de ayuda y con el mensaje de error, para que un lector de pantalla los lea al llegar al campo. role="alert" hace que el mensaje se anuncie en cuanto aparece.

## 4. ¿Por qué query, filter y sortBy son estados controlados?

Porque los inputs y selects toman su valor de esos estados y avisan con onChange. Así App sabe en todo momento qué criterios hay, puede calcular la vista con ellos y el botón Limpiar criterios puede regresarlos a su valor inicial.

## 5. ¿Por qué visibleTasks no debe almacenarse como estado independiente?

Porque se puede calcular desde tasks, query, filter y sortBy. Si la guardo como otro estado tendría dos listas que mantener iguales, y al agregar o editar una tarea se me podría olvidar actualizar la segunda. Calculándola en cada renderizado siempre está correcta.

## 6. ¿Cómo se normaliza una búsqueda?

Con trim() se quitan los espacios de los lados y con toLocaleLowerCase('es-MX') todo pasa a minúsculas. Al título de cada tarea también se le aplican minúsculas, entonces buscar "  DOCUMENTAR  " encuentra "Documentar el avance del proyecto".

## 7. ¿Por qué se crea una copia antes de utilizar sort?

Porque sort cambia el mismo arreglo en el que se ejecuta. Si lo usara directo podría modificar el estado sin pasar por setTasks. Con `[...filteredTasks].sort(...)` ordeno una copia y el arreglo original se queda igual.

## 8. ¿Qué responsabilidad tiene task-query.service.ts?

Recibir las tareas y los criterios y regresar la lista que se debe mostrar: busca por título, filtra por estado y ordena. No conoce componentes ni cambia el estado, solo transforma datos.

## 9. ¿Por qué el resultado de JSON.parse se trata como unknown?

Porque lo que hay en localStorage puede ser cualquier cosa; alguien lo puede cambiar desde las herramientas del navegador. Como unknown, TypeScript no me deja usarlo hasta comprobar que de verdad es un arreglo de tareas.

## 10. ¿Qué comprueba la función isTask?

Que el valor sea un objeto y que tenga id y title de tipo texto, un status que sea 'pending' o 'completed', y createdAt y updatedAt que sean fechas válidas. Si alguna tarea no cumple, loadTasks usa las tareas de respaldo.

## 11. ¿Qué ventaja ofrece la inicialización diferida de useState?

Al pasarle una función `() => loadTasks(initialTasks)`, React la ejecuta solo una vez al crear el estado. Si le pasara `loadTasks(initialTasks)` directo, leería y parsearía localStorage en cada renderizado aunque no sirva de nada.

## 12. ¿Por qué localStorage se sincroniza mediante useEffect?

Porque localStorage está fuera de React, y guardar ahí es un efecto secundario que no debe ir dentro del renderizado. Con useEffect y la dependencia [tasks], se guarda después de cada cambio en la colección, venga de la operación que venga, sin repetir saveTasks en cada función.

## 13. ¿Por qué TaskSummary recibe tasks y TaskList recibe visibleTasks?

El resumen debe mostrar el total real de todas las tareas, sin importar lo que busque o filtre. La lista solo muestra lo que coincide con los criterios. Si le pasara visibleTasks al resumen, los números cambiarían al buscar y ya no serían el total.

## 14. ¿Qué información se pierde y cuál permanece al recargar?

Permanecen las tareas con todos sus cambios: las nuevas, los títulos editados, los estados y las que borré no regresan. Se pierden la búsqueda, el filtro, el orden y la página actual, que vuelven a su valor inicial porque no se guardan.

## 15. ¿Qué dificultad encontraste y cómo la resolviste?

Al principio no entendía por qué no guardar la lista filtrada como estado, y vi que al agregar una tarea con un filtro activo tendría que actualizar dos listas. Lo resolví calculando visibleTasks con getVisibleTasks en cada renderizado. En el desafío de la paginación, si borraba las tareas de la última página me quedaba en una página vacía; lo resolví usando el menor valor entre la página actual y el total de páginas.
