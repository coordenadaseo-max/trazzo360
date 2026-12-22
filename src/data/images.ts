export type ImgType = 'ilustrativa' | 'obra-propia';

interface ImageSlotBase {
  id: string;
  file: string;       // relativo a /public, sin barra inicial
  alt: string;
  width: number;
  height: number;
  usedIn: string[];   // URLs donde aparece, '*' = global
  // Anchos reducidos que existen junto al original, con el sufijo «-{ancho}w».
  // ilustrativa() los devuelve como srcset para que el móvil descargue menos.
  variants?: number[];
  promptHint: string; // descripción para encargar o generar la foto
}

// Discriminated union: obra-propia SIEMPRE lleva caption, ilustrativa NUNCA
export type ImageSlot =
  | (ImageSlotBase & { type: 'ilustrativa'; caption?: never })
  | (ImageSlotBase & { type: 'obra-propia'; caption: string });

export const IMAGE_SLOTS: ImageSlot[] = [
  // ── OG image ──────────────────────────────────────────────────────────────
  {
    id: 'og-trazzo360',
    file: 'og.jpg',
    type: 'ilustrativa',
    alt: 'Trazzo360: Empresa de reformas integrales en el Corredor del Henares',
    width: 1200,
    height: 630,
    usedIn: ['*'],
    promptHint: 'Imagen corporativa 1200×630: fondo oscuro (#111827), logotipo Trazzo360 centrado en blanco/terracota, texto "Reformas integrales en el Corredor del Henares" en gris claro, sin fotografías de personas',
  },

  // ── Proyectos antes/después ────────────────────────────────────────────────
  {
    id: 'proyecto-reforma-integral-alcala-antes',
    file: 'img/proyectos/reforma-integral-alcala-antes.jpg',
    type: 'obra-propia',
    caption: 'Reforma integral · Alcalá de Henares · 85 m² · 10 semanas',
    alt: 'Piso antes de la reforma integral en Alcalá de Henares: distribución original con instalaciones de los años 80',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Estado inicial: paredes con azulejo antiguo, suelos deteriorados, cocina y baño obsoletos, cableado visto',
  },
  {
    id: 'proyecto-reforma-integral-alcala-despues',
    file: 'img/proyectos/reforma-integral-alcala-despues.jpg',
    type: 'obra-propia',
    caption: 'Reforma integral · Alcalá de Henares · 85 m² · 10 semanas',
    alt: 'Piso tras la reforma integral en Alcalá de Henares ( distribución abierta), porcelánico y cocina nueva',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Resultado: distribución abierta salón-cocina, porcelánico claro 60×60, cocina blanca lacada, baño renovado con ducha de obra',
  },
  {
    id: 'proyecto-cocina-torrejon-antes',
    file: 'img/proyectos/cocina-torrejon-antes.jpg',
    type: 'obra-propia',
    caption: 'Cocina a medida · Torrejón de Ardoz · 14 m² · 2 semanas',
    alt: 'Cocina antes de la reforma en Torrejón de Ardoz: muebles de madera oscura y azulejos pequeños de los 90',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Estado inicial: muebles de madera oscura años 90, encimera de baldosa, electrodomésticos descolgados, sin campana',
  },
  {
    id: 'proyecto-cocina-torrejon-despues',
    file: 'img/proyectos/cocina-torrejon-despues.jpg',
    type: 'obra-propia',
    caption: 'Cocina a medida · Torrejón de Ardoz · 14 m² · 2 semanas',
    alt: 'Cocina tras la reforma en Torrejón de Ardoz ( muebles a medida), encimera de silestone y electrodomésticos integrados',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Resultado: muebles blancos lacados mate hasta el techo, encimera de silestone gris, electrodomésticos integrados, alicatado 30×90 en blanco',
  },
  {
    id: 'proyecto-bano-coslada-antes',
    file: 'img/proyectos/bano-coslada-antes.jpg',
    type: 'obra-propia',
    caption: 'Baño con ducha de obra · Coslada · 6 m² · 8 días',
    alt: 'Baño antes de la reforma en Coslada: bañera de hierro y alicatado de los años 80',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Estado inicial: bañera de hierro fundido, azulejos pequeños 15×15 en beige, griferías oxidadas, suelo hidráulico deteriorado',
  },
  {
    id: 'proyecto-bano-coslada-despues',
    file: 'img/proyectos/bano-coslada-despues.jpg',
    type: 'obra-propia',
    caption: 'Baño con ducha de obra · Coslada · 6 m² · 8 días',
    alt: 'Baño tras la reforma en Coslada ( plato de ducha a nivel de suelo), mampara fija y alicatado de gran formato',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Resultado: ducha de obra a nivel de suelo, mampara fija de vidrio templado, alicatado blanco 60×120, microcemento en pavimento',
  },
  {
    id: 'proyecto-local-san-fernando-antes',
    file: 'img/proyectos/local-san-fernando-antes.jpg',
    type: 'obra-propia',
    caption: 'Local comercial · San Fernando de Henares · 60 m² · 3 semanas',
    alt: 'Local vacío antes de la reforma en San Fernando de Henares: espacio en bruto sin instalaciones',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Estado inicial: local en bruto, paredes de bloque visto, suelo de hormigón, cuadro eléctrico provisional, sin divisiones',
  },
  {
    id: 'proyecto-local-san-fernando-despues',
    file: 'img/proyectos/local-san-fernando-despues.jpg',
    type: 'obra-propia',
    caption: 'Local comercial · San Fernando de Henares · 60 m² · 3 semanas',
    alt: 'Local comercial tras la reforma en San Fernando de Henares: espacio habilitado con instalaciones completas',
    width: 800,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Resultado: pavimento vinílico gris claro, techo técnico con carril LED, paredes pintadas en blanco, mampara de entrada y mostrador',
  },

  // ── Ilustrativas: baños, proceso y comunidades ──────────────────────────────
  // Fotos genéricas subidas por el cliente, sin atribución de autoría. Ver docs/imagenes.md.
  {
    id: 'ilustrativa-bano-mampara-cristal-suspendido',
    file: 'img/ilustrativas/banos/reforma-bano-mampara-cristal-mueble-suspendido.webp',
    type: 'ilustrativa',
    alt: 'Ducha con mampara de cristal templado y mueble de baño suspendido con lavabo integrado',
    width: 768,
    height: 1024,
    usedIn: ['/servicios/reforma-banos/'],
    promptHint: 'Baño con ducha de obra, mampara fija de cristal templado y mueble suspendido de lavabo con espejo redondo',
  },
  {
    id: 'ilustrativa-bano-buhardilla-plato-ducha',
    file: 'img/ilustrativas/banos/reforma-bano-buhardilla-plato-ducha-obra-vista.webp',
    type: 'ilustrativa',
    alt: 'Baño abuhardillado con plato de ducha, alicatado en tono verde azulado e inodoro suspendido',
    width: 768,
    height: 1024,
    usedIn: ['/guias/cuanto-cuesta-reformar-un-bano/'],
    promptHint: 'Baño bajo cubierta con techo inclinado, alicatado tipo zellige en tono verde azulado, plato de ducha e inodoro suspendido',
  },
  {
    id: 'ilustrativa-bano-ventana-natural',
    file: 'img/ilustrativas/banos/reforma-bano-ventana-natural-mueble-madera.webp',
    type: 'ilustrativa',
    alt: 'Baño con ventana de luz natural y mueble de lavabo en acabado madera',
    width: 768,
    height: 1024,
    usedIn: ['/guias/cuanto-cuesta-reformar-un-bano/'],
    promptHint: 'Baño con ventana exterior de luz natural y mueble bajo lavabo con acabado imitación madera',
  },
  {
    id: 'ilustrativa-bano-doble-lavabo-atico',
    file: 'img/ilustrativas/banos/reforma-bano-doble-lavabo-atico.webp',
    type: 'ilustrativa',
    alt: 'Baño abuhardillado con mueble de doble lavabo y techo inclinado',
    width: 1400,
    height: 900,
    usedIn: ['/guias/cuanto-cuesta-reformar-un-bano/'],
    promptHint: 'Baño bajo cubierta con mueble de doble seno, encimera continua y techo muy inclinado de gran formato',
  },
  {
    id: 'ilustrativa-proceso-bastidor-inodoro',
    file: 'img/ilustrativas/proceso/instalacion-bastidor-inodoro-suspendido.webp',
    type: 'ilustrativa',
    alt: 'Instalación de bastidor para inodoro suspendido con conexiones de fontanería a la vista',
    width: 1400,
    height: 900,
    usedIn: ['/servicios/reforma-banos/'],
    promptHint: 'Fase de obra: bastidor metálico para inodoro suspendido con tuberías de agua y desagüe conectadas, antes de alicatar',
  },
  {
    id: 'ilustrativa-proceso-tuberia-pex',
    file: 'img/ilustrativas/proceso/instalacion-tuberia-pex-fontaneria-bano.webp',
    type: 'ilustrativa',
    alt: 'Tubería de fontanería PEX instalada en pared de baño en fase de obra',
    width: 1400,
    height: 900,
    usedIn: ['/servicios/reforma-banos/'],
    promptHint: 'Fase de obra: instalación de tubería PEX roja y azul en pared de baño, conexiones de fontanería antes de cerrar el tabique',
  },
  {
    id: 'ilustrativa-comunidad-escalera-antes-despues',
    file: 'img/ilustrativas/comunidades/escalera-comunidad-antes-despues.webp',
    type: 'ilustrativa',
    alt: 'Escalera de comunidad de vecinos antes y después de una reforma de portal',
    width: 1400,
    height: 900,
    usedIn: ['/servicios/comunidades-vecinos/'],
    promptHint: 'Comparativa antes/después de una escalera de comunidad de vecinos: pavimento desgastado frente a pavimento y pintura renovados',
  },

  // ── Ilustrativas: hub de zona de Alcalá de Henares ──────────────────────────
  // Sin localidad en alt ni en nombre de archivo: el municipio lo pone la página,
  // no la imagen, porque la imagen no es una obra ejecutada allí.
  {
    id: 'ilustrativa-hero-zona-alcala-salon',
    file: 'img/ilustrativas/pisos/reforma-salon-suelo-terrazo-sofa-azul.webp',
    type: 'ilustrativa',
    alt: 'Salón reformado con suelo de terrazo, paredes blancas, sofá azul y puerta de madera',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/alcala-de-henares/'],
    promptHint: 'Salón de piso reformado: suelo de terrazo claro, paredes blancas, sofá azul, aparador y puerta de madera, ventana a la calle',
  },
  {
    id: 'ilustrativa-bano-plato-ducha-azulejo-azul',
    file: 'img/ilustrativas/banos/reforma-bano-plato-ducha-mampara-azulejo-azul.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con plato de ducha extraplano, mampara de cristal fija, azulejo azul grisáceo y mueble de lavabo blanco suspendido',
    width: 400,
    height: 300,
    usedIn: ['/zonas/alcala-de-henares/'],
    promptHint: 'Baño tras cambiar la bañera por ducha: plato extraplano, mampara fija, azulejo azul grisáceo en la zona de ducha, mueble suspendido blanco',
  },
  {
    id: 'ilustrativa-cocina-dos-frentes-arcilla',
    file: 'img/ilustrativas/cocinas/reforma-cocina-dos-frentes-muebles-arcilla.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada de dos frentes con muebles bajos color arcilla, armarios altos blancos y puerta acristalada a la galería',
    width: 400,
    height: 300,
    usedIn: ['/zonas/alcala-de-henares/'],
    promptHint: 'Cocina estrecha de dos frentes recién reformada: bajos color arcilla, altos blancos, encimera gris, suelo hidráulico y salida a galería',
  },
  {
    id: 'ilustrativa-proceso-bano-en-obra-cisterna',
    file: 'img/ilustrativas/proceso/reforma-bano-en-obra-cisterna-empotrada-fontaneria.webp',
    type: 'ilustrativa',
    alt: 'Baño en obra con la cisterna empotrada sobre su bastidor y las tuberías nuevas de agua fría y caliente antes de cerrar la pared',
    width: 1200,
    height: 800,
    usedIn: ['/zonas/alcala-de-henares/'],
    promptHint: 'Fase de instalaciones: bastidor con cisterna empotrada, tuberías de agua fría y caliente y desagüe sobre tabique de ladrillo, antes de alicatar',
  },

  // ── Ilustrativas: hub de zona de Torrejón de Ardoz ──────────────────────────
  {
    id: 'ilustrativa-hero-zona-torrejon-recibidor',
    file: 'img/ilustrativas/pisos/reforma-recibidor-salon-suelo-porcelanico.webp',
    type: 'ilustrativa',
    alt: 'Recibidor reformado con puertas blancas y vista al salón comedor, con suelo porcelánico efecto piedra',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/torrejon-de-ardoz/'],
    promptHint: 'Recibidor luminoso con vista al salón comedor, suelo porcelánico efecto piedra continuo y puertas lisas blancas',
  },
  {
    id: 'ilustrativa-bano-plato-ducha-mampara-corredera',
    file: 'img/ilustrativas/banos/reforma-bano-plato-ducha-mampara-corredera.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con plato de ducha gris claro, mampara corredera, revestimiento color arena y mueble de lavabo blanco',
    width: 400,
    height: 300,
    usedIn: ['/zonas/torrejon-de-ardoz/'],
    promptHint: 'Baño tras cambiar la bañera por ducha: plato gris claro, mampara corredera, revestimiento arena y mueble lacado blanco, vista diagonal',
  },
  {
    id: 'ilustrativa-cocina-lineal-grafito',
    file: 'img/ilustrativas/cocinas/reforma-cocina-lineal-gris-grafito.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada de un solo frente con muebles gris grafito, encimera clara, horno y placa integrados y mesa pequeña junto a la ventana',
    width: 400,
    height: 300,
    usedIn: ['/zonas/torrejon-de-ardoz/'],
    promptHint: 'Cocina lineal de un frente: muebles gris grafito, encimera clara, electrodomésticos integrados y mesa pequeña que no invade el paso',
  },
  {
    id: 'ilustrativa-proceso-tabique-en-obra',
    file: 'img/ilustrativas/proceso/reforma-tabique-en-obra-aislamiento-cajas-electricas.webp',
    type: 'ilustrativa',
    alt: 'Tabique en obra con perfilería metálica, lana mineral, placas de yeso a medio colocar y tubos eléctricos con sus cajas',
    width: 1200,
    height: 800,
    usedIn: ['/zonas/torrejon-de-ardoz/'],
    promptHint: 'Tabique de placa de yeso en montaje: perfilería metálica, aislamiento de lana mineral, placas parcialmente colocadas y canalizaciones con cajas eléctricas',
  },

  // ── Ilustrativas: hub de zona de Coslada ────────────────────────────────────
  {
    id: 'ilustrativa-hero-zona-coslada-salon',
    file: 'img/ilustrativas/pisos/reforma-salon-suelo-parquet-espiga-sofa-verde.webp',
    type: 'ilustrativa',
    alt: 'Salón reformado con suelo de parquet en espiga, paredes blancas, sofá verde y salida a un balcón',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/coslada/'],
    promptHint: 'Salón de piso en bloque recién reformado: parquet en espiga de roble claro, paredes blancas, puerta lisa, sofá verde y puerta balconera',
  },
  {
    id: 'ilustrativa-bano-ducha-angular-azul-marino',
    file: 'img/ilustrativas/banos/reforma-bano-ducha-angular-mueble-azul-marino.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con ducha de esquina y mampara de cristal, mueble de lavabo azul marino, espejo ovalado y ventana',
    width: 400,
    height: 300,
    usedIn: ['/zonas/coslada/'],
    promptHint: 'Baño pequeño con ducha angular en lugar de bañera: plato blanco, mampara de cristal, mueble azul marino y espejo ovalado',
  },
  {
    id: 'ilustrativa-cocina-en-u-blanca',
    file: 'img/ilustrativas/cocinas/reforma-cocina-en-u-muebles-blancos-encimera-gris.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada en U con muebles blancos, encimera gris, horno y placa integrados y ventana sobre el fregadero',
    width: 400,
    height: 300,
    usedIn: ['/zonas/coslada/'],
    promptHint: 'Cocina en U de piso de bloque: muebles blancos con tirador de barra, encimera gris, columna de horno y fregadero bajo la ventana',
  },
  {
    id: 'ilustrativa-proceso-bano-tomas-agua',
    file: 'img/ilustrativas/proceso/reforma-bano-en-obra-tomas-agua-multicapa-ladrillo.webp',
    type: 'ilustrativa',
    alt: 'Tabique de ladrillo con las tomas nuevas de agua fría y caliente en tubo multicapa y la salida de desagüe, antes de cerrar la pared',
    width: 800,
    height: 533,
    usedIn: ['/zonas/coslada/'],
    promptHint: 'Fontanería renovada en obra: tubos multicapa rojo y azul empotrados en tabique de ladrillo, codos de latón con tapones y salida de desagüe',
  },
  {
    id: 'ilustrativa-local-peluqueria',
    file: 'img/ilustrativas/locales/reforma-local-peluqueria-dos-puestos-lavacabezas.webp',
    type: 'ilustrativa',
    alt: 'Peluquería reformada con dos puestos de corte, espejos, lavacabezas al fondo, recepción de madera y suelo porcelánico gris',
    width: 600,
    height: 400,
    usedIn: ['/zonas/coslada/'],
    promptHint: 'Local de barrio acondicionado como peluquería: dos puestos con espejo, lavacabezas, mostrador de listones de madera y escaparate a la calle',
  },

  // ── Ilustrativas: hub de zona de San Fernando de Henares ────────────────────
  {
    id: 'ilustrativa-hero-zona-san-fernando-comedor',
    file: 'img/ilustrativas/pisos/reforma-comedor-ventanal-suelo-porcelanico.webp',
    type: 'ilustrativa',
    alt: 'Comedor reformado con mesa de madera, sillas tapizadas en gris, ventanal y suelo porcelánico claro con vista al pasillo',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/san-fernando-de-henares/'],
    promptHint: 'Comedor de piso reformado junto a un ventanal: mesa de nogal, sillas grises, lámpara colgante, porcelánico claro y pasillo con puertas blancas',
  },
  {
    id: 'ilustrativa-bano-plato-ducha-terracota',
    file: 'img/ilustrativas/banos/reforma-bano-plato-ducha-mueble-terracota.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con plato de ducha y mampara abatible, revestimiento beige, inodoro y mueble de lavabo color terracota',
    width: 400,
    height: 300,
    usedIn: ['/zonas/san-fernando-de-henares/'],
    promptHint: 'Baño de piso con ducha de plato rectangular y mampara abatible, azulejo beige vertical y mueble de lavabo terracota',
  },
  {
    id: 'ilustrativa-cocina-peninsula-salvia',
    file: 'img/ilustrativas/cocinas/reforma-cocina-peninsula-verde-salvia.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada con muebles verde salvia, encimera blanca, península con taburetes y horno integrado en columna',
    width: 400,
    height: 300,
    usedIn: ['/zonas/san-fernando-de-henares/'],
    promptHint: 'Cocina con península: muebles verde salvia mate, encimera blanca, frontal claro, horno en columna y dos taburetes',
  },
  {
    id: 'ilustrativa-cerramiento-terraza',
    file: 'img/ilustrativas/pisos/cerramiento-terraza-ventanas-blancas-oscilobatientes.webp',
    type: 'ilustrativa',
    alt: 'Terraza cerrada con ventanas blancas oscilobatientes, suelo de baldosa cerámica y vista a los bloques de enfrente',
    width: 800,
    height: 533,
    usedIn: ['/zonas/san-fernando-de-henares/'],
    promptHint: 'Terraza de piso cerrada con carpintería blanca oscilobatiente, baldosa cerámica, sumidero y puerta corredera al salón',
  },
  {
    id: 'ilustrativa-local-oficina',
    file: 'img/ilustrativas/locales/reforma-oficina-atencion-publico-mampara-cristal.webp',
    type: 'ilustrativa',
    alt: 'Oficina a pie de calle reformada con mesa de atención al público, sala de reuniones tras una mampara de cristal y suelo porcelánico',
    width: 600,
    height: 400,
    usedIn: ['/zonas/san-fernando-de-henares/'],
    promptHint: 'Local en planta baja acondicionado como oficina: puesto de atención con dos sillas, sala de reuniones acristalada al fondo y escaparate a la calle',
  },

  // ── Ilustrativas: hub de zona de Azuqueca de Henares ─────────────────────────
  {
    id: 'ilustrativa-hero-zona-azuqueca-salon',
    file: 'img/ilustrativas/pisos/reforma-salon-sofa-chaise-longue-teja-porcelanico.webp',
    type: 'ilustrativa',
    alt: 'Salón reformado con sofá chaise longue color teja, estantería blanca empotrada, mesa auxiliar negra y suelo porcelánico gris claro',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/azuqueca-de-henares/'],
    promptHint: 'Salón de piso reformado: sofá con chaise longue en tono teja, librería blanca de obra, ventana con cortina de lino y porcelánico gris claro',
  },
  {
    id: 'ilustrativa-bano-ducha-salvia-espejo-redondo',
    file: 'img/ilustrativas/banos/reforma-bano-ducha-mueble-verde-salvia-espejo-redondo.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con ducha y mampara de cristal, mueble de lavabo verde salvia, espejo redondo y suelo de mosaico hexagonal',
    width: 400,
    height: 300,
    usedIn: ['/zonas/azuqueca-de-henares/'],
    promptHint: 'Baño compacto reformado con ducha de mampara corredera, mueble de lavabo verde salvia, espejo redondo, ventana alta y mosaico hexagonal en el suelo',
  },
  {
    id: 'ilustrativa-cocina-crema-mesa-abatible',
    file: 'img/ilustrativas/cocinas/reforma-cocina-muebles-crema-encimera-gris-mesa-abatible.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada con muebles color crema, encimera gris oscura, horno integrado, columna de frigorífico y mesa abatible con dos taburetes',
    width: 400,
    height: 300,
    usedIn: ['/zonas/azuqueca-de-henares/'],
    promptHint: 'Cocina de piso reformada en dos frentes: muebles crema, encimera antracita, fregadero bajo la ventana y mesa abatible de pared con taburetes',
  },
  {
    id: 'ilustrativa-piso-suelo-laminado-puertas',
    file: 'img/ilustrativas/pisos/reforma-piso-suelo-laminado-roble-puertas-gris-claro.webp',
    type: 'ilustrativa',
    alt: 'Dormitorio y pasillo reformados con suelo laminado de roble, rodapié blanco, puertas lacadas en gris claro y paredes recién pintadas',
    width: 800,
    height: 533,
    usedIn: ['/zonas/azuqueca-de-henares/'],
    promptHint: 'Interior de piso recién reformado: laminado efecto roble, rodapié blanco, puertas lisas gris claro con manilla de acero y luz de ventana',
  },
  {
    id: 'ilustrativa-escalera-comunidad-granito',
    file: 'img/ilustrativas/comunidades/reforma-escalera-comunidad-pasamanos-acero-peldanos-granito.webp',
    type: 'ilustrativa',
    alt: 'Escalera de comunidad reformada con peldaños de granito pulido, barandilla de hierro gris, pasamanos de acero en la pared y luz de emergencia',
    width: 800,
    height: 533,
    usedIn: ['/zonas/azuqueca-de-henares/'],
    promptHint: 'Escalera de bloque de viviendas tras la reforma de zonas comunes: granito pulido, zócalo de piedra, barandilla metálica, pasamanos de acero y paredes pintadas',
  },

  // ── Ilustrativas: hub de zona de Guadalajara ────────────────────────────────
  {
    id: 'ilustrativa-hero-zona-guadalajara-dormitorio',
    file: 'img/ilustrativas/pisos/reforma-dormitorio-cabecero-azul-suelo-laminado.webp',
    type: 'ilustrativa',
    alt: 'Dormitorio reformado con cama de matrimonio y cabecero azul, mesillas blancas, ventana de dos hojas y suelo laminado de madera',
    width: 1200,
    height: 600,
    usedIn: ['/zonas/guadalajara/'],
    promptHint: 'Dormitorio de piso reformado: cabecero tapizado azul, mesillas blancas con lámparas, colcha mostaza, ventana con persiana y laminado de madera',
  },
  {
    id: 'ilustrativa-bano-doble-lavabo-grafito',
    file: 'img/ilustrativas/banos/reforma-bano-ducha-doble-lavabo-gris-grafito.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con revestimiento gris grafito, ducha con mampara fija, mueble blanco con doble lavabo y espejo ancho',
    width: 400,
    height: 300,
    usedIn: ['/zonas/guadalajara/'],
    promptHint: 'Baño reformado en gris grafito de gran formato: ducha con plato blanco y mampara fija, inodoro, mueble suspendido blanco con dos senos',
  },
  {
    id: 'ilustrativa-cocina-pasaplatos-azul',
    file: 'img/ilustrativas/cocinas/reforma-cocina-semiabierta-pasaplatos-muebles-azul-grisaceo.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada semiabierta al comedor por un pasaplatos, con muebles azul grisáceo, campana de acero y placa de inducción',
    width: 400,
    height: 300,
    usedIn: ['/zonas/guadalajara/'],
    promptHint: 'Cocina de piso abierta al comedor mediante un hueco pasaplatos con barra blanca: muebles azul grisáceo, campana de acero, horno bajo la placa',
  },
  {
    id: 'ilustrativa-ventana-oscilobatiente',
    file: 'img/ilustrativas/pisos/ventana-oscilobatiente-blanca-doble-acristalamiento.webp',
    type: 'ilustrativa',
    alt: 'Ventana nueva de carpintería blanca oscilobatiente abierta, con doble acristalamiento y herrajes perimetrales, frente a un bloque de ladrillo',
    width: 800,
    height: 533,
    usedIn: ['/zonas/guadalajara/'],
    promptHint: 'Detalle de ventana renovada en un piso: hoja oscilobatiente blanca abierta, doble acristalamiento, juntas y herrajes visibles, vista a bloques de ladrillo',
  },

  // ── Ilustrativa: bloque «Tu reforma en el Corredor, paso a paso» de la home ──
  {
    id: 'ilustrativa-proceso-vivienda-en-obra',
    file: 'img/ilustrativas/proceso/reforma-vivienda-en-obra-rozas-instalaciones-protecciones.webp',
    type: 'ilustrativa',
    alt: 'Vivienda en plena reforma con rozas de la nueva instalación eléctrica, tabique abierto hacia la cocina y puertas y ventanas protegidas',
    width: 1200,
    height: 600,
    usedIn: ['/'],
    promptHint: 'Vivienda en fase de instalaciones: rozas con tubo corrugado, tabique abierto hacia la cocina con tomas de agua, marcos y ventana protegidos, material acopiado en el suelo',
  },

  // ── Ilustrativas: tarjetas de servicio de la home («¿Qué quieres reformar?») ──
  // Una por servicio. El id termina en el slug de SERVICES para que la home las
  // encuentre sin tabla intermedia. Sin localidad ni autoría. Ver docs/imagenes.md.
  {
    id: 'ilustrativa-servicio-reformas-integrales',
    file: 'img/ilustrativas/servicios/reforma-integral-piso-salon-cocina-abierta.webp',
    type: 'ilustrativa',
    alt: 'Piso reformado con salón, comedor y cocina abierta al fondo, suelo de madera clara y paredes blancas',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Piso tras una reforma integral: vista del salón hacia el comedor y la cocina abierta, suelo continuo de madera clara',
  },
  {
    id: 'ilustrativa-servicio-reforma-banos',
    file: 'img/ilustrativas/servicios/reforma-bano-plato-ducha-mueble-suspendido.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con plato de ducha extraplano, mampara de cristal y mueble de lavabo suspendido de madera',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Baño reformado visto desde la puerta: ducha con plato enrasado y mampara, mueble suspendido de madera, porcelánico color piedra',
  },
  {
    id: 'ilustrativa-servicio-reforma-cocinas',
    file: 'img/ilustrativas/servicios/reforma-cocina-en-l-madera-blanco.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada en L con muebles bajos de madera, armarios altos blancos y fregadero bajo la ventana',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Cocina en L recién reformada: muebles bajos de madera, altos blancos, encimera clara, placa de inducción y fregadero bajo la ventana',
  },
  {
    id: 'ilustrativa-servicio-reforma-pisos',
    file: 'img/ilustrativas/servicios/reforma-piso-salon-comedor-suelo-madera.webp',
    type: 'ilustrativa',
    alt: 'Salón comedor con suelo nuevo de madera clara, paredes recién pintadas y puertas blancas hacia el pasillo',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Salón comedor tras renovar acabados: suelo continuo de madera clara, pintura blanca cálida, puertas lisas blancas',
  },
  {
    id: 'ilustrativa-servicio-locales-comerciales',
    file: 'img/ilustrativas/servicios/reforma-local-comercial-tienda-ropa.webp',
    type: 'ilustrativa',
    alt: 'Tienda de ropa reformada con mostrador de madera, focos en carril y suelo porcelánico continuo',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Pequeña tienda de barrio recién reformada: mostrador de madera al fondo, carriles de focos, percheros laterales, escaparate a la calle',
  },
  {
    id: 'ilustrativa-servicio-comunidades-vecinos',
    file: 'img/ilustrativas/servicios/reforma-portal-comunidad-vecinos.webp',
    type: 'ilustrativa',
    alt: 'Portal de comunidad de vecinos reformado con buzones, zócalo de piedra, suelo porcelánico y escalera con pasamanos',
    width: 400,
    height: 300,
    usedIn: ['/'],
    promptHint: 'Portal de edificio residencial tras reformar zonas comunes: buzones, zócalo de piedra clara, pavimento antideslizante y arranque de escalera',
  },

  // ── Combinadas servicio × zona (22-12-2026) ────────────────────────────────
  // Se asignan por página en COMBINADA_IMAGES, más abajo. Sin municipio en el alt
  // ni en el nombre: la ruta de la página ya dice dónde están.
  // Cocinas · San Fernando de Henares
  {
    id: 'ilustrativa-hero-combinada-cocina-azul-grisaceo',
    file: 'img/ilustrativas/cocinas/reforma-cocina-en-l-muebles-azul-grisaceo-ventana.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada en L con muebles azul grisáceo sin tiradores, encimera clara, placa de inducción, horno en columna y ventana sobre el fregadero',
    width: 1200,
    height: 600,
    variants: [800],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Cocina en L de piso de los 90 recién reformada, muebles azul grisáceo mate, suelo cerámico original conservado',
  },
  {
    id: 'ilustrativa-cocina-mueble-abierto-bisagras',
    file: 'img/ilustrativas/cocinas/mueble-cocina-abierto-cuerpo-bisagras.webp',
    type: 'ilustrativa',
    alt: 'Mueble bajo de cocina abierto, con el interior y las bisagras a la vista y un cajón extraído bajo una encimera de granito',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Revisión de un mueble de cocina antiguo: puerta abierta, cuerpo interior sano, bisagras y cajón',
  },
  {
    id: 'ilustrativa-cocina-muestras-frentes-encimera',
    file: 'img/ilustrativas/cocinas/muestras-frentes-encimera-tiradores-cocina.webp',
    type: 'ilustrativa',
    alt: 'Muestras de frentes de cocina en blanco roto, verde y roble, dos muestras de encimera y dos tiradores de acero sobre una mesa',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Muestrario de frentes, encimeras y tiradores para elegir acabados de cocina',
  },
  {
    id: 'ilustrativa-cocina-cambio-frentes-verde',
    file: 'img/ilustrativas/cocinas/cambio-frentes-cocina-verde-oliva-frente-nuevo.webp',
    type: 'ilustrativa',
    alt: 'Cocina con frentes verde oliva recién colocados y una puerta nueva apoyada en el mueble, con el alicatado y la encimera de siempre',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Cocina en plena actualización de frentes: muebles conservados, frentes nuevos verdes, alicatado beige original',
  },
  {
    id: 'ilustrativa-cocina-completa-blanca-madera',
    file: 'img/ilustrativas/cocinas/reforma-cocina-completa-paralela-blanca-madera.webp',
    type: 'ilustrativa',
    alt: 'Cocina renovada por completo en dos frentes, con muebles blancos sin tiradores, columnas de madera, horno integrado y luz bajo los armarios altos',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Cocina paralela completamente nueva: muebles blancos, columnas de roble, encimera clara, suelo porcelánico gris',
  },
  {
    id: 'ilustrativa-proceso-cocina-provisional',
    file: 'img/ilustrativas/proceso/cocina-provisional-microondas-pasillo-protegido.webp',
    type: 'ilustrativa',
    alt: 'Mesa con microondas y cafetera montada como cocina provisional en el comedor, junto a un pasillo protegido con cartón y una puerta sellada con plástico',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/san-fernando-de-henares/'],
    promptHint: 'Rincón de cocina provisional durante la obra: microondas, cafetera, pasillo protegido y puerta de la cocina sellada',
  },
  // Baños · Torrejón de Ardoz
  {
    id: 'ilustrativa-hero-combinada-bano-ducha-madera',
    file: 'img/ilustrativas/banos/reforma-bano-ducha-mampara-corredera-mueble-madera.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado con revestimiento porcelánico gris claro de gran formato, plato de ducha con mampara corredera, ventana y mueble de lavabo de madera',
    width: 1200,
    height: 600,
    variants: [800],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Baño de piso de bloque recién reformado: plato de ducha a todo lo ancho, mampara corredera, porcelánico gris',
  },
  {
    id: 'ilustrativa-bano-antiguo-alicatado-original',
    file: 'img/ilustrativas/banos/bano-antiguo-alicatado-original-mueble-madera.webp',
    type: 'ilustrativa',
    alt: 'Baño antiguo con alicatado beige de pieza pequeña y cenefa de flores, mueble de lavabo de madera con dos puertas y espejo con marco',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Estado previo de un baño de los 80: alicatado original, mueble de madera, ventana de cristal translúcido',
  },
  {
    id: 'ilustrativa-bano-muestras-porcelanico',
    file: 'img/ilustrativas/banos/muestras-porcelanico-azulejo-mueble-bano.webp',
    type: 'ilustrativa',
    alt: 'Muestras de porcelánico gris y crema, azulejo azul brillante, una muestra de mueble de madera y un tirador sobre un banco de trabajo',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Muestrario de revestimientos y acabados de mueble para elegir un baño',
  },
  {
    id: 'ilustrativa-bano-cambio-banera-plato',
    file: 'img/ilustrativas/banos/cambio-banera-plato-ducha-alicatado-original.webp',
    type: 'ilustrativa',
    alt: 'Plato de ducha blanco con mampara corredera en el hueco de una antigua bañera, con el alicatado beige y la cenefa originales en el resto del baño',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Cambio de bañera por plato de ducha conservando el alicatado original del resto del baño',
  },
  {
    id: 'ilustrativa-bano-completo-mueble-azul',
    file: 'img/ilustrativas/banos/reforma-bano-completo-mueble-azul-cajones.webp',
    type: 'ilustrativa',
    alt: 'Baño reformado por completo con mueble azul de dos cajones, armario de espejo, revestimiento blanco y ducha con mampara',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Baño completamente renovado: mueble con cajones, revestimiento blanco, ducha amplia',
  },
  {
    id: 'ilustrativa-proceso-montaje-mueble-bano',
    file: 'img/ilustrativas/proceso/montaje-mueble-bano-pasillo-protegido.webp',
    type: 'ilustrativa',
    alt: 'Montaje del mueble de lavabo en un baño casi terminado, con un cajón sobre una banqueta, el suelo del pasillo protegido con cartón y un taladro',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-banos/torrejon-de-ardoz/'],
    promptHint: 'Última fase de un baño: montaje del mueble, protecciones en el pasillo, herramienta recogida',
  },
  // Cocinas · Torrejón de Ardoz
  {
    id: 'ilustrativa-hero-combinada-cocina-blanca-madera',
    file: 'img/ilustrativas/cocinas/reforma-cocina-en-l-blanca-madera-campana.webp',
    type: 'ilustrativa',
    alt: 'Cocina reformada en L con muebles blancos y zócalo de madera, campana de acero, horno bajo la placa, frigorífico de acero y ventana',
    width: 1200,
    height: 600,
    variants: [800],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Cocina en L de piso de los 80 recién reformada: blanca con madera, campana de acero, suelo porcelánico beige',
  },
  {
    id: 'ilustrativa-cocina-placa-campana-granito',
    file: 'img/ilustrativas/cocinas/cocina-placa-induccion-campana-encimera-granito.webp',
    type: 'ilustrativa',
    alt: 'Placa de inducción sobre encimera de granito gris, con horno debajo, campana de acero y muebles altos blancos junto a una ventana',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Detalle de la zona de cocción: inducción, horno y campana',
  },
  {
    id: 'ilustrativa-cocina-cerrada-verde-salvia',
    file: 'img/ilustrativas/cocinas/reforma-cocina-cerrada-paralela-verde-salvia.webp',
    type: 'ilustrativa',
    alt: 'Cocina cerrada de dos frentes vista desde la puerta, con muebles verde salvia, encimera gris, frigorífico de acero y ventana al fondo',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Cocina independiente renovada, con puerta, en un piso de bloque de ladrillo',
  },
  {
    id: 'ilustrativa-cocina-abierta-peninsula',
    file: 'img/ilustrativas/cocinas/reforma-cocina-abierta-salon-peninsula-madera.webp',
    type: 'ilustrativa',
    alt: 'Cocina abierta al salón con península de madera, muebles altos blancos y campana de acero, vista desde el sofá junto a la mesa del comedor',
    width: 800,
    height: 600,
    variants: [480],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Cocina abierta al salón tras derribar el tabique, con península que separa sin cerrar',
  },
  {
    id: 'ilustrativa-cocina-cristalera-corredera',
    file: 'img/ilustrativas/cocinas/cocina-cristalera-corredera-salon.webp',
    type: 'ilustrativa',
    alt: 'Cristalera corredera de perfil oscuro que separa el salón de la cocina, con la cocina visible a través del cristal',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Solución intermedia entre cocina cerrada y abierta: cristalera corredera entre cocina y salón',
  },
  {
    id: 'ilustrativa-proceso-montaje-muebles-cocina',
    file: 'img/ilustrativas/proceso/montaje-muebles-cocina-en-obra.webp',
    type: 'ilustrativa',
    alt: 'Cocina en obra con los cuerpos de los muebles ya montados, las puertas apoyadas en el suelo protegido y un banco de trabajo bajo la ventana',
    width: 800,
    height: 533,
    variants: [480],
    usedIn: ['/reforma-cocinas/torrejon-de-ardoz/'],
    promptHint: 'Montaje de muebles de cocina: cuerpos colocados, puertas pendientes, suelo protegido',
  },
];

