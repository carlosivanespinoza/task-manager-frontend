# Preguntas de cierre - EC2 F1 A5

## 1. ¿Qué problema resuelve React al construir una interfaz?

Ayuda a no tener todo el HTML en un solo archivo enorme. Con React la página se arma por partes y cada parte se puede usar otra vez, así es más fácil de ordenar y de cambiar después.

## 2. ¿Qué es un componente?

Es una función que regresa un pedazo de la interfaz en TSX. Por ejemplo AppHeader es el encabezado y TaskItem es una tarjeta de tarea.

## 3. ¿Por qué los componentes comienzan con mayúscula?

Porque así React sabe que es un componente nuestro y no una etiqueta normal de HTML. Si lo pongo con minúscula, React piensa que es una etiqueta como div o p y no lo muestra.

## 4. ¿Qué diferencia existe entre HTML y TSX?

TSX se parece a HTML pero va dentro de TypeScript. Cambian algunas cosas: se usa className en lugar de class, htmlFor en lugar de for, las etiquetas como input se tienen que cerrar con /> y los valores de código van entre llaves.

## 5. ¿Para qué se utiliza className?

Para ponerle clases de CSS a los elementos. No se puede usar class porque es una palabra reservada de JavaScript.

## 6. ¿Qué son las propiedades o props?

Son los datos que el componente padre le manda al hijo. Por ejemplo App le manda a TaskSummary el total, las pendientes y las completadas, y TaskList le manda a cada TaskItem su título y su estado.

## 7. ¿Cómo ayuda TypeScript a validar las propiedades?

Con una interface se dice qué props recibe el componente y de qué tipo son. Si mando un texto donde va un número o se me olvida una prop, el editor marca el error y pnpm build no compila. En TaskItem el estado solo puede ser 'pending' o 'completed' por el tipo unión.

## 8. ¿Cuál es la responsabilidad de App.tsx?

Es el componente principal que junta a todos los demás. Acomoda el encabezado, el formulario, los filtros, el resumen, la lista y el pie de página, y les manda los datos que necesitan.

## 9. ¿Por qué la interfaz se dividió en varios componentes?

Para que cada uno tenga una sola tarea y el código quede más ordenado. Si quiero cambiar los filtros nomás abro TaskFilters y no tengo que buscar en todo el proyecto.

## 10. ¿Por qué los botones todavía están deshabilitados?

Porque en esta actividad todavía no usamos estado ni eventos. Agregar, editar, cambiar de estado y eliminar se va a hacer en las siguientes actividades, entonces por ahora solo se ven.

## 11. ¿Qué componente consideras más reutilizable y por qué?

TaskItem, porque con el mismo componente se muestran las tres tareas, nomás se le cambia el título y el estado. Después se va a poder usar con muchas tareas más.

## 12. ¿Qué dificultad encontraste y cómo la resolviste?

Al principio no sabía cómo pasar el nombre del curso al pie de página en el desafío. Lo resolví haciendo el componente AppFooter con una interface que tiene courseName de tipo string, y en App.tsx le mandé el nombre como prop. También tuve que fijarme en usar className y cerrar bien las etiquetas para que no salieran errores.
