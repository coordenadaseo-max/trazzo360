import { calcService, miles, UNIFAMILIAR_INTEGRAL } from './calculator';

// Cifras de las FAQ: salen de calculator.ts, nunca escritas a mano.
const UNI = UNIFAMILIAR_INTEGRAL.pricesPerM2;
const UNI_150_200 = `${miles(150 * UNI.esencial.min)} y ${miles(200 * UNI.esencial.max)} € sin IVA en calidad esencial (${UNI.esencial.min}–${UNI.esencial.max} €/m²), y entre ${miles(150 * UNI.media.min)} y ${miles(200 * UNI.media.max)} € en media`;
const tramo = (slug: string, key: string) => calcService(slug).tranches!.find(t => t.key === key)!.prices;
const BANO = tramo('reforma-banos', '4-6');
const COCINA = tramo('reforma-cocinas', '8-12');
const BANO_COCINA = `entre ${miles(BANO.esencial.min + COCINA.esencial.min)} y ${miles(BANO.esencial.max + COCINA.esencial.max)} € sin IVA en calidad esencial, y entre ${miles(BANO.media.min + COCINA.media.min)} y ${miles(BANO.media.max + COCINA.media.max)} € en media`;
const sem = (slug: string) => { const q = calcService(slug).qualities; return `de ${q.esencial.timelineWeeks[0]} a ${q.alta.timelineWeeks[1]} semanas`; };

