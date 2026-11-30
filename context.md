# Contexto del proyecto

## 1. Contexto y objetivo

Un estudio de diseño de producto quiere validar la arquitectura de componentes de una futura plataforma de alquiler vacacional tomando Airbnb como referencia. El proyecto reconstruirá de forma simplificada tres vistas principales de Airbnb y permitirá experimentar con componentes reutilizables, estado y navegación.

No se busca crear una réplica completa ni un sistema de reservas real. El objetivo es una aplicación frontend funcional que tome como referencia la filosofía de diseño, la experiencia de usuario, la jerarquía visual y los patrones de interacción de Airbnb. Los detalles visuales concretos se definirán después de analizar capturas.

## 2. Usuario objetivo

El usuario está planificando un viaje o una escapada y busca un alojamiento que encaje con sus preferencias, presupuesto y necesidades. Puede estar explorando sin destino definido, buscando con una idea aproximada, comparando opciones por precio, ubicación, valoración y características, o evaluando un alojamiento antes de decidir si lo reserva.

Necesita una interfaz visual, intuitiva, rápida y fácil de usar, especialmente desde el móvil. Quiere descubrir alojamientos, reducir alternativas con filtros, comparar resultados y consultar la información necesaria para tomar una decisión.

## 3. Objetivos de experiencia

La aplicación debe permitir al usuario:

- Descubrir alojamientos y destinos, buscar mediante texto y explorar categorías.
- Comparar precios y valoraciones y ordenar los resultados por precio.
- Consultar los detalles, fotografías, servicios y datos del anfitrión.
- Seleccionar el número de huéspedes y simular el inicio de una reserva.

La navegación entre páginas debe ser fluida y no provocar recargas completas del navegador.

## 4. Páginas

### Home — `/`

Vista de descubrimiento para quienes aún están definiendo sus preferencias. Incluirá una barra de navegación con logo, buscador e iconos del menú de usuario; búsqueda de texto que filtre alojamientos en tiempo real; categorías horizontales con iconos y etiquetas; y un indicador de categoría seleccionada.

Los alojamientos se mostrarán en una cuadrícula responsive de tarjetas reutilizables. Cada tarjeta incluirá una fotografía o placeholder, título, ubicación, precio por noche y valoración. La página tendrá un indicador durante la carga simulada y un mensaje para el estado sin resultados. El usuario podrá ir al catálogo o abrir el detalle de un alojamiento.

### Catálogo — `/catalog`

Vista de comparación de alternativas. Incluirá la barra de navegación, una cabecera con el número de alojamientos encontrados, un selector de ordenación ascendente o descendente por precio y la misma cuadrícula de alojamientos usada en Home.

También tendrá un área de mapa inicialmente representada por un placeholder visual, sin mapa interactivo. En móvil el mapa aparecerá debajo de los resultados; desde 768 px se situará a la derecha.

### Detalle — `/rooms/[id]`

Vista para evaluar un alojamiento y decidir si iniciar una reserva. Tendrá un estado de carga y un enlace para volver al catálogo. Sus cinco secciones principales serán:

1. **Galería de fotografías:** imágenes o placeholders, navegación anterior y siguiente e indicador de posición.
2. **Cabecera del alojamiento:** título, ubicación, valoración y número de reseñas.
3. **Información del anfitrión:** avatar, nombre y años de experiencia como anfitrión.
4. **Servicios disponibles:** cuadrícula de servicios con iconos y etiquetas.
5. **Reserva:** precio por noche, contador de huéspedes con límites y botón para simular el inicio de la reserva.

En móvil, las secciones se apilarán verticalmente. En escritorio, debajo de la galería, la información ocupará la zona izquierda y la tarjeta de reserva la derecha.

## 5. Componentes preliminares

Los nombres y la división son orientativos. La arquitectura definitiva se revisará después de analizar las capturas. Cada componente tendrá una responsabilidad concreta y recibirá por props los datos y las funciones que necesite.

### Compartidos

- `Navbar`: navegación y elementos comunes del encabezado.
- `SearchBar`: entrada y presentación de los criterios de búsqueda.
- `RoomCard`: resumen de un alojamiento y acceso a su detalle.
- `RoomGrid`: disposición de tarjetas de alojamiento.
- `LoadingIndicator`: estado de carga.
- `EmptyState`: estado sin resultados.

### Home

- `HomeContent`: composición de la vista de inicio.
- `CategoryFilter`: selección y presentación de categorías.

### Catálogo

- `CatalogContent`: composición de la vista de resultados.
- `ResultsHeader`: cantidad de resultados y control de ordenación.
- `MapPlaceholder`: representación provisional del área del mapa.

### Detalle

- `RoomDetailContent`: composición de la vista de detalle.
- `PhotoGallery`: imágenes y navegación entre ellas.
- `RoomHeader`: título, ubicación, valoración y reseñas.
- `HostInfo`: información del anfitrión.
- `Amenities`: servicios disponibles.
- `GuestCounter`: selección de huéspedes con límites.
- `BookingCard`: precio y acción para iniciar una reserva simulada.

