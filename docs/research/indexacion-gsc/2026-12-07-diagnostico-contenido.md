> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-07
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Diagnóstico de contenido para la fase 3 (07-12-2026)

**Para qué sirve.** Es la base del plan de la fase 3. Todavía no es el plan: no tiene predicciones ni tablas de lectura. Responde a una pregunta: **¿qué tiene que cambiar en el contenido para que las páginas indexadas suban desde las posiciones 46 a 88, y por dónde conviene empezar?**

**Estado.** Completo el 07-12. Parte 1: el contenido, leído de la web (apartado 2). Parte 2: la exportación completa de Search Console que el titular sacó el 07-12 (apartado 5). Lo que cambia en el orden de trabajo por la parte 2 está en el apartado 4.

**Fuentes.**

- Search Console: lo anotado en la [bitácora](./bitacora.md) hasta el 06-12. Solo hay consultas de las páginas de Coslada y San Fernando, más impresiones por URL de 12 páginas (día 21).
- Contenido: la build del 24-11 (`dist/`), analizada con un script. Es lo que está publicado: no hay commits en `src/` desde el 27-10.
- Canon: `CLAUDE.md` §3, §6 y §7, `docs/keyword-map.md`.

---

## 1. Lo que ya dicen los datos de Search Console

- **Posiciones de 46 a 88** en todas las URL medidas. 0 clics desde el 22-11.
- **El hub de zona gana a la combinada en su propia consulta de servicio.** En Coslada, «reformas integrales coslada»: zona hacia la 46, combinada hacia la 78. En San Fernando, la combinada de integrales no aparece en resultados desde el 01-11 y la zona se lleva toda esa demanda.
- **La combinada gana en precio.** «precio reforma coslada»: la combinada de integrales y la de pisos hacia la 15 o 16; la zona, hacia la 71. Es la mejor posición medida del sitio en una consulta con intención comercial.
- **Una combinada recién indexada puede ganar su tema enseguida.** C1 (`/reforma-pisos/coslada/`) sale hacia la 39 en sus consultas de pisos la primera semana, por delante de la zona y de la combinada de integrales.
- **La zona sale mal en su propia keyword genérica.** «reformas coslada», hacia la 87. «empresa de reformas coslada», hacia la 55.
- **`/zonas/meco/` tenía la mejor posición media de las URL medidas el 22-11 (46,5)**, en un municipio sin volumen medible. Poca competencia. La exportación completa matiza esto (apartado 5.4).

**Lectura:** Google no ve las combinadas como malas, porque en precio las pone delante. Pero cuando la búsqueda es «{servicio} {municipio}», prefiere la zona. Ese es el patrón que hay que explicar.

---

## 2. Hallazgos en el contenido

Cada hallazgo lleva el dato, por qué importa, lo que no se sabe y si toca algo congelado por M1.

### H1. Las combinadas no tienen las capas que pide `CLAUDE.md` §6

`CLAUDE.md` §6.8 exige en **cada combinada** tres capas: la vida durante la obra (§6.3), el resultado cotidiano (§6.4) y el puente entre precio cerrado e imprevistos (§6.5). Además, §6.2 pide que aparezca la persona (el responsable de obra) en los momentos de decisión.

**Dato.** Se buscaron en el texto de las 48 combinadas las expresiones típicas de cada capa («polvo», «ruido», «limpieza diaria», «único baño», «cada día», «antes de tocar nada», «te aviso», «decidimos contigo», «responsable de obra», «15 años»…):

- **Resultado cotidiano:** 3 coincidencias en 48 páginas.
- **Puente §6.5 completo:** 0.
- **La persona:** 0.
- **Vida durante la obra:** casi nada fuera de comunidades, donde «vecinos» da falsos positivos.

La lectura completa de `/reformas-integrales/coslada/` lo confirma. Es un texto técnico correcto (instalaciones de los 70, humedad por capilaridad, licencia, escombro), pero no habla de cómo se vive la obra, ni de cómo queda la casa después, ni de quién llama si aparece algo. El precio cerrado está en la cabecera y el imprevisto en una FAQ («lo presupuestamos por separado»), sin el puente que pide §6.5.

