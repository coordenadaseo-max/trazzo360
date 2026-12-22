> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5) con DataForSEO, a petición del titular · Fecha: 2026-12-13
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Variantes y términos semánticos para tres combinadas (13-12-2026)

**Para qué sirve.** Antes de reescribir tres combinadas, saber qué otras formas tiene la gente de
pedir lo mismo, qué preguntas le salen en Google y qué búsquedas parecidas son en realidad de
otra URL.

**Páginas:** `/reforma-cocinas/san-fernando-de-henares/`, `/reforma-banos/torrejon-de-ardoz/`,
`/reforma-cocinas/torrejon-de-ardoz/`.

**Fuentes.**

1. Seis páginas de resultados de Google en directo, simulando a alguien que busca desde el
   municipio (la consulta principal y la de precio de cada URL). De ahí salen «Otras
   preguntas de los usuarios» (PAA) y las búsquedas relacionadas.
2. DataForSEO Labs, ámbito España: búsquedas relacionadas con «reforma cocina» y «reforma
   baño», y sugerencias para «bañera por ducha», «frentes cocina» y «cocina abierta al salón».
3. Volumen de Google Ads (ámbito España) de 30 variantes con el nombre del municipio.

**Coste.** Estimado en torno a 0,30 €, porque las respuestas no traen el importe. La cifra
exacta está en el panel de DataForSEO. Las tres llamadas de Google Ads son la mayor parte: la
herramienta solo devuelve diez búsquedas por llamada y hubo que partir la lista en tres.

---

## 1. Lo que dice el volumen local: casi nada medible

Google Ads devuelve volumen **vacío** (menos de 10 al mes) para 27 de las 30 variantes locales.
Solo tres tienen cifra:

| Búsqueda | Volumen/mes |
|---|---|
| cocinas torrejon de ardoz | 90 |
| muebles de cocina torrejon de ardoz | 20 |
| cocinas san fernando de henares | 20 |
| reformas de cocinas en torrejon de ardoz | 10 |
| cocinas a medida torrejon de ardoz | 10 |
| cambiar bañera por ducha torrejon de ardoz | 10 |

**Lectura.** En municipios de este tamaño, Google Ads no sirve para elegir entre «reforma
baño torrejón» y «reformas de baños en torrejón». La señal útil es Search Console: la URL de
baños de Torrejón ya recibe 194 impresiones de las variantes de «reformas baños torrejón de
ardoz», una demanda que Ads no muestra. **Por eso los clusters de las tres URL se construyen
con GSC, y DataForSEO solo aporta el vocabulario y las preguntas.**

«cocinas torrejon de ardoz» (90) mezcla dos intenciones: comprar muebles en una tienda o
reformar la cocina. En la página de resultados dominan tiendas y fabricantes de muebles
a medida. No se persigue como keyword, pero sí justifica nombrar los muebles a medida
dentro del alcance de la reforma.

## 2. Preguntas que Google muestra (PAA)

Las preguntas se repiten en las seis búsquedas. Agrupadas:

**Cocina (San Fernando y Torrejón)**
- ¿Cuánto cuesta reformar una cocina completa? ¿Y en 2026?
- ¿Cuánto cuesta reformar una cocina de 5 m², de 7 m², de 20 m²?
- ¿Cuánto tardan en reformar una cocina?
- ¿Cómo renovar una cocina vieja con poco dinero? ¿Cómo renovar los muebles sin cambiarlos?
- ¿Cuál es el presupuesto para reformar una cocina en Leroy Merlin? (aparece en las seis)

**Baño (Torrejón)**
- ¿Cuánto suele valer una reforma de un baño? ¿Cuánto se cobra por cambiar un baño completo?
- ¿Cuánto cobra un albañil o un fontanero por reformar un baño?
- ¿Se puede desgravar en Hacienda cambiar una bañera por un plato de ducha?
- ¿Cómo modernizar un baño antiguo sin obras? ¿Qué poner en vez de azulejos?
- ¿Qué es lo más caro en una reforma?