Los componentes reutilizables vivirán en archivos propios dentro de `/components`.

## 6. Identidad visual y principios de diseño

La referencia es una interfaz limpia, minimalista y visual, con fotografías como protagonistas, jerarquía tipográfica clara, iconografía sencilla y espaciado consistente. La dirección general contempla fondos claros, colores neutros para textos, bordes y elementos secundarios, y un uso moderado de un tono rosa rojizo como acento. Los bordes redondeados y los estados interactivos deben ser reconocibles.

La interfaz debe ser consistente, legible y accesible. Se evitarán elementos decorativos innecesarios y funciones que no aporten al objetivo del ejercicio. Estos principios no sustituyen el análisis visual: los detalles definitivos se determinarán a partir de las capturas.

## 7. Diseño responsive

Se seguirá una metodología mobile-first: el diseño base debe funcionar en un viewport de 375 px sin depender de breakpoints. A partir de 768 px se adaptará progresivamente para aprovechar pantallas más amplias.

- Una columna de alojamientos en móvil y varias columnas en pantallas amplias.
- Navegación adaptada al tamaño del dispositivo.
- Categorías con desplazamiento horizontal contenido.
- Imágenes con proporciones consistentes.
- Sin desbordamientos horizontales accidentales.
- Controles cómodos para la interacción táctil.
- Los mismos componentes se reutilizarán en los distintos tamaños.

## 8. Arquitectura y restricciones técnicas

La aplicación usará Next.js 16, React, TypeScript, Tailwind CSS v4, App Router y npm. La estructura prevista es:

- `/app`: rutas y layouts.
- `/components`: componentes de interfaz reutilizables.
- `/types`: interfaces y tipos de TypeScript.
- `/data`: datos ficticios locales.
- `/public`: recursos estáticos.

Restricciones obligatorias:

- El proyecto se configura con `create-next-app`, sin plantillas externas.
- Todos los componentes serán funcionales y se definirán mediante `const`; no se usarán componentes de clase.
- Cada componente vivirá en su propio archivo, tendrá una única responsabilidad y no superará aproximadamente 80 líneas de JSX y lógica.
- Las estructuras de datos y props estarán tipadas con interfaces de TypeScript.
- Toda navegación interna utilizará `Link` de Next.js.
- Todos los estilos se aplicarán con clases de utilidad de Tailwind. No se usará CSS personalizado ni objetos `style` en línea.
- No se usarán librerías de componentes preconstruidas como shadcn, MUI, Chakra, Ant Design o Bootstrap.
- Se usará `"use client"` solo en los componentes que necesiten comportamiento cliente.
- Se evitarán dependencias, abstracciones y complejidad innecesarias.

## 9. Estado y comportamiento

`useState` se utilizará para el texto de búsqueda, la lista visible de alojamientos, la categoría activa, la ordenación, el índice de la fotografía visible, el número de huéspedes y los estados de carga, cuando cada función lo requiera.

`useEffect` simulará con `setTimeout` la carga inicial de alojamientos en Home y la carga del alojamiento según el identificador de la URL en Detalle. Los componentes hijos recibirán por props los datos y las funciones que necesiten para evitar duplicar estado y lógica.

## 10. Datos y alcance

Los datos serán ficticios, locales y compartidos entre Home, Catálogo y Detalle. La estructura común de un alojamiento incluirá:

- Identificador único, título, ubicación y categoría.
- Precio por noche, valoración y número de reseñas.
- Fotografías y descripción.
- Capacidad máxima, anfitrión y servicios disponibles.

Quedan fuera del alcance: backend, base de datos, autenticación, pagos, reservas reales, integración con la API de Airbnb y sistemas complejos de estado global. El mapa interactivo y un selector funcional de fechas son ampliaciones opcionales, posteriores a los requisitos obligatorios.

## 11. Metodología de desarrollo

El trabajo seguirá este orden:

1. Documentar el contexto del producto.
2. Configurar el proyecto.
3. Analizar las capturas de Airbnb.
4. Especificar componentes y props.
5. Definir interfaces y datos.
6. Desarrollar componentes reutilizables.
7. Implementar Home.
8. Implementar Catálogo.
9. Implementar Detalle.
10. Integrar la navegación.
11. Validar el diseño responsive.
12. Revisar el código y el cumplimiento de los requisitos.

Antes de implementar cada vista, se analizará una captura de la interfaz original tomada a 375 px. El análisis identificará los componentes visibles, sus responsabilidades, props y relación dentro del layout. Las especificaciones resultantes se documentarán aquí antes de implementar esa vista.

## 12. Especificaciones visuales pendientes

Estas secciones documentan capturas ya analizadas o pendientes. Solo se registran observaciones de imágenes proporcionadas; las decisiones de implementación se distinguen de lo visible en cada referencia.

### Home

**Estado:** captura analizada; especificación documentada en «Especificación visual: Home».

### Catálogo

**Estado:** captura analizada; especificación documentada en «Especificación visual: Catálogo».