**Por qué importa.** Es la diferencia que `PRODUCT.md` y `CLAUDE.md` definen como posicionamiento de la marca, y lo que la competencia no tiene. Para Google es también lo que distingue una página escrita por alguien que hace obras de una ficha técnica repetida por municipio.

**Lo que no se sabe.** Si añadirlo mueve posiciones. Es lo que la fase 3 tiene que medir.

**Congelación.** El cuerpo de cada combinada es una lista de bloques `h3`/`p` en `src/data/content/{servicio}.ts`, que la plantilla pinta tal cual. **Se puede añadir texto en 46 combinadas sin tocar la plantilla.** El bloque canónico «vida durante la obra» de `DESIGN-BLUEPRINT.md` (§5 de `CLAUDE.md`) sí exige la plantilla: ver la decisión D2.

### H2. Locales y comunidades: el H1 no dice qué se hace

**Dato.** Las 8 combinadas de locales tienen de H1 «Local Comercial en {municipio}». En 7 de 8, el `<title>` tampoco lleva «reforma» (la excepción es Alcalá). La keyword asignada en `keyword-map.md` es «reforma locales {ciudad}».

**Ampliado con la parte 2: comunidades tiene el mismo problema.** Su H1 es «Comunidades de Vecinos en {municipio}», sin «reforma» ni «obras», y la keyword asignada es «reformas comunidades {ciudad}». En Guadalajara, para «reformas comunidades guadalajara» sale la zona hacia la 28 y la combinada de comunidades no sale nunca: 0 impresiones desde el 22-11 (apartado 5.6).

**Por qué importa.** La keyword principal tiene que ir en el title y el H1 (`keyword-map.md`, regla maestra). Es además la familia con el texto menos exclusivo (apartado H5) y la de la única combinada que salió del índice.

**Congelación.** El H1 sale de `titleBarrio` en `src/data/services.ts` (línea 268 para locales y 335 para comunidades): un dato, no la plantilla. Ninguna combinada de locales ni de comunidades está congelada. **Se puede corregir ya.** Es el cambio más barato del diagnóstico.

### H3. Un tono que `CLAUDE.md` prohíbe, en las 48 combinadas

**Dato.** El bloque de preguntas frecuentes de las 48 combinadas termina con «Respondemos el mismo día». `CLAUDE.md` §6.2 y §6.6 lo prohíben expresamente («suena a call center»).

Además, `npm run check` avisa de «48 horas» en dos sitios: la home («en un máximo de 48 horas recibes un presupuesto detallado») y una FAQ de la zona de Alcalá («El presupuesto lo recibes en las 48 horas siguientes»). **¿Es un compromiso real confirmado por el responsable?** Si no lo es, es una cifra comercial sin confirmar (`CLAUDE.md` §1).

**Congelación.** La frase está en la plantilla (`src/pages/[servicio]/[barrio].astro:335`), que está congelada. Se cambia después del 27-12. También aparece en `src/pages/reforma-cocinas/alcala-de-henares.astro:256`, que no está congelada.

### H4. El esqueleto se repite y la keyword exacta satura los encabezados

**Dato.** Las 48 combinadas tienen los mismos 5 `<h2>`, con el municipio dentro. En integrales y baños, el municipio aparece en **13 de 13 encabezados** (12 en baños de Alcalá). La frase exacta del H1 («Reformas Integrales en Coslada») aparece 4 veces en el texto en integrales, baños y cocinas, y 7 veces en locales. El último `<h2>` es una pregunta sin contenido: «¿Reformas Integrales en Coslada?».

**Por qué importa.** `CLAUDE.md` §6.9 prohíbe el keyword stuffing. Un patrón de plantilla repetido en 48 páginas es justo lo que Google aprende a reconocer y a rebajar. Podría explicar en parte que prefiera la zona, que es más natural y repite «reforma integral» solo 7 veces.

**Lo que no se sabe.** Es una hipótesis. Hay otras explicaciones (H6).

**Congelación.** Los `<h2>` fijos salen de la plantilla, congelada. Los `<h3>` del cuerpo y de las FAQ están en datos y se pueden reescribir en 46 combinadas.

### H5. Duplicación: no es grave, pero locales es la familia más débil

