TIENDATECH  — Aplicación Web JavaScript

DESCRIPCIÓN DEL PROYECTO:

TiendaTech es una tienda de productos tecnológicos con carrito de compras.
Permite al usuario explorar un catálogo de productos, agregarlos al carrito,
eliminarlos y finalizar la compra. Incluye un formulario de suscripción
con validación para el cliente.

CRITERIOS CUBIERTOS:

2.1.1 Manipulación dinámica del DOM:
  - Las tarjetas de producto se generan con JS al cargar la página.
  - El carrito se actualiza dinámicamente (agregar, eliminar, badge).
  - Notificación flotante temporal al agregar productos.
  - Modal del carrito renderizado con JS.

2.1.2 Validación, seguridad e IA:
  - Validación de nombre (mínimo 2 caracteres, solo letras).
  - Validación de email (formato correcto, campo obligatorio).
  - Feedback visual con clases is-valid / is-invalid de Bootstrap.
  - Protección XSS: función sanitizarTexto() usando textContent del DOM.
  - Manejo de errores con bloque try...catch en el submit del formulario.

2.1.3 Arreglos y objetos:
  - Catálogo representado como arreglo de objetos.
  - .map()    → renderizar tarjetas y filas del carrito.
  - .filter() → eliminar items del carrito de forma inmutable.
  - .find()   → buscar producto por id.
  - .reduce() → calcular total y cantidad del carrito.

2.1.4 Modularidad y buenas prácticas:
  - Cada función tiene una sola responsabilidad (SRP).
  - sanitizarTexto() y mostrarError() son funciones reutilizables (DRY).
  - Código comentado explicando cada sección.

BITÁCORA DE PROMPTS REALIZADOS A LA IA:

Prompt 1 (Criterio 2.1.2 — Seguridad XSS):
  "Cómo prevenir ataques XSS al insertar datos de usuario en el DOM con JavaScript?"
  Respuesta: crear un elemento div temporal, asignar el texto
  con textContent (el navegador escapa automáticamente los caracteres
  HTML peligrosos) y retornar innerHTML ya escapado. Se adoptó porque
  es una técnica nativa del DOM, sin dependencias externas.

Prompt 2 (Criterio 2.1.3 — Eliminar item del arreglo):
  "Cuál es la forma fija de eliminar un elemento de un array por su ID en JavaScript?"
  Respuesta: usar .filter() para crear un nuevo arreglo
  excluyendo el elemento. Se adoptó porque evita cambiar el arreglo
  original directamente, lo que es una buena práctica en JS moderno.

Prompt 3 (Criterio 2.1.3 — Renderizar lista con método de arreglo):
  "Cuál es el método de matriz más eficiente para transformar una matriz de 
  objetos en cadenas HTML en JavaScript?"
  Respuesta adoptada: .map() + .join(""). Se adoptó porque .map()
  transforma cada elemento sin mutar el original y .join() evita
  concatenación manual de strings.

Prompt 4 (Criterio 2.1.2 — Patrón manejo de errores en formularios):
  "Cuál es el patrón recomendado para manejar errores de envío de formularios
en JavaScript puro con retroalimentación al usuario?"
  Respuesta adoptada: try...catch con feedback visual inmediato
  (clases CSS de Bootstrap). Se adoptó porque centraliza el manejo
  de errores inesperados y mejora la experiencia del usuario.