### Detalle

**Estado:** captura analizada; especificación documentada en «Especificación visual: Detalle».

## Especificación visual: Home

**Referencia:** `references/home-airbnb.png`, captura móvil indicada como viewport de 375 px. La imagen muestra una página larga y desplazable, no solo el primer viewport.

### Elementos observados en la captura

- Una barra de búsqueda en forma de cápsula, casi a todo el ancho, con icono de lupa, texto centrado y sombra/borde muy suave.
- Una fila desplazable de categorías en cápsulas con icono y etiqueta. «Todo» aparece seleccionado; también se ven «Alojamientos» y «Hoteles».
- Una fila horizontal de promociones; la primera anuncia tarjetas regalo y muestra una imagen, texto breve y botón. Se alcanza a ver parte de otra promoción.
- Varias secciones de alojamientos agrupadas por destino o tema. Cada encabezado está en negrita y tiene un botón circular con flecha a la derecha.
- Las tarjetas de alojamiento aparecen en carruseles horizontales: se ven dos tarjetas completas y parte de la siguiente. Cada una tiene una fotografía dominante con esquinas redondeadas, una insignia superpuesta («Recomendación del viajero») y un corazón; debajo aparecen título, fechas, tipo de anfitrión, precio total y valoración.
- Más abajo se ven carruseles de experiencias y hoteles, una sección de servicios, y un pie con enlaces agrupados, idioma, moneda, redes y enlaces legales.
- Una barra de navegación fija en el borde inferior con cinco destinos: Explorar, Favoritos, Viajes, Mensajes y Perfil. Explorar está resaltado en rosa rojizo; Mensajes tiene un indicador.

### Jerarquía y lenguaje visual observados

- Fondo principalmente blanco; texto principal negro o gris muy oscuro y metadatos en gris medio.
- El rosa rojizo se usa como acento en la navegación seleccionada y el indicador de mensajes, no como fondo dominante.
- La fotografía es el foco de cada tarjeta. Las insignias y los corazones se superponen a la imagen.
- Los títulos de sección son más grandes y pesados que los títulos de tarjeta; los datos secundarios usan texto más pequeño y gris.
- La búsqueda y las categorías usan formas de cápsula. Las tarjetas tienen radios amplios y la búsqueda una sombra tenue; los controles de flecha son circulares.
- El contenido mantiene márgenes laterales constantes y separaciones verticales claras entre secciones. Los carruseles usan separación estrecha entre tarjetas y dejan asomar la siguiente para sugerir desplazamiento.
- La tipografía es sans serif. No se fijan aquí familias, tamaños exactos ni valores de color: deberán validarse al implementar a partir de la referencia.

### Funcionalidades exigidas por el ejercicio

Estas funciones forman parte del alcance aunque la captura estática no permita confirmar su comportamiento:

- El buscador filtra alojamientos en tiempo real mientras cambia el texto.
- Las categorías se pueden seleccionar y actualizan los alojamientos visibles.
- La Home carga alojamientos ficticios locales con un estado de carga simulado.
- Después del filtrado, se muestra un estado vacío cuando no hay coincidencias.
- Las tarjetas enlazan al detalle del alojamiento y la navegación interna usa `Link` de Next.js.

Los corazones, las flechas de carrusel, las promociones, las experiencias, los hoteles, los servicios y los enlaces del pie son visibles en la referencia. Su comportamiento o inclusión en la primera versión no está exigido; se priorizarán las funciones anteriores y se decidirá el alcance secundario antes de implementarlas.

### Componentes y responsabilidades

