> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-07
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Piloto de Torrejón: zona, integrales y pisos (propuesta, 07-12-2026)

**Estado: APLICADO el 07-12-2026** con aprobación del titular (ver §7). Publicado el 07-12-2026.

**Qué es.** Primera aplicación de DEC-C12 («un municipio, una página principal: la zona»). Es una propuesta: no se aplica hasta que el titular la apruebe. Si funciona, el mismo patrón se lleva a los otros 7 municipios.

**Base.** [Asignación actual](./2026-12-07-asignacion-actual-gsc.md), apartados 7 a 10. Precios y plazos tomados de `src/data/calculator.ts`, la fuente que manda en precios y plazos.

**Cifras de la calculadora que se usan** (orientativas, sin IVA, sujetas a visita técnica):

| Servicio | Precio | Plazo |
|---|---|---|
| Reforma integral (instalaciones nuevas) | 650–800 / 800–1.000 / 1.000–1.400 €/m² (esencial / media / alta) | 10–14 / 12–16 / 14–20 semanas |
| Reforma de piso sin renovar instalaciones | 350–450 / 450–600 / 600–800 €/m² | 5–8 / 6–10 / 8–12 semanas |
| Baño de 4–6 m² | 3.500–5.000 / 5.000–7.500 / 7.500–12.000 € | — |
| Cocina de 8–12 m² | 6.000–9.000 / 9.000–14.000 / 14.000–22.000 € | — |

## 1. `/zonas/torrejon-de-ardoz/`: dueña de «contratar una reforma en Torrejón»

Búsquedas que le tocan: «reformas torrejón de ardoz» y «reformas en torrejón de ardoz» (260 al mes), «reformas torrejon» (30), «empresa(s) de reformas torrejón» (20), «reformas integrales torrejón de ardoz» (10), «presupuesto reformas torrejón».

| Elemento | Ahora | Propuesta | Por qué |
|---|---|---|---|
| Title | Empresa de Reformas en Torrejón de Ardoz \| Trazzo360 (52) | **Sin cambio** | Ya contiene «Reformas en Torrejón de Ardoz», que es la forma con volumen |
| Meta | Empresa de reformas en Torrejón de Ardoz. Precio cerrado y coordinación completa… (152) | Reformas en Torrejón de Ardoz: integrales, pisos, baños y cocinas con precio cerrado y un solo responsable de obra. Visita técnica gratuita. (140) | Anuncia todo el cluster, incluidas las integrales, que ahora le corresponden |
| H1 | Empresa de reformas en Torrejón de Ardoz | **Sin cambio** | Cambiado el 07-12 |
| **Bloque nuevo** | No existe | **H2 «¿Cuánto cuesta una reforma en Torrejón de Ardoz?»**, con tabla (`<table>` con `<caption>`) de integral de 80 m², piso sin renovar instalaciones de 70 m², baño y cocina, y una línea sobre qué se puede hacer con 30.000 € | Las preguntas frecuentes de Google para estas búsquedas son de precio («cuánto vale una reforma completa», «qué puedo reformar con 30.000 €», «piso de 50 m²»). Las cifras se calculan en la plantilla desde `calculator.ts`, sin escribirlas a mano, para que nunca se desajusten. Enlaza a la calculadora |
| **Bloque nuevo** | No existe | **H2 «Reformas integrales en Torrejón de Ardoz»**: 2–3 frases (cuándo hace falta: instalaciones de más de 30 años o galvanizado en los bloques del Ensanche) y enlace a la combinada con el anchor «precio y plazos de una reforma integral en Torrejón» | La zona pasa a ser la dueña de esa búsqueda: tiene que nombrarla en un encabezado. El detalle se queda en la combinada |
| FAQ «¿Cuánto tarda una reforma integral?» | «parcial… 4–6 semanas» | «sin renovar instalaciones, de 5 a 12 semanas según calidades» | Corrige el dato a lo que dice la calculadora |
| Contenido local (barrios, épocas, patologías) | — | **Se mantiene íntegro** | Es lo que la diferencia y no está duplicado |

## 2. `/reformas-integrales/torrejon-de-ardoz/`: precio, plazos y alcance

