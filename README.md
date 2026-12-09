# Tres Doritos

## Descripción del Proyecto
Es un emprendimiento gastronómico local ubicado en Ocaña, Norte de Santander, especializado en comida rápida urbana, snacks preparados y bebidas refrescantes. Con una identidad visual moderna y juvenil caracterizada por el uso de colores negro carbón, rojo vibrante, crema y naranja, arte urbano tipo grafiti y un personaje de mascota con estilo callejero, el negocio ofrece una experiencia informal al aire libre ideal para compartir en grupo.

## Integrantes
1.  *Alba Yireth Hernandez Guerra — Código: 0192783*
2.  *Kener Leandro Becerra Quintero — Código: 0192790*
3.  *Diego Alejandro Sánchez Peñaranda— Código: 0192877*

## Objetivo de la Landing Page

### Propósito
La implementación de esta Landing Page consolida la información comercial de Tres Doritos en un único punto de acceso web disponible las 24 horas desde cualquier dispositivo móvil o de escritorio. Esta solución tecnológica optimiza la experiencia del usuario, agiliza la selección del pedido antes de iniciar el chat en WhatsApp, fortalece el posicionamiento de marca en el mercado local y funciona como un embudo de ventas más eficiente.

### Objetivo General
Desarrollar una Landing Page informativa, responsiva y visualmente atractiva para el emprendimiento Tres Doritos en Ocaña, que presente su identidad de marca, portafolio de productos y canales de atención para optimizar la captación de clientes y agilizar los pedidos en línea.

### Objetivos Específicos
* Diseñar una interfaz gráfica alineada con la identidad urbana, juvenil y cromática (negro carbón, rojo vibrante, crema y naranja) del emprendimiento.
* Estructurar un catálogo digital categorizado (*Favoritos, Dorilocos, Hamburguesas, Perros, Nuevos y Bebidas*) con descripciones claras e imágenes de alta calidad.
* Integrar un carrito de pedido interactivo con validación de datos y botones de llamado a la acción (*Call to Action*) vinculados directamente a WhatsApp, junto con información actualizada de horarios y ubicación.

### Público Objetivo
Jóvenes, estudiantes universitarios, adolescentes y adultos jóvenes (entre 15 y 35 años) residentes o visitantes en Ocaña, Norte de Santander, consumidores habituales de comida rápida, activos en redes sociales y que buscan opciones gastronómicas llamativas, abundantes y accesibles para compartir en grupo.