export const ZONE_FAQS: Record<string, { q: string; a: string }[]> = {
  // ─── ALCALÁ — SIN CAMBIOS ───────────────────────────────────────────────
  'alcala-de-henares': [
    {
      q: '¿Qué tipos de obras realizáis en Alcalá de Henares?',
      a: 'Reformas integrales, reforma de baño, cocina, pisos y chalets, locales comerciales y obras en comunidades de propietarios. Cubrimos Alcalá de Henares con precio cerrado y plazo garantizado en contrato. La visita técnica gratuita evalúa el estado de la vivienda antes de comprometer ningún número.',
    },
    {
      q: '¿Necesito tramitar algo antes de empezar una reforma en Alcalá de Henares?',
      a: 'Depende del alcance concreto de la obra y de la normativa del Ayuntamiento de Alcalá de Henares. Hay actuaciones que requieren tramitación previa y otras que no; el límite entre unas y otras varía según el alcance y los elementos afectados. Lo revisamos en la fase de proyecto, antes de fijar ninguna fecha de inicio.',
    },
    {
      q: '¿Cómo solicito una visita para valorar una reforma en Alcalá de Henares?',
      a: 'A través del formulario de contacto o por teléfono. La visita técnica es gratuita y sin compromiso. Tras el primer contacto organizamos la visita según disponibilidad. En la visita evaluamos el estado de la vivienda o local, tomamos medidas y escuchamos qué quieres cambiar. El presupuesto lo recibes en las 48 horas siguientes.',
    },
    {
      q: '¿Podéis presupuestar una reforma antes de comprar la vivienda en Alcalá?',
      a: 'Sí. Conocer el coste estimado de la reforma antes de cerrar la compra puede ayudarte a negociar el precio o a decidir si el piso encaja en tu presupuesto total. La visita puede realizarse con el vendedor o el agente inmobiliario presente. El presupuesto orientativo no implica ningún compromiso de obra.',
    },
    {
      q: '¿Cuándo conviene plantear una reforma integral en lugar de ir solo a baño y cocina?',
      a: 'Cuando las instalaciones necesitan renovación. Si el cuadro o la fontanería requieren sustitución, hacerlo todo en la misma obra es más eficiente que hacerlo por separado: se abre el piso una sola vez y se coordinan los gremios en un único periodo. Si las instalaciones están bien, baño, cocina, suelos y pintura pueden renovar el piso sin obra pesada.',
    },
    {
      q: '¿Cuánto cuesta una reforma de baño en Alcalá de Henares?',
      a: 'Una reforma de baño completo (ducha de obra, alicatado hasta el techo y sanitarios) parte de 2.800€ en acabado esencial para baños de hasta 4 m². El precio final depende de los metros, los materiales elegidos y si conviene revisar la fontanería en la misma obra. La visita técnica gratuita da una cifra ajustada al estado real.',
    },
    {
      q: '¿Cuánto tiempo lleva una reforma integral en Alcalá de Henares?',
      a: 'Una reforma integral de piso de 80-90 m² con instalaciones, baño, cocina, suelos y pintura lleva entre 10 y 14 semanas en condiciones normales. Si las instalaciones están en buen estado y no se renuevan, la reforma del piso (suelos, pintura, puertas, baño y cocina) lleva de 5 a 12 semanas según calidades. La fecha de entrega queda fijada en el contrato.',
    },
    {
      q: '¿Trabajáis también en chalets y adosados en Alcalá de Henares?',
      a: 'Sí. Reformas en vivienda unifamiliar y adosados en Alcalá, con el mismo proceso y sistema de precio cerrado. En vivienda de dos plantas el alcance puede incluir cubierta, terraza o escalera interior según el estado de la vivienda. La visita técnica evalúa el estado completo antes de presupuestar.',
    },
    {
      q: '¿Hacéis también reformas en locales y oficinas en Alcalá de Henares?',
      a: 'Sí. Acondicionamiento de locales comerciales y oficinas en Alcalá con gestión de licencia de actividad cuando procede. El proceso es el mismo: visita técnica gratuita, presupuesto cerrado por escrito, contrato con precio y plazo fijados, y garantía de 2 años sobre la ejecución.',
    },
  ],

  // ─── TORREJÓN — 9 → 6 (sin ¿Cómo solicito?, ¿Puedo pedir sin decidir?, ¿Podéis coordinar?) ──
  'torrejon-de-ardoz': [
    {
      q: '¿Qué tipos de obras realizáis en Torrejón de Ardoz?',
      a: 'Reformas integrales, reforma de baño, cocina, pisos, locales comerciales y obras en comunidades de propietarios. Cubrimos Torrejón de Ardoz con precio cerrado y plazo garantizado. Si no tienes claro el alcance, la visita técnica gratuita evalúa el estado de la vivienda y orienta antes de presupuestar.',
    },
    {
      q: '¿Qué hay que comprobar antes de fijar la fecha de inicio de la obra en Torrejón?',
      a: 'Si la obra requiere algún tipo de tramitación municipal, ese plazo condiciona la fecha de inicio. Los requisitos dependen del alcance y de la normativa del Ayuntamiento de Torrejón de Ardoz. Lo revisamos en la fase de proyecto, antes de comprometer ninguna fecha, para que el calendario sea realista desde el principio.',
    },
    {
      q: '¿Cuándo tiene sentido reformar el piso antes de venderlo o alquilarlo en Torrejón?',
      a: 'Cuando el estado actual limita el precio o el perfil de comprador o inquilino. En pisos donde cocina y baño no se han tocado en muchos años, una reforma centrada en esos espacios puede mejorar la posición en el mercado. Lo orientamos en la visita según el estado del piso y el objetivo concreto.',
    },
    {
      q: '¿Cuánto cuesta una reforma de baño en Torrejón de Ardoz?',
      a: 'Una reforma de baño con ducha de obra, alicatado completo hasta el techo y sanitarios nuevos cuesta de 3.500 a 5.000 € en calidad esencial y de 5.000 a 7.500 € en media para un baño estándar de 4–6 m², sin IVA. El precio depende de los metros y las partidas incluidas. La calculadora de precios del sitio da una orientación antes de la visita técnica gratuita.',
    },
    {
      q: '¿Cuánto tiempo tarda una reforma integral de piso en Torrejón de Ardoz?',
      a: 'Una reforma integral de 80-90 m² que incluye instalaciones, baño, cocina, suelos y pintura lleva entre 10 y 14 semanas según el alcance. Si las instalaciones están en buen estado y no se renuevan, la reforma del piso (suelos, pintura, puertas, baño y cocina) lleva de 5 a 12 semanas según calidades. La fecha de entrega queda fijada en el contrato antes de empezar.',
    },
    {
      q: '¿Hay diferencias en el alcance de la reforma según el barrio de Torrejón?',
      a: 'Depende más de la época de construcción que del barrio. Los pisos más antiguos del Centro y del Casco Antiguo tienen mayor probabilidad de necesitar revisión de instalaciones antes de cerrar el presupuesto. Las viviendas de los años 90 en Parque Cataluña suelen tener instalaciones en mejor estado, y en Soto del Henares, construido a partir de 2006, la reforma suele centrarse en acabados. La visita técnica evalúa el estado real.',
    },
  ],

  // ─── COSLADA — 8 → 6 (sin ¿Cómo solicito?, sin ¿Es necesaria autorización comunidad?) ────
  'coslada': [
    {
      q: '¿Qué reformas realizáis en Coslada?',
      a: 'Reformas integrales, reforma de baño, cocina, piso, locales comerciales y obras en comunidades de propietarios. El mismo equipo, el mismo sistema de presupuesto cerrado y el mismo compromiso de plazo en Coslada que en el resto del Corredor del Henares.',
    },
    {
      q: '¿Conviene reformar baño y cocina en la misma obra en Coslada?',
      a: 'Sí, cuando los dos lo necesitan. Los gremios de fontanería y electricidad trabajan en ambos espacios en la misma movilización, lo que reduce el tiempo total y el coste de coordinación. Hacerlos por separado implica dos movilizaciones de gremios y dos periodos de incomodidad en la vivienda.',
    },
    {
      q: '¿Hay que tramitar algo antes de empezar una reforma en Coslada?',
      a: 'Depende del alcance concreto de la obra y de la normativa del Ayuntamiento de Coslada. Las actuaciones que afectan a elementos comunes del edificio, fachada o estructura tienen un tratamiento diferente a las que solo intervienen en el interior de la vivienda. Revisamos qué corresponde a cada proyecto antes de planificar el inicio.',
    },
    {
      q: '¿Cuándo conviene plantear una reforma integral en lugar de ir por partes?',
      a: 'Cuando las instalaciones necesitan renovación. Si el cuadro eléctrico o la fontanería requieren sustitución, hacerlo todo en la misma obra evita abrir el piso dos veces y repetir la coordinación de gremios. Si las instalaciones están bien, baño, cocina, suelos y pintura pueden renovar el piso sin obra pesada y por menos presupuesto.',
    },
    {
      q: '¿Cuánto cuesta reformar un baño en Coslada?',
      a: 'Una reforma de baño con cambio de bañera por ducha de obra, alicatado hasta el techo, sanitarios nuevos y mueble de baño cuesta de 3.500 a 5.000 € en calidad esencial y de 5.000 a 7.500 € en media para un baño estándar de 4–6 m², sin IVA, dependiendo de los metros y materiales elegidos. El precio exacto requiere medidas y ver el estado actual. La visita técnica es gratuita y sin compromiso.',
    },
    {
      q: '¿Cuánto tiempo tarda una reforma en Coslada?',
      a: `Un baño completo: ${sem('reforma-banos')} según calidades. Una cocina: ${sem('reforma-cocinas')}. Una reforma integral de 75-90 m² con instalaciones: de 10 a 14 semanas en calidad esencial. La fecha de entrega queda fijada en el contrato antes de empezar.`,
    },
  ],

  // ─── SAN FERNANDO — 8 → 6 (sin ¿Cómo solicito?, sin ¿Qué información sirve?) ────────────
  'san-fernando-de-henares': [
    {
      q: '¿Qué diferencias hay entre reformar en el casco de San Fernando y en Parque Roma?',
      a: 'El alcance depende del estado de las instalaciones de cada vivienda, no de la zona. En general, cuanto más antigua es la vivienda, más probable es que el cuadro eléctrico o la fontanería necesiten revisión antes de cerrar el presupuesto. La visita técnica gratuita evalúa el estado real de cada caso antes de comprometer ningún número.',
    },
    {
      q: '¿Podéis reformar locales comerciales en San Fernando de Henares?',
      a: 'Sí. Reforma de locales comerciales, acondicionamiento de naves y gestión de licencias de actividad en San Fernando de Henares. El mismo proceso que en el resto del Corredor: visita técnica gratuita, presupuesto cerrado y contrato con precio y plazo fijados.',
    },
    {
      q: '¿Cuándo conviene hacer toda la reforma a la vez en San Fernando en lugar de ir por fases?',
      a: 'Cuando las instalaciones necesitan renovación o cuando hay redistribución de espacios. En esos casos, abrir el piso una sola vez es más eficiente que dos obras separadas en el tiempo. Si las instalaciones están en buen estado y no hay redistribución, puede tener sentido priorizar las estancias más urgentes y abordar el resto después.',
    },
    {
      q: '¿Cuánto cuesta reformar un piso en San Fernando de Henares?',
      a: 'Depende del alcance y el estado de partida. Una reforma de baño cuesta de 3.500 a 5.000 € en calidad esencial y de 5.000 a 7.500 € en media para un baño estándar de 4–6 m², sin IVA. Una reforma integral de piso de 80 m² con instalaciones parte de 52.000–64.000 € sin IVA en calidad esencial, según el estado de las instalaciones y los materiales elegidos. El presupuesto cerrado lo recibes tras la visita técnica gratuita.',
    },
    {
      q: '¿Cuánto tiempo lleva reformar un piso en San Fernando de Henares?',
      a: `Una reforma de baño: ${sem('reforma-banos')} según calidades. Una cocina: ${sem('reforma-cocinas')}. Una reforma integral de 75-90 m² con instalaciones: de 10 a 14 semanas en calidad esencial. El plazo queda fijado en el contrato antes de empezar.`,
    },
    {
      q: '¿Hacéis también cerramientos de terraza en San Fernando de Henares?',
      a: 'Sí. Cerramiento de terrazas con gestión del permiso correspondiente según lo que requiera el Ayuntamiento de San Fernando. El sistema constructivo respeta la normativa del edificio y la estética de la fachada. El presupuesto incluye la gestión del trámite si es necesario.',
    },
  ],

  // ─── GUADALAJARA — 9 → 6 (sin ¿Qué reformas?, ¿Cómo solicito?, ¿Cómo se orienta alcance?) ─
  'guadalajara': [
    {
      q: '¿Los trámites de licencia de obra son diferentes en Guadalajara que en los municipios madrileños?',
      a: 'El proceso es similar pero el trámite se hace en el Ayuntamiento de Guadalajara, con sus propios plazos y documentación. El trámite depende del alcance de la actuación y de los elementos afectados. Antes de fijar una fecha de inicio comprobamos qué procedimiento corresponde y lo gestionamos en su totalidad.',
    },
    {
      q: '¿Cuándo conviene incluir el cambio de carpintería exterior en la reforma en Guadalajara?',
      a: 'Cuando presentan deterioro visible, condensaciones, pérdida de hermeticidad o no tienen doble acristalamiento. Incluirlas en la misma obra evita tener que intervenir por separado después. En Guadalajara, la diferencia térmica entre estaciones hace que la mejora de la carpintería exterior tenga un impacto directo en el confort habitual de la vivienda.',
    },
    {
      q: '¿Cuánto cuesta reformar un piso en Guadalajara?',
      a: 'El precio depende del alcance, la superficie y el estado de partida de las instalaciones. Una reforma integral de piso de 80-90 m² con instalaciones, baño, cocina, suelos y pintura parte de 52.000–72.000 € en calidad esencial y de 64.000–90.000 € en media, sin IVA. El primer paso para una cifra ajustada es la visita técnica gratuita, que evalúa el estado real antes de cerrar ningún número.',
    },
    {
      q: '¿Cuánto tiempo tarda una reforma integral en Guadalajara?',
      a: 'Una reforma integral de 80-90 m² con instalaciones completas lleva entre 10 y 14 semanas. Si las instalaciones están en buen estado y no se renuevan, la reforma del piso (suelos, pintura, puertas, baño y cocina) lleva de 5 a 12 semanas según calidades. La fecha de entrega queda fijada en el contrato antes de empezar la obra.',
    },
    {
      q: '¿Qué diferencia hay entre reformar en el Balconcillo y en Aguas Vivas en Guadalajara?',
      a: 'Más que de barrio, depende de la época de construcción. El Balconcillo tiene más concentración de pisos de los años 70-80, donde las instalaciones suelen incluirse en el alcance de la reforma. En Aguas Vivas, con promociones de los años 90, las instalaciones suelen estar en mejor estado y el foco pasa a baño, cocina y acabados.',
    },
    {
      q: '¿Trabajáis también en municipios próximos a Guadalajara?',
      a: 'Cubrimos Guadalajara capital y los municipios del entorno próximo. Si tienes un proyecto fuera de la capital, consúltanos: evaluamos si entra en nuestra zona habitual y, en caso afirmativo, trabajamos con el mismo sistema de precio cerrado y compromiso de plazo.',
    },
  ],

  // ─── AZUQUECA — 7 → 4 (solo: ¿Trabajáis en GU?, ¿Parcial/integral?, ¿Coste baño?, ¿Afecta GU?) ─
  'azuqueca-de-henares': [
    {
      q: '¿Trabajáis en Azuqueca de Henares aunque pertenezca a la provincia de Guadalajara?',
      a: 'Sí. Azuqueca de Henares forma parte de nuestra zona habitual de trabajo. El mismo equipo que trabaja en Alcalá, Torrejón y Coslada cubre también Azuqueca y Guadalajara. Mismo proceso, mismo sistema de presupuesto cerrado y mismo compromiso de plazo.',
    },
    {
      q: '¿Cómo se decide si conviene reforma parcial o integral en Azuqueca?',
      a: 'La visita técnica evalúa el estado de las instalaciones. Si el cuadro y la fontanería están en buen estado, la reforma puede centrarse en baño, cocina, suelos y pintura. Si las instalaciones necesitan renovación, hacerlo todo en la misma obra es más eficiente que abrir el piso dos veces. El resultado de la visita define qué alcance tiene más sentido en cada caso.',
    },
    {
      q: '¿Cuánto cuesta reformar un baño en Azuqueca de Henares?',
      a: 'Una reforma de baño con ducha de obra, alicatado hasta el techo, sanitarios y mueble cuesta de 3.500 a 5.000 € en calidad esencial y de 5.000 a 7.500 € en media para un baño estándar de 4–6 m², sin IVA. El precio depende de los metros, el estado actual de la fontanería y los materiales elegidos. La visita técnica gratuita da la cifra ajustada al caso concreto.',
    },
    {
      q: '¿El hecho de que Azuqueca pertenezca a Guadalajara afecta al proceso de reforma?',
      a: 'El proceso de obra es idéntico al del resto del Corredor: visita técnica, presupuesto cerrado y contrato con precio y plazo. Lo que puede variar es la tramitación municipal: el Ayuntamiento de Azuqueca tiene sus propios plazos y procedimientos. Lo gestionamos en su totalidad antes de planificar el inicio.',
    },
  ],

  // ─── MECO — 8 → 5 (adosados, tramitación, diferencias, coste, permiso terraza) ────────────
  'meco': [
    {
      q: '¿Hacéis reformas de chalets y adosados en Meco?',
      a: 'Sí. Reforma integral, baño, cocina, instalaciones, cerramiento de terrazas y actuaciones en exterior. El mismo proceso y sistema de presupuesto cerrado que en pisos de bloque, ajustado a las características de la vivienda unifamiliar.',
    },
    {
      q: '¿Hay que tramitar algo antes de empezar una reforma en Meco?',
      a: 'Depende del alcance concreto y de la normativa del Ayuntamiento de Meco. Las actuaciones que afectan a fachada, estructura o elementos comunes tienen un tratamiento diferente a las que no los afectan. Gestionamos el proceso completo según lo que corresponda a cada proyecto.',
    },
    {
      q: '¿Qué diferencias tiene reformar una vivienda unifamiliar en Meco respecto a un piso de bloque?',
      a: 'La vivienda unifamiliar puede tener instalaciones independientes y más superficie para gestionar. También puede haber más de una planta a coordinar. La logística de materiales suele ser más sencilla al tener acceso directo. El proceso de presupuesto y obra es el mismo, ajustado a las características de cada vivienda.',
    },
    {
      q: '¿Cuánto cuesta reformar un adosado en Meco?',
      a: `Depende del alcance. Un cerramiento de terraza puede partir de 4.000-8.000€ según las dimensiones y el sistema constructivo. Una reforma integral del interior de un adosado de dos plantas de 150-200 m² está entre ${UNI_150_200}, sin cubierta ni fachada. El presupuesto cerrado lo recibes tras la visita técnica gratuita.`,
    },
    {
      q: '¿Necesito permiso del Ayuntamiento de Meco para cerrar la terraza?',
      a: 'En la mayoría de los casos sí, aunque el tipo de tramitación depende del sistema constructivo y de la normativa aplicable en la urbanización concreta. Lo revisamos antes de presupuestar y gestionamos el permiso en su totalidad. La fecha de inicio de la obra se fija una vez que la tramitación está en orden.',
    },
  ],

  // ─── CAMARMA — 8 → 4 (reformas unifamiliares, cuánto tarda, cuánto cuesta, cubierta) ──────
  'camarma-de-esteruelas': [
    {
      q: '¿Hacéis reformas integrales de viviendas unifamiliares en Camarma de Esteruelas?',
      a: 'Sí. Reforma integral, baño, cocina, instalaciones, carpintería exterior y actuaciones en cubierta o exterior cuando la vivienda lo requiere. El mismo equipo, el mismo sistema de presupuesto cerrado y el mismo compromiso de plazo que en cualquier tipo de vivienda.',
    },
    {
      q: '¿Cuánto tarda una reforma integral en una vivienda unifamiliar de Camarma?',
      a: 'Una reforma integral de una vivienda unifamiliar lleva entre 14 y 20 semanas según la superficie y el alcance. Si no se renuevan las instalaciones y la obra se limita a acabados, o a una sola planta, el plazo es bastante menor. La fecha de entrega queda fijada en el contrato antes de empezar.',
    },
    {
      q: '¿Cuánto cuesta reformar una vivienda unifamiliar en Camarma de Esteruelas?',
      a: `Depende de la superficie y el alcance. Una reforma integral de unifamiliar de 150-200 m² con instalaciones, baño, cocina y suelos está entre ${UNI_150_200}, sin cubierta ni fachada. Renovar un baño y una cocina cuesta ${BANO_COCINA}. El presupuesto cerrado lo recibes tras la visita técnica gratuita.`,
    },
    {
      q: '¿Podéis hacer también reforma de cubierta en viviendas de Camarma?',
      a: 'Sí. Reparación e impermeabilización de cubierta, combinada frecuentemente con mejora de carpintería exterior. En algunos casos forma parte de una reforma integral; en otros es una actuación independiente. El alcance lo determinamos en la visita técnica gratuita, que evalúa el estado del tejado además del interior.',
    },
  ],
};