// ── Imágenes por hub de zona ─────────────────────────────────────────────────
// Qué foto ilustrativa lleva cada zona en el hero (de fondo, DEC-D42), en la lista
// de servicios (clave = slug de SERVICES) y al pie de «Reformas integrales en …».
// Una zona sin entrada sale como siempre, sin fotos.
export interface ZoneImageSet {
  hero?: string;
  servicios?: Record<string, string>;
  integral?: string;
}
export const ZONE_IMAGES: Record<string, ZoneImageSet> = {
  'torrejon-de-ardoz': {
    hero: 'ilustrativa-hero-zona-torrejon-recibidor',
    servicios: {
      'reforma-banos':   'ilustrativa-bano-plato-ducha-mampara-corredera',
      'reforma-cocinas': 'ilustrativa-cocina-lineal-grafito',
    },
    integral: 'ilustrativa-proceso-tabique-en-obra',
  },
  'coslada': {
    hero: 'ilustrativa-hero-zona-coslada-salon',
    servicios: {
      'reforma-banos':       'ilustrativa-bano-ducha-angular-azul-marino',
      'reforma-cocinas':     'ilustrativa-cocina-en-u-blanca',
      'locales-comerciales': 'ilustrativa-local-peluqueria',
    },
    // integralWhen de Coslada habla de la fontanería de los bloques de los 80.
    integral: 'ilustrativa-proceso-bano-tomas-agua',
  },
  'san-fernando-de-henares': {
    hero: 'ilustrativa-hero-zona-san-fernando-comedor',
    servicios: {
      'reforma-banos':       'ilustrativa-bano-plato-ducha-terracota',
      'reforma-cocinas':     'ilustrativa-cocina-peninsula-salvia',
      // La fila de pisos nombra la carpintería; el cerramiento no tiene fila propia.
      'reforma-pisos':       'ilustrativa-cerramiento-terraza',
      // La fila de locales dice «locales comerciales y oficinas».
      'locales-comerciales': 'ilustrativa-local-oficina',
    },
  },
  'azuqueca-de-henares': {
    hero: 'ilustrativa-hero-zona-azuqueca-salon',
    servicios: {
      'reforma-banos':       'ilustrativa-bano-ducha-salvia-espejo-redondo',
      'reforma-cocinas':     'ilustrativa-cocina-crema-mesa-abatible',
      // La fila de pisos nombra suelos y carpintería.
      'reforma-pisos':       'ilustrativa-piso-suelo-laminado-puertas',
      // La fila de comunidades nombra escaleras y portales.
      'comunidades-vecinos': 'ilustrativa-escalera-comunidad-granito',
    },
  },
  'guadalajara': {
    hero: 'ilustrativa-hero-zona-guadalajara-dormitorio',
    servicios: {
      'reforma-banos':   'ilustrativa-bano-doble-lavabo-grafito',
      'reforma-cocinas': 'ilustrativa-cocina-pasaplatos-azul',
    },
    // integralWhen de Guadalajara dice que es el momento de cambiar la carpintería exterior.
    integral: 'ilustrativa-ventana-oscilobatiente',
  },
};

