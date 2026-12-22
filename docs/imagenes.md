# Guía de imágenes — Trazzo360

Todas las imágenes del sitio están registradas en `src/data/images.ts` como `IMAGE_SLOTS`.  
Antes de añadir una imagen al código hay que registrarla allí.

## Regla de tipos

| Tipo | Caption permitido | Quién atribuye la autoría |
|---|---|---|
| `ilustrativa` | No (`caption?: never`) | No se atribuye a Trazzo360 |
| `obra-propia` | Sí, obligatorio | La obra es de Trazzo360 |

> **Nunca** pongas metadata (municipio, m², plazo) en una imagen `ilustrativa`.  
> **Siempre** pon `caption` en una imagen `obra-propia`.

---

## Dónde colocar los archivos

```
/public/
  og.jpg                                   # OG image global, 1200×630
  img/
    proyectos/
      reforma-integral-alcala-antes.jpg    # 800×600
      reforma-integral-alcala-despues.jpg  # 800×600
      cocina-torrejon-antes.jpg            # 800×600
      cocina-torrejon-despues.jpg          # 800×600
      bano-coslada-antes.jpg               # 800×600
      bano-coslada-despues.jpg             # 800×600
      local-san-fernando-antes.jpg         # 800×600
      local-san-fernando-despues.jpg       # 800×600
```

Mientras un archivo no existe, el componente `<ProjectImage>` muestra un bloque oscuro con "Foto pendiente".  
En cuanto añades el archivo al directorio y lanzas `npm run build`, se sustituye automáticamente.

---

## Tabla de slots

| ID | Archivo | Tipo | Estado | Dim. | Alt text |
|---|---|---|---|---|---|
| `og-trazzo360` | `og.jpg` | ilustrativa | **pendiente** | 1200×630 | Trazzo360 — Empresa de reformas integrales en el Corredor del Henares |
| `proyecto-reforma-integral-alcala-antes` | `img/proyectos/reforma-integral-alcala-antes.jpg` | obra-propia | **pendiente** | 800×600 | Piso antes de la reforma integral en Alcalá de Henares — distribución original con instalaciones de los años 80 |
| `proyecto-reforma-integral-alcala-despues` | `img/proyectos/reforma-integral-alcala-despues.jpg` | obra-propia | **pendiente** | 800×600 | Piso tras la reforma integral en Alcalá de Henares — distribución abierta, porcelánico y cocina nueva |
| `proyecto-cocina-torrejon-antes` | `img/proyectos/cocina-torrejon-antes.jpg` | obra-propia | **pendiente** | 800×600 | Cocina antes de la reforma en Torrejón de Ardoz — muebles de madera oscura y azulejos pequeños de los 90 |
| `proyecto-cocina-torrejon-despues` | `img/proyectos/cocina-torrejon-despues.jpg` | obra-propia | **pendiente** | 800×600 | Cocina tras la reforma en Torrejón de Ardoz — muebles a medida, encimera de silestone y electrodomésticos integrados |
| `proyecto-bano-coslada-antes` | `img/proyectos/bano-coslada-antes.jpg` | obra-propia | **pendiente** | 800×600 | Baño antes de la reforma en Coslada — bañera de hierro y alicatado de los años 80 |
| `proyecto-bano-coslada-despues` | `img/proyectos/bano-coslada-despues.jpg` | obra-propia | **pendiente** | 800×600 | Baño tras la reforma en Coslada — plato de ducha a nivel de suelo, mampara fija y alicatado de gran formato |
| `proyecto-local-san-fernando-antes` | `img/proyectos/local-san-fernando-antes.jpg` | obra-propia | **pendiente** | 800×600 | Local vacío antes de la reforma en San Fernando de Henares — espacio en bruto sin instalaciones |
| `proyecto-local-san-fernando-despues` | `img/proyectos/local-san-fernando-despues.jpg` | obra-propia | **pendiente** | 800×600 | Local comercial tras la reforma en San Fernando de Henares — espacio habilitado con instalaciones completas |
| `ilustrativa-bano-mampara-cristal-suspendido` | `img/ilustrativas/banos/reforma-bano-mampara-cristal-mueble-suspendido.webp` | ilustrativa | disponible | 768×1024 | Ducha con mampara de cristal templado y mueble de baño suspendido con lavabo integrado |
| `ilustrativa-bano-buhardilla-plato-ducha` | `img/ilustrativas/banos/reforma-bano-buhardilla-plato-ducha-obra-vista.webp` | ilustrativa | disponible | 768×1024 | Baño abuhardillado con plato de ducha, alicatado en tono verde azulado e inodoro suspendido |
| `ilustrativa-bano-ventana-natural` | `img/ilustrativas/banos/reforma-bano-ventana-natural-mueble-madera.webp` | ilustrativa | disponible | 768×1024 | Baño con ventana de luz natural y mueble de lavabo en acabado madera |
| `ilustrativa-bano-doble-lavabo-atico` | `img/ilustrativas/banos/reforma-bano-doble-lavabo-atico.webp` | ilustrativa | disponible | 1400×900 | Baño abuhardillado con mueble de doble lavabo y techo inclinado |
| `ilustrativa-proceso-bastidor-inodoro` | `img/ilustrativas/proceso/instalacion-bastidor-inodoro-suspendido.webp` | ilustrativa | disponible | 1400×900 | Instalación de bastidor para inodoro suspendido con conexiones de fontanería a la vista |
| `ilustrativa-proceso-tuberia-pex` | `img/ilustrativas/proceso/instalacion-tuberia-pex-fontaneria-bano.webp` | ilustrativa | disponible | 1400×900 | Tubería de fontanería PEX instalada en pared de baño en fase de obra |
| `ilustrativa-comunidad-escalera-antes-despues` | `img/ilustrativas/comunidades/escalera-comunidad-antes-despues.webp` | ilustrativa | disponible | 1400×900 | Escalera de comunidad de vecinos antes y después de una reforma de portal |