| Componente | Responsabilidad y props previstas | Estado local | Reutilización |
| --- | --- | --- | --- |
| `HomePage` | Entrada de `/`; compone `HomeContent`. Sin props. | No. | Solo Home. |
| `HomeContent` | Orquesta carga, búsqueda, categoría activa y resultados. Sin props obligatorias; administra `rooms: Room[]`, `searchText: string`, `selectedCategoryId: string` e `isLoading: boolean`. | Sí; necesita `useState` y `useEffect` para simular la carga local. Los resultados filtrados se derivan de esos valores. | Solo Home como coordinador. |
| `SearchBar` | Presenta y comunica la consulta. Props: `value: string`, `onValueChange: (value: string) => void`. | No; controlado por `HomeContent`. | Sí; puede compartirse con Catálogo. |
| `CategoryFilter` | Muestra categorías y selección. Props: `categories: Category[]`, `selectedCategoryId: string`, `onSelect: (categoryId: string) => void`. `Category` tendrá `id: string`, `label: string` e `icon?: string`. | No; la selección vive en `HomeContent`. | Principalmente Home. |
| `PromotionCarousel` | Presenta las promociones observadas. Props futuras: `promotions: Promotion[]`; cada promoción tendrá al menos `id` y `title`, con campos opcionales para texto, imagen y acción. | No, salvo que se implemente control de desplazamiento propio. | No necesaria para las otras páginas; opcional para el alcance. |
| `HomeSection` | Agrupa un título, un enlace o control de avance y una colección. Props: `title: string`, `rooms: Room[]`, `layout: "carousel" | "grid"`, `href?: string`. | No. | Puede reutilizarse en otras páginas si presentan grupos equivalentes. |
| `RoomGrid` | Recorre alojamientos y organiza sus tarjetas. Props: `rooms: Room[]`, `layout: "carousel" | "grid"`. | No. | Sí; Home y Catálogo. |
| `RoomCard` | Muestra foto, insignia, título, ubicación/fechas, anfitrión, precio y valoración; enlaza a `/rooms/[id]`. Props: `room: Room`, `variant?: "home" | "catalog"`; para un corazón funcional, `isFavorite?: boolean` y `onFavoriteToggle?: (roomId: string) => void`. | No para presentar datos. El favorito solo requiere estado si se incluye como interacción; entonces conviene controlarlo desde el padre. | Sí; Home y Catálogo. |
| `LoadingIndicator` | Comunica que los alojamientos están cargando. Prop opcional: `label?: string`. | No; recibe su condición del padre. | Sí; cualquier vista con carga. |
| `EmptyState` | Explica que no hay resultados. Props: `title: string`, `message: string`. | No. | Sí; Home y Catálogo. |
| `BottomNavigation` | Representa la navegación fija inferior. Props: `items: NavItem[]`, `activeHref: string`; `NavItem` tendrá `label: string`, `href: string`, `icon: string` y `hasBadge?: boolean`. Sus enlaces internos usarán `Link`. | No; el destino activo deriva de la ruta. | Sí; puede compartirse entre las tres vistas en móvil. |

`Room` se definirá posteriormente en `/types` según la estructura común de alojamientos de este documento. `HomeContent` será el único componente cliente de esta composición si conserva los hooks; sus hijos pueden seguir siendo componentes simples que reciben props.

### Relación padre e hijo

```text
HomePage
└── HomeContent
	├── SearchBar
	├── CategoryFilter
	├── PromotionCarousel (opcional)
	├── LoadingIndicator | EmptyState
	├── HomeSection (una por grupo)
	│   └── RoomGrid
	│       └── RoomCard (una por alojamiento)
	└── BottomNavigation
```

La cadena de datos queda en `HomeContent`: carga los alojamientos locales, mantiene la consulta y categoría seleccionada y pasa a cada hijo solo los valores o callbacks que necesita. No se duplicará ese estado dentro de las tarjetas o filtros.

### Adaptación desde 768 px

La captura solo documenta móvil; los siguientes puntos son una propuesta responsive, no observaciones de la imagen:

- Conservar la búsqueda y darle más espacio dentro de un encabezado horizontal; ocultar la barra inferior y presentar la navegación en el encabezado.
- Mantener las categorías en una fila, centrada o desplazable si no caben.
- Usar un contenedor más ancho y varias columnas de tarjetas; mantener imágenes con proporciones consistentes y separar las secciones con claridad.
- El layout de promociones y secciones secundarias puede aprovechar el ancho extra sin cambiar el orden de lectura.

Hay una diferencia que debe decidirse durante la implementación: la referencia muestra carruseles horizontales incluso a 375 px, mientras que la regla general del proyecto pide una columna en móvil. `RoomGrid` contempla ambos modos para que se pueda elegir explícitamente entre fidelidad al carrusel observado y la regla de una columna. A partir de 768 px se propone la cuadrícula de varias columnas.

## Especificación visual: Catálogo

**Referencia:** `references/catalogo-airbnb.png`, captura móvil indicada como viewport de 375 px. La imagen representa una búsqueda en Budapest y muestra una página larga de resultados.

### Elementos observados en la captura

- Cabecera compacta con flecha para volver, resumen de búsqueda en una cápsula central (destino, fechas y viajeros) y un botón de filtros con icono de controles.
- Fila horizontal de chips de filtro, entre ellos tipo de alojamiento, cancelación gratuita y llegada autónoma.
- Mapa real a todo el ancho, con calles, zonas verdes y marcadores de precio. El mapa está encima de los resultados y una pequeña barra horizontal en el borde inferior sugiere un panel deslizable.
- Encabezado del listado con cantidad de alojamientos y un texto informativo sobre cómo se ordenan. No se ve un control explícito para ordenar ascendente o descendente.
- Tarjetas de resultados en una sola columna. Cada tarjeta tiene un contenedor blanco redondeado y sombreado, fotografía apaisada, corazón, insignias como «Superanfitrión» o «Recomendación del viajero» y puntos de posición sobre la fotografía.
- Debajo de la imagen: título y valoración/reseñas en una misma línea cuando caben; descripción, dormitorios/camas/baños, tipo de anfitrión y precio total. Algunas tarjetas muestran un precio anterior tachado y etiquetas de promoción o cancelación.
- Entre resultados aparecen bloques secundarios: hoteles destacados con una llamada para buscarlos, alojamientos disponibles en fechas similares y un botón para mostrar más alojamientos.
- Barra de navegación fija inferior, coincidente con la referencia de Home.