// ── Imágenes por combinada servicio × zona ───────────────────────────────────
// Qué foto ilustrativa lleva cada sección de la plantilla [servicio]/[barrio].astro.
// Una combinada sin entrada sale como siempre, sin fotos. Ver DEC-D43.
//   hero            → fondo del hero (alt="", decorativa, como DEC-D42)
//   condicion       → bajo el condicionante número `paso` (empieza en 1)
//   precio          → junto a los párrafos de precio local
//   decisionA/B     → cabecera de cada tarjeta de «Decisión A o B»
//   decisionCierre  → junto al párrafo de cierre de la decisión
//   vida            → columna izquierda de «Vida durante la obra»
export interface CombinadaImageSet {
  hero?: string;
  condicion?: { paso: number; id: string };
  precio?: string;
  decisionA?: string;
  decisionB?: string;
  decisionCierre?: string;
  vida?: string;
}
export const COMBINADA_IMAGES: Record<string, Record<string, CombinadaImageSet>> = {
  'reforma-cocinas': {
    'san-fernando-de-henares': {
      hero: 'ilustrativa-hero-combinada-cocina-azul-grisaceo',
      // El condicionante 1 habla de abrir los muebles para ver si el cuerpo aguanta.
      condicion: { paso: 1, id: 'ilustrativa-cocina-mueble-abierto-bisagras' },
      precio: 'ilustrativa-cocina-muestras-frentes-encimera',
      decisionA: 'ilustrativa-cocina-cambio-frentes-verde',
      decisionB: 'ilustrativa-cocina-completa-blanca-madera',
      vida: 'ilustrativa-proceso-cocina-provisional',
    },
    'torrejon-de-ardoz': {
      hero: 'ilustrativa-hero-combinada-cocina-blanca-madera',
      // El precio local habla de si el cuadro aguanta inducción y horno a la vez.
      precio: 'ilustrativa-cocina-placa-campana-granito',
      decisionA: 'ilustrativa-cocina-cerrada-verde-salvia',
      decisionB: 'ilustrativa-cocina-abierta-peninsula',
      // El cierre nombra las soluciones intermedias, como un hueco con cristalera.
      decisionCierre: 'ilustrativa-cocina-cristalera-corredera',
      vida: 'ilustrativa-proceso-montaje-muebles-cocina',
    },
  },
  'reforma-banos': {
    'torrejon-de-ardoz': {
      hero: 'ilustrativa-hero-combinada-bano-ducha-madera',
      // El condicionante 1 describe los baños de los bloques de los 80 y su alicatado.
      condicion: { paso: 1, id: 'ilustrativa-bano-antiguo-alicatado-original' },
      precio: 'ilustrativa-bano-muestras-porcelanico',
      decisionA: 'ilustrativa-bano-cambio-banera-plato',
      decisionB: 'ilustrativa-bano-completo-mueble-azul',
      vida: 'ilustrativa-proceso-montaje-mueble-bano',
    },
  },
};

/** Datos listos para un <img> de una ilustrativa registrada, o undefined. */
export function ilustrativa(id?: string) {
  if (!id) return undefined;
  const i = IMAGE_SLOTS.find(x => x.id === id && x.type === 'ilustrativa');
  if (!i) return undefined;
  const srcset = i.variants?.length
    ? [...i.variants.map(w => `/${i.file.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`), `/${i.file} ${i.width}w`].join(', ')
    : undefined;
  return { src: `/${i.file}`, alt: i.alt, width: i.width, height: i.height, srcset };
}