**Uso propuesto.** Solo las preguntas que la página puede contestar con datos de
`calculator.ts` y `services.ts`: precio por tamaño de cocina, plazo, y «sin obra frente a
reforma completa» como opción A/B. La de Hacienda **no se usa**: es una cuestión fiscal y no
hay dato confirmado del proyecto. La de Leroy Merlin tampoco: se compararía con una marca.

## 3. Vocabulario con volumen (ámbito España)

| Término | Volumen/mes | Dónde encaja |
|---|---|---|
| reforma cocina sin obra / cocinas reformadas sin obra | 720 / 720 | Cocinas: opción A de la decisión («frentes y encimera» frente a «reforma completa») |
| renovar cocina sin quitar azulejos | 110 | Cocinas: misma opción A |
| reforma cocina pequeña · precio | 260 · 70 | Cocinas: tramo «hasta 8 m²» del precio local |
| cuanto cuesta reformar una cocina de 10 m² / 12 m² | 140 / 320 | Cocinas: tramo 8–12 m² |
| frentes de cocina / encimeras y frentes de cocina | 720 / 140 | Cocinas: opción A |
| cocina abierta al salón · con península · con barra | 2.900 · 590 · 260 | Cocinas Torrejón: el tabique (ya es su ángulo) |
| reforma baño sin obras | 720 | Baños: se aclara qué se puede y qué no |
| precio reforma baño 4 m² / 5 m² / 6 m² | 320 / 90 / 210 | Baños: tramos del precio local |
| reforma baño pequeño precio | 140 | Baños: tramo «hasta 4 m²» |
| precio reforma baño solo mano de obra | 110 | Baños: qué incluye el precio |
| cambiar bañera por plato de ducha · precio | 4.400 · 720 | **Del hub de baños.** En la combinada se menciona y se enlaza |

## 4. Lo que aparece y es de otra URL

| Búsqueda | URL que manda |
|---|---|
| cambio / cambiar bañera por (plato de) ducha | `/servicios/reforma-banos/` (keyword-map) |
| cuánto cuesta reformar una cocina / un baño (sin municipio) | guías `/guias/cuanto-cuesta-reformar-una-cocina/` y `/guias/cuanto-cuesta-reformar-un-bano/` |
| reformas / reformas integrales en Torrejón o San Fernando | hub de zona (DEC-C12) |
| reforma cocina y baño precio | sin URL propia; no se persigue |
| ikea, leroy merlin, planificadores 3D | intención de tienda o de herramienta; fuera de alcance |

## 5. Competencia en la página de resultados

- Las tres búsquedas locales con «reforma» abren con el pack de mapas (tres fichas con 15–215
  reseñas) y un bloque «Sitios web relacionados». Sin ficha de Google, el pack queda fuera de
  alcance: eso depende de la decisión pendiente sobre el GBP.
- Los resultados orgánicos son directorios (habitissimo, presupuestos.com, prontopro,
  Páginas Amarillas) y webs de empresa con la ciudad en el título. Varias responden a otro
  municipio: San Martín de la Vega, Villamanta, San Fernando de Cádiz o Torrejón de la Calzada.
  **Para Google, la relevancia local específica de estas dos ciudades es escasa.**
- En las búsquedas de precio domina contenido de Madrid capital con cifras por tamaño. Ninguna
  página da precio por tamaño para Torrejón o San Fernando: es el hueco que cubre `precioLocal`.
- Un competidor de San Fernando muestra en su ficha «Reforma de cocina 5.600 €» y «Reforma de
  baño 3.200 €». Los «desde 5.000 €» de cocina y «desde 2.800 €» de baño de `services.ts` quedan
  en la misma franja.

---

## 6. Cluster de Search Console por URL (añadido el 22-12-2026)

El 13-12 el plan solo miró las búsquedas cercanas a la primera página. Aquí va el cluster
completo: todas las búsquedas de cada URL entre el 13-09 y el 21-12, más las de la misma
intención que caen en otras URL. Impresiones acumuladas y posición media. CSV en
`~/Desktop/Datos-GSC-trazzo360-curar-contenido/api/2026-12-22-pagina-consulta.csv`.

**Método de cobertura.** Se busca cada término en el contenido principal (`<main>` sin la
navegación secundaria), no en toda la página: el menú y el pie dan falsos positivos.