### Estilos y jerarquía observados

- Fondo blanco y texto principal oscuro; títulos y precios tienen mayor peso, mientras que descripción y características aparecen en gris medio.
- Las fotografías son el elemento principal de cada tarjeta. Tienen radios amplios y controles superpuestos; los contenedores de tarjeta usan borde o sombra muy tenue.
- La cabecera de búsqueda y los filtros son compactos, con bordes finos y formas redondeadas. El contenido tiene márgenes laterales constantes y las tarjetas se separan verticalmente.
- Una sección de hoteles usa un fondo gris cálido muy claro. Las etiquetas de crédito/promoción aparecen en verde; la navegación seleccionada usa el acento rosa rojizo.
- El mapa de la captura usa una paleta cartográfica pálida con precios en marcadores blancos. Es una observación visual; no implica que debamos integrar un mapa real.

### Requisitos del ejercicio frente a la captura

| Tema | En la captura | Requisito para esta aplicación |
| --- | --- | --- |
| Orden del contenido en móvil | Cabecera y filtros, mapa real, después resultados. | Mostrar primero las tarjetas y colocar el mapa debajo de ellas. |
| Mapa | Mapa cartográfico real con marcadores de precio. | Usar un placeholder local, sin mapa real, API ni interacción geográfica. |
| Ordenación | Se explica cómo se ordenan los resultados, pero no se aprecia un selector ascendente/descendente. | Incluir un control para ordenar por precio ascendente o descendente. |
| Resultados | Listado vertical de tarjetas de alojamiento. | Mantener una cuadrícula responsive reutilizando las tarjetas de Home. |

Para el desarrollo prevalecen los requisitos de la aplicación: en móvil el placeholder irá después de los resultados y en escritorio quedará a su derecha. La captura sirve como referencia visual de cabecera, filtros, tarjetas y contenido secundario, no como especificación de posición del mapa.

### Componentes, responsabilidades y props

| Componente | Responsabilidad y props previstas | Estado local | Reutilización |
| --- | --- | --- | --- |
| `CatalogPage` | Entrada de `/catalog`; importa o recibe los datos locales y compone `CatalogContent`. Props de página según la fuente de datos acordada; no necesita estado. | No. | Solo Catálogo. |
| `CatalogContent` | Coordina resumen de búsqueda, resultados, ordenación y layout. Props: `rooms: Room[]`, `searchContext: SearchContext`. Mantiene `sortOrder: SortOrder`; resultados ordenados se derivan de la lista. | Sí, para la ordenación. Puede mantener filtros activos solo si se decide que los chips sean funcionales. | Específico de Catálogo. |
| `CatalogSearchHeader` | Muestra volver, destino, fechas, viajeros y acceso a filtros. Props: `searchContext: SearchContext`, `backHref: string`, `onOpenFilters?: () => void`. | No; resumen controlado por props. | Patrón reutilizable si otras rutas muestran el resumen de búsqueda. |
| `FilterChipRow` | Presenta chips horizontales. Props: `filters: CatalogFilter[]`, `selectedIds: string[]`, `onToggle?: (filterId: string) => void`. `CatalogFilter` tendrá `id: string` y `label: string`. | No; selección opcional controlada por `CatalogContent`. En el MVP pueden ser solo visuales. | Potencialmente compartible con Home si las categorías y filtros se unifican más adelante. |
| `ResultsHeader` | Presenta el total y el texto/enlace informativo de ordenación. Prop: `resultCount: number`. | No. | Específico de Catálogo. |
| `SortControl` | Permite elegir precio ascendente o descendente. Props: `value: SortOrder`, `onChange: (order: SortOrder) => void`. `SortOrder = "price-asc" | "price-desc"`. | No; estado en `CatalogContent`. | Reutilizable en otras vistas con ordenación. |
| `RoomGrid` | Organiza los alojamientos según el modo requerido. Props: `rooms: Room[]`, `layout: "carousel" | "grid"`. Para Catálogo se usa `grid`. | No. | Sí; definido en la especificación de Home. |
| `RoomCard` | Muestra la foto, insignias, título, valoración, descripción, capacidad y precio; enlaza al detalle. Props: `room: Room`, `variant: "home" | "catalog"`. La variante `catalog` admite la información más densa de la captura. | No para presentar datos. Si el corazón se hace funcional, el estado debe ser controlado desde un padre compartido. | Sí; comparte el modelo y la tarjeta con Home, con variante de presentación. |
| `MapPlaceholder` | Reserva el área geográfica sin cargar mapas ni servicios. Prop opcional: `resultCount: number`; puede mostrar una representación neutral y texto de placeholder, sin interacción real. | No. | Específico de Catálogo. |
| `LoadingIndicator` | Comunica carga si la obtención local se simula. Prop opcional: `label?: string`. | No; recibe el estado del padre. | Compartido con Home. No se exige carga simulada en Catálogo. |
| `EmptyState` | Comunica que no hay alojamientos para mostrar. Props: `title: string`, `message: string`. | No. | Compartido con Home. |
| `BottomNavigation` | Navegación móvil fija. Props: `items: NavItem[]`, `activeHref: string`; los enlaces internos usan `Link`. | No; selección derivada de la ruta. | Compartido con Home y Detalle. |