**Dato.** Texto exclusivo de cada combinada frente a las otras 7 de su servicio, medido por secuencias de 5 palabras en el `<main>`:

| Familia | Exclusivo |
|---|---|
| Reforma de baños | 0,63 a 0,75 |
| Reformas integrales | 0,65 a 0,70 |
| Reforma de cocinas | 0,67 a 0,71 (Alcalá, página propia: 0,83) |
| Comunidades de vecinos | 0,58 a 0,68 |
| Reforma de pisos | 0,60 a 0,68 |
| **Locales comerciales** | **0,50 a 0,65** |

Cada combinada comparte solo un 4 a 6 % con su hub de zona. **No hay duplicado entre combinada y zona.** Lo que se repite es entre hermanas del mismo servicio.

**Lectura.** Encaja con `CLAUDE.md` §3: los bloques de alcance del servicio pueden compartirse. Pero en locales, la mitad del texto es común a las 8. Es la familia que más necesita contenido propio por municipio.

### H6. La zona recibe 7 veces más enlaces internos que la combinada

**Dato.** Páginas del sitio que enlazan a cada URL (build del 24-11):

| URL | Páginas que la enlazan |
|---|---|
| `/zonas/coslada/` | 75 (todas) |
| `/zonas/san-fernando-de-henares/` | 75 |
| `/reformas-integrales/coslada/` | 12 |
| `/reformas-integrales/san-fernando-de-henares/` | 10 |
| `/reforma-pisos/coslada/` | 10 |
| `/locales-comerciales/san-fernando-de-henares/` | 8 |

**Por qué importa.** Los enlaces internos son la forma en que un sitio le dice a Google qué páginas pesan más. Las zonas están en la navegación de todas las páginas; las combinadas, solo en su vecindario. Es una explicación tan plausible como H4 de por qué gana la zona, y probablemente más.

**Lo que no se sabe.** Cuánto pesa frente al contenido. No se separa sin una prueba.

**Congelación y método.** Cambiar la navegación es un cambio de arquitectura: según `CLAUDE.md` §9 se explica en una frase y espera confirmación. Además choca con §7.10 («sin mallas artificiales»). **No es una mejora de contenido. Queda anotado como hipótesis**, para que no se atribuya al contenido lo que podría ser enlazado.

### H7. Las páginas son más cortas que el rango editorial

**Dato.**

| Tipo | Palabras en el `<main>` | Rango de referencia (`CLAUDE.md` §3) |
|---|---|---|
| Combinadas | 1.025 a 1.290 | 1.500 a 1.700 |
| Hubs de zona | 1.044 a 1.606 | 1.700 a 1.900 |
| Hubs de servicio | 2.874 a 4.607 | 2.800 a 3.200 |

**Lectura.** El rango no es una meta y no se rellena para alcanzarlo (§3 y §6.9). Pero es una señal para releer, y aquí la relectura coincide con H1: a las combinadas les faltan unas 300 o 400 palabras **de sustancia concreta**, las tres capas de §6. Si se escriben bien, el rango se alcanza solo.

### H8. Precio: donde Google ya prefiere las combinadas

**Dato.** Las combinadas tienen un bloque de precio con tabla y «desde X €», y es donde mejor posicionan. Las guías de precio existen para baño, cocina y piso. Falta **`/guias/cuanto-cuesta-una-reforma-integral/`**, pendiente de crear según `keyword-map.md` («cuánto cuesta reformar una casa», 590 búsquedas al mes, KD 6).

**Por qué importa.** Es la intención en la que el sitio ya tiene tracción. Reforzarla es apostar por lo que funciona.

**Congelación y método.** Crear una página nueva es un cambio de arquitectura: requiere confirmación. No toca nada congelado.

### H9. El H1 de las zonas sigue sin «empresa»

**Dato.** Los 8 hubs de zona tienen de H1 «Reformas en {municipio}», y en su texto visible «empresa de reformas» aparece una sola vez. La keyword asignada es «empresa de reformas {municipio}», y `ANATOMIAS-CANONICAS.md` la pide dentro del H1.

