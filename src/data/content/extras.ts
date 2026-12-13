// Bloques opcionales de la combinada servicio × zona.
//
// La plantilla `src/pages/[servicio]/[barrio].astro` sólo los pinta si la página
// tiene entrada aquí. Sin entrada, la combinada sale exactamente igual que antes.
// Cada bloque usa su patrón canónico (DESIGN-BLUEPRINT.md § «Bloques compuestos»):
//
//   vida        → «Vida durante la obra» (DEC-D33): 4–6 puntos, fondo oscuro.
//   decision    → «Decisión A o B» (DEC-D34): la tarjeta oscura es la protagonista.
//   precioLocal → párrafos propios del municipio dentro del bloque de precio.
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
  a: OpcionDecision;   // tarjeta clara
  b: OpcionDecision;   // tarjeta oscura, la protagonista
  cierre?: string;
}

export interface ExtrasCombinada {
  vida?: VidaObra;
  decision?: DecisionAB;
  precioLocal?: string[];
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
        cierre: 'En la visita, el responsable de obra abre los muebles, mira el bajo del fregadero y comprueba el cuadro eléctrico. Si la opción de frentes es viable, te da el precio de las dos para que elijas con los números delante y no con una intuición.',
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
        'Dentro de cada horquilla, lo que más mueve el precio no es solo el azulejo que eliges. Es lo que hay detrás: si la fontanería original se renueva o se conserva, y si el soporte aguanta al retirar el alicatado de pieza pequeña. Por eso el presupuesto de reforma de baño en Torrejón se cierra con el baño visto, no por teléfono.',
        'El precio cerrado cubre todo lo visible e inspeccionable en la visita. Si al quitar el alicatado aparece algo que no se podía ver antes, como una tubería picada o humedad en el soporte, el responsable de obra te lo comunica antes de tocar nada y decidís juntos si se resuelve en esta obra o en una segunda intervención.',
      ],
      decision: {
        eyebrow: 'Bañera por ducha o baño completo',
        titulo: 'Cambiar solo la bañera o reformar el baño entero',
        intro: 'Es la duda más frecuente en los baños de los bloques de los 80 de Torrejón. Cambiar la bañera por un plato de ducha es una obra corta y resuelve el problema de entrar y salir sin levantar la pierna. Pero si lo que la rodea está mal, la obra se queda a medio camino.',
        a: {
          eyebrow: 'Bañera por plato de ducha',
          title: 'Basta cuando…',
          items: [
            'El alicatado no suena hueco al golpearlo ni tiene grietas',
            'La bañera no ha dado filtraciones al piso de abajo',
            'El desagüe permite un plato extraplano sin escalón',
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