Tipos previstos: `SearchContext` contendrá `destination: string`, `dateLabel: string` y `guestCount: number`; `Room` será la interfaz común definida posteriormente en `/types`. El Catálogo puede recibir los alojamientos locales desde su página y mantener el control de ordenación en un único componente cliente. No necesita `useEffect` mientras los datos sean locales y síncronos.

### Relación padre e hijo

```text
CatalogPage
└── CatalogContent (estado de ordenación)
	├── CatalogSearchHeader
	├── FilterChipRow (interacción opcional)
	├── ResultsHeader
	├── SortControl
	├── RoomGrid (layout="grid")
	│   └── RoomCard (variant="catalog")
	├── MapPlaceholder
	└── BottomNavigation
```

En móvil, el flujo visual requerido será cabecera, filtros, recuento/ordenación, tarjetas y placeholder del mapa debajo de las tarjetas. En escritorio, `RoomGrid` y `MapPlaceholder` pasan a columnas: resultados a la izquierda y mapa a la derecha. La navegación móvil se conserva según el patrón compartido o se adapta al encabezado en pantallas amplias.

### Adaptación desde 768 px

La captura solo muestra móvil; la adaptación siguiente es una propuesta para cumplir el layout del ejercicio:

- Mantener la cabecera de búsqueda y los filtros en una franja superior; permitir que los chips se distribuyan o desplacen sin desbordar.
- Distribuir el área principal en dos columnas: lista/grid de resultados a la izquierda y placeholder del mapa a la derecha.
- Mantener visibles el recuento y la ordenación cerca de la lista; el mapa puede acompañar el desplazamiento dentro de su columna, sin necesidad de implementar interactividad.
- Aumentar el número de columnas de `RoomGrid` según el espacio disponible, conservando el orden visual y proporciones estables de las fotografías.
- Ocultar o adaptar la barra inferior de móvil en favor de la navegación compartida de escritorio.

Las secciones de hoteles destacados, fechas similares y el botón «Mostrar más» se observan en la imagen, pero son contenido secundario. No forman parte de los requisitos mínimos del Catálogo y su inclusión se decidirá después de completar resultados, ordenación y placeholder.

## Especificación visual: Detalle

**Referencia:** `references/detalle-airbnb.png`, captura móvil indicada como viewport de 375 px. La imagen muestra una página larga y desplazable de un alojamiento en Toledo.

### Elementos observados en la captura

- Una fotografía principal a todo el ancho, con botón circular de volver arriba a la izquierda y acciones de compartir y guardar arriba a la derecha. En la esquina inferior aparece el contador `1 / 44`.
- Un panel blanco que se superpone parcialmente a la imagen, con esquinas superiores muy redondeadas. Contiene el título centrado, tipo de alojamiento, ubicación y resumen de viajeros, dormitorios, camas y baños.
- Una fila de valoración, recomendación y número de reseñas, separada por divisores verticales.
- Una fila del anfitrión con avatar, nombre, condición de Superanfitrión y años de experiencia.
- Filas de destacados con iconos y texto sobre ubicación, equipamiento, anfitriones y un descuento. Después aparecen descripción con botón «Mostrar más» y un bloque destacado de valoración/recomendación.
- Una sección de reseñas con temas resumidos en chips, reseñas en carrusel y un botón para mostrar todas.
- Servicios con una imagen o tarjeta de categoría, lista de amenities con iconos y botón para mostrar todas las comodidades.
- Secciones de dormitorios, mapa de ubicación con descripción, calendario de disponibilidad, perfil ampliado del anfitrión, normas y seguridad, y alojamientos cercanos.
- Una barra de reserva fija en la parte inferior mientras se desplaza la página, con precio total/fechas y botón rosa rojizo «Reservar». El pie de enlaces aparece después del contenido.

### Estilos y jerarquía observados

- Fondo blanco, texto oscuro y metadatos en gris; separadores finos marcan el cambio entre bloques.
- La fotografía inicial ocupa todo el ancho y es el principal foco visual. El panel de contenido comienza sobre ella y continúa en una columna con márgenes laterales regulares.
- Título y encabezados de sección usan tipografía sans serif grande y de peso medio o alto. Los datos secundarios y descripciones tienen menor contraste.
- Los botones secundarios son grises muy claros, con esquinas redondeadas; el botón de reserva usa un acento rosa rojizo saturado.
- Avatares e iconos acompañan la información de anfitrión, servicios y normas. Las reseñas y fotos de dormitorios se disponen horizontalmente cuando el contenido excede el ancho móvil.
- La barra de reserva permanece fija en el borde inferior, separada del contenido y con espacio suficiente para el CTA táctil.

### Requisitos del ejercicio frente a lo observado