| Elemento | Ahora | Propuesta | Por qué |
|---|---|---|---|
| Title | Reformas Integrales en Torrejón de Ardoz \| Trazzo360 (51) | **Reforma Integral en Torrejón: Precio y Plazos \| Trazzo360** (57) | Deja de pedir la búsqueda genérica de la zona y se queda con la de precio |
| Meta | Reforma integral en Torrejón de Ardoz: diagnóstico de instalaciones… (150) | Reforma integral en Torrejón de Ardoz: instalaciones, baño, cocina y suelos. Desde 650 €/m² sin IVA, orientativo. Precio cerrado tras la visita técnica. (152) | El precio, que es lo que se pregunta, va delante |
| H1 | Reformas Integrales en Torrejón de Ardoz | **Reforma integral en Torrejón de Ardoz: precio y plazos** | Ídem |
| Primer párrafo | Empieza por las instalaciones | Empieza por el precio y el plazo de un piso de 80 m² del Ensanche (52.000–80.000 € en esencial–media, de 10 a 16 semanas). Después, el argumento actual sobre las instalaciones, que se conserva. Incluye un enlace a la zona: «empresa de reformas en Torrejón» | Responde primero a lo que busca quien llega y apunta a la página principal |
| Tabla de precios | «Reforma de acabados… 300–500 €/m²» | **350–800 €/m²** | La calculadora dice 350–800. El error está en `services.ts` y sale en las 8 combinadas de integrales |
| FAQ «¿Cuánto dura?» | 8–12 semanas, hasta 14–16 | **10–14 semanas en esencial y hasta 14–20 en alta** | Corrige el dato a lo que dice la calculadora |
| Paso «Entrega» | «garantía de 2 años en materiales y mano de obra» | «garantía de 2 años sobre la ejecución; los materiales, con la garantía del fabricante» | CLAUDE.md §0: la garantía de 2 años cubre la ejecución, no los materiales. Error en `services.ts` |
| Errata | «pediendo los materiales» | «pidiendo» | — |
| Cuerpo (H3 del Ensanche, secuencia, qué cerrar antes) | — | **Se mantiene** | Es contenido local y correcto |

## 3. `/reforma-pisos/torrejon-de-ardoz/`: reforma sin renovar instalaciones

Búsquedas: «reforma piso» y «reformar piso» (880 al mes en España, unidas a la zona en lo local), «reforma piso antiguo» (50), «lavado de cara piso» (20) y «reforma parcial piso» (10). La página apunta a la necesidad, que es real y distinta de la integral, más que a una keyword con volumen.

| Elemento | Ahora | Propuesta | Por qué |
|---|---|---|---|
| Title | Reforma de Pisos en Torrejón · Precio Cerrado \| Trazzo360 (57) | **Reforma Parcial de Piso en Torrejón de Ardoz \| Trazzo360** (56) | Dice qué tipo de reforma es sin perder «piso» |
| Meta | …parquet de madera maciza de los 80… Desde 14.000€. (148) | Reforma de piso en Torrejón sin renovar agua, gas, calefacción ni luz: suelos, pintura, puertas, baño y cocina. Desde 350 €/m² sin IVA, orientativo. (~148) | Lo que más importa para decidir (qué incluye y cuánto cuesta) va delante. El parquet es un detalle |
| H1 | Reforma de Pisos en Torrejón de Ardoz | **Reforma de piso en Torrejón de Ardoz sin renovar instalaciones** | Ídem |
| Primer párrafo | Parquet de los 80 | Qué es: suelos, pintura, puertas, alicatado de baño y cocina con las tomas existentes. Qué no es: no se renueva cuadro, fontanería, gas ni calefacción. Precio de un piso de 70 m² (24.500–42.000 € en esencial–media) y plazo de 5 a 10 semanas. Cuándo no basta: si las instalaciones tienen más de 30 años, enlace a la integral | La página tiene que explicar la diferencia con la integral en las primeras líneas |
| H3 nuevo | — | **«Cuándo basta con una reforma sin renovar instalaciones en Torrejón»**: criterios con lista (edad, galvanizado, cuadro sin diferencial) | Es la decisión que el cliente tiene que tomar |
| H3 «Plazos y organización» | «tres a cinco semanas», «cuatro semanas», «si se incluye renovación de instalaciones… seis o más» | Plazos de la calculadora (5–8 / 6–10 / 8–12 semanas). Se quita la frase de renovar instalaciones, porque eso ya es una integral | Los plazos no coinciden con la calculadora y la página contradecía su propia definición |
| H3 del parquet | — | **Se mantiene**, como segundo bloque | Contenido local único |
| H3 de la cocina | — | Se mantiene, con una aclaración: la cocina se cambia aprovechando las tomas existentes | Coherencia con la definición |

## 4. Fallos de plantilla que el piloto deja anotados para las 48

No se tocan en el piloto, porque cambiarlos afecta a todas las combinadas:

- El primer H2 repite la keyword: «Reformas Integrales en Torrejón de Ardoz: qué se evalúa…».
- El H2 de cierre es la keyword en forma de pregunta: «¿Reformas Integrales en Torrejón de Ardoz?».
- «Respondemos el mismo día» en la plantilla (DEC-B10).

## 5. Errores de datos que afectan a otras páginas

Precios y plazos que contradicen `calculator.ts`:

| Dato | Dónde | Correcto según la calculadora |
|---|---|---|
| Reforma sin renovar instalaciones «300–500 €/m²» | `services.ts` (tabla de las 8 combinadas de integrales), hub de integrales (2 sitios), FAQ de la home («30.000–50.000 € para 100 m²») | 350–800 €/m² (100 m²: 35.000–80.000 €) |
| Integral «8–12» o «8–14 semanas» | FAQ del hub de integrales, FAQ de la combinada de Torrejón | 10–20 semanas según calidad |
| Reforma parcial «4–6 semanas» | FAQ de 3 zonas (`zones-content.ts`) | 5–12 semanas |
| «Garantía de 2 años en materiales y mano de obra» | `services.ts` (paso de entrega de integrales) | 2 años sobre la ejecución; materiales con la garantía del fabricante |

## 6. Qué falta del titular

1. ¿Se puede seguir viviendo en el piso durante una reforma sin renovar instalaciones? Es la capa de §6.3 («vida durante la obra») y es un hecho del negocio.
2. En la reforma de piso, el baño y la cocina se renuevan **aprovechando las tomas existentes** (como dice la calculadora: «sin cambiar fontanería»). ¿Es así?
3. Aprobación de la propuesta y de la corrección de los errores del apartado 5.

## 7. Aplicación (07-12-2026)

El titular aprobó todo y respondió a la pregunta 1: «Sí, en muchos casos puedes seguir viviendo en el piso, sobre todo si la obra va por zonas y no deja inutilizados a la vez el baño, la cocina y el dormitorio». Esa respuesta está en una FAQ nueva de pisos de Torrejón y en la FAQ del hub de pisos, que decía lo contrario («lo habitual es entre 6 y 10 semanas fuera del piso»).

Diferencias con la propuesta:

- **El bloque de integrales de la zona no enlaza a la combinada.** La lista de servicios de la misma página ya la enlaza, y R3 no permite dos enlaces contextuales a la misma URL. Las cifras del bloque salen de la calculadora.
- **El enlace de la combinada de integrales a la zona va en el cuerpo, no en la entradilla.** La entradilla se pinta como texto plano. El anchor es «reformas en Torrejón de Ardoz». Para eso la plantilla admite ahora `link.href`.
- **Correcciones añadidas en la revisión**, que son del mismo tipo que las del §5:
  - Baño «3.500–4.500 € en gama media» en 4 FAQ de zona. Pasa a 3.500–5.000 € en esencial y 5.000–7.500 € en media.
  - Integral de 80 m² a «30.000–50.000 €» (San Fernando) y a «35.000–50.000 € en media» para 80–90 m² (Guadalajara). Pasa a 52.000–64.000 € en esencial, y a 52.000–72.000 € en esencial y 64.000–90.000 € en media.
  - En la home, «con 20.000 €… baño, cocina, suelos y pintura en 50–60 m²» y «con 40.000 € acabados de alta calidad en 70–90 m²» no cuadraban con la calculadora. Se recalculan.
  - Plazos de pisos de 4–6 semanas en Azuqueca, Alcalá y Camarma. Pasan a 6–10 semanas en media.

Sin corregir, porque necesitan un dato del titular:

- San Fernando, pisos: «reforma de acabados selectiva, tres a cuatro semanas». Es más corta que cualquier calidad de la calculadora, pero es una reforma parcial de algunas estancias, que la calculadora no contempla.
- Meco y Camarma: «integral de unifamiliar de 150–200 m² entre 50.000 y 90.000 €». Con el precio por m² de la integral de piso saldría 97.500 € o más. La calculadora no tiene unifamiliares.
- Coslada y San Fernando, FAQ de zona: «baño y cocina combinados: 3–4 semanas», menos que una cocina sola (4–7). La calculadora no define el plazo combinado.

Pendiente para el despliegue a los otros 7 municipios, porque afecta a la plantilla de las 48 combinadas:

- En la combinada de integrales siguen dos H2 con «Reformas Integrales en Torrejón de Ardoz»: el de «qué se evalúa» y el de cierre.
- La navegación «Ver también» de cada combinada enlaza a la de integrales con el anchor «Reformas integrales en {zona}», que es la búsqueda que ahora pertenece a la zona.