**Congelación.** El H1 de 7 zonas sale de `src/pages/zonas/[slug].astro`, congelada. Alcalá tiene página propia. Se trata después del 27-12, con DEC. Es la acción que la hipótesis de San Fernando venía aplazando desde el 04-11.

---

## 3. Qué se puede hacer ya y qué después del 27-12

| Hallazgo | Dónde vive | ¿Toca lo congelado? | Cuándo |
|---|---|---|---|
| H2 · «reforma» en H1 y title de locales | `services.ts`, metas de combinadas | No | **Ya** |
| H1 · capas de §6 como texto | `src/data/content/*.ts` | No, salvo integrales de Coslada y San Fernando | **Ya**, en 46 combinadas |
| H1 · bloque canónico «vida durante la obra» | Plantilla de combinadas | Sí | Después del 27-12 |
| H4 · `<h3>` del cuerpo y de las FAQ | Datos | No (46) | **Ya** |
| H4 · `<h2>` fijos y el «¿Servicio en X?» | Plantilla | Sí | Después del 27-12 |
| H3 · «Respondemos el mismo día» | Plantilla y cocinas Alcalá | Sí (plantilla) | Después del 27-12 (Alcalá cocinas, ya) |
| H3 · «48 horas» | Home y FAQ de zona Alcalá | No | En cuanto el titular lo confirme o lo retire |
| H9 · H1 de las zonas | Plantilla de zonas | Sí | Después del 27-12, con DEC |
| H8 · guía de reforma integral | Página nueva | No | Requiere confirmación |
| H6 · enlazado interno | Navegación | No, pero es arquitectura | Requiere confirmación; no es contenido |

**Precaución mientras dure M1:** empezar por municipios que no sean Coslada ni San Fernando. Una mejora en `/reforma-pisos/coslada/` podría mover las consultas de Coslada que la comparación está midiendo.

---

## 4. Propuesta de orden, para discutir en el plan

Revisada con la parte 2. Los datos cambian el sitio por donde empezar: **Guadalajara**, no un grupo de baños repartido por municipios.

1. **Inspeccionar `/reforma-cocinas/coslada/`.** Ha pasado de 187 impresiones a 0 (apartado 5.3). Cuesta un minuto y puede ser el segundo caso de combinada que se cae, después de la de locales de San Fernando. Va antes que cualquier cambio.
2. **H2 (locales y comunidades):** cambio pequeño, con un error claro respecto al canon. Los datos lo apoyan: la combinada de locales de Guadalajara ya sale hacia la **6,7** en «reforma locales comerciales guadalajara», aunque su H1 no diga «reforma»; la de comunidades no sale en ninguna búsqueda.
3. **Guadalajara como municipio de prueba.** Concentra un tercio de las impresiones del sitio, no está congelado y no interviene en M1. La parte 2 (apartado 5.6) dice qué hacer en cada página: **la combinada de pisos es la prioridad**, porque su enfoque (aislamiento bajo tarima) no responde a lo que se busca (presupuesto de reforma de piso, vivienda o casa). Después, integrales, con las tres capas de §6. Como control, las mismas familias en Torrejón y Alcalá, que no se tocan.
4. **Después del 27-12:** plantilla (H3, H4, bloque canónico de H1) y H1 de las zonas (H9), ya con lo aprendido en Guadalajara.
5. **Guías de precio nacionales: al final.** Tienen muchas impresiones, pero en posiciones de 82 a 87 y en buena parte fuera de la zona de servicio (apartado 5.1).
6. **H6 y la guía de reforma integral de H8, por separado.** Son decisiones de arquitectura, no de contenido.

> **Lo que esto enseña: separa las hipótesis antes de cambiar nada.**
>
> La zona gana a la combinada, y hay al menos tres explicaciones posibles: el contenido de la combinada (H1, H4), los enlaces internos (H6) y la intención de la búsqueda (quien busca «reformas integrales coslada» quizá quiere una empresa, no una ficha de servicio). Si reescribes el contenido y a la vez cambias la navegación, cualquier mejora será inexplicable. Una consultora con oficio lista las causas posibles y elige el cambio que solo afecta a una. Así, cuando algo se mueve, sabe por qué.