| Tema | En la captura | Requisito para esta aplicación |
| --- | --- | --- |
| Galería | Imagen principal y contador `1 / 44`; se ven botones de volver, compartir y guardar. No hay botones explícitos anterior/siguiente en la captura. | Galería con navegación anterior y siguiente e indicador de posición. |
| Cabecera | Título, tipo, ubicación, capacidad, camas/baños, valoración y reseñas. | Cabecera con título, valoración, número de reseñas y ubicación. |
| Anfitrión | Avatar, nombre, Superanfitrión y experiencia; hay una sección ampliada más abajo. | Mostrar información del anfitrión. |
| Servicios | Sección de comodidades como lista con iconos, precedida por una tarjeta con imagen. | Presentar los servicios en una cuadrícula. |
| Reserva | Barra fija con precio total y CTA. No se ve el precio por noche ni un contador de huéspedes en esta barra. | Tarjeta de reserva con precio por noche, contador de huéspedes y CTA. |
| Carga | No aparece un estado de carga en la imagen. | Simular carga local del alojamiento usando su identificador de ruta. |

También se observan descripción ampliable, reseñas, dormitorios, mapa, calendario, normas, seguridad, alojamientos cercanos, compartir/guardar y pie de página. Son contenido secundario o interacciones visibles, pero no sustituyen los cinco requisitos anteriores. No se integrará un mapa externo ni se harán reservas reales; calendario funcional, reseñas completas y otras expansiones quedan fuera del mínimo.

### Componentes, responsabilidades y props

| Componente | Responsabilidad y props previstas | Estado local | Reutilización |
| --- | --- | --- | --- |
| `RoomDetailPage` | Entrada de `/rooms/[id]`. En Next.js 16 recibe `params: Promise<{ id: string }>` (o el helper `PageProps<"/rooms/[id]">`), espera los parámetros y pasa `roomId: string` a `RoomDetailContent`. | No; es un componente de servidor. | Solo Detalle. |
| `RoomDetailContent` | Orquesta la carga local y compone el detalle. Prop: `roomId: string`. Mantiene `room: Room | null`, `isLoading: boolean`, `guestCount: number` y el estado de confirmación local del CTA si se simula. | Sí. `useEffect` depende de `roomId` y simula con `setTimeout` la búsqueda en los datos locales; limpia el temporizador al desmontar o cambiar el ID. Resuelve alojamiento inexistente con un estado vacío. | Coordinador específico del Detalle. |
| `PhotoGallery` | Muestra foto actual, contador y controles anterior/siguiente. Props: `photos: RoomPhoto[]`, donde `RoomPhoto` contiene `src: string` y `alt: string`. | Sí; `currentIndex: number` pertenece a la galería. | Puede reutilizarse en otra galería; no es necesario para las tarjetas. |
| `RoomHeader` | Muestra título, ubicación, valoración, reseñas y resumen de capacidad. Props: `title: string`, `location: string`, `rating: number`, `reviewCount: number`, `guestCapacity: number`, `bedroomCount: number`, `bedCount: number`, `bathroomCount: number`. | No. | Específico de Detalle. |
| `HostInfo` | Presenta el resumen de avatar, nombre, distintivo y experiencia. Prop: `host: HostProfile`; `HostProfile` tendrá `name: string`, `avatar: string`, `yearsExperience: number` y `isSuperhost?: boolean`. | No. | Podría reutilizarse en una tarjeta o resumen futuro. |
| `HostProfileSection` | Amplía la información del anfitrión con métricas, biografía, coanfitriones e información de contacto. Props: `host: HostProfile`, `coHosts?: HostProfile[]`. | No. | Específico de Detalle. |
| `HighlightsList` | Resume atributos destacados con icono, título y descripción. Props: `items: RoomHighlight[]`; cada elemento tendrá `id`, `title`, `description` e `icon`. | No. | Específico de Detalle. |
| `DescriptionSection` | Presenta la descripción del alojamiento con expansión «Mostrar más». Props: `text: string`, `collapsedLength?: number`. | Sí, `isExpanded: boolean`, solo si se implementa la expansión. | Patrón reutilizable para contenido largo. |
| `ReviewsSection` | Muestra valoración, temas destacados y una muestra de reseñas. Props: `rating: number`, `reviewCount: number`, `reviews: Review[]`; cada reseña tendrá autor, avatar, ubicación, fecha, puntuación y texto. | No para la muestra estática; una expansión/modal sería posterior. | Puede compartirse en otros detalles, no entre las tres vistas mínimas. |
| `AmenitiesSection` | Presenta la cuadrícula de servicios. Props: `amenities: Amenity[]`; cada elemento tendrá `id: string`, `label: string` e `icon: string`. | No para la cuadrícula inicial; `isExpanded` solo si se implementa «Mostrar todas». | Específico de Detalle. |
| `BedroomSection` | Presenta dormitorios con foto, nombre y tipo de cama. Props: `bedrooms: Bedroom[]`; cada elemento tendrá `id`, `name`, `bedDescription` e `image`. | No. | Específico de Detalle. |
| `LocationSection` | Muestra ubicación, descripción y un área geográfica provisional. Props: `location: RoomLocation`, con `city`, `region`, `country` y `description`. | No. | Podría compartirse como resumen de ubicación; el mapa es opcional y no interactivo. |
| `AvailabilitySection` | Representa las fechas y calendario que se ven en la captura. Props: `dateLabel: string`; datos adicionales solo si se aprueba su alcance. | Sin estado en el MVP. Selección de fechas sería estado local opcional y no es requisito funcional actual. | No para las vistas mínimas. |
| `GuestCounter` | Permite aumentar o reducir huéspedes respetando límites. Props: `value: number`, `min: number`, `max: number`, `onChange: (value: number) => void`. | No; controlado por `RoomDetailContent`. | Se puede reutilizar en buscador o reserva. |
| `HouseRulesSection` | Agrupa normas, seguridad, llegada y cancelación que aparecen en la captura. Props: `items: HouseRule[]`; cada elemento tendrá `id: string`, `title: string`, `description: string` e `icon: string`. | No, salvo que se añadan paneles desplegables. | Específico de Detalle. |
| `BookingCard` | Muestra precio por noche y CTA; contiene `GuestCounter`. Props: `pricePerNight: number`, `currency: string`, `guestCount: number`, `minGuests: number`, `maxGuests: number`, `onGuestCountChange: (value: number) => void`, `isReservationStarted: boolean`, `onReserve: () => void`. | No; valores y acción provienen del padre. | Solo Detalle en el alcance actual. |
| `LoadingIndicator` | Comunica que el alojamiento está cargando. Prop opcional: `label?: string`. | No; recibe el estado del padre. | Reutilizable desde Home y Catálogo. |
| `EmptyState` | Comunica que el alojamiento no existe. Props: `title: string`, `message: string`. | No. | Reutilizable desde Home y Catálogo. |
| `NearbyRoomsSection` | Agrupa alojamientos cercanos, visibles al final de la captura. Prop: `rooms: Room[]`; usa `RoomGrid` y `RoomCard`. | No. | Específico de Detalle, con tarjetas reutilizadas de Home/Catálogo. |
| `BottomNavigation` | Navegación móvil fija. Props: `items: NavItem[]`, `activeHref: string`; enlaces internos con `Link`. | No; destino derivado de la ruta. | Compartido entre páginas. |
| `Footer` | Presenta grupos de enlaces finales, si se incluye en el alcance. Prop: `groups: FooterLinkGroup[]`. | No. | Compartido entre páginas. |

