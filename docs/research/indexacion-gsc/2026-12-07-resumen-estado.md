> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-07
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Resumen de estado de la fase 2 (07-12-2026)

**Resumen intermedio.** La fase 2 no ha terminado: las tandas se leen el 13-12 y el 20-12, y M1 el 27-12 (la fecha se alargó el 03-12, ver bitácora). El titular lo pidió hoy para consolidar lo aprendido antes de empezar el diagnóstico de la fase 3. **No sustituye a la retrospectiva de cierre**, que irá en otro resumen con fecha del cierre, con las predicciones ya marcadas.

Igual que el [resumen del 22-11](./2026-11-22-resumen-estado.md), cada apartado tiene dos capas: **qué ha pasado** y, en los bloques «Lo que esto enseña», el criterio de oficio que hay detrás. Las cifras completas están en la [bitácora](./bitacora.md). El plan con lo que se esperaba antes de empezar es el [plan de la fase 2](./2026-11-22-plan-fase-2.md).

---

## 1. Qué se propuso la fase 2

1. **Conseguir** que las 27 combinadas pendientes entraran en el índice, para llegar a 48 de 48.
2. **Averiguar (M1)** si volver a rastrear una combinada que Google no visitaba desde el 14-09 le devolvía las búsquedas que se estaba llevando su hub de zona.
3. **Vigilar** si en Coslada la zona seguía adelantando a la combinada de reformas integrales en su propia consulta.

Solo el primero era de indexación. Los otros dos ya eran preguntas de **posicionamiento**: qué página elige Google para cada búsqueda.

---

## 2. El objetivo de indexación: conseguido

| Tanda | Fechas | Resultado el día 3 | A 06-12 |
|---|---|---|---|
| 1 (10 URL) | 22-11 | 10 de 10 indexadas | 10 de 10 |
| 2 (9 solicitadas + P6) | 23-11 | 10 de 10 | 10 de 10 |
| 3 (6 solicitadas + P18) | 24 y 25-11 | 7 de 7 | 7 de 7 |

**Recuento a 06-12: 48 de 48 combinadas indexadas**, confirmadas por inspección.

Detalles que merece la pena recordar:

- **Google rastrea entre 1 y 9 minutos después de la solicitud**, casi siempre en 2 o 3.
- **Dos combinadas entraron sin solicitud** (P6 y P18), poco después de que se solicitara otra que las enlaza. Es la hipótesis «Arrastre». Está abierta, con algo de apoyo y nada concluyente.
- **Google descarga por lotes.** Varias URL comparten último rastreo al segundo, y una segunda inspección dio las mismas horas: no era un error al copiar.
- **La tanda 1 tuvo un segundo rastreo espontáneo** unos 3 días después de la solicitud (8 de 10). Después, **diez días sin ninguna visita** a las 27. Sin solicitud, Google sigue pasando poco.
- **El cupo de solicitudes ronda las 10 a 12 y parece contar las últimas 24 horas**, no el día natural. Es una hipótesis práctica, no comprobada.

> **Lo que esto enseña: una herramienta probada se usa, no se vuelve a probar.**
>
> En la fase 1 la solicitud de indexación se trató como algo dudoso: grupo de control, calendario idéntico, una sola solicitud por URL. En la fase 2 se usó como lo que ya era, un procedimiento que funciona: tandas, control rápido el día 3 y revisión semanal. Medir tiene un coste. Se mide con detalle lo que todavía no sabes y con lo justo lo que ya está respondido.

### Indexado no es para siempre

El 30-11, `/locales-comerciales/san-fernando-de-henares/` apareció en «Rastreada: actualmente sin indexar». Llevaba indexada desde el 14-09 y **Google la sacó sin volver a visitarla**: su única visita seguía siendo del 14-09. Se solicitó el 03-12 y volvió al índice ese mismo día. Ya son 5 de 5 las rastreadas sin indexar que vuelven tras solicitarlas.

No se sabe por qué salió. Hay dos datos que pueden importar: es de la familia de contenido menos exclusiva (locales) y llevaba casi tres meses sin señales. Se estudia en la fase 3 si vuelve a pasar.