| `ilustrativa-hero-zona-alcala-salon` | `img/ilustrativas/pisos/reforma-salon-suelo-terrazo-sofa-azul.webp` | ilustrativa | disponible | 1200×600 | Salón reformado con suelo de terrazo, paredes blancas, sofá azul y puerta de madera (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-plato-ducha-azulejo-azul` | `img/ilustrativas/banos/reforma-bano-plato-ducha-mampara-azulejo-azul.webp` | ilustrativa | disponible | 400×300 | Baño reformado con plato de ducha extraplano, mampara de cristal fija, azulejo azul grisáceo y mueble de lavabo blanco suspendido |
| `ilustrativa-cocina-dos-frentes-arcilla` | `img/ilustrativas/cocinas/reforma-cocina-dos-frentes-muebles-arcilla.webp` | ilustrativa | disponible | 400×300 | Cocina reformada de dos frentes con muebles bajos color arcilla, armarios altos blancos y puerta acristalada a la galería |
| `ilustrativa-proceso-bano-en-obra-cisterna` | `img/ilustrativas/proceso/reforma-bano-en-obra-cisterna-empotrada-fontaneria.webp` | ilustrativa | disponible | 1200×800 | Baño en obra con la cisterna empotrada sobre su bastidor y las tuberías nuevas de agua fría y caliente antes de cerrar la pared |
| `ilustrativa-hero-zona-torrejon-recibidor` | `img/ilustrativas/pisos/reforma-recibidor-salon-suelo-porcelanico.webp` | ilustrativa | disponible | 1200×600 | Recibidor reformado con puertas blancas y vista al salón comedor, con suelo porcelánico efecto piedra (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-plato-ducha-mampara-corredera` | `img/ilustrativas/banos/reforma-bano-plato-ducha-mampara-corredera.webp` | ilustrativa | disponible | 400×300 | Baño reformado con plato de ducha gris claro, mampara corredera, revestimiento color arena y mueble de lavabo blanco |
| `ilustrativa-cocina-lineal-grafito` | `img/ilustrativas/cocinas/reforma-cocina-lineal-gris-grafito.webp` | ilustrativa | disponible | 400×300 | Cocina reformada de un solo frente con muebles gris grafito, encimera clara, horno y placa integrados y mesa pequeña junto a la ventana |
| `ilustrativa-proceso-tabique-en-obra` | `img/ilustrativas/proceso/reforma-tabique-en-obra-aislamiento-cajas-electricas.webp` | ilustrativa | disponible | 1200×800 | Tabique en obra con perfilería metálica, lana mineral, placas de yeso a medio colocar y tubos eléctricos con sus cajas |
| `ilustrativa-hero-zona-coslada-salon` | `img/ilustrativas/pisos/reforma-salon-suelo-parquet-espiga-sofa-verde.webp` | ilustrativa | disponible | 1200×600 | Salón reformado con suelo de parquet en espiga, paredes blancas, sofá verde y salida a un balcón (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-ducha-angular-azul-marino` | `img/ilustrativas/banos/reforma-bano-ducha-angular-mueble-azul-marino.webp` | ilustrativa | disponible | 400×300 | Baño reformado con ducha de esquina y mampara de cristal, mueble de lavabo azul marino, espejo ovalado y ventana |
| `ilustrativa-cocina-en-u-blanca` | `img/ilustrativas/cocinas/reforma-cocina-en-u-muebles-blancos-encimera-gris.webp` | ilustrativa | disponible | 400×300 | Cocina reformada en U con muebles blancos, encimera gris, horno y placa integrados y ventana sobre el fregadero |
| `ilustrativa-proceso-bano-tomas-agua` | `img/ilustrativas/proceso/reforma-bano-en-obra-tomas-agua-multicapa-ladrillo.webp` | ilustrativa | disponible | 800×533 | Tabique de ladrillo con las tomas nuevas de agua fría y caliente en tubo multicapa y la salida de desagüe, antes de cerrar la pared |
| `ilustrativa-local-peluqueria` | `img/ilustrativas/locales/reforma-local-peluqueria-dos-puestos-lavacabezas.webp` | ilustrativa | disponible | 600×400 | Peluquería reformada con dos puestos de corte, espejos, lavacabezas al fondo, recepción de madera y suelo porcelánico gris |
| `ilustrativa-hero-zona-san-fernando-comedor` | `img/ilustrativas/pisos/reforma-comedor-ventanal-suelo-porcelanico.webp` | ilustrativa | disponible | 1200×600 | Comedor reformado con mesa de madera, sillas tapizadas en gris, ventanal y suelo porcelánico claro con vista al pasillo (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-plato-ducha-terracota` | `img/ilustrativas/banos/reforma-bano-plato-ducha-mueble-terracota.webp` | ilustrativa | disponible | 400×300 | Baño reformado con plato de ducha y mampara abatible, revestimiento beige, inodoro y mueble de lavabo color terracota |
| `ilustrativa-cocina-peninsula-salvia` | `img/ilustrativas/cocinas/reforma-cocina-peninsula-verde-salvia.webp` | ilustrativa | disponible | 400×300 | Cocina reformada con muebles verde salvia, encimera blanca, península con taburetes y horno integrado en columna |
| `ilustrativa-cerramiento-terraza` | `img/ilustrativas/pisos/cerramiento-terraza-ventanas-blancas-oscilobatientes.webp` | ilustrativa | disponible | 800×533 | Terraza cerrada con ventanas blancas oscilobatientes, suelo de baldosa cerámica y vista a los bloques de enfrente |
| `ilustrativa-local-oficina` | `img/ilustrativas/locales/reforma-oficina-atencion-publico-mampara-cristal.webp` | ilustrativa | disponible | 600×400 | Oficina a pie de calle reformada con mesa de atención al público, sala de reuniones tras una mampara de cristal y suelo porcelánico |
| `ilustrativa-hero-zona-azuqueca-salon` | `img/ilustrativas/pisos/reforma-salon-sofa-chaise-longue-teja-porcelanico.webp` | ilustrativa | disponible | 1200×600 | Salón reformado con sofá chaise longue color teja, estantería blanca empotrada, mesa auxiliar negra y suelo porcelánico gris claro (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-ducha-salvia-espejo-redondo` | `img/ilustrativas/banos/reforma-bano-ducha-mueble-verde-salvia-espejo-redondo.webp` | ilustrativa | disponible | 400×300 | Baño reformado con ducha y mampara de cristal, mueble de lavabo verde salvia, espejo redondo y suelo de mosaico hexagonal |
| `ilustrativa-cocina-crema-mesa-abatible` | `img/ilustrativas/cocinas/reforma-cocina-muebles-crema-encimera-gris-mesa-abatible.webp` | ilustrativa | disponible | 400×300 | Cocina reformada con muebles color crema, encimera gris oscura, horno integrado, columna de frigorífico y mesa abatible con dos taburetes |
| `ilustrativa-piso-suelo-laminado-puertas` | `img/ilustrativas/pisos/reforma-piso-suelo-laminado-roble-puertas-gris-claro.webp` | ilustrativa | disponible | 800×533 | Dormitorio y pasillo reformados con suelo laminado de roble, rodapié blanco, puertas lacadas en gris claro y paredes recién pintadas |
| `ilustrativa-escalera-comunidad-granito` | `img/ilustrativas/comunidades/reforma-escalera-comunidad-pasamanos-acero-peldanos-granito.webp` | ilustrativa | disponible | 800×533 | Escalera de comunidad reformada con peldaños de granito pulido, barandilla de hierro gris, pasamanos de acero en la pared y luz de emergencia |
| `ilustrativa-hero-zona-guadalajara-dormitorio` | `img/ilustrativas/pisos/reforma-dormitorio-cabecero-azul-suelo-laminado.webp` | ilustrativa | disponible | 1200×600 | Dormitorio reformado con cama de matrimonio y cabecero azul, mesillas blancas, ventana de dos hojas y suelo laminado de madera (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-doble-lavabo-grafito` | `img/ilustrativas/banos/reforma-bano-ducha-doble-lavabo-gris-grafito.webp` | ilustrativa | disponible | 400×300 | Baño reformado con revestimiento gris grafito, ducha con mampara fija, mueble blanco con doble lavabo y espejo ancho |
| `ilustrativa-cocina-pasaplatos-azul` | `img/ilustrativas/cocinas/reforma-cocina-semiabierta-pasaplatos-muebles-azul-grisaceo.webp` | ilustrativa | disponible | 400×300 | Cocina reformada semiabierta al comedor por un pasaplatos, con muebles azul grisáceo, campana de acero y placa de inducción |
| `ilustrativa-ventana-oscilobatiente` | `img/ilustrativas/pisos/ventana-oscilobatiente-blanca-doble-acristalamiento.webp` | ilustrativa | disponible | 800×533 | Ventana nueva de carpintería blanca oscilobatiente abierta, con doble acristalamiento y herrajes perimetrales, frente a un bloque de ladrillo |
| `ilustrativa-proceso-vivienda-en-obra` | `img/ilustrativas/proceso/reforma-vivienda-en-obra-rozas-instalaciones-protecciones.webp` | ilustrativa | disponible | 1200×600 | Vivienda en plena reforma con rozas de la nueva instalación eléctrica, tabique abierto hacia la cocina y puertas y ventanas protegidas |
| `ilustrativa-servicio-reformas-integrales` | `img/ilustrativas/servicios/reforma-integral-piso-salon-cocina-abierta.webp` | ilustrativa | disponible | 400×300 | Piso reformado con salón, comedor y cocina abierta al fondo, suelo de madera clara y paredes blancas |
| `ilustrativa-servicio-reforma-banos` | `img/ilustrativas/servicios/reforma-bano-plato-ducha-mueble-suspendido.webp` | ilustrativa | disponible | 400×300 | Baño reformado con plato de ducha extraplano, mampara de cristal y mueble de lavabo suspendido de madera |
| `ilustrativa-servicio-reforma-cocinas` | `img/ilustrativas/servicios/reforma-cocina-en-l-madera-blanco.webp` | ilustrativa | disponible | 400×300 | Cocina reformada en L con muebles bajos de madera, armarios altos blancos y fregadero bajo la ventana |
| `ilustrativa-servicio-reforma-pisos` | `img/ilustrativas/servicios/reforma-piso-salon-comedor-suelo-madera.webp` | ilustrativa | disponible | 400×300 | Salón comedor con suelo nuevo de madera clara, paredes recién pintadas y puertas blancas hacia el pasillo |
| `ilustrativa-servicio-locales-comerciales` | `img/ilustrativas/servicios/reforma-local-comercial-tienda-ropa.webp` | ilustrativa | disponible | 400×300 | Tienda de ropa reformada con mostrador de madera, focos en carril y suelo porcelánico continuo |
| `ilustrativa-servicio-comunidades-vecinos` | `img/ilustrativas/servicios/reforma-portal-comunidad-vecinos.webp` | ilustrativa | disponible | 400×300 | Portal de comunidad de vecinos reformado con buzones, zócalo de piedra, suelo porcelánico y escalera con pasamanos |
| `ilustrativa-hero-combinada-cocina-azul-grisaceo` | `img/ilustrativas/cocinas/reforma-cocina-en-l-muebles-azul-grisaceo-ventana.webp` | ilustrativa | disponible | 1200×600 | Cocina reformada en L con muebles azul grisáceo… (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-cocina-mueble-abierto-bisagras` | `img/ilustrativas/cocinas/mueble-cocina-abierto-cuerpo-bisagras.webp` | ilustrativa | disponible | 800×600 | Mueble bajo de cocina abierto, con el interior y las bisagras a la vista… |
| `ilustrativa-cocina-muestras-frentes-encimera` | `img/ilustrativas/cocinas/muestras-frentes-encimera-tiradores-cocina.webp` | ilustrativa | disponible | 800×600 | Muestras de frentes de cocina en blanco roto, verde y roble… |
| `ilustrativa-cocina-cambio-frentes-verde` | `img/ilustrativas/cocinas/cambio-frentes-cocina-verde-oliva-frente-nuevo.webp` | ilustrativa | disponible | 800×533 | Cocina con frentes verde oliva recién colocados y una puerta nueva apoyada… |
| `ilustrativa-cocina-completa-blanca-madera` | `img/ilustrativas/cocinas/reforma-cocina-completa-paralela-blanca-madera.webp` | ilustrativa | disponible | 800×533 | Cocina renovada por completo en dos frentes, con muebles blancos… |
| `ilustrativa-proceso-cocina-provisional` | `img/ilustrativas/proceso/cocina-provisional-microondas-pasillo-protegido.webp` | ilustrativa | disponible | 800×600 | Mesa con microondas y cafetera montada como cocina provisional… |
| `ilustrativa-hero-combinada-bano-ducha-madera` | `img/ilustrativas/banos/reforma-bano-ducha-mampara-corredera-mueble-madera.webp` | ilustrativa | disponible | 1200×600 | Baño reformado con porcelánico gris claro de gran formato… (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-bano-antiguo-alicatado-original` | `img/ilustrativas/banos/bano-antiguo-alicatado-original-mueble-madera.webp` | ilustrativa | disponible | 800×533 | Baño antiguo con alicatado beige de pieza pequeña y cenefa de flores… |
| `ilustrativa-bano-muestras-porcelanico` | `img/ilustrativas/banos/muestras-porcelanico-azulejo-mueble-bano.webp` | ilustrativa | disponible | 800×533 | Muestras de porcelánico gris y crema, azulejo azul brillante… |
| `ilustrativa-bano-cambio-banera-plato` | `img/ilustrativas/banos/cambio-banera-plato-ducha-alicatado-original.webp` | ilustrativa | disponible | 800×600 | Plato de ducha blanco con mampara corredera en el hueco de una antigua bañera… |
| `ilustrativa-bano-completo-mueble-azul` | `img/ilustrativas/banos/reforma-bano-completo-mueble-azul-cajones.webp` | ilustrativa | disponible | 800×533 | Baño reformado por completo con mueble azul de dos cajones… |
| `ilustrativa-proceso-montaje-mueble-bano` | `img/ilustrativas/proceso/montaje-mueble-bano-pasillo-protegido.webp` | ilustrativa | disponible | 800×533 | Montaje del mueble de lavabo en un baño casi terminado… |
| `ilustrativa-hero-combinada-cocina-blanca-madera` | `img/ilustrativas/cocinas/reforma-cocina-en-l-blanca-madera-campana.webp` | ilustrativa | disponible | 1200×600 | Cocina reformada en L con muebles blancos y zócalo de madera… (en página: fondo decorativo, `alt=""`) |
| `ilustrativa-cocina-placa-campana-granito` | `img/ilustrativas/cocinas/cocina-placa-induccion-campana-encimera-granito.webp` | ilustrativa | disponible | 800×600 | Placa de inducción sobre encimera de granito gris… |
| `ilustrativa-cocina-cerrada-verde-salvia` | `img/ilustrativas/cocinas/reforma-cocina-cerrada-paralela-verde-salvia.webp` | ilustrativa | disponible | 800×600 | Cocina cerrada de dos frentes vista desde la puerta, con muebles verde salvia… |
| `ilustrativa-cocina-abierta-peninsula` | `img/ilustrativas/cocinas/reforma-cocina-abierta-salon-peninsula-madera.webp` | ilustrativa | disponible | 800×600 | Cocina abierta al salón con península de madera… |
| `ilustrativa-cocina-cristalera-corredera` | `img/ilustrativas/cocinas/cocina-cristalera-corredera-salon.webp` | ilustrativa | disponible | 800×533 | Cristalera corredera de perfil oscuro que separa el salón de la cocina… |
| `ilustrativa-proceso-montaje-muebles-cocina` | `img/ilustrativas/proceso/montaje-muebles-cocina-en-obra.webp` | ilustrativa | disponible | 800×533 | Cocina en obra con los cuerpos de los muebles ya montados… |

Las seis `ilustrativa-servicio-*` (08-12-2026) ilustran las tarjetas de «¿Qué quieres
reformar?» en la home. El id termina en el slug de `SERVICES` y la home las busca por ese
id; si un servicio no tiene imagen, su tarjeta vuelve al icono. Son ilustrativas: sin
localidad, superficie ni plazo, y nunca en «Proyectos reales». Los archivos llegaron sin
metadatos incrustados (sólo el bloque de imagen WebP); la ficha de origen con su
descripción de encargo se guarda fuera del repositorio, porque el repositorio es público.

`ilustrativa-proceso-vivienda-en-obra` (08-12-2026) ilustra el bloque «Tu reforma en el
Corredor, paso a paso» de la home, entre el encabezado y los cuatro pasos. Mismo tratamiento:
sin metadatos incrustados, sin localidad ni autoría. Se recorta por CSS a 16:9 en móvil y
21:9 en escritorio.

Las tres de baño, cocina y obra (08-12-2026; la de baño con bañera se sustituyó el mismo día por la de plato de ducha, que es lo que describe el texto) están en `/zonas/alcala-de-henares/`: las dos
primeras bajo el caso de su servicio, y la de obra al pie de «Reformas integrales en …», que
la recibe por la prop opcional `img` de `ZonaIntegrales` (las otras zonas no la pasan). El
municipio no va ni en el alt ni en el nombre del archivo: llegaron en una carpeta
`img/zonas/alcala-de-henares/`, que se deshizo, porque la ruta ya decía que eran de Alcalá.
La del salón (`ilustrativa-hero-zona-alcala-salon`) va de fondo en el hero de la misma
página, con `alt=""` porque es decorativa detrás del texto. Ver DEC-D42.

**Hubs de zona servidos por `[slug].astro`** (todas menos Alcalá): las fotos se asignan en
`ZONE_IMAGES` de `src/data/images.ts` (hero, servicios por slug e integral). Una zona sin
entrada sale sin fotos y con el hero de siempre. Primera zona con entrada: Torrejón de Ardoz
(08-12-2026). Los estilos de hero con foto y de lista con foto viven en `global.css` §26.

Coslada y San Fernando de Henares (13-12-2026), cinco fotos cada una. Llegaron en
`img/zonas/{zona}/`, que se deshizo, como con Alcalá. Cada archivo contenía sólo el bloque de
imagen WebP (`VP8`), sin EXIF, XMP, ICC ni marca C2PA. Dónde va cada una, y por qué:

- **Coslada:** salón de fondo en el hero. Baño y cocina en sus filas de servicio. La
  peluquería en la fila de locales: es la primera foto de locales en un hub de zona. Las tomas
  de agua en obra, al pie de «Reformas integrales en Coslada», cuyo texto habla justo de la
  fontanería de los bloques de los 80. Esa foto mide 800 px y se pinta a 848: la ampliación
  es del 6 % y no se nota.
- **San Fernando:** comedor de fondo en el hero. Baño y cocina en sus filas. La oficina en la
  fila de locales, que dice «locales comerciales y oficinas». El cerramiento de terraza en
  la fila de pisos: no hay fila propia de cerramientos, el catálogo «Qué se reforma más» es
  un `<dl>` sin fotos (DEC-D36) y el texto de pisos nombra la carpintería. El bloque de
  integrales de San Fernando sale sin foto, porque ninguna de las cinco muestra instalaciones.

Azuqueca de Henares y Guadalajara (13-12-2026), cinco y cuatro fotos. Llegaron igual, en
`img/zonas/{zona}/`, con nombres que llevaban el municipio: se renombraron al moverlas. Cada
archivo contenía sólo el bloque `VP8`, sin EXIF, XMP, ICC ni marca C2PA.

- **Azuqueca:** salón de fondo en el hero. Baño y cocina en sus filas. El suelo laminado con
  puertas en la fila de pisos, que nombra suelos y carpintería. La escalera en la fila de
  comunidades, que nombra escaleras y portales: es la primera foto de comunidades en un hub de
  zona. El bloque de integrales sale sin foto: su texto dice que en Azuqueca esa obra es menos
  frecuente, y ninguna de las cinco muestra instalaciones.
- **Guadalajara:** dormitorio de fondo en el hero. Baño y cocina en sus filas. La ventana
  oscilobatiente al pie de «Reformas integrales en Guadalajara», cuyo texto dice que es el
  momento de cambiar la carpintería exterior si las ventanas son las originales. Mide 800 px y
  se pinta a 848, como la de Coslada.
- Las fotos de Camarma de Esteruelas y Meco siguen en `img/zonas/` sin colocar.

**Combinadas servicio × zona servidas por `[servicio]/[barrio].astro`** (22-12-2026): las
fotos se asignan en `COMBINADA_IMAGES` de `src/data/images.ts`, por servicio y zona, con seis
posiciones posibles (hero de fondo, un condicionante, precio local, las dos tarjetas de la
decisión A o B, el cierre de la decisión y la vida durante la obra). Una combinada sin entrada
sale sin fotos. Estilos en `global.css` §27. Ver DEC-D43.

Primeras tres, seis fotos cada una. Llegaron en `img/{servicio}/{zona}/`, que se deshizo: se
renombraron sin municipio y se movieron a `img/ilustrativas/{cocinas,banos,proceso}/`. Cada
archivo contenía sólo el bloque `VP8`, sin EXIF, XMP, ICC ni marca C2PA.

- **Cocinas · San Fernando de Henares:** cocina en L azul grisáceo de fondo en el hero. El
  mueble abierto con el cuerpo y las bisagras bajo el condicionante 1, que habla de abrir los
  muebles para ver si aguantan. Las muestras de frentes y encimera junto al precio local. En la
  decisión, el frente nuevo apoyado en el mueble viejo (opción A) y la cocina completa nueva
  (opción B). La cocina provisional con el pasillo protegido en la vida durante la obra, que
  describe exactamente eso.
- **Baños · Torrejón de Ardoz:** baño con ducha y mueble de madera de fondo en el hero. El baño
  antiguo con alicatado original bajo el condicionante 1, sobre los bloques de los 80. Las
  muestras de porcelánico junto al precio. En la decisión, el plato de ducha nuevo con el
  alicatado de siempre (A) y el baño completo con mueble azul (B). El montaje del mueble con el
  pasillo protegido en la vida durante la obra.
- **Cocinas · Torrejón de Ardoz:** cocina en L blanca y madera de fondo en el hero. Placa,
  campana y encimera junto al precio local, que habla de si el cuadro aguanta inducción y horno.
  En la decisión, la cocina cerrada (A) y la abierta con península (B); la cristalera corredera
  junto al cierre, que nombra «un hueco con cristalera». El montaje de muebles en la vida
  durante la obra. Esta página no lleva foto en los condicionantes: ninguna de las seis
  ilustra el tabique.
- **Variantes:** cada foto de contenido tiene una versión de 480 px y cada hero una de 800 px,
  junto al original y con el sufijo `-480w` o `-800w`. Se declaran en el campo `variants` del
  slot y `ilustrativa()` las devuelve como `srcset`; cada posición lleva su `sizes`. Se generaron
  con sharp a calidad 78 y sin metadatos.
- Las fotos de las combinadas de Coslada siguen en `img/{servicio}/coslada/` sin colocar.

Las siete anteriores son fotos genéricas subidas directamente por el cliente (carpeta original
`imagenes-nuevas/`, sept. 2026): sin localidad, sin autoría, sin metadata de obra. No van
en la sección "Proyectos reales" ni en ningún bloque que las atribuya a Trazzo360.

---

## Prompt hints para encargar las fotos

| ID | Descripción para el fotógrafo o IA |
|---|---|
| `og-trazzo360` | Imagen corporativa 1200×630: fondo oscuro (#111827), logotipo Trazzo360 centrado en blanco/terracota, texto "Reformas integrales en el Corredor del Henares" en gris claro, sin fotografías de personas |
| `proyecto-reforma-integral-alcala-antes` | Estado inicial: paredes con azulejo antiguo, suelos deteriorados, cocina y baño obsoletos, cableado visto |
| `proyecto-reforma-integral-alcala-despues` | Resultado: distribución abierta salón-cocina, porcelánico claro 60×60, cocina blanca lacada, baño renovado con ducha de obra |
| `proyecto-cocina-torrejon-antes` | Estado inicial: muebles de madera oscura años 90, encimera de baldosa, electrodomésticos descolgados, sin campana |
| `proyecto-cocina-torrejon-despues` | Resultado: muebles blancos lacados mate hasta el techo, encimera de silestone gris, electrodomésticos integrados, alicatado 30×90 en blanco |
| `proyecto-bano-coslada-antes` | Estado inicial: bañera de hierro fundido, azulejos pequeños 15×15 en beige, griferías oxidadas, suelo hidráulico deteriorado |
| `proyecto-bano-coslada-despues` | Resultado: ducha de obra a nivel de suelo, mampara fija de vidrio templado, alicatado blanco 60×120, microcemento en pavimento |
| `proyecto-local-san-fernando-antes` | Estado inicial: local en bruto, paredes de bloque visto, suelo de hormigón, cuadro eléctrico provisional |
| `proyecto-local-san-fernando-despues` | Resultado: pavimento vinílico gris claro, techo técnico con carril LED, paredes pintadas en blanco, mampara de entrada |

---

## Caption format para obra-propia

```
{Tipo de obra} · {Municipio} · {Superficie m²} · {Duración}
```

Ejemplos:
- `Reforma integral · Alcalá de Henares · 85 m² · 10 semanas`
- `Baño con ducha de obra · Coslada · 6 m² · 8 días`

---

## Cómo marcar un slot como disponible

Cuando el archivo físico está en `/public/img/proyectos/`, actualiza el campo Estado a **disponible** en esta tabla.  
El build lo detectará automáticamente y mostrará la imagen real en lugar del fallback.