### Cocinas · San Fernando de Henares

| Se trabajan aquí | Imp. | Pos. | En el texto |
|---|---|---|---|
| presupuesto reforma cocina san fernando de henares | 13 | 15,8 | sí (precio local) |
| precio reforma cocina san fernando de henares | 11 | 9,5 | sí |
| reforma(s) de cocina(s) san fernando de henares | 25 | 41 | sí |
| empresa reforma cocinas san fernando de henares | 12 | 47,2 | **no: «empresa» no aparece** |
| empresa de reformas de cocinas a medida en san fernando (cae en la zona) | 9 | 72,4 | «a medida» una vez |

| Son de otra URL (no se trabajan aquí) | Imp. | URL dueña |
|---|---|---|
| reformas san fernando de henares · presupuesto reformas · reformistas | 42 | zona (DEC-C12) |
| reforma integral (de piso) / presupuesto reforma integral san fernando | 28 | zona |
| reformar piso san fernando de henares | 7 | `/reforma-pisos/san-fernando-de-henares/` |
| precio / presupuesto reforma baño san fernando de henares | 15 | `/reforma-banos/san-fernando-de-henares/` |

Más de la mitad de las impresiones de esta URL son de búsquedas ajenas. Google la ha tratado
como página genérica de reformas en San Fernando, y eso ayuda a explicar por qué dejó de salir
el 07-12, cuando la zona y la de integrales se reforzaron.

### Baños · Torrejón de Ardoz

| Se trabajan aquí | Imp. | Pos. | En el texto |
|---|---|---|---|
| reformas baños torrejon de ardoz (con y sin tilde, «torrejon» solo) | 234 | 69–74 | «reforma de baño» 9 veces; la forma plural «reformas de baños», ninguna |
| reforma baño torrejon / torrejón de ardoz | 115 | 72–78 | sí |
| reforma(s) de baños en torrejón de ardoz | 85 | 62–84 | en singular |
| precio reforma baño torrejón de ardoz | 26 | 8,0 | sí |
| presupuesto reforma baño torrejón de ardoz | 22 | 54,7 | sí |
| empresa reforma baños torrejón de ardoz | 18 | 91,9 | **no** |
| instalación de platos de ducha en torrejón | 24 | 96,0 | «plato de ducha» 3 veces, ninguna como instalación |
| reformas de baño para chalets en torrejón de ardoz | 6 | 49,0 | **no: la página solo habla de bloques** |
| servicio de reformas parciales de baños en torrejón | 1 | 97 | no |

La zona también recibe «reformas baños torrejón de ardoz» (48 impresiones en total): es
reparto, no canibalización grave, porque la zona enlaza a la combinada.

### Cocinas · Torrejón de Ardoz

| Se trabajan aquí | Imp. | Pos. | En el texto |
|---|---|---|---|
| reformas cocinas torrejon de ardoz | 55 | 49,9 | «reformas de cocina» una vez |
| reforma cocina torrejón (de ardoz) | 39 | 42–52 | sí |
| precio / presupuesto reforma cocina torrejón de ardoz | 26 | 7–11 | sí |
| reformas de cocinas torrejón | 18 | 60 | sí |
| empresa reforma cocinas torrejón de ardoz | 10 | 58,9 | una vez |

Sin búsquedas ajenas relevantes: es la URL con el cluster más limpio de las tres.

### Lectura

- **El vocabulario principal ya está.** Las búsquedas de precio y presupuesto, que son las que
  están en primera página, se trabajaron el 13-12. Las genéricas siguen en la posición 40–90
  con las palabras ya en el texto: ahí pesa la autoridad (ficha de Google, enlaces externos,
  dominio nuevo) más que el copy.
- **Huecos reales:** «empresa» en cocinas San Fernando y baños Torrejón; la forma plural
  «reformas de baños» en baños Torrejón; «instalar un plato de ducha» en la opción A; y el caso
  de los chalets en Torrejón, que necesita un dato del titular antes de escribir nada.
- **No se persigue cada variante literal.** Google trata igual singular y plural, con o sin
  tilde, «torrejón» y «torrejón de ardoz». Repetir cada forma sería relleno (CLAUDE.md §6.9).