> **Lo que esto enseña: el canon ya tenía la respuesta.**
>
> El hallazgo más grande (H1) no ha salido de Search Console, sino de comparar la web con las reglas del propio proyecto. `CLAUDE.md` §6 describe exactamente lo que les falta a las combinadas. Antes de buscar fuera qué hace la competencia, mira si estás cumpliendo lo que tú mismo decidiste que te diferenciaba.

---

## 5. Parte 2: lo que dicen los datos completos

**Fuente.** Exportaciones de Rendimiento sacadas por el titular el 07-12, guardadas fuera del repositorio (`~/Desktop/Datos-GSC-trazzo360-curar-contenido/`). Dos rangos, los dos con datos hasta el **05-12**:

- **«Desde 13-09»:** se exportó con «Últimos 3 meses», no con un rango personalizado. Empieza antes de la publicación, así que recoge toda la historia de la web y equivale al rango desde el 13-09. Es la última vez que sirve: desde el 13-12, «últimos 3 meses» empieza a dejar fuera los primeros días.
- **«Desde 22-11»:** del 22-11 al 05-12, 14 días. Es el periodo con las 48 combinadas indexadas, el que se usa para comparar páginas.

**Clics:** 9 en toda la historia, ninguno desde el 22-11. Impresiones del 22-11 al 05-12: entre 355 y 621 al día, sin tendencia.

**Un límite de la exportación:** las pestañas «Páginas» y «Consultas» van por separado. Se sabe qué consultas tiene el sitio y qué impresiones tiene cada página, pero no qué página sale en cada consulta. Para eso hay que filtrar por página (apartado 5.6).

### 5.1 Dónde está la demanda

Consultas del 22-11 al 05-12 (6.561 impresiones), clasificadas por si nombran un municipio y por si preguntan por el precio:

| Tipo de consulta | Impresiones | Posición media |
|---|---|---|
| Local, de servicio («reforma pisos guadalajara») | 3.604 (55 %) | 65,9 |
| Nacional, de precio («cuánto cuesta reformar un baño») | 1.875 (29 %) | 82,3 |
| Local, de precio o presupuesto («presupuesto reforma vivienda guadalajara») | 928 (14 %) | **58,9** |
| Nacional, de servicio | 154 (2 %) | 77,9 |

Lectura:

- **Lo local de precio es donde mejor sale el sitio.** Confirma H8 en todos los municipios, no solo en Coslada.
- **Lo nacional de precio es casi un tercio de las impresiones y vale poco.** Son las guías y la calculadora, en posiciones de 76 a 87, compitiendo con medios nacionales. Parte de esas búsquedas son de otros sitios («presupuesto reforma piso estella», que es Navarra; «pressupost reforma lavabo», en catalán). Quien las hace no puede contratar una obra en el Corredor.

**Por municipio** (impresiones del 22-11 al 05-12): Guadalajara 2.275, sin municipio 2.029, Coslada 561, Torrejón 523, Alcalá 453, San Fernando 336, Azuqueca 121, Corredor del Henares 111, Meco 87, Camarma 65.

> **Lo que esto enseña: una impresión no vale lo mismo que otra.**
>
> 1.875 impresiones nacionales en la posición 82 parecen un activo. Pero aunque esas páginas subieran a la primera página, quien busca «cuánto cuesta reformar un baño» desde Sevilla no es un cliente. En SEO local, la métrica que importa es la visibilidad en las búsquedas que hace la gente que puede contratarte. Por eso Guadalajara, con 2.275 impresiones locales, vale mucho más que las guías con una cifra parecida.

### 5.2 Guadalajara: un tercio de la demanda, y la misma pauta que Coslada

**Dato.** Guadalajara suma **2.275 de las 6.561 impresiones** del 22-11 al 05-12 (35 %). Es el municipio con más volumen según `keyword-map.md` (460 búsquedas al mes), y los datos lo confirman.

Las páginas de Guadalajara, del 22-11 al 05-12:

| URL | Impresiones | Posición |
|---|---|---|
| `/zonas/guadalajara/` | 1.110 | 72,0 |
| `/reformas-integrales/guadalajara/` | 983 | 69,9 |
| `/reforma-banos/guadalajara/` | 187 | 69,0 |
| `/locales-comerciales/guadalajara/` | 147 | 61,8 |
| `/reforma-cocinas/guadalajara/` | 67 | 69,1 |
| `/reforma-pisos/guadalajara/` | **6** | 77,7 |
| `/comunidades-vecinos/guadalajara/` | 0 | |

**Lo llamativo es la combinada de pisos.** Las consultas de Guadalajara sobre pisos, casas y viviendas suman unas 450 impresiones de servicio y unas 330 de precio o presupuesto en esos 14 días («presupuesto reforma piso guadalajara», «reforma integral vivienda guadalajara», «presupuesto reforma casa guadalajara»…). La combinada de pisos se queda con 6. En toda su historia suma 146, así que 140 son de antes del 22-11. Esas consultas se las llevan, casi con seguridad, la zona y la combinada de integrales, que son las dos páginas con más impresiones. Es la pauta de Coslada («la página general se lleva lo específico») en el municipio con más demanda.

**Las mejores posiciones de Guadalajara son consultas de presupuesto y de servicio concreto:** «reforma patio guadalajara» (35), «reforma locales comerciales guadalajara» (39), «presupuesto de reforma de vivienda guadalajara» (41), «reforma integral chalet precio guadalajara» (42), «reformas comunidades guadalajara» (43). Las genéricas, que son el papel de la zona, salen muy atrás: «reformas guadalajara» (88), «empresa de reformas en guadalajara» (85).

**Una consulta sin página:** «reforma patio guadalajara» tiene 134 impresiones en su historia y sale hacia la 35. Ninguna página trata los patios. Se anota como posible contenido, no como acción.

**Por qué empezar aquí.** Más demanda que ningún otro municipio, ninguna página congelada y ninguna relación con M1 ni con la comparación de Coslada. Y Torrejón y Alcalá sirven de control natural: tienen las mismas familias con demanda parecida entre sí.

### 5.3 Una combinada que desaparece: cocinas de Coslada

**Dato.** `/reforma-cocinas/coslada/` (A8 de la fase 1, indexada el 03-11) tenía 187 impresiones hacia la posición 63 en la lectura del día 21. **Del 22-11 al 05-12 no tiene ninguna.** Sus consultas («reformas de cocinas coslada», «reforma cocina coslada») también están a cero desde el 22-11.

Es lo mismo que le pasó a la combinada de integrales de San Fernando desde el 01-11, y se parece a la de locales de San Fernando, que salió del índice. Con menos volumen, también se quedan a cero `/reforma-banos/san-fernando-de-henares/` (15 impresiones antes) y `/locales-comerciales/coslada/` (14).

**Inspección del 07-12 (titular): sigue indexada.** No ha salido del índice: Google la tiene y ha dejado de enseñarla. Es el mismo caso que la combinada de integrales de San Fernando desde el 01-11, no el de la de locales. Refuerza la idea de que el problema de fondo es de contenido o de enlazado, no de rastreo. No se toca durante M1: es de Coslada. Se estudia en la fase 3, junto a la combinada de pisos de Guadalajara, que muestra el mismo síntoma.

### 5.4 Cerca de la primera página

- **Cocinas de San Fernando** (P1, tanda 1): «precio reforma cocina san fernando de henares» hacia la **9,5** y «presupuesto reforma cocina san fernando de henares» hacia la **15,9**. Son 11 a 13 impresiones, pero es lo más cerca de un clic que ha estado una combinada. Vuelve a ser una consulta de precio local.
- **La home:** posición 17 desde el 22-11, por las consultas de «Corredor del Henares» (posición media 23).
- **Combinadas de municipios pequeños en la 31 a 48:** locales de Azuqueca (31), cocinas de Torrejón (43), pisos de Coslada (43), integrales de Camarma (47), pisos de Meco (48). Poca demanda y poca competencia.

### 5.5 M1: un dato que se ha visto antes de tiempo

**Dato.** `/reformas-integrales/san-fernando-de-henares/` aparece con **8 impresiones hacia la posición 53,5** del 22-11 al 05-12. La línea base de la bitácora decía que no tenía ninguna del 21-11 al 29-11. Por tanto, esas 8 son del **30-11 al 05-12**. El rastreo de M1 fue el 03-12. Con esta exportación no se puede saber si llegaron antes o después del rastreo: hace falta el gráfico diario filtrado por esa página.

