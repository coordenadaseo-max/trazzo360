// Bloques opcionales de la combinada servicio × zona.
//
// La plantilla `src/pages/[servicio]/[barrio].astro` sólo los pinta si la página
// tiene entrada aquí. Sin entrada, la combinada sale exactamente igual que antes.
// Cada bloque usa su patrón canónico (DESIGN-BLUEPRINT.md § «Bloques compuestos»):
//
//   vida        → «Vida durante la obra» (DEC-D33): 4–6 puntos, fondo oscuro.
//   decision    → «Decisión A o B» (DEC-D34): la tarjeta oscura es la protagonista.
//   precioLocal → párrafos propios del municipio dentro del bloque de precio.
//   materiales  → «Qué materiales elegir»: catálogo término/definición (DEC-D36),
//                 un consejo por material, pensado para el caso de esa página.
//
// El texto es propio de cada zona (CLAUDE.md §3): no se copia entre municipios ni
// se copia del hub de servicio. Toda cifra sale de `calculator.ts` o de la tabla
// de `services.ts`, y va con «orientativo» y «sujeto a visita técnica» (§6.9).

export interface VidaObra {
  titulo: string;
  lead: string;
  nota?: string;
  items: { title: string; desc: string }[];
}

export interface OpcionDecision {
  eyebrow: string;
  title: string;
  items: string[];
  price: string;
}

export interface DecisionAB {
  eyebrow: string;
  titulo: string;
  intro: string;
  /** Enlace contextual opcional: `text` debe aparecer literal en `intro`. */
  introLink?: { text: string; href: string };
  a: OpcionDecision;   // tarjeta clara
  b: OpcionDecision;   // tarjeta oscura, la protagonista
  cierre?: string;
}

export interface MaterialesCombinada {
  eyebrow: string;
  titulo: string;
  intro: string;
  items: { title: string; desc: string }[];
}

export interface ExtrasCombinada {
  vida?: VidaObra;
  decision?: DecisionAB;
  precioLocal?: string[];
  materiales?: MaterialesCombinada;
}

