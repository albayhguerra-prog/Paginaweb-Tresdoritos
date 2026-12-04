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
* CSS3: Sistema visual mediante variables personalizadas (`:root`) con la paleta corporativa (`#121110`, `#EE2523`, `#FF9640`, `#F5EEE2`, `#E8DED0`), maquetación responsiva con **CSS Grid** y **Flexbox**, animaciones con `@keyframes` y soporte de accesibilidad (`prefers-reduced-motion`).
* Google Fonts: Integración externa de las tipografías **Barlow Condensed** (encabezados y precios) e **Inter** (textos, descripciones y formularios).
* JavaScript (ES6+): Enrutamiento dinámico de vistas tipo SPA mediante *hash* (`#inicio`, `#carrito`, `#pedido`), renderizado dinámico del catálogo, lógica del carrito de compras, validación mediante expresiones regulares (*Regex*) e integración con la API de enlaces de WhatsApp (`wa.me`).
* Web Storage API (`localStorage`): Almacenamiento persistente del carrito de pedido en el navegador del usuario para conservar los productos seleccionados al recargar la página.
* Figma, Visual Studio Code, Git y GitHub: Prototipado UI/UX previo, edición de código fuente y control de versiones distribuido mediante flujo de ramas (`feature/*` ➔ `develop` ➔ `main`).

## Funcionalidades Implementadas
* **Navegación SPA por vistas y barra superior fija (Sticky Navbar):** Permite desplazarse suavemente entre las secciones de la página principal (*Inicio, Menú, Nosotros*) y alternar de manera instantánea hacia las vistas de carrito (`#carrito`) y formulario de entrega (`#pedido`) sin recargar el navegador, mostrando un contador dinámico de artículos en el botón *Pedido*.
* **Catálogo dinámico filtrable por categorías:** Renderizado automáticamente desde JavaScript mediante pestañas interactivas (*Favoritos, Dorilocos, Hamburguesas, Perros, Nuevos y Bebidas*). Presenta tarjetas con carga diferida (`loading="lazy"`) para comidas, tarjetas informativas para acompañamientos (*Sabor de papas*) y listas agrupadas por subcategorías para bebidas frías, calientes, granizados y sodas italianas.
* **Carrito de pedido con persistencia (`localStorage`) y notificaciones (`Toast`):** Permite añadir productos con el botón `+ Agregar` (mostrando una notificación emergente de confirmación), aumentar o disminuir cantidades (`+` / `−`), eliminar ítems y conservar la orden guardada en el navegador incluso si se recarga la pestaña.
* **Cálculo automático de subtotal, domicilio y total:** Actualiza en tiempo real los valores monetarios en formato colombiano (`es-CO`), sumando el costo de domicilio (`$5.000`) cuando se elige entrega a domicilio o descontándolo (`$0`) al seleccionar recoger en punto físico.
* **Formulario de entrega con validación en tiempo real:** Verifica mediante expresiones regulares que el *Nombre completo* tenga mínimo 3 caracteres alfabéticos válidos, que el *Teléfono* sea un número celular colombiano de 10 dígitos iniciado en `3` y que la *Dirección de entrega* contenga al menos 6 caracteres, señalando en rojo los errores antes de permitir el envío.
* **Generación automática de orden hacia WhatsApp:** Consolida los productos seleccionados, cantidades, subtotales, datos del cliente, método de entrega, método de pago (*Efectivo* o *Transferencia*) y comentarios en un mensaje estructurado que abre directamente el chat oficial de WhatsApp de Tres Doritos.
* **Diseño Responsivo (Mobile-First):** Adaptación fluida a pantallas de teléfonos móviles, tabletas y computadores de escritorio.

## Estructura del Proyecto

```text
Paginaweb-Tresdoritos/
├── assets/
│   ├── fonts/
│   └── img/
│       ├── doritos bbq.jpg
│       ├── doritos hot.jpg
│       ├── doritos incognito.jpg
│       ├── doritos megaqueso.jpg
│       ├── foto principal.png
│       ├── hamburguesa desmechada.jpg
│       ├── hamburguesa la marranita.jpg
│       ├── hamburguesa pollo fest.jpg
│       ├── hamburguesa tres doritos.jpg
│       ├── papas.png
│       ├── perrocaliente.png
│       └── torta.png
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md