> **Lo que esto enseña: el índice se revisa, también lo que ya estaba dentro.**
>
> Google reevalúa periódicamente lo que guarda. Una página que no recibe visitas, impresiones ni enlaces nuevos puede perder su sitio sin que la hayas tocado. Por eso «está indexada» es un estado con fecha, no un logro permanente. En un sitio en producción se vigila el informe de páginas aunque no se esté cambiando nada.

---

## 3. M1 y Coslada: lo que se sabe hoy

**M1.** La primera solicitud (25-11) no produjo rastreo. La segunda (03-12) sí: rastreo a las 12:46:45, la primera visita desde el 14-09. La miniprueba empieza de verdad el 03-12, y por eso la lectura final se movió al 27-12. Línea base: la combinada no tiene ninguna impresión desde el 01-11.

**La premisa de M1 era solo medio cierta.** La prueba partía de que las dos combinadas que perdían frente a su zona (San Fernando y Coslada) llevaban sin visita desde el 14-09. Para Coslada no era así: Google la había rastreado el 25-10, y el dato del 14-09 era de la exportación del 23-10. En Coslada, por tanto, un rastreo antiguo no explica que la zona la adelante. M1 sigue sirviendo, con una descripción más modesta.

**Coslada.** La zona sigue por delante en «reformas integrales coslada»: hacia la posición 46, frente a la 78 de la combinada, y la distancia crece. **La combinada solo gana en consultas de precio** («precio reforma coslada», hacia la 16).

**C1, la combinada de pisos de Coslada, es la buena noticia.** En su primera semana indexada salió hacia la posición 39 en sus consultas de pisos, por delante de la zona (~67) y de la combinada de integrales (~85). Cuando una página específica existe y Google la ha leído, compite por lo suyo.

> **Lo que esto enseña: un dato tiene fecha, aunque no la lleve escrita.**
>
> «Último rastreo, 14-09» era cierto el 23-10. El 22-11 se usó como si siguiera siéndolo, y sobre él se diseñó una prueba. Pasó lo mismo con el «48 de 48» del 27-11, que daba por indexada la combinada de locales de San Fernando sin haberla inspeccionado. Y ha vuelto a pasar hoy, fuera de Search Console: `CLAUDE.md` decía que el teléfono y el formulario seguían sin configurar, cuando están en producción desde septiembre. Se corrigió hoy. Tres casos en una fase, con la misma causa. Antes de apoyar una decisión en un dato, mira de qué día es. Si comprobarlo cuesta un minuto, compruébalo.

---

## 4. Las predicciones, a 07-12

| # | Predicción | Confianza | Estado |
|---|---|---|---|
| 1 | Al menos 9 de 10 de la tanda 1 indexadas el día 3 | 85 % | Acertada (10 de 10) |
| 2 | Al menos 15 de 17 de las tandas 2 y 3 indexadas el día 3 | 75 % | Acertada (17 de 17) |
| 3 | Ninguna de las 27 pasa a «Rastreada sin indexar» antes del 13-12 | 80 % | En pie a 06-12 |
| 4 | Guadalajara y Alcalá de la tanda 1 suman más impresiones en su primera semana que Camarma | 85 % | Se lee el 13-12 (comparación fijada el 06-12) |
| 5 | M1 recupera impresiones de reforma integral antes del 20-12 | 30 % | Pendiente. Ver «Decisiones pendientes» |
| 6 | El 29-11 la zona de Coslada sigue por delante | 55 % | Acertada |
| 7 | Los clics del 22-11 al 13-12 no pasan de 15 | 70 % | Va camino: 0 clics a 06-12 |

> **Lo que esto enseña: con tres aciertos no se calibra nada.**
>
> Tres de tres acertadas parece un buen resultado, pero las tres tenían a favor un precedente directo (el grupo A) o eran casi una moneda al aire (la 6). La calibración se ve con muchas predicciones: si de todas las que pusiste al 80 % aciertas más o menos 8 de cada 10, estás bien calibrado. Por eso conviene seguir apuntándolas fase tras fase. La serie larga es la que enseña.
>
> **Tus predicciones.** El plan te invitaba a escribir las tuyas al lado. Solo consta la de la tanda 1 (10 de 10, acertada). Para la 3, la 4 y la 5 todavía no has visto los datos: aún estás a tiempo.

---

## 5. Lo que se perdió por el camino, y por qué