**Esto no es la lectura de M1**, que sigue siendo el 13-12 y el 27-12. Pero tiene una consecuencia de método. Los umbrales de M1 (qué cuenta como «vuelve a tener impresiones») estaban pendientes de fijar **antes de ver los datos**, y ahora ya se ha visto un dato. Conviene fijarlos hoy igualmente y dejar anotado que se fijaron después de ver estas 8. En la retrospectiva contará como una lectura menos ciega de lo previsto.

> **Lo que esto enseña: los datos se cuelan.**
>
> Ningún método protege del todo contra ver un resultado antes de tiempo: basta con abrir un informe por otro motivo. Lo que sí se puede hacer es dejarlo escrito. «Fijé el umbral después de ver 8 impresiones» es una frase honesta que permite a cualquiera, tú incluido dentro de seis meses, ponderar la conclusión. Lo que invalida una prueba no es haber visto el dato, es ocultarlo.

**El control.** `/reformas-integrales/coslada/` tiene 162 impresiones hacia la 71,4 del 22-11 al 05-12, frente a 1.057 hacia la 65,8 en toda su historia.

### 5.6 Guadalajara: qué página sale en cada búsqueda

**Fuente.** Exportaciones de la pestaña «Consultas» filtradas por página, sacadas por el titular el 07-12, desde el 22-11. Una por URL: zona, integrales, pisos y locales de Guadalajara. No traen el fichero de filtros, así que el rango y la URL se toman del nombre de cada carpeta. Los totales cuadran con la pestaña «Páginas» del 22-11 al 05-12 (1.105 frente a 1.110 en la zona, 972 frente a 983 en integrales, 6 en pisos, 143 frente a 147 en locales; la diferencia son las consultas que Search Console oculta).

**La zona y la combinada de integrales son gemelas.** Comparten **84 de las 94 consultas** de las cuatro páginas, con impresiones casi iguales. Google las alterna para casi todo lo que se busca en Guadalajara. Es canibalización de manual.

Qué página sale, por tipo de búsqueda (impresiones, posición media):

| Búsqueda | Zona | Integrales | Pisos | Locales |
|---|---|---|---|---|
| Reforma integral | 212, 72 | **211, 55** | 4, 81 | |
| Piso, vivienda, casa, chalet, patio | 441, 68 | 389, 67 | **2, 71** | 18, 84 |
| Locales y oficinas | 104, 74 | 83, 89 | | **105, 55** |
| Comunidades y edificios | **109, 70** | 106, 70 | | |
| Genéricas («reformas guadalajara») | 239, 79 | 183, 85 | | 20, 83 |

Lectura:

- **Donde hay una combinada que encaja, gana.** Integrales gana en reforma integral, con su mejor posición en presupuesto: «presupuesto de reforma integral de vivienda guadalajara» hacia la **18**, «reforma integral chalet precio guadalajara» hacia la 31. Locales gana en locales: «reforma locales comerciales guadalajara» hacia la **6,7**, en primera página.
- **La combinada de pisos no compite.** Las búsquedas de piso, vivienda y casa suman unas 830 impresiones en 14 días, repartidas entre la zona y la combinada de integrales. La de pisos tiene 6. **Su contenido trata de otra cosa:** todo el texto gira en torno a un tema técnico, el aislamiento bajo la tarima en clima continental (introducción, meta, primer H3 y dos de las FAQ). Es un dato útil, pero no es lo que busca la gente: «presupuesto reforma piso guadalajara», «reforma de viviendas en guadalajara», «presupuesto reforma casa guadalajara». Google no la ve como respuesta.
- **Comunidades no aparece nunca.** En «reformas comunidades guadalajara» sale la zona hacia la 28. La combinada de comunidades no tiene ni una impresión (ver H2).
- **La zona no cumple su papel.** En las genéricas, que son las suyas («reformas guadalajara», «empresa de reformas en guadalajara»), sale hacia la 79 a 91. Se lleva lo específico y pierde lo general. Su H1 sin «empresa» (H9) encaja con esto, pero la plantilla de zonas está congelada hasta el 27-12.
- **La zona gana donde nadie más compite:** «reforma patio guadalajara» hacia la 25 y «reformas comunidades guadalajara» hacia la 28.