## Tecnologías Utilizadas
* HTML5: Estructura semántica del sitio web (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<fieldset>`, `<footer>`) con atributos de accesibilidad (`aria-label`, `aria-live`, `role="tablist"`) y soporte `<noscript>`.
* CSS3: Sistema visual mediante variables personalizadas (`:root`) con la paleta corporativa (`#151310`, `#ED2626`, `#FF953E`, `#F4EEE3`), maquetación responsiva con **CSS Grid** y **Flexbox**, animaciones con `@keyframes` y soporte de accesibilidad (`prefers-reduced-motion`).
* Google Fonts: Integración externa de las tipografías **Barlow Condensed** (encabezados y precios) e **Inter** (textos, descripciones y formularios).
* JavaScript (ES6+): Enrutamiento dinámico de vistas tipo SPA mediante *hash* (`#inicio`, `#carrito`, `#pedido`), renderizado dinámico del catálogo, lógica del carrito de compras, validación mediante expresiones regulares (*Regex*) e integración con la API de enlaces de WhatsApp (`wa.me`).
* Web Storage API (`localStorage`): Almacenamiento persistente del carrito de pedido en el navegador del usuario para conservar los productos seleccionados al recargar la página.
* Figma, Visual Studio Code, Git y GitHub: Prototipado UI/UX previo, edición de código fuente y control de versiones distribuido mediante flujo de ramas (`feature/*` ➔ `develop` ➔ `main`).

## Funcionalidades Implementadas
* *Menú dinámico por categorías (pestañas y tarjetas):* Catálogo gestionado desde una estructura centralizada de productos donde cada ítem puede pertenecer a múltiples categorías simultáneamente (como Favoritos y Nuevos) sin duplicar información. Al seleccionar una pestaña, la interfaz filtra y renderiza al instante las tarjetas de comida o los listados agrupados de bebidas (frías, calientes, granizados y sodas).
* *Carrito de compras persistente:* Gestión integral del pedido mediante delegación de eventos (`+ Agregar`, incrementar, disminuir y eliminar unidades) con actualización inmediata del contador superior, notificaciones flotantes de confirmación (*Toast*) y almacenamiento automático en `localStorage` para conservar los productos incluso si el usuario recarga la página.
* *Cálculo automático de totales y domicilio:* Cálculo dinámico en tiempo real del subtotal y el total a pagar a partir de los productos activos en el carrito. El costo de domicilio se aplica únicamente cuando existen productos agregados y el cliente selecciona la opción Domicilio, actualizándose a `$0` al instante si cambia a Recoger.
* *Navegación fluida entre vistas (SPA):* Arquitectura de página única dividida en tres vistas principales (*Inicio*, *Carrito* y *Pedido*) controladas dinámicamente mediante el enrutamiento por hash de la URL (`#inicio`, `#carrito`, `#pedido`), incluyendo protección de ruta para redirigir al carrito si se intenta acceder al formulario sin productos.
* *Validación inteligente del formulario de entrega:* Verificación en tiempo real de los campos obligatorios mediante reglas específicas (nombre completo solo con letras, teléfono celular colombiano válido de 10 dígitos admitiendo espacios, guiones o prefijo `+57`, y dirección detallada). Ante errores, resalta los campos en rojo, enfoca automáticamente el primer campo con fallo y limpia la alerta al volver a escribir.
* *Envío estructurado del pedido por WhatsApp:* Al confirmar un formulario válido, el sistema compila automáticamente un mensaje formateado con negritas y saltos de línea que detalla los productos, cantidades, precios, subtotal, domicilio, total y datos del cliente, abriendo directamente el chat oficial de WhatsApp del negocio.
* *Cintillo promocional animado sin interrupciones:* Marquesina horizontal continua construida íntegramente con CSS mediante bloques duplicados de ancho completo, logrando un desplazamiento infinito y fluido sin espacios en blanco.
* *Diseño responsivo adaptativo:* Maquetación flexible basada en cuadrículas dinámicas (`CSS Grid` con `auto-fill`), tipografía escalable de forma fluida (`clamp()`) y puntos de quiebre optimizados para teléfonos móviles, tabletas y pantallas de escritorio.

## Instrucciones Básicas para Ejecutar el Proyecto
1. Paso 1: conseguir el proyecto
#### Desde GitHub (rama main):
* Sin Git: entrar al repositorio → botón verde Code → Download ZIP → descomprimir la carpeta.
* Con Git: git clone https://github.com/albayhguerra-prog/Paginaweb-Tresdoritos.git / git cd Paginawe-Tresdoritos

2. Paso 2: ejecutarlo (cualquiera de estos métodos)
* Método A: doble clic en index.html. Es el más simple y es el que recomiendo para quien solo va a revisar el trabajo. Se abre en el navegador y todo funciona.

* Método B: Live Server en VS Code. Es el más cómodo para quien va a editar el código.
- Abrir la carpeta en VS Code.
- Instalar la extensión Live Server.
- Clic derecho en index.html → Open with Live Server.

* Método C: servidor con Python. Es útil si no tiene VS Code.
- python -m http.server 8000. Luego abrir http://localhost:8000.

* Método D: sin descargar nada. Si publicas el repositorio con GitHub Pages (Settings → Pages → rama main, carpeta / (root)), quien lo revise solo abre el enlace, que tendrá la forma  https://github.com/albayhguerra-prog/Paginaweb-Tresdoritos.git Es la forma más cómoda de entregarlo.

### Que debe tener el computador
1. Navegador moderno: Chrome, Edge o Firefox.
2. Internet: las fuentes vienen de Google Fonts. Sin conexión la página funciona, pero con otra tipografía.
3. WhatsApp: para probar el envío del pedido, se abre WhatsApp Web o la app. Si no tiene sesión iniciada, pedirá escanear el código QR.

### Enlace al sitio publicado
[Ver Landing Page de Tres Doritos en vivo](https://albayhguerra-prog.github.io/Paginaweb-Tresdoritos/)