| Qué | Cuándo | Consecuencia |
|---|---|---|
| Estado de cada URL antes de solicitar (tanda 2) | 23-11 | No se puede separar el efecto de la solicitud de lo que habría pasado igual |
| Hora del aviso de solicitud de M1 | 25-11 y 03-12 | No se sabe por qué falló la primera solicitud |
| Inspección de URL del 29-11 | 29-11 | Perdida; pesa poco porque el informe de páginas lo cubre |
| Hora de P17 (parecía errata) | 25-11 | Resuelta después por el rastreo |

> **Lo que esto enseña: anota la prueba de que la acción ocurrió, no la intención.**
>
> «Solicitado a las 12:43» y «salió el aviso de solicitud a las 12:43» parecen la misma nota. Solo la segunda prueba que se hizo. Cuando una herramienta tiene un botón de prueba junto al de acción («Probar URL publicada» y «Solicitar indexación»), apunta el texto que solo aparece tras la acción. Es la diferencia entre un registro y un recuerdo.

---

## 6. Decisiones pendientes antes del 13-12

Se escriben aquí porque hay que tomarlas **antes de ver los datos**. Tomarlas después sería ajustar la lectura al resultado. Las decide el titular, y van a la bitácora con su fecha.

1. **Predicción 5.** Su texto dice «antes del 20-12», pero la lectura final de M1 se movió al 27-12. Recomendación: juzgarla con el texto tal como se escribió (20-12) y anotar aparte lo que pase hasta el 27-12. Alargar el plazo ahora le daría a la predicción una semana más para acertar.
2. **Predicción 7.** Search Console va con 2 o 3 días de retraso: el 13-12 no habrá datos de ese día. Recomendación: leerla el 20-12, con el rango cerrado en el 13-12.
3. **Umbrales de M1.** Hay que fijar qué cuenta como que San Fernando «vuelve a tener impresiones» (¿basta una?) y qué es que Coslada «no cambia», si ya tiene unas 24 impresiones por semana.
4. **Alcance de la congelación.** Además de las 4 páginas y sus 2 plantillas, cualquier cambio en `global.css` o en un componente compartido también las cambia.

---

## 7. Lo que viene: posicionar

La fase 1 demostró que no había bloqueo técnico. La fase 2 ha metido las 48 combinadas en el índice. **El cuello de botella ya no es la indexación, es la posición**: las páginas salen entre la 46 y la 88, y el sitio lleva 0 clics desde el 22-11.

La fase 3 estaba prevista como «posicionamiento y señales externas». Con datos en Search Console, el titular ha decidido empezar ya por el contenido. El primer paso es un diagnóstico, que no cambia la web: [diagnóstico de contenido del 07-12](./2026-12-07-diagnostico-contenido.md).

**Lo que se puede hacer sin esperar al 27-12.** Solo están congeladas 4 páginas (zona y combinada de reformas integrales de San Fernando y de Coslada) y las 2 plantillas que las generan. El texto de cada combinada vive en `src/data/content/*.ts`, fuera de la plantilla. Las otras 46 combinadas se pueden mejorar ya, anotando cada cambio en la bitácora antes de publicarlo.

> **Lo que esto enseña: congela lo mínimo.**
>
> Una prueba tiene un coste que no aparece en ninguna tabla: lo que dejas de hacer mientras dura. Por eso se congela solo lo que la prueba necesita para ser limpia (aquí, 4 páginas y 2 plantillas) y no la web entera. Esperar sin más no es prudencia. Lo prudente es saber exactamente qué hay que proteger y mover todo lo demás.
>
> Una precaución práctica: mientras dure M1, conviene empezar por municipios que no sean Coslada ni San Fernando. Así ningún cambio se mezcla con lo que M1 y la comparación de Coslada están midiendo.

> **Lo que esto enseña: el contenido también se prueba.**
>
> La tentación ahora es reescribir las 48 combinadas de golpe. Si lo haces y las posiciones suben, no sabrás qué cambio funcionó ni si habría pasado igual. Lo mismo que se hizo con la indexación vale para el contenido: cambiar un grupo, dejar otro parecido como control y comparar. Es más lento al principio y mucho más rápido a la larga, porque el segundo grupo ya se cambia sabiendo qué funciona.