**Qué se haría en cada página de Guadalajara, para el plan de la fase 3:**

| Página | Qué cambiar | ¿Ya? |
|---|---|---|
| Pisos | Reenfocarla hacia lo que se busca: presupuesto y alcance de reformar un piso, una vivienda o una casa en Guadalajara, con las tres capas de §6. El aislamiento pasa a ser un apartado, no el eje | Sí (datos) |
| Comunidades | H1 y title con «reforma» u «obras» (H2) | Sí (dato en `services.ts`, afecta a las 8) |
| Locales | H1 con «reforma» (H2). Ya gana su consulta: no reescribir el texto | Sí |
| Integrales | Las tres capas de §6. Mantener el foco en presupuesto, que es donde mejor sale | Sí (datos) |
| Zona | H1 con «empresa» (H9) | Después del 27-12 (plantilla) |

**Lo que no se sabe:** si al reenfocar la combinada de pisos, Google le pasará las búsquedas de vivienda que ahora reparte entre la zona y la de integrales, o si la de integrales las retendrá. Es la pregunta que debería medir la prueba de la fase 3.

> **Lo que esto enseña: la intención de búsqueda manda sobre el tema.**
>
> La combinada de pisos de Guadalajara no está mal escrita. Explica algo cierto y útil sobre el clima de Guadalajara. Pero quien busca «presupuesto reforma piso guadalajara» quiere saber cuánto cuesta, qué incluye y quién se lo hace, no leer sobre aislamiento. Google empareja la búsqueda con la página que responde a esa pregunta, aunque se titule de otra forma. El contenido «diferenciado» solo funciona si sigue respondiendo a lo que la gente pregunta. Lo local y técnico es el complemento, no el eje.

**M1 (pendiente para el 13-12):** con el mismo filtro de página, la pestaña «Gráfico» de `/reformas-integrales/san-fernando-de-henares/`, rango del 29-11 al último día. Dirá si las 8 impresiones de 5.5 son anteriores o posteriores al rastreo del 03-12.

### 5.7 Nota: «Fragmentos de productos»

En «Aparición en búsquedas», 2.390 impresiones salen como **fragmentos de productos**. Lo provoca el `Service` con `Offer` (el «desde X €») del JSON-LD de las 48 combinadas y de dos hubs de servicio: Google lee ese precio como una oferta. No es un error. Puede que ayude a la visibilidad en consultas de precio, pero no está comprobado. Se anota para no cambiarlo sin querer.

---

## 6. Decisiones del titular

| # | Decisión | Recomendación |
|---|---|---|
| D1 | ¿Se mantiene M1 hasta el 27-12, con las 4 páginas y las 2 plantillas congeladas? | Sí. Lo demás se puede mover ya, y M1 cuesta solo esas 4 páginas |
| D2 | Capas de §6: ¿como texto ya (`h3`/`p` en datos) o esperar al bloque canónico de la plantilla? | Escribir ya el copy, que es lo lento, y en el grupo de prueba publicarlo como texto. Pasarlo al bloque canónico después del 27-12 |
| D3 | «48 horas» para el presupuesto: ¿compromiso real? | Confirmar o retirar. Es una cifra comercial |
| D4 | Guía de reforma integral (H8) | Valorarla en el plan de la fase 3, como página nueva aparte |
| D5 | Enlazado interno (H6) | Dejarla como hipótesis hasta medir el efecto del contenido |
| D6 | ¿Guadalajara como municipio de prueba, con Torrejón y Alcalá de control? | Sí. Es donde está la demanda y no interfiere con M1 |
| D7 | ¿Las guías de precio nacionales pasan al final de la cola? | Sí. Muchas impresiones, poca posibilidad y casi ningún cliente posible |
| D8 | Umbrales de M1, ya con las 8 impresiones vistas (5.5) | Fijarlos hoy y anotar en la bitácora que se fijaron después de ver ese dato |