El tipo `Room` ya previsto en `/types` será la fuente de los datos del detalle. `RoomDetailContent` contiene el único `useEffect` necesario: convierte `roomId` en una búsqueda simulada en datos locales. La galería controla su índice; el contador se mantiene en el padre para que tarjeta y selector no dupliquen estado. `BookingCard` solo simula el inicio de la reserva y no procesa pagos.

### Relación padre e hijo

```text
RoomDetailPage (servidor; espera params y obtiene id)
└── RoomDetailContent (cliente; carga local y estado compartido)
	├── LoadingIndicator | EmptyState
	├── PhotoGallery
	├── RoomHeader
	├── HostInfo
	├── HighlightsList (visible en captura)
	├── DescriptionSection (secundario)
	├── ReviewsSection (secundario)
	├── AmenitiesSection
	├── BedroomSection (secundario)
	├── LocationSection (secundario; mapa provisional)
	├── AvailabilitySection (secundario)
	├── HostProfileSection (detalle ampliado, opcional)
	├── HouseRulesSection (secundario)
	├── BookingCard
	│   └── GuestCounter
	├── NearbyRoomsSection (opcional)
	├── BottomNavigation
	└── Footer (opcional)
```

`RoomDetailPage` debe ser un componente `const` asíncrono por el `params` Promise de Next 16. `RoomDetailContent` necesita `"use client"` por `useState` y `useEffect`; sus componentes de presentación pueden ser componentes de servidor/cliente simples con props tipadas según su uso.

### Distribución responsive

**Móvil, 375 px — observado y requerido:** galería a todo el ancho en la parte superior, controles superpuestos y contador; panel blanco que empieza sobre la foto; contenido en una columna; secciones separadas por divisores y elementos desplazables horizontalmente cuando se muestran reseñas o dormitorios. La barra de reserva permanece fija abajo. El contador de huéspedes debe incorporarse aunque no se vea en la captura, dentro del bloque de reserva sin ocultar el contenido.

**Desde 768 px — propuesta, no observable en la captura:** usar un contenedor centrado y más ancho; presentar la galería como mosaico de varias fotos; colocar datos y secciones principales en la columna izquierda y `BookingCard` en una columna derecha, sticky durante el desplazamiento si cabe. Ocultar la barra móvil compacta o convertirla en la tarjeta lateral. Mantener servicios y reseñas en rejillas o filas legibles y evitar que el texto se extienda demasiado.