// servicio → zona → bloques
export const EXTRAS: Record<string, Record<string, ExtrasCombinada>> = {
  'reforma-cocinas': {
    'san-fernando-de-henares': {
      precioLocal: [
        'Una cocina de hasta 8 m² con muebles y electrodomésticos nuevos parte de 5.000 € sin obra de albañilería. Entre 8 y 12 m², con alicatado, electricidad y fontanería, parte de 6.000 €. Son precios orientativos, sin IVA y sujetos a visita técnica: el presupuesto de reforma de cocina en San Fernando de Henares que firmas sale de medir tu cocina, no de esta tabla.',
        'Lo que más mueve el precio aquí es la época del edificio. En Parque Roma y Parque Henares, si los cuerpos de los muebles aguantan, la obra puede quedarse en frentes, encimera y electrodomésticos. En los pisos de los años 60 a 80 del centro es más probable que haya que sumar instalación eléctrica y fontanería, y eso lleva la cocina al tramo de reforma completa.',
        'El precio cerrado cubre todo lo que se puede ver y comprobar en la visita. Si al retirar los muebles aparece algo que no estaba a la vista, como una tubería deteriorada detrás del alicatado o humedad en la pared del fregadero, el responsable de obra te llama antes de tocar nada y decidís juntos si se resuelve en esta obra o más adelante. Nada se ejecuta sin que lo hayas aprobado.',
      ],
      decision: {
        eyebrow: 'Frentes o cocina nueva',
        titulo: 'Cambiar frentes y encimera o renovar la cocina entera',
        intro: 'Es la duda que más se repite en los pisos de los 90 de San Fernando: si los muebles todavía aguantan, ¿hace falta tirarlos? Una reforma de cocina sin obra, con frentes, encimera y electrodomésticos nuevos, cambia por completo su aspecto. Pero solo funciona si lo que no se ve está bien.',
        a: {
          eyebrow: 'Frentes, encimera y electrodomésticos',
          title: 'Tiene sentido cuando…',
          items: [
            'Los cuerpos de los muebles no están hinchados por la humedad, sobre todo el bajo del fregadero',
            'Cajones y bisagras se pueden ajustar o cambiar sin rehacer el módulo',
            'La instalación eléctrica tiene potencia para inducción y horno a la vez',
            'La distribución te funciona y lo que quieres cambiar es el aspecto',
          ],
          price: 'Sin precio de tabla: depende del número de frentes y del material de la encimera. Lo calculamos en la visita.',
        },
        b: {
          eyebrow: 'Reforma completa de cocina',
          title: 'Tiene sentido cuando…',
          items: [
            'El mueble del fregadero o la encimera muestran humedad o deformación',
            'La instalación eléctrica no soporta los electrodomésticos actuales',
            'La fontanería lleva décadas sin tocarse, algo más probable en los pisos del centro',
            'Quieres cambiar la distribución o ganar superficie de trabajo',
          ],
          price: 'Desde 5.000 € hasta 8 m² · desde 6.000 € entre 8 y 12 m² · orientativo, sin IVA',
        },
        cierre: 'En la visita, el responsable de obra abre los muebles, mira el bajo del fregadero y comprueba el cuadro eléctrico. Si la opción de frentes es viable, te da el precio de las dos para que elijas con los números delante y no con una intuición. Y si estás comparando empresas de reforma de cocinas en San Fernando, pide las dos opciones a todas: un presupuesto de frentes y otro de cocina completa no se pueden comparar entre sí.',
      },
      materiales: {
        eyebrow: 'Materiales',
        titulo: 'Qué materiales elegir si renuevas la cocina en San Fernando',
        intro: 'Cuando se conservan los cuerpos de los muebles, cada material nuevo tiene que llevarse bien con lo que se queda. Estos son los consejos que más repetimos en las cocinas de los 90 de Parque Roma y Parque Henares.',
        items: [
          { title: 'Frentes: laminado mate antes que lacado', desc: 'El lacado queda precioso el primer año, pero se marca con los golpes y se desconcha en los cantos. Un laminado mate de buena calidad aguanta mejor el día a día, no deja huellas y se limpia con una bayeta. Evita los frentes forrados de PVC junto al horno: con el calor, el forro puede despegarse.' },
          { title: 'Encimera: fina y resistente si los muebles se quedan', desc: 'Sobre cuerpos de los 90, una encimera de porcelánico o de compacto de 12 milímetros pesa poco, aguanta una sartén caliente y no se mancha con el vino ni el aceite. El cuarzo de 20 milímetros también funciona, pero pesa más y conviene revisar antes que los muebles lo soportan.' },
          { title: 'El mueble del fregadero, siempre nuevo', desc: 'Aunque el resto de cuerpos se conserve, el del fregadero es el que más sufre. Cambiarlo por uno de tablero hidrófugo, el que resiste la humedad, o protegerlo con una bandeja de aluminio cuesta poco y evita que dentro de unos años el tablero se hinche por una gota que nadie vio.' },
          { title: 'Bisagras y guías con cierre amortiguado', desc: 'Es de lo más barato de la reforma y de lo que más se nota al usar la cocina: puertas y cajones que cierran solos y sin golpe. Si los cuerpos se conservan, cambiar bisagras y guías da a la cocina la sensación de nueva que el frente solo no consigue.' },
          { title: 'La pared entre encimera y muebles altos', desc: 'Si no quieres levantar el azulejo antiguo, se puede revestir con el mismo porcelánico fino de la encimera, sin obra y sin polvo. Lo que no recomendamos es pintar el azulejo detrás de la placa: con el calor y la grasa, la pintura acaba saltando.' },
          { title: 'Luz bajo los muebles altos', desc: 'Una tira LED de luz neutra bajo los altos ilumina justo donde se corta y se cocina, sin la sombra que hace la lámpara del techo cuando estás de espaldas a ella. Se instala con la encimera y apenas sube el presupuesto.' },
        ],
      },
      vida: {
        titulo: 'Cuántos días sin cocina, según lo que elijas',
        lead: 'Una cocina en obra cambia la rutina de casa: se come con lo mínimo y el fregadero desaparece unos días. Cuánto dura depende de la opción que elijas, y lo sabes antes de firmar.',
        nota: 'Al terminar, la cocina vuelve a ser el sitio donde se desayuna sin pensar en la obra: cajones que cierran sin golpe, una encimera que se limpia de una pasada y luz justo donde se corta.',
        items: [
          { title: 'Si solo cambian frentes y encimera', desc: 'La cocina sigue funcionando buena parte de la obra. El día más incómodo es el de la encimera: placa y fregadero se desconectan hasta que la pieza queda colocada y sellada. Te decimos qué día será con antelación.' },
          { title: 'Si la reforma es completa', desc: 'Son de 3 a 5 semanas sin cocina operativa. Antes de empezar planificamos contigo una cocina provisional, con microondas, cafetera y acceso al agua, para que el día a día no dependa de la obra.' },
          { title: 'El polvo, dentro de la cocina', desc: 'Se protegen el pasillo y el suelo desde la entrada hasta la cocina, y la puerta se sella con plástico mientras se retira el alicatado viejo. Al acabar cada jornada, la zona queda recogida.' },
          { title: 'Una persona a la que llamar', desc: 'El responsable de obra es quien viene a la visita, quien coordina a los equipos y quien te avisa cada mañana de la hora de entrada. Si tienes una duda a mitad de obra, llamas a la misma persona.' },
        ],
      },
    },
    'torrejon-de-ardoz': {
      precioLocal: [
        'Una cocina de hasta 8 m² con muebles y electrodomésticos nuevos parte de 5.000 € sin albañilería. Entre 8 y 12 m², con alicatado, electricidad y fontanería, parte de 6.000 €. Si se derriba el tabique y la cocina se abre al salón como cocina americana o con isla, la obra pasa a otro tramo: desde 14.000 €, porque incluye proyecto técnico y una extracción pensada para un espacio abierto. Todos son precios orientativos, sin IVA y sujetos a visita técnica.',
        'En los bloques de los 80 de Torrejón, el tramo no lo decide el catálogo. Lo decide el tabique: si se puede derribar, qué instalaciones lleva dentro y si el cuadro eléctrico aguanta inducción y horno a la vez. Por eso el precio de la reforma de cocina se cierra después de la visita, no antes.',
        'El precio cerrado cubre lo que se puede ver y comprobar ese día. Si al abrir el tabique o retirar los muebles aparece algo que no estaba a la vista, como un tubo empotrado o humedad detrás del alicatado, el responsable de obra te llama antes de seguir, te lo explica y espera tu decisión: resolverlo en esta obra o dejarlo para otra intervención.',
      ],
      decision: {
        eyebrow: 'Cocina cerrada o abierta',
        titulo: 'Mantener el tabique o abrir la cocina al salón',
        intro: 'Si la visita confirma que el tabique se puede derribar, la pregunta deja de ser técnica y pasa a ser cómo vives. Las dos opciones funcionan bien en un piso de Torrejón: depende de cómo cocinas y de cuánto pesa el presupuesto.',
        a: {
          eyebrow: 'Cocina cerrada renovada',
          title: 'Te conviene cuando…',
          items: [
            'Cocinas a diario fritos o guisos y no quieres olores en el salón',
            'Valoras cerrar la puerta y dejar la cocina recogida para después',
            'El tabique lleva bajantes o instalaciones que encarecen el derribo',
            'Quieres el presupuesto más contenido',
          ],
          price: 'Desde 5.000 € hasta 8 m² · desde 6.000 € entre 8 y 12 m² · orientativo, sin IVA',
        },
        b: {
          eyebrow: 'Cocina abierta al salón',
          title: 'Te conviene cuando…',
          items: [
            'La visita confirma que el tabique no es de carga',
            'Quieres cocinar viendo a los niños o hablando con quien está en el salón',
            'El salón gana luz de la ventana de la cocina',
            'Asumes una campana más potente y una extracción bien resuelta',
          ],
          price: 'Desde 14.000 € con apertura al salón y proyecto técnico · orientativo, sin IVA',
        },
        cierre: 'Entre las dos hay soluciones intermedias, como un hueco con cristalera o una península que separa sin cerrar. Las vemos en la visita con las medidas reales, antes de que tengas que decidir nada.',
      },
      materiales: {
        eyebrow: 'Materiales',
        titulo: 'Qué materiales elegir para una cocina en Torrejón, cerrada o abierta',
        intro: 'Si la cocina se abre al salón, algunos materiales dejan de ser solo de cocina: se ven, se oyen y se huelen desde el sofá. Estos son los criterios con los que elegimos en los pisos de los 80 de Torrejón.',
        items: [
          { title: 'Campana con salida al exterior', desc: 'En una cocina abierta, la campana es lo más importante de la obra. Si hay forma de sacar el conducto al exterior, merece la pena: las campanas de recirculación con filtro de carbón quitan parte del olor, pero no la humedad ni la grasa del aire. Y fíjate en el ruido: una campana que se oye desde el sofá acaba sin usarse.' },
          { title: 'Inducción con su propia línea', desc: 'Una placa de inducción necesita un circuito propio de cocina y horno, con cable de 6 milímetros cuadrados, y una potencia contratada que muchos pisos de los 80 no tienen. Se revisa en la visita y se resuelve en la obra, no después.' },
          { title: 'Encimera de la península: porcelánico o compacto', desc: 'La península recibe golpes en el canto, ollas calientes y codos a la hora del desayuno. El porcelánico y el compacto aguantan todo eso sin manchar. La madera queda cálida en una zona de apoyo para desayunar, pero lejos del fregadero.' },
          { title: 'Un suelo que aguante el agua', desc: 'Si cocina y salón quedan unidos, lo ideal es un suelo continuo. Un porcelánico efecto madera da la calidez del parquet y aguanta el agua del fregadero. El laminado, en cambio, se levanta con la primera fuga del lavavajillas.' },
          { title: 'Frentes que convivan con el salón', desc: 'En una cocina abierta los muebles se ven todo el día. Los acabados mate y los colores que dialogan con el salón envejecen mejor que los brillos. Llevar los muebles altos hasta el techo evita esa franja de arriba que siempre acumula polvo.' },
          { title: 'Si se queda cerrada, una puerta corredera', desc: 'Una puerta corredera empotrada en el tabique no ocupa espacio al abrirse y deja la cocina abierta cuando quieres y cerrada cuando fríes. En cocinas estrechas de dos frentes, como muchas de Torrejón, se ganan los centímetros que se comía la puerta abatible.' },
        ],
      },
      vida: {
        titulo: 'De tres a cinco semanas sin cocina: cómo se organizan',
        lead: 'Una reforma de cocina completa deja la casa sin cocina operativa de 3 a 5 semanas. Si además se abre al salón, durante unos días el polvo llega a la zona donde vive la familia. Eso se planifica desde el principio, no se improvisa.',
        nota: 'Al terminar, cocinar vuelve a ser cómodo: hay encimera libre para trabajar dos personas, la placa se limpia con una bayeta y, si se abrió, se cocina hablando con quien está en el salón.',
        items: [
          { title: 'Cocina provisional desde el primer día', desc: 'Antes de desmontar nada decidimos contigo dónde va una cocina de campaña: microondas, cafetera, nevera y acceso al agua del baño o de la galería.' },
          { title: 'El derribo del tabique, en días concretos', desc: 'Si se abre la cocina, el derribo y el desescombro se agrupan al principio. Esos días se cierra la zona con plástico, se protegen sofá y suelos, y te avisamos por si prefieres no estar en casa.' },
          { title: 'Materiales pedidos antes de abrir', desc: 'Muebles, encimera y electrodomésticos se piden antes de desmontar la cocina vieja. Si la encimera es de piedra o compacto, se mide con los muebles ya montados: es la única espera prevista y la sabes desde el principio.' },
          { title: 'La misma persona de la visita', desc: 'El responsable de obra es quien vio el tabique antes de presupuestar. Si al abrirlo aparece una instalación que no se veía, te llama antes de seguir y decidimos contigo.' },
        ],
      },
    },
  },
  'reforma-banos': {
    'torrejon-de-ardoz': {
      precioLocal: [
        'Un baño de hasta 4 m² con alicatado, sanitarios y mueble nuevos parte de 2.800 €. Entre 4 y 6 m², el tamaño de muchos baños de los bloques de los 80 de Torrejón, la horquilla de calidad esencial va de 3.500 a 5.000 €. Si solo cambias la bañera por un plato de ducha sin tocar el alicatado, parte de 1.800 €. Son precios orientativos, sin IVA y sujetos a visita técnica.',
        'Dentro de cada horquilla, lo que más mueve el precio no es solo el azulejo que eliges. Es lo que hay detrás: si la fontanería original se renueva o se conserva, y si el soporte aguanta al retirar el alicatado de pieza pequeña. Por eso el presupuesto de reforma de baño en Torrejón se cierra con el baño visto, no por teléfono. Si comparas varias empresas de reformas de baño en Torrejón, mira si su presupuesto renueva la fontanería o solo cambia los acabados: es donde más se separan dos precios que parecen iguales.',
        'El precio cerrado cubre todo lo visible e inspeccionable en la visita. Si al quitar el alicatado aparece algo que no se podía ver antes, como una tubería picada o humedad en el soporte, el responsable de obra te lo comunica antes de tocar nada y decidís juntos si se resuelve en esta obra o en una segunda intervención.',
      ],
      decision: {
        eyebrow: 'Bañera por ducha o baño completo',
        titulo: 'Cambiar solo la bañera o reformar el baño entero',
        intro: 'Es la duda más frecuente en los baños de los bloques de los 80 de Torrejón. El cambio de bañera por plato de ducha es una obra corta y resuelve el problema de entrar y salir sin levantar la pierna. Pero si lo que la rodea está mal, la obra se queda a medio camino.',
        // «cambio de bañera por ducha» es del hub de baños (keyword-map): aquí se menciona y se enlaza.
        introLink: { text: 'cambio de bañera por plato de ducha', href: '/servicios/reforma-banos/#h-banera-ducha' },
        a: {
          eyebrow: 'Bañera por plato de ducha',
          title: 'Basta cuando…',
          items: [
            'El alicatado no suena hueco al golpearlo ni tiene grietas',
            'La bañera no ha dado filtraciones al piso de abajo',
            'El desagüe permite instalar un plato de ducha extraplano sin escalón',
            'El resto del baño te sirve y lo que necesitas es una ducha accesible',
          ],
          price: 'Desde 1.800 € · plato, mampara y fontanería · orientativo, sin IVA',
        },
        b: {
          eyebrow: 'Reforma completa del baño',
          title: 'Conviene cuando…',
          items: [
            'El alicatado original suena hueco o tiene juntas abiertas',
            'La fontanería no se ha tocado desde que se construyó el bloque',
            'Quieres mueble con cajones, una ducha más amplia o cambiar la distribución',
            'Ya vas a pasar unos días de obra y prefieres no repetirlos en unos años',
          ],
          price: 'Desde 2.800 € hasta 4 m² · 3.500–5.000 € entre 4 y 6 m² · orientativo, sin IVA',
        },
        cierre: 'En la visita, el responsable de obra golpea el alicatado, mira el desagüe y abre el registro de la bañera si lo hay. Con eso te da el precio de las dos opciones y la diferencia de días de obra entre una y otra.',
      },
      materiales: {
        eyebrow: 'Materiales',
        titulo: 'Qué materiales elegir para un baño en Torrejón',
        intro: 'En un baño de 4 o 5 metros que se usa a diario, el material bien elegido se nota cada mañana durante veinte años. Estos son los consejos que más damos en las reformas de baño de Torrejón.',
        items: [
          { title: 'Porcelánico de formato grande en paredes', desc: 'Un porcelánico rectificado de 30 por 60 o de 60 por 120 tiene muchas menos juntas que el azulejo de 20 por 25 de los 80: menos sitios donde se acumula la cal y el moho, y un baño que parece más grande. La condición es que la pared esté a plomo; si no lo está, se elige un formato medio.' },
          { title: 'Suelo antideslizante, y más dentro de la ducha', desc: 'El Código Técnico de la Edificación pide suelo antideslizante de clase 2 en las zonas húmedas y de clase 3 dentro de la ducha. No es un tecnicismo: es la diferencia entre un baño seguro para tus padres y uno en el que hay que agarrarse a algo para salir de la ducha.' },
          { title: 'Plato de resina extraplano a medida', desc: 'Un plato de resina se corta a la medida exacta del hueco de la bañera, que en Torrejón suele medir entre 150 y 170 centímetros, y queda casi a ras de suelo, sin escalón que saltar. Su textura pizarra no resbala. El acrílico es más barato, pero es menos rígido y con los años puede ceder.' },
          { title: 'Grifo termostático en la ducha', desc: 'Mantiene la temperatura que eliges aunque alguien abra otro grifo en la casa. Para personas mayores y para niños evita el susto del agua helada o hirviendo. Es de los pocos extras que recomendamos casi siempre.' },
          { title: 'Mampara corredera o fija, según el ancho', desc: 'En un baño estrecho, la corredera no invade el paso al abrirse. Si hay sitio, un panel fijo sin puerta tiene menos perfiles que limpiar. En los dos casos, pide cristal templado con tratamiento antical: la mampara se limpia en la mitad de tiempo.' },
          { title: 'Mueble suspendido con cajones', desc: 'Un mueble volado deja ver el suelo y se friega por debajo sin agacharse a mover nada. Con cajones de extracción total se aprovecha todo el fondo, cosa que con puertas no pasa. Pide tablero hidrófugo: es el que no se hincha con la humedad del baño.' },
        ],
      },
      vida: {
        titulo: 'Una reforma de baño en un bloque de Torrejón, día a día',
        lead: 'Muchos pisos de los bloques de los 80 de Torrejón tienen un solo baño. Eso marca cómo se organiza toda la obra, y se decide antes de firmar, no el primer día.',
        nota: 'Al terminar, lo que cambia no es solo el aspecto: una ducha sin escalón en la que tus padres entran sin agarrarse a nada, un suelo que no resbala y un mueble donde cabe lo que hoy se acumula en la repisa.',
        items: [
          { title: 'Los días sin baño, fijados de antemano', desc: 'La demolición y las instalaciones dejan el baño fuera de servicio entre 3 y 5 días hábiles. Sabes qué días son antes de empezar, para organizarte con familia, vecinos o el gimnasio. En cuanto el inodoro puede volver a funcionar, se conecta aunque falten acabados.' },
          { title: 'Portal, ascensor y vecinos', desc: 'En bloques de 6 a 8 plantas, el ascensor se protege antes de subir el primer saco y el escombro se baja en las horas acordadas con la comunidad. El ruido fuerte se concentra en los primeros días y dentro del horario que permite la normativa municipal.' },
          { title: 'La casa habitable aunque el baño no lo esté', desc: 'Pasillo y entrada quedan protegidos durante toda la obra y recogidos al final de cada jornada. Vuelves a casa sin herramientas por medio ni polvo en el resto de habitaciones.' },
          { title: 'Una sola persona al teléfono', desc: 'El responsable de obra te avisa cada mañana de la hora a la que entra el equipo. Si al quitar la bañera aparece algo, es quien te llama antes de seguir.' },
        ],
      },
    },
  },
};
