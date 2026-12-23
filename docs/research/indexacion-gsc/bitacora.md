> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5) y anotaciones del titular · Fecha: 2026-10-27
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Bitácora de indexación

Documento vivo. Se añaden filas; no se borran ni se reescriben las anteriores. Cómo se trabaja: [README](./README.md).

## Foto de partida (datos de Search Console hasta el 23-10-2026)

Fuente: exportaciones de Search Console del 23-10 y [auditoría del 27-10](./2026-10-27-auditoria-indexacion.md).

- **Sitio publicado:** 13-09-2026. Paso a `www`: 13-09 a las 20:32 (commit `655ec69`, DEC-A30).
- **Gráfico de indexación:** 31 indexadas y 45 sin indexar, sin cambios del 14-09 al 23-10.
- **Sitemap (70 URL):** 31 indexadas, 35 «Descubierta: actualmente sin indexar» y 4 «Rastreada: actualmente sin indexar».
- **Las 35 descubiertas** son todas combinadas y Google no ha descargado ninguna (último rastreo `1970-01-01`).
- **Las 13 combinadas indexadas** tienen todas su último rastreo el 14-09.
- **Rendimiento:** 3 clics en total. Posición media entre 56 y 88 en las URL con más de 100 impresiones. `/reformas-integrales/coslada/` 399 impresiones (posición 60,6); `/reforma-pisos/alcala-de-henares/` 292 (posición 67,2).

**Combinadas por estado** (I = indexada, D = descubierta sin indexar):

| Servicio | Coslada | San Fernando | Torrejón | Alcalá | Camarma | Meco | Azuqueca | Guadalajara | Indexadas |
|---|---|---|---|---|---|---|---|---|---|
| Reformas integrales | I | I | D | D | D | D | D | D | 2/8 |
| Reforma de baños | D | I | D | D | D | D | D | D | 1/8 |
| Reforma de cocinas | D | D | D | D | D | D | D | D | 0/8 |
| Reforma de pisos | D | I | D | I | D | D | D | D | 2/8 |
| Locales comerciales | I | I | D | D | D | D | D | D | 2/8 |
| Comunidades de vecinos | I | I | I | I | D | D | I | I | 6/8 |

**Rastreadas sin indexar:** `/servicios/reforma-banos/`, `/zonas/coslada/`, `/zonas/meco/`, `/contacto/` (fecha de rastreo sin conocer).

## Cambios

Todo lo que pueda afectar a Google: commits en la web, solicitudes de indexación, sitemaps enviados.

| Fecha | Cambio | Dónde | Qué se espera | Cómo se mide | Resultado |
|---|---|---|---|---|---|
| 2026-10-27 | Las migas de los 6 hubs de servicio dejan de enlazar a `/servicios/` (404); corregidos 16 anchors «en en» en los hubs de comunidades y locales | Commit `1fdf69e`, publicado en Vercel | Que `/servicios/` deje de aparecer como 404 en el informe de páginas. No se espera efecto en la indexación de las combinadas | Indexación → Páginas, motivo «No se ha encontrado (404)» | 08-11: el informe de páginas no tiene motivo 404 (tampoco lo tenía el 01-11) y en estadísticas de rastreo los 404 siguen en <1 %. Sin cambio medible |
| 2026-11-01 | Solicitud de indexación del grupo A: 6 de las 8 combinadas enviadas entre las 14:32 y las 14:44 (A1 a A6). A7 (`/reforma-banos/coslada/`) y A8 (`/reforma-cocinas/coslada/`) no se pudieron enviar: cuota diaria superada. Solicitadas el 03-11 (A7 a las 17:55, A8 a las 17:58) | Search Console | Que las 8 tengan fecha de rastreo antes que las de control | Inspección de URL, días 3, 7, 14 y 21 desde la solicitud de cada una | 04-11: las 8 indexadas. Ver «Lectura del día 3». 08-11: las 8 siguen indexadas, sin rastreo nuevo. Ver «Lectura del día 7». 15-11: las 8 siguen indexadas, sin rastreo nuevo y con la propia URL como canónica de Google. Ver «Lectura del día 14». 22-11: 8 de 8 indexadas; A2 vuelve a rastrearse el 15-11 sin solicitud; A6 sale primero como «Google no reconoce esta URL» y, al volver a inspeccionarla, como indexada. Ver «Lectura del día 21» |
| | Solicitud de indexación de las 4 rastreadas sin indexar | Search Console | Que se vuelvan a rastrear | Inspección de URL | 04-11: las 4 indexadas (R1 antes de la solicitud masiva, R2 a R4 el 01-11). 08-11: siguen indexadas. 15-11: siguen indexadas, mismas fechas de rastreo. 22-11: siguen indexadas; R1 vuelve a rastrearse el 16-11 sin solicitud |
| 2026-11-22 | Tanda 1 de solicitudes de indexación: C7, C8, C9, C5, C6, C1, C2, C3, C4 y P1, entre las 20:41 y las 20:51. Sin aviso de cupo. A6 no se solicita: al volver a inspeccionarla sale indexada | Search Console | Que se rastreen e indexen en minutos u horas, como el grupo A | Inspección de URL, días 3 (25-11), 7 (29-11), 14 (06-12) y 21 (13-12) | 25-11 (día 3): 10 de 10 indexadas. C8 y C5 con último rastreo del 25-11, sin solicitud nueva. Ver «Día 3 de la tanda 1». 06-12 (día 14): 10 de 10 indexadas. C7, C6, C1, C2, C3 y C4 tienen un segundo rastreo sin solicitud, entre el 25-11 18:31 y el 26-11 03:16. Ver «Revisión del 06-12» |
| 2026-11-23 | Tanda 2 de solicitudes de indexación: P2 a P5 y P7 a P11, entre las 23:49:17 y las 23:56:00. Aviso de cupo al terminar. P6 sin solicitud anotada | Search Console | Que se rastreen e indexen en minutos u horas, como la tanda 1 | Inspección de URL, día 3 (26-11) y revisiones de los domingos | 25-11: P6 indexada, rastreada el 23-11 a las 23:54:48, probablemente sin solicitud. Ver «Tanda 2» e hipótesis «Arrastre». 26-11 (día 3): 10 de 10 indexadas. Ver «Día 3 de la tanda 2». 06-12 (día 13): siguen indexadas, sin rastreos nuevos |
| 2026-11-24 | Tanda 3, primera parte: P12 (17:29:33) y P13 (17:30:46). Aviso de cupo después de P13 | Search Console | Igual que las tandas anteriores | Inspección de URL, día 3 (27-11) y revisiones de los domingos | 27-11: P12 y P13 indexadas (P12 rastreada 1,5 min después; P13, el 25-11 11:33:48). Ver «Día 3 de la tanda 3 y M1». 06-12: siguen indexadas, sin rastreos nuevos |
| 2026-11-25 | Tanda 3, segunda parte: P17 (15:59:41), P14 (17:17:18), P15 (17:19:29), P16 (17:20:41) y M1 (hora no anotada). P18 no se solicita: ya estaba indexada, rastreada el 24-11 a las 20:35:07 sin solicitud | Search Console | Tandas: igual que las anteriores. M1: un rastreo nuevo de la combinada de San Fernando | Inspección de URL el 27-11 (día 2 para estas) y revisiones de los domingos. M1: lecturas del 13-12 y el 20-12 | 27-11: P14 a P17 indexadas, rastreadas entre 3 min y 6 h después (P17, a la hora de su solicitud). P18 sigue igual. M1 sin rastrear: último rastreo 14-09. Ver «Día 3 de la tanda 3 y M1». 03-12: M1 sigue con el rastreo del 14-09; segunda solicitud (fila del 03-12). 06-12: P14 a P18 siguen indexadas, sin rastreos nuevos |
| 2026-12-03 | Segunda solicitud de indexación de M1 (`/reformas-integrales/san-fernando-de-henares/`), un día después de lo previsto (02-12). A las 12:43:35 se hizo la prueba de URL publicada («La página se puede indexar»). Hora del aviso de solicitud no anotada | Search Console | Un rastreo nuevo de la combinada de San Fernando | Inspección de URL el 06-12. Consultas el 13-12 y en la lectura final de M1 | 03-12: **rastreada el 03-12 a las 12:46:45**, la primera visita desde el 14-09. Ver «M1: segunda solicitud». 06-12: sigue indexada, con el mismo último rastreo |
| 2026-12-03 | Solicitud de indexación de `/locales-comerciales/san-fernando-de-henares/`, que había salido del índice. Estado previo: «Rastreada: actualmente sin indexar», último rastreo 14-09 07:35:05, canónica de Google la propia URL. Hora del aviso: no anotada; el rastreo de las 13:53:25 confirma que la solicitud se hizo | Search Console | Que se rastree y vuelva al índice, como las 4 rastreadas sin indexar de la fase 1 | Inspección de URL el 06-12 | 06-12: **indexada**, rastreada el 03-12 a las 13:53:25. Vuelve al índice. Ver «Revisión del 06-12» |
| 2026-11-01 | Solicitud de indexación de `/zonas/coslada/`, `/zonas/meco/` y `/contacto/` (las 3 rastreadas sin indexar que faltaban; `/servicios/reforma-banos/` se solicitó hacia el 27-10 y ya está indexada) | Search Console | Que se rastreen en pocos días y pasen a indexadas, como `/servicios/reforma-banos/`. Si no ocurre en 14 días, el problema no es el rastreo | Inspección de URL, días 3, 7, 14 y 21 | 04-11: las 3 indexadas, con la propia URL como canónica de Google. 22-11: siguen indexadas, mismas fechas de rastreo |

## Mediciones

Una fila por fecha. Mismos informes y filtros cada vez.

| Fecha | Indexadas | Sin indexar | Descubiertas | Rastreadas sin indexar | 404 | Solicitudes de rastreo (90 días) | Tiempo medio de respuesta | Estado del host | Notas |
|---|---|---|---|---|---|---|---|---|---|
| 2026-10-23 | 31 | 45 | 35 | 4 | | | | | Foto de partida (exportación del 23-10) |
| 2026-11-01 | 31 | 45 | 35 | 4 | <1 % de las respuestas | 204 | 101 ms | Sin fallos en robots.txt, DNS ni conectividad | Día 0. Sin cambios respecto al 23-10. Detalle del rastreo debajo de la tabla |
| 2026-11-04 | 43 (estimado) | 33 (estimado) | 27 (estimado) | 0 (estimado) | | | | | Día 3. Cifras derivadas de la Inspección de URL (31 + 12 indexadas; las 6 fuera del sitemap no cambian), no del informe de páginas. Sustituir por las del informe cuando se actualice |
| 2026-11-08 | 31 | 45 | 35 | 4 | <1 % de las respuestas | 210 | 103 ms | Todo en verde | Día 7. El informe de páginas da exactamente las mismas cifras que el 23-10 (noindex 3, redirección 2, robots.txt 1, descubiertas 35, rastreadas 4): todavía no recoge las 12 indexaciones que la Inspección de URL confirma desde el 04-11. Se mantienen las cifras estimadas del día 3. «Última actualización» del informe: 23-10-2026. Es la misma foto que el 23-10, sin refrescar desde entonces, y lo mismo vale para la fila del 01-11 |
| 2026-11-15 | 43 | 33 | 27 | 0 | <1 % de las respuestas | 212 | 103 ms | Todo en verde | Día 14. Informe de páginas actualizado el 09-11-2026, el primero desde el 23-10. Ya recoge las 12 indexaciones: indexadas 31 → 43, descubiertas 35 → 27, rastreadas sin indexar 4 → 0. Motivos: noindex 3, redirección 2, robots.txt 1, descubiertas 27, rastreadas sin indexar 0. Coincide exactamente con la estimación del 04-11, que queda confirmada |
| 2026-11-22 | 43 | 33 | 27 | 0 | <1 % de las respuestas | 235 | 101 ms | Todo en verde | Día 21. Informe de páginas actualizado el 16-11-2026, con las mismas cifras que el 09-11 (noindex 3, redirección 2, robots.txt 1, descubiertas 27, rastreadas sin indexar 0). Sitemap leído el 18-11 |
| 2026-12-06 | 69 | 7 | 0 | 1 | <1 % de las respuestas | 338 | 120 ms | Ningún problema en los dos hosts | Revisión del 06-12. Informe de páginas actualizado el 30-11, el mismo que el 03-12. Motivos: noindex 3, redirección 2, robots.txt 1, rastreada sin indexar 1 (`/locales-comerciales/san-fernando-de-henares/`, que por inspección ya ha vuelto al índice), descubiertas 0. Sitemap leído el 28-11. Detalle del rastreo debajo de la tabla |

**Estadísticas de rastreo a 01-11-2026** (paso 3 del plan):

- **Solicitudes totales:** 204. 150 son del 13-09, caen a 0 el 14-09 y el resto se reparte hasta hoy.
- **Por respuesta:** 99 % correcto, <1 % 404.
- **Por finalidad:** 67 % actualización, 33 % detección.
- **Por tipo de Googlebot:** smartphones 30 %, imagen 23 %, ordenador 20 %, otro tipo de agente 19 %, carga de recursos de la página 7 %.

**Estadísticas de rastreo a 08-11-2026** (día 7):

- **Solicitudes totales:** 210, seis más que el 01-11. En siete días Google ha hecho del orden de una solicitud diaria, incluidas las de las 12 indexaciones pedidas.
- **Tiempo medio de respuesta:** 103 ms (101 ms el 01-11). Estado del host: todo en verde.
- **Por respuesta:** 92 % correcto (200), 8 % movido permanentemente (301), <1 % 404. El 01-11 no había 301 en el desglose.
- **Por finalidad:** 70 % actualización, 30 % detección.
- **Por tipo de Googlebot:** smartphones 31 %, ordenador 23 %, imagen 21 %, otro tipo de agente 17 %, carga de recursos de la página 7 %.

**Estadísticas de rastreo a 15-11-2026** (día 14):

- **Solicitudes totales:** 212, dos más que el 08-11.
- **Tiempo medio de respuesta:** 103 ms. Estado del host: todo en verde.
- **Por respuesta:** 92 % correcto (200), 8 % movido permanentemente (301), <1 % 404. Igual que el 08-11. Los ejemplos de 301 siguen siendo los dos de `http://trazzo360.es/` del 13-09 y el 14-09.
- **Por finalidad:** 70 % actualización, 30 % detección.
- **Por tipo de Googlebot:** smartphones 31 %, ordenador 23 %, imagen 22 %, otro tipo de agente 17 %, carga de recursos de la página 7 %.

**Estadísticas de rastreo a 22-11-2026** (día 21):

- **Solicitudes totales:** 235, 23 más que el 15-11. Las dos semanas anteriores sumaron 6 y 2. De las 23 se conocen tres: el rastreo de A2 (15-11), el de R1 (16-11) y la lectura del sitemap (18-11). El resto no se puede identificar desde aquí.
- **Tiempo medio de respuesta:** 101 ms. Estado del host: todo en verde.
- **Por respuesta:** 89 % correcto (200), 11 % movido permanentemente (301), <1 % 404. Los ejemplos de 301 siguen siendo los dos de `http://trazzo360.es/` del 13-09 y el 14-09.
- **Por finalidad:** 73 % actualización, 27 % detección.
- **Por tipo de Googlebot:** smartphones 34 %, ordenador 23 %, imagen 20 %, otro tipo de agente 15 %, carga de recursos de la página 7 %.

La parte de 301 sube de 8 % a 11 % sin que cambien los ejemplos. Por lo dicho debajo, no se lee como recuento, y la web solo emite 308 (comprobado el 08-11). Nada que corregir.

Los desgloses no cuadran como acumulado: con solo 6 solicitudes nuevas, la parte de 200 no puede bajar de 99 % a 92 %, ni la de imagen de 23 % a 21 %. Los porcentajes no se leen como recuentos exactos y no se sacan conclusiones de sus variaciones pequeñas.

**Estadísticas de rastreo a 06-12-2026** (revisión semanal; incluye lo aplazado del 29-11):

- **Solicitudes totales:** 338, 103 más que el 22-11 en dos semanas. Las tres semanas anteriores sumaron 6, 2 y 23. Es el periodo de las tandas: cada solicitud de indexación trae su rastreo, a veces un segundo rastreo, y las CSS e imágenes de la página.
- **Tiempo medio de respuesta:** 120 ms (101 ms el 22-11). Sube algo, pero sigue siendo bajo.
- **Por host** (primera vez que se anota): `www.trazzo360.es` 313 solicitudes, `trazzo360.es` 25. Los dos con «Ningún problema».
- **Por respuesta:** 92 % correcto (200), 7 % movido permanentemente (301), <1 % 404.
- **Por finalidad:** 72 % actualización, 28 % detección.
- **Por tipo de archivo** (primera vez que se anota): HTML 68 %, imagen 16 %, CSS 8 %, otro tipo 7 %, desconocido <1 %.
- **Por tipo de Googlebot:** smartphones 41 %, otro tipo de agente 20 %, ordenador 18 %, imagen 16 %, carga de recursos de la página 6 %.

Lectura:

- **El 7 % de 301 encaja con el host sin `www`.** 25 de 338 son un 7,4 %. Lo más probable es que esos «301» sean las peticiones a `trazzo360.es`, que redirige a `www`. Refuerza lo anotado el 08-11: son redirecciones del dominio y no hay nada que corregir. No está comprobado; para confirmarlo habría que abrir los ejemplos del host `trazzo360.es`.
- **«Otro tipo de agente» sube del 15 % al 20 %.** Probablemente sea la herramienta de inspección: la prueba de URL publicada descarga la página en directo y cuenta como solicitud. Sin comprobar.
- **Aviso para el 13-12: la ventana de 90 días deja fuera el lanzamiento.** Este informe cubre los últimos 90 días. Hacia el 12-12 deja de incluir el 13-09, que tuvo unas 150 solicitudes. El total caerá de golpe sin que Google rastree menos. Para comparar, se mira el gráfico de solicitudes por día y no el total.

**Sobre el 8 % de 301.** Comprobado el 08-11 con `curl`: la web no emite ningún 301. Las redirecciones de Vercel son 308 (`http://trazzo360.es/` → `https://trazzo360.es/` → `https://www.trazzo360.es/`, y `http://www.` → `https://www.`). Las URL sin barra final (`/reforma-pisos/coslada`, `/zonas/coslada`) responden 200 con canónica a la versión con barra, sin redirección. Lo más probable es que Search Console agrupe esos 308 como «movido permanentemente», pero no está confirmado.

Ejemplos de la fila «Movido permanentemente (301)» (anotados el 08-11):

| Fecha de rastreo | URL | Respuesta |
|---|---|---|
| 14-09-2026 14:48 | `http://trazzo360.es/` | 301 |
| 13-09-2026 22:27 | `http://trazzo360.es/` | 301 |

Lectura: las dos son la versión HTTP sin `www`, rastreadas el día del lanzamiento y el siguiente. Hoy esa URL responde 308, así que los 301 corresponden a la configuración de esos días. Son redirecciones a la versión canónica, esperadas y correctas. No hay nada que corregir.

## Diagnóstico del día 0

**Las 6 URL sin indexar fuera del sitemap** (paso 2 del plan):

Datos de Search Console a 01-11-2026. Las 6 son páginas fuera del sitemap y explican la diferencia entre las 45 sin indexar y las 39 descubiertas o rastreadas del sitemap.

| URL | Motivo |
|---|---|
| `https://www.trazzo360.es/aviso-legal/` | Excluida por etiqueta `noindex` (último rastreo 14-09-2026) |
| `https://www.trazzo360.es/privacidad/` | Excluida por etiqueta `noindex` (último rastreo 14-09-2026) |
| `https://www.trazzo360.es/cookies/` | Excluida por etiqueta `noindex` |
| `https://trazzo360.es/` | Página con redirección (apex a `www`) |
| `http://trazzo360.es/` | Página con redirección (HTTP a HTTPS y `www`) |
| `https://www.trazzo360.es/gracias/` | Bloqueada por `robots.txt` |

Los cinco primeros casos son esperados y correctos: `noindex` propio (DEC-A23) y redirecciones a la versión canónica. Ninguno es un problema de indexación.

**Las 4 rastreadas sin indexar** (paso 4 del plan):

| URL | Último rastreo | Obtención | ¿Indexación permitida? | Canónica declarada | Canónica de Google |
|---|---|---|---|---|---|
| `/servicios/reforma-banos/` | 26-10-2026 19:25 (Googlebot smartphones) | Correcto | Sí | La propia URL | La propia URL (04-11) |
| `/zonas/coslada/` | 1-11-2026 14:24 (Googlebot smartphones) | Correcto | Sí | La propia URL | La propia URL (04-11) |
| `/zonas/meco/` | 1-11-2026 14:24 (Googlebot smartphones) | Correcto | Sí | La propia URL | La propia URL (04-11) |
| `/contacto/` | 1-11-2026 14:23 (Googlebot smartphones) | Correcto | Sí | La propia URL | La propia URL (04-11) |

Lectura: `/servicios/reforma-banos/` pasó de rastreada sin indexar a indexada tras la solicitud manual, con un rastreo nuevo en 4 días. Las otras tres no se han rastreado desde el 13-09 a las 22:25, el día del lanzamiento y unas dos horas después del paso a `www` (20:32). La indexación figura como «N/D» porque Google no tiene veredicto de indexación para ellas. Queda por pedir su indexación y comprobar si repiten el patrón.

**Sitemap** (paso 6 del plan, 01-11-2026):

| Sitemap | Tipo | Enviado | Última lectura | Estado | Páginas descubiertas | Vídeos |
|---|---|---|---|---|---|---|
| `https://www.trazzo360.es/sitemap-index.xml` | Índice de sitemaps | 13-09-2026 | 28-10-2026 | Correcto | 70 | 0 |

Coincide con lo esperado (Correcto, 70 páginas). **08-11:** última lectura el 06-11-2026, 9 días después de la anterior. Google lo lee de forma periódica (última lectura hace 4 días), así que el sitemap no es la causa de las 35 descubiertas sin indexar: las conoce todas y no las ha descargado. No se reenvía, como indica el plan. **15-11:** la última lectura sigue siendo el 06-11-2026, hace 9 días. Con el ritmo observado (28-10 → 06-11) la siguiente debería llegar estos días. **22-11:** última lectura el 18-11-2026, 12 días después de la anterior. Ninguna de las 27 descubiertas se ha rastreado después.

**Consultas de Coslada** (paso 5 del plan): principales búsquedas de `/reformas-integrales/coslada/` y de `/zonas/coslada/`.

**Cambio de pregunta (01-11-2026).** `/zonas/coslada/` no está indexada, así que no puede dar consultas: el filtro por esa URL saldrá vacío y ese vacío es el resultado, que se anota como «0 impresiones, no indexada». Mientras tanto no se puede saber si las dos páginas compiten. Se hace así:

1. Se mide solo `/reformas-integrales/coslada/` (399 impresiones, posición 60,6 al 23-10) y se clasifican sus consultas en genéricas («reformas coslada», «empresa de reformas coslada») y de servicio («reforma integral coslada»). Las genéricas son las que `keyword-map.md` asigna al hub de zona.
2. Se anota el resultado vacío de `/zonas/coslada/` con la fecha.
3. Esa lista queda como línea base. Cuando `/zonas/coslada/` salga indexada (R2 de la prueba controlada), se repite el filtro a las 2–4 semanas y se compara si reparten las consultas o se solapan.

Con posición media 60,6, las impresiones sirven para ver el tema de las consultas, no para sacar conclusiones de volumen.

**Línea base: `/reformas-integrales/coslada/`** (Search Console, últimos 3 meses, anotada el 01-11-2026; 10 primeras consultas).

| Consulta | Impresiones | Posición | Tipo |
|---|---|---|---|
| reformas integrales coslada | 54 | 67,7 | Servicio |
| reformas de pisos coslada | 39 | 62,5 | Otro servicio (pisos) |
| reformas pisos coslada | 33 | 61,8 | Otro servicio (pisos) |
| reformas casas coslada | 33 | 63,5 | Genérica |
| reformas baratas coslada | 31 | 86,2 | Genérica (precio) |
| empresa reformas integrales coslada | 29 | 70,3 | Servicio |
| reformas en coslada | 25 | 77,2 | Genérica |
| reformas en general coslada | 9 | 64,6 | Genérica |
| reformar escaleras sin obra coslada | 9 | 73,1 | Otra intención |
| comparar presupuestos de reformas coslada | 8 | 50,9 | Informacional (precio) |

Lectura (sin conclusión firme, la muestra es pequeña y todas las posiciones superan la 50):

- Solo 2 de las 10 son de reforma integral (83 de 248 impresiones). Hay 4 genéricas que `keyword-map.md` asigna al hub de zona («reformas en coslada», «reformas casas coslada», «reformas en general coslada», «reformas baratas coslada»), con 98 impresiones.
- Hay 2 consultas de pisos (72 impresiones) que `/reformas-integrales/coslada/` recibe porque `/reforma-pisos/coslada/` está en «Descubierta, sin indexar» (C1 de la prueba controlada). Si esa combinada se indexa, esas impresiones deberían moverse allí.
- El solapamiento con la zona no se puede juzgar hasta que `/zonas/coslada/` esté indexada. Resultado del filtro por `/zonas/coslada/` (01-11-2026): sin consultas, 0 impresiones, no indexada. Queda pendiente repetirlo a las 2–4 semanas de su indexación. **15-11:** primera repetición, con tabla y lectura, en «Lectura del día 14».

## Hipótesis abiertas

### San Fernando: ¿la zona interfiere con la combinada? (04-11-2026)

**Observación.** Para la consulta «reformas integrales en san fernando de henares», Search Console muestra dos URL de forma alterna, sin que ninguna se quede fija en los resultados:

| URL | Impresiones | Posición |
|---|---|---|
| `/reformas-integrales/san-fernando-de-henares/` (servicio × zona) | 5 | 24 |
| `/zonas/san-fernando-de-henares/` (hub de zona) | 2 | 18 |

**Hipótesis.** El H1 visible de los hubs de zona es «Reformas en {zona}» y no lleva «empresa». El canon (`ANATOMIAS-CANONICAS.md`) lo pide dentro del H1, y el `<title>` de la zona ya dice «Empresa de Reformas en San Fernando de Henares». Podría ser que la ausencia de «empresa» en el H1 acerque la zona a la consulta de servicio. Coincide con la acción 4 de la [auditoría](./2026-10-27-auditoria-indexacion.md).

**Qué se sabe y qué no.**

- Las dos están en la página 2 de resultados, con posiciones cercanas. La zona sale mejor (18) con un H1 que ni siquiera contiene «integrales».
- 7 impresiones en total. Es una muestra demasiado pequeña para decidir nada. Con este volumen la alternancia puede ser ruido.
- La posición de estas dos (18 y 24) es mucho mejor que la media del sitio (56–88 en las URL con más de 100 impresiones). Es una consulta donde el sitio tiene alguna tracción.
- El 04-11 se dijo en el chat que las posiciones eran «por encima de 50». Para esta consulta no es así: las dos están por debajo de 25.

**Decisión de momento: no se toca el H1.** `/zonas/coslada/` y `/zonas/meco/` son R2 y R3 de la prueba controlada. Cambiar el H1 de las zonas ahora mezclaría su efecto con el de las solicitudes de indexación.

**Qué mirar.**

1. En los días 14 (15-11) y 21 (22-11), repetir el filtro de esta consulta en Rendimiento → Páginas.
2. Ver con qué otras consultas aparece `/zonas/san-fernando-de-henares/`. Si sale sobre todo por «empresa de reformas» o «reformas en san fernando de henares», cumple su papel.
3. **Señal para actuar:** el hub de zona acumulando impresiones por consultas de servicio durante varias semanas (por ejemplo, 10 o más) y alternando con la combinada.
4. Si se confirma, aplicar el canon moviendo «Empresa de reformas en {zona}» al interior del H1 (`src/pages/zonas/[slug].astro:92` y `alcala-de-henares.astro:152`), con DEC en `DECISION-REGISTER.md`.

**15-11 (día 14).** El umbral del punto 3 se alcanza en cifras: la zona suma 51 impresiones en consultas de reforma integral y la combinada 14. Pero el reparto no coincide con la hipótesis: en las consultas compartidas la combinada sale igual o mejor que la zona, y la consulta en la que mejor sale la zona empieza por «empresa de reformas…», que es justo lo que el cambio añadiría al H1. Decisión aplazada al día 21. Detalle en «Lectura del día 14».

**22-11 (día 21).** La alternancia no se repite: en las dos consultas que comparten, ni la zona ni la combinada suman una sola impresión en la semana. La zona crece en reforma integral solo en consultas donde la combinada no aparece. Además, con el rango del 01-11 al 20-11 la combinada no tiene ningún dato en Rendimiento: sus 14 impresiones son todas anteriores al 01-11. Desde esa fecha, para las consultas de reforma integral en San Fernando solo sale la zona. **La hipótesis sigue abierta, reformulada:** no es alternancia, puede ser sustitución. Primero se inspecciona la combinada (indexación y canónica de Google) y después se decide sobre el H1. Detalle en «Lectura del día 21». **Inspección del mismo día:** la combinada está indexada con su propia canónica y su último rastreo es del 14-09. No hay fusión: Google tiene las dos páginas y elige mostrar la zona. El H1 no se toca; se vigila junto con Coslada. Miniprueba de rastreo aprobada el 22-11, M1 en la tanda 3 (solicitar la indexación de la combinada de San Fernando y dejar la de Coslada como control).

**03-12.** Del 21-11 al 29-11 la combinada sigue sin ningún dato en Rendimiento: ninguna impresión desde el 01-11. La zona suma 41 impresiones en consultas de reforma integral en la semana. Esa es la línea base de M1. Ver «Revisión del 29-11, reconstruida el 03-12» y «M1: segunda solicitud».

**06-12.** M1 sigue indexada, con el rastreo del 03-12. Todavía no hay datos de Rendimiento posteriores. La premisa que compartía con Coslada (las dos combinadas sin visita desde el 14-09) no se cumplía en Coslada, rastreada el 25-10. Ver «M1 pierde parte de su premisa» en «Revisión del 06-12».

### Coslada: la zona adelanta a la combinada de integrales (22-11-2026)

**Observación.** En la semana del día 14 al 21, `/zonas/coslada/` suma más impresiones y en mejor posición que `/reformas-integrales/coslada/` en la consulta principal de la combinada («reformas integrales coslada»: unas 20 nuevas hacia la posición 55, frente a 15 hacia la 76). Pasa lo mismo en «empresa reformas integrales coslada» y en las dos consultas de pisos. Es lo contrario de lo que asigna `keyword-map.md`. Es justo el solapamiento que se buscaba en San Fernando, pero aparece aquí.

**Qué se sabe y qué no.** Es una semana de datos, con posiciones entre 50 y 76 y posiciones de las impresiones nuevas estimadas (método en «Lectura del día 21»). Puede ser rotación. Las consultas de pisos no tienen dueño mientras `/reforma-pisos/coslada/` (C1) siga sin rastrear.

**Decisión de momento: no se toca nada.** Se repite la comparación el 29-11 (4 semanas desde la indexación de la zona) y cuando C1 se indexe con la tanda 1. `/reformas-integrales/coslada/` no se solicita: hace de control de la miniprueba M1 de San Fernando.

**25-11.** C1 quedó indexada con la tanda 1 (rastreo del 22-11 a las 20:55:45). Desde ahora las consultas de pisos de Coslada tienen una página propia que puede recogerlas. Se mira en la comparación del 29-11 (tercera fila de la tabla de Coslada del plan de la fase 2).

**03-12 (comparación del 29-11, reconstruida).** Primera fila de la tabla de Coslada: la zona sigue por delante. En la semana del 21-11 al 29-11, «reformas integrales coslada» da casi las mismas impresiones a las dos páginas (23 la zona, 24 la combinada), pero la zona sale hacia la posición 46 y la combinada hacia la 78. La distancia crece: la semana anterior era ~55 frente a ~76. Siguiente paso según la tabla: no actuar y esperar a M1. La tercera fila (pisos y C1) queda sin leer: faltan las consultas de `/reforma-pisos/coslada/`. Detalle en «Revisión del 29-11, reconstruida el 03-12».

**06-12.** Dos datos nuevos. La combinada de integrales no se rastreó por última vez el 14-09, sino el **25-10**, una semana antes que la zona (01-11). En Coslada, por tanto, un rastreo antiguo no explica que la zona la adelante. Además, en su primera semana C1 sale para las consultas de pisos hacia la posición 39, por delante de la zona (~67) y de la combinada de integrales (~85). Es la tercera fila de la tabla de Coslada: «lo esperado». Detalle en «Revisión del 06-12».

### Arrastre: ¿una combinada recién rastreada lleva a Google a las que enlaza? (25-11-2026)

**Observación.** Dos combinadas pendientes han entrado en el índice sin solicitud. Cada una se rastreó poco después de que se solicitara otra página que la enlaza en su bloque «Ver también»:

| Entró sin solicitud | Rastreo | Página solicitada antes, que la enlaza | Solicitud | Desfase |
|---|---|---|---|---|
| P6 `/locales-comerciales/azuqueca-de-henares/` | 23-11 23:54:48 | P5 `/reforma-pisos/azuqueca-de-henares/`: la combinada de pisos enlaza a la de locales del mismo municipio (`relatedServices` en `src/data/services.ts`) | 23-11 23:52:17 | Unos 2,5 minutos |
| P18 `/comunidades-vecinos/camarma-de-esteruelas/` | 24-11 20:35:07 | P12 `/comunidades-vecinos/meco/`: Camarma es vecina de Meco en el ring, así que la combinada de Meco enlaza a la de Camarma del mismo servicio | 24-11 17:29:33 | Unas 3 horas |

Sin solicitud, en la fase 1 no entró ninguna combinada en 21 días (control: 0 de 9).

**Qué se sabe y qué no.**

- Son dos casos, y el de P6 depende de que no se solicitara. No quedó anotado, pero el ritmo de la tanda 2 no deja hueco para ella: entre dos solicitudes seguidas pasan de 39 a 83 segundos, y entre P5 y P7 pasan 49. No se puede descartar que se pidiera desde otra pestaña.
- P18 no se solicitó: lo confirma el titular el 25-11.
- Puede ser una coincidencia: Google podía llegar a esas URL por el sitemap o por otra página en ese mismo momento.

**Cómo comprobarlo sin coste.** En la próxima inspección de P6 (26-11) y de P18 (27-11), anotar la «Página de referencia» del apartado de detección. Si aparecen P5 y P12, la hipótesis gana apoyo. No es una prueba, porque Search Console muestra una página de referencia y no necesariamente la que provocó el rastreo.

**27-11.** P18 cita a P12 como página de referencia: la señal buscada. Pero P12 cita a P18, que se rastreó después, así que la referencia no indica qué provocó el rastreo. Algo de apoyo, nada concluyente. Detalle en «Día 3 de la tanda 3 y M1».

**06-12.** P6 sigue sin página de referencia. Su hora de rastreo se confirma en una segunda lectura: se descargó a las 23:54:48, un segundo después que P4 y P5 (23:54:47), en el mismo lote. Encaja con que Google la descargara junto a las páginas solicitadas, pero no dice por qué. Sigue abierta.

**Para qué serviría.** Si se confirma, en páginas nuevas bastaría con solicitar las que más enlazan para que Google llegue a sus vecinas, y se gastaría menos cupo. **Decisión de momento: nada que cambiar en la web.** Se observa.

### San Fernando: la combinada de locales sale del índice (03-12-2026)

**Observación.** El informe de páginas, actualizado el 30-11, pone `/locales-comerciales/san-fernando-de-henares/` en «Rastreada: actualmente sin indexar». Estaba indexada desde el 14-09 (foto de partida) y fue control en la [auditoría del 27-10](./2026-10-27-auditoria-indexacion.md). Es la primera combinada que sale del índice. Encaja con la cuarta fila de la tabla de tandas del plan («se indexan y después salen del índice»), aunque no es de las tandas.

**Qué se sabe.**

- **No es un duplicado de su zona.** Comparando el `<main>` de la build del 24-11 (`dist/`) por secuencias de 5 palabras, comparte un 2 % con `/zonas/san-fernando-de-henares/`, lo mismo que las otras 7 combinadas de locales con su zona.
- **No es la más floja de su familia.** Texto exclusivo frente a las otras 7 de locales: 0,51, igual que Azuqueca y Torrejón, y por encima de Guadalajara (0,48), que sigue indexada. Máxima similitud con una hermana: 0,23, como casi todas. Pero locales es la familia menos exclusiva: de 0,48 a 0,63, frente a 0,63 a 0,69 en integrales y 0,56 a 0,66 en comunidades. Es otra medida que la de la auditoría (que le daba 0,42), así que no se comparan entre sí.
- **La página no ha cambiado.** El último commit en `src/`, `public/` o `astro.config.mjs` es `1fdf69e`, del 27-10.
- ~~Posible explicación: Google la ha vuelto a rastrear y esta vez ha decidido no indexarla.~~ Descartada el mismo día por la inspección (abajo): no se ha vuelto a rastrear.

**Inspección del 03-12 (titular), antes de solicitar:**

| Campo | Valor |
|---|---|
| Estado | Rastreada: actualmente sin indexar |
| Último rastreo | **14-09-2026 07:35:05** (Googlebot smartphones) |
| ¿Rastreo / indexación permitidos? | Sí / Sí. Obtención correcta |
| Canónica declarada | La propia URL |
| Canónica de Google | La propia URL («URL inspeccionada») |
| Página de referencia | `/comunidades-vecinos/san-fernando-de-henares/` |
| Sitemaps | «Error temporal de procesamiento» (el vaivén de siempre) |

Lectura:

- **Google la ha sacado del índice sin volver a visitarla.** Su única visita es del 14-09. Lo que ha cambiado es la valoración de Google, no la página ni lo que Google sabe de ella. Encaja con una página que lleva tiempo sin señales (sin rastreo nuevo y, probablemente, sin impresiones; no se ha comprobado) y que Google deja caer en una revisión de su índice.
- **No es un problema de canónica ni de duplicado.** Google tiene la propia URL como canónica.
- **Salió entre el 16-11 y el 30-11.** El informe del 16-11 daba 0 rastreadas sin indexar; el del 30-11, esta.
- **Coincide con M1 en lo esencial:** las dos son combinadas de San Fernando cuyo único rastreo era el del 14-09. A M1 le pasó perder las impresiones; a esta, perder el índice. No prueba nada, pero refuerza la pregunta de M1: ¿una página que Google no visita desde la publicación va perdiendo peso?
- Después de solicitar, la inspección sigue dando los mismos datos. Es lo normal: el informe muestra lo que hay en el índice y no cambia hasta el rastreo.

**Qué no se sabe:** desde qué día exacto está fuera, y si tenía impresiones antes de salir. Se mira en Rendimiento el 06-12, filtrando por esta URL desde el 13-09.

**Vigilar las otras combinadas sin rastreo desde el 14-09.** En la foto de partida eran 13. Si alguna más sale del índice, ya no es un caso suelto. El 06-12 se inspeccionan las que sigan con último rastreo del 14-09, incluida `/reformas-integrales/coslada/` (se inspecciona, pero no se solicita: es el control de M1).

**Qué se hace.**

1. Inspeccionarla, como mucho el 06-12: estado, último rastreo, canónica declarada y de Google, página de referencia. Si sale «Google no reconoce esta URL», repetir copiando la URL del sitemap.
2. **Aprobado por el titular el 03-12:** solicitar su indexación una vez. Las 4 rastreadas sin indexar de la fase 1 entraron todas tras solicitarla. No cambia la web y no es una de las 4 páginas congeladas. Se anota como cambio.
3. **Su contenido no se toca durante la fase.** La genera `src/pages/[servicio]/[barrio].astro`, la misma plantilla que M1, congelada hasta el cierre de M1. Si Google la vuelve a descartar después de solicitarla, la causa es el contenido o la demanda, y se estudia en la fase 3.

**Efecto en las cuentas de la fase.** Las combinadas indexadas bajan a **47 de 48**. La predicción 3 («ninguna de las 27 pasa a rastreada sin indexar») no se ve afectada, porque se refiere a las de las tandas, pero queda anotado que la señal ha aparecido fuera de ellas.

**06-12.** Indexada, rastreada el 03-12 a las 13:53:25. Vuelve al índice tras la solicitud, como las 4 rastreadas sin indexar de la fase 1. De las otras combinadas que llevaban sin visita desde el 14-09, ninguna ha salido del índice. Lo práctico queda resuelto. La causa no se sabe: si vuelve a salir, se estudia en la fase 3. Pendiente para el 13-12: su Rendimiento desde el 13-09, para saber si tenía impresiones antes de salir. Detalle en «Revisión del 06-12».

## Prueba controlada

Estado en cada revisión: D = descubierta, R = rastreada sin indexar, I = indexada. Junto al estado, la fecha del último rastreo. «No reconocida» = Inspección de URL dice «Google no reconoce esta URL».

La columna «Día 3» recoge la revisión del 04-11-2026 para todas las URL, aunque A7 y A8 llevaban solo 1 día desde su solicitud. Se anotan así porque ya habían cambiado de estado.

La columna «Día 7» recoge la revisión del 08-11-2026 para todas las URL. Es el día 7 exacto de A1 a A6 y de R2 a R4; para A7 y A8 es el día 5 y para R1 el día 12 aproximadamente.

La columna «Día 14» recoge la revisión del 15-11-2026. Es el día 14 exacto de A1 a A6 y de R2 a R4; para A7 y A8 es el día 12 y para R1 el 19 aproximadamente.

La columna «Día 21» recoge la revisión del 22-11-2026. Es el día 21 exacto de A1 a A6 y de R2 a R4; para A7 y A8 es el día 19 y para R1 el 26 aproximadamente.

| # | URL | Grupo | Solicitada | Día 3 | Día 7 | Día 14 | Día 21 |
|---|---|---|---|---|---|---|---|
| A1 | `/reformas-integrales/torrejon-de-ardoz/` | A | 1-11 14:32 | I (1-11 14:34) | I (1-11 14:34) | I (1-11 14:34) | I (1-11 14:34) |
| A2 | `/reforma-banos/torrejon-de-ardoz/` | A | 1-11 14:34 | I (1-11 14:36) | I (1-11 14:36) | I (1-11 14:36) | I (15-11 01:28) |
| A3 | `/reformas-integrales/guadalajara/` | A | 1-11 14:39 | I (1-11 14:36) | I (1-11 14:36) | I (1-11 14:36) | I (1-11 14:36) |
| A4 | `/reforma-pisos/guadalajara/` | A | 1-11 14:41 | I (1-11 14:44) | I (1-11 14:44) | I (1-11 14:44) | I (1-11 14:44) |
| A5 | `/reforma-cocinas/alcala-de-henares/` | A | 1-11 14:42 | I (1-11 14:44) | I (1-11 14:44) | I (1-11 14:44) | I (1-11 14:44) |
| A6 | `/locales-comerciales/alcala-de-henares/` | A | 1-11 14:44 | I (1-11 14:46) | I (1-11 14:46) | I (1-11 14:46) | I (1-11 14:46), al volver a inspeccionarla; la primera inspección dio «No reconocida» |
| A7 | `/reforma-banos/coslada/` | A | 3-11 17:55 | I (3-11 17:58) | I (3-11 17:58) | I (3-11 17:58) | I (3-11 17:58) |
| A8 | `/reforma-cocinas/coslada/` | A | 3-11 17:58 | I (3-11 17:58) | I (3-11 17:58) | I (3-11 17:58) | I (3-11 17:58) |
| C1 | `/reforma-pisos/coslada/` | Control | n/a | D | No reconocida | No reconocida | D |
| C2 | `/reforma-cocinas/torrejon-de-ardoz/` | Control | n/a | D | D | D | D |
| C3 | `/reforma-pisos/torrejon-de-ardoz/` | Control | n/a | D | No reconocida | D | D |
| C4 | `/locales-comerciales/torrejon-de-ardoz/` | Control | n/a | D | No reconocida | No reconocida | D |
| C5 | `/reformas-integrales/alcala-de-henares/` | Control | n/a | D | No reconocida | D | D |
| C6 | `/reforma-banos/alcala-de-henares/` | Control | n/a | No reconocida | D | D | No reconocida |
| C7 | `/reforma-banos/guadalajara/` | Control | n/a | D | D | D | No reconocida |
| C8 | `/reforma-cocinas/guadalajara/` | Control | n/a | No reconocida | No reconocida | D | D |
| C9 | `/locales-comerciales/guadalajara/` | Control | n/a | D | D | No reconocida | No reconocida |
| R1 | `/servicios/reforma-banos/` | Rastreadas | ~27-10 | I (26-10 19:25) | I (26-10 19:25) | I (26-10 19:25) | I (16-11 19:10) |
| R2 | `/zonas/coslada/` | Rastreadas | 1-11 | I (1-11 14:24) | I (1-11 14:24) | I (1-11 14:24) | I (1-11 14:24) |
| R3 | `/zonas/meco/` | Rastreadas | 1-11 | I (1-11 14:24) | I (1-11 14:24) | I (1-11 14:24) | I (1-11 14:24) |
| R4 | `/contacto/` | Rastreadas | 1-11 | I (1-11 14:23) | I (1-11 14:23) | I (1-11 14:23) | I (1-11 14:23) |

## Lectura del día 3 (04-11-2026)

**Resultado:** 12 de 12 URL solicitadas están indexadas (8 del grupo A, 4 rastreadas). De las 9 del control, ninguna lo está: 7 siguen en «Descubierta» y 2 aparecen como «Google no reconoce esta URL».

| Grupo | Indexadas | Detalle |
|---|---|---|
| A (solicitadas) | 8 de 8 | Canónica de Google: la propia URL en las 8 |
| Rastreadas (solicitadas) | 4 de 4 | R1 ya lo estaba el 26-10; R2 a R4 desde el 01-11 |
| Control (sin tocar) | 0 de 9 | 7 «Descubierta», sin último rastreo (N/D); 2 «No reconocida» |

**Qué se observa**

- **El rastreo ocurre en minutos tras la solicitud.** En A1 a A8 el último rastreo cae entre 2 y 14 minutos después de la hora anotada de la solicitud, salvo A3: rastreada a las 14:36:06, 3 minutos antes de la hora anotada (14:39). Puede ser un desajuste en la hora anotada. A7 y A8 comparten rastreo (3-11 17:58:26).
- **Indexadas con la propia URL como canónica.** Ninguna de las 12 se trata como duplicado de otra. En concreto, `/zonas/coslada/` no se ha fundido con `/reformas-integrales/coslada/`: la hipótesis del hallazgo 7 no se confirma y la acción 4 (H1 de zona) no pasa por delante.
- **El control sigue sin rastrear.** Ninguna de las 9 tiene fecha de último rastreo.
- **Dos URL de control, `/reforma-banos/alcala-de-henares/` (C6) y `/reforma-cocinas/guadalajara/` (C8), figuran como «Google no reconoce esta URL» y sin sitemap de referencia.** Las dos están en el sitemap publicado (comprobado el 04-11 en `sitemap-0.xml`, 70 URL). Es una anomalía: el 01-11 el sitemap figuraba con 70 páginas descubiertas. Puede ser un retraso de la herramienta de inspección. Pendiente de repetir en el día 7 antes de sacar conclusiones.
- **«Error temporal de procesamiento» en el campo Sitemaps** de 6 URL indexadas (A1, A2, A6, A8, R1, R4). Afecta solo a la sección de detección de la inspección. Su indexación y rastreo salen correctos. No se actúa mientras no se repita.

**Matices de lo que no se puede afirmar todavía**

- La diferencia 12/12 frente a 0/9 es clara, pero los grupos no se eligieron al azar y el control lleva solo 3 días sin tocar.
- Indexada no es posicionada. Sin impresiones aún no se sabe si estas páginas aparecen en resultados. Hay que mirar Rendimiento en el día 7 y el 14.
- El resultado apoya que el cuello de botella es el rastreo de Google, no el contenido ni la canónica.

## Lectura del día 7 (08-11-2026)

**Resultado:** sin cambios en la prueba. Las 12 URL solicitadas siguen indexadas y ninguna se ha vuelto a rastrear. De las 9 de control no se ha rastreado ninguna: 4 en «Descubierta» y 5 en «Google no reconoce esta URL».

| Grupo | Día 3 | Día 7 | Detalle |
|---|---|---|---|
| A (solicitadas) | 8 de 8 indexadas | 8 de 8 indexadas | Mismas fechas de rastreo que el día 3 |
| Rastreadas (solicitadas) | 4 de 4 indexadas | 4 de 4 indexadas | Mismas fechas de rastreo que el día 3 |
| Control (sin tocar) | 0 de 9 rastreadas | 0 de 9 rastreadas | 7 D + 2 no reconocidas el día 3; 4 D + 5 no reconocidas el día 7 |

**Qué se observa**

- **El grupo A se mantiene.** Ninguna de las 8 ha pasado a «Rastreada: actualmente sin indexar» en la semana siguiente a su indexación. Es la señal que habría indicado un problema de contenido, y de momento no aparece.
- **«No reconocida» va y viene.** El día 3 lo eran C6 y C8. El día 7, C6 vuelve a «Descubierta» y pasan a «No reconocida» C1, C3, C4 y C5, además de C8. Una URL que Google conocía no se olvida y se vuelve a descubrir en cuatro días. Lo más probable es que la herramienta de inspección responda de forma inconsistente para URL que nunca se han rastreado. A efectos de la prueba, «Descubierta» y «No reconocida» cuentan igual: sin rastrear.
- **Google apenas pasa por su cuenta.** Seis solicitudes de rastreo nuevas en siete días. Sin una solicitud manual, las combinadas pendientes no reciben visita.
- **El informe de páginas va retrasado.** Sigue con las cifras del 23-10. La Inspección de URL es la fuente para la prueba, como indica el plan.

**Datos complementarios (anotados el 08-11)**

- **Informe de páginas:** última actualización el 23-10-2026. No va retrasado unos días: no se ha refrescado en 16 días. Las cifras del 01-11 y del 08-11 son la foto del 23-10.
- **301 de estadísticas de rastreo:** los ejemplos son `http://trazzo360.es/` el 13-09 y el 14-09. Configuración del lanzamiento, nada que corregir (detalle en «Estadísticas de rastreo a 08-11-2026»).
- **Sitemap:** última lectura el 06-11-2026. Google lo vuelve a leer cada 9 días más o menos y aun así no rastrea las combinadas pendientes: el sitemap no es el freno.

**Rendimiento de las URL solicitadas** (Search Console → Rendimiento, filtro por página).

El rango de fechas no quedó anotado. Para A1 a A8 y R2 a R4 da casi igual: no estaban indexadas antes del 01-11 (A7 y A8, del 03-11), así que sus impresiones son de los últimos 5 a 7 días con cualquier rango. Para R1, indexada el 26-10, sí influye. No se anotaron los clics.

| # | URL | Impresiones | Posición |
|---|---|---|---|
| A1 | `/reformas-integrales/torrejon-de-ardoz/` | 96 | 68,1 |
| A2 | `/reforma-banos/torrejon-de-ardoz/` | 51 | 69,6 |
| A3 | `/reformas-integrales/guadalajara/` | 95 | 49,7 |
| A4 | `/reforma-pisos/guadalajara/` | 53 | 66,0 |
| A5 | `/reforma-cocinas/alcala-de-henares/` | 25 | 60,0 |
| A6 | `/locales-comerciales/alcala-de-henares/` | Sin datos | |
| A7 | `/reforma-banos/coslada/` | 36 | 71,4 |
| A8 | `/reforma-cocinas/coslada/` | 30 | 68,9 |
| R1 | `/servicios/reforma-banos/` | 60 | 72,7 |
| R2 | `/zonas/coslada/` | 205 | 72,5 |
| R3 | `/zonas/meco/` | 43 | 52,4 |
| R4 | `/contacto/` | Sin datos | |

Lectura:

- **Indexar ya da visibilidad.** 7 de las 8 combinadas del grupo A tienen impresiones en su primera semana: 386 en total. Antes de la solicitud tenían cero. Las 9 de control siguen sin poder tenerlas.
- **Visibles no es posicionadas.** Las posiciones van de 49,7 a 71,4, en la misma franja que el resto del sitio (56 a 88 en la foto de partida). Son páginas 5 a 7 de resultados: impresiones de cola larga, no de clics.
- **La mejor es A3** (`/reformas-integrales/guadalajara/`, posición 49,7), y entre las rastreadas, `/zonas/meco/` (52,4).
- **A6 sin datos.** Puede ser que haya poca demanda de locales en Alcalá o que aún no aparezca en ninguna consulta. Se vuelve a mirar el día 14.
- **`/zonas/coslada/` pasa de 0 a 205 impresiones** (0 el 01-11, sin indexar). Ya se puede repetir la comparación con `/reformas-integrales/coslada/` de la sección «Consultas de Coslada». La línea base pedía hacerlo a las 2 a 4 semanas de la indexación: del 15-11 al 29-11.
- **`/contacto/` sin datos.** Es lo esperado: no responde a ninguna búsqueda.

**Qué no se puede afirmar todavía**

- Faltan 14 días de control. La diferencia es clara (12 de 12 frente a 0 de 9), pero el plan fija la lectura en el día 21.
- Una semana de impresiones con posiciones por encima de 50 no dice cómo evolucionará el posicionamiento. Sirve para ver que la página aparece, no cuánto tráfico traerá.

**Próximas revisiones:** día 14 el 15-11 (inspección de las 21 URL, consulta de San Fernando, rendimiento de las 12 solicitadas con el rango de fechas anotado, y primera comparación de consultas entre `/zonas/coslada/` y `/reformas-integrales/coslada/`) y día 21 el 22-11 (inspección, informe de páginas, estadísticas de rastreo y lectura final).

## Lectura del día 14 (15-11-2026)

**Resultado:** la prueba sigue sin cambios. Las 12 URL solicitadas siguen indexadas, con la propia URL como canónica de Google y sin rastreo nuevo desde su solicitud. De las 9 de control no se ha rastreado ninguna: 6 están en «Descubierta» y 3 en «Google no reconoce esta URL».

| Grupo | Día 7 | Día 14 | Detalle |
|---|---|---|---|
| A (solicitadas) | 8 de 8 indexadas | 8 de 8 indexadas | Mismas fechas de rastreo que el día 3. Canónica de Google: la propia URL en las 8 |
| Rastreadas (solicitadas) | 4 de 4 indexadas | 4 de 4 indexadas | Mismas fechas de rastreo que el día 3 |
| Control (sin tocar) | 0 de 9 rastreadas | 0 de 9 rastreadas | 4 D + 5 no reconocidas el día 7; 6 D + 3 no reconocidas el día 14 |

**Qué se observa**

- **El informe de páginas se ha puesto al día.** Se actualizó el 09-11, por primera vez desde el 23-10. Da 43 indexadas y 33 sin indexar, con 27 descubiertas y 0 rastreadas sin indexar. Son exactamente las cifras que se estimaron el 04-11 con la Inspección de URL, así que las dos fuentes coinciden.
- **Las 27 descubiertas son las pendientes.** Son las 9 de control y las 18 que quedaban fuera de la prueba (P1 a P18), es decir, la lista de «Orden de solicitud a partir del día 21».
- **Ninguna solicitada ha pasado a «Rastreada: actualmente sin indexar».** Lo dicen la inspección de las 12 y el informe de páginas, que da 0 en ese motivo. Dos semanas después de indexarlas, Google no ha descartado ninguna por contenido.
- **Google no ha vuelto a ninguna de las 12.** Todas conservan la fecha de rastreo de su solicitud. Encaja con las 2 solicitudes de rastreo nuevas en una semana: sin solicitud manual, Google no pasa.
- **El estado «No reconocida» sigue yendo y viniendo.** C3, C5 y C8 vuelven a «Descubierta» y C9 pasa a «No reconocida». Se confirma lo que se vio el día 7: es un vaivén de la herramienta con URL que nunca se han rastreado. En la práctica, los dos estados significan lo mismo: sin rastrear.
- **El «Error temporal de procesamiento» del campo Sitemaps también va y viene.** El día 14 aparece en A1 y A7. El día 3 aparecía en A1, A2, A6 y A8. No afecta a la indexación, así que se confirma que no hay que actuar.

**Rendimiento de las URL solicitadas** (Search Console → Rendimiento, filtro por página, del 01-11-2026 al 12-11-2026). El rango acaba el 12-11 por el retraso habitual de los datos de Search Console. Para A7 y A8, indexadas el 03-11, son 10 días de datos. No se anotaron los clics, ni hoy ni el día 7.

| # | URL | Impresiones día 7 | Impresiones día 14 | Posición día 7 | Posición día 14 |
|---|---|---|---|---|---|
| A1 | `/reformas-integrales/torrejon-de-ardoz/` | 96 | 188 | 68,1 | 62,2 |
| A2 | `/reforma-banos/torrejon-de-ardoz/` | 51 | 113 | 69,6 | 72,4 |
| A3 | `/reformas-integrales/guadalajara/` | 95 | 186 | 49,7 | 51,7 |
| A4 | `/reforma-pisos/guadalajara/` | 53 | 102 | 66,0 | 67,5 |
| A5 | `/reforma-cocinas/alcala-de-henares/` | 25 | 60 | 60,0 | 56,4 |
| A6 | `/locales-comerciales/alcala-de-henares/` | Sin datos | 1 | | 1 |
| A7 | `/reforma-banos/coslada/` | 36 | 167 | 71,4 | 67,3 |
| A8 | `/reforma-cocinas/coslada/` | 30 | 110 | 68,9 | 65,7 |
| R1 | `/servicios/reforma-banos/` | 60 | 93 | 72,7 | 69,7 |
| R2 | `/zonas/coslada/` | 205 | 445 | 72,5 | 73,6 |
| R3 | `/zonas/meco/` | 43 | 95 | 52,4 | 50,3 |
| R4 | `/contacto/` | Sin datos | Sin datos | | |

Lectura:

- **Las impresiones se han más que duplicado.** El grupo A pasa de 386 a 927. El rango del día 7 no se anotó y el del día 14 lo incluye, así que no se puede separar la segunda semana de la primera. Lo que sí se ve es que las páginas siguen apareciendo y no se apagan tras el primer empujón.
- **El mayor salto es el de Coslada.** A7 pasa de 36 a 167 y A8 de 30 a 110. El día 7 solo llevaban 5 días indexadas, así que parte del salto se explica porque ahora se miden más días.
- **Las posiciones apenas se mueven.** Van de 50,3 a 73,6, es decir, de la página 5 a la 8 de resultados. Las variaciones de 2 a 6 puestos caben en el ruido de una media acumulada.
- **`/zonas/meco/` tiene la mejor posición medida (50,3) y A3 la segunda (51,7).** Se mantiene que Meco vaya antes que Camarma en el orden de solicitud.
- **`/zonas/coslada/` es la URL más vista: 445 impresiones.** Abajo se comparan sus consultas con las de la combinada.
- **A6 tiene una sola impresión, y con una impresión la posición 1 no significa nada.** Se mantiene lo del día 7: apenas hay demanda que la muestre.

**Rango de fechas de las consultas: últimos 3 meses** (confirmado por el titular el 15-11). No es el mismo rango que la tabla de rendimiento (01-11 a 12-11). Los datos ya lo indicaban:

- En `/reformas-integrales/coslada/`, «reformas integrales coslada» tiene 74 impresiones, frente a 54 en la línea base de 3 meses.
- «reformas en coslada» sale idéntica en las dos fechas: 25 impresiones, posición 77,2.
- En San Fernando, «reformas integrales en san fernando de henares» tiene en la combinada las mismas 5 impresiones en posición 24 que el 04-11.

Para `/zonas/coslada/` el rango da igual, porque no tenía impresiones antes del 01-11. Para las otras tres páginas sí importa: sus cifras incluyen las semanas anteriores a la prueba. En la combinada de Coslada, la diferencia con la línea base es lo que ha sumado desde el 01-11 aproximadamente.

**Consultas de Coslada: zona frente a combinada** (primera repetición de la línea base del 01-11).

`/zonas/coslada/` aparece en 34 consultas, que suman 240 impresiones. `/reformas-integrales/coslada/` aparece en 23 consultas, con 368. Comparten 18. Esta tabla recoge las compartidas con 8 o más impresiones en alguna de las dos, más «empresa de reformas coslada», que es la keyword asignada a la zona en `keyword-map.md`:

| Consulta | Tipo | Zona: imp. | Zona: pos. | Integrales: imp. | Integrales: pos. | Integrales, línea base |
|---|---|---|---|---|---|---|
| reformas coslada | Genérica | 27 | 88,7 | 2 | 78,5 | Fuera del top 10 |
| empresa de reformas coslada | Genérica (keyword de la zona) | 12 | 81,8 | | | |
| reformas en coslada | Genérica | 18 | 84,9 | 25 | 77,2 | 25 |
| reformas en general coslada | Genérica | 11 | 77,3 | 12 | 67,8 | 9 |
| reformas casas coslada | Genérica | 8 | 84,4 | 38 | 65,3 | 33 |
| reformas baratas coslada | Genérica (precio) | 10 | 83,8 | 41 | 89,4 | 31 |
| reformas integrales coslada | Servicio | 22 | 82,2 | 74 | 73,3 | 54 |
| empresa reformas integrales coslada | Servicio | 9 | 84,9 | 31 | 71,6 | 29 |
| reformas de pisos coslada | Otro servicio (pisos) | 10 | 78,2 | 51 | 68,1 | 39 |
| reformas pisos coslada | Otro servicio (pisos) | 10 | 87,0 | 45 | 69,4 | 33 |
| comparar presupuestos de reformas coslada | Informacional (precio) | 8 | 96,3 | 9 | 51,3 | 8 |
| reformar escaleras sin obra coslada | Otra intención | 7 | 83,9 | 10 | 74,5 | 9 |

Lectura:

- **Las dos páginas se solapan.** Más de la mitad de las consultas de la zona (18 de 34) también aparecen en la combinada. La zona todavía no tiene un terreno propio.
- **En las genéricas, la zona empieza a entrar.** «reformas coslada» va casi entera a la zona (27 frente a 2) y «empresa de reformas coslada» solo a la zona. En «reformas en coslada» la combinada no ha sumado ninguna impresión desde la línea base, mientras que la zona suma 18. Esa es la dirección que marca `keyword-map.md`. Sin embargo, la zona sale peor posicionada que la combinada en casi todas las consultas que comparten.
- **La combinada crece en su consulta y en las ajenas.** En reforma integral, su consulta de servicio, pasa de 54 a 74 y de 29 a 31. También crece en pisos (de 39 a 51 y de 33 a 45) y en genéricas como «reformas casas» y «reformas baratas».
- **Las consultas de pisos no tienen dueño.** Se las reparten la zona y la combinada de integrales porque `/reforma-pisos/coslada/` (C1) sigue sin rastrear. Se volverá a mirar cuando C1 entre con la tanda 1.
- **La zona recoge consultas de todos los servicios**: baños, locales, oficinas, comunidades y cocinas. Es lo esperable en un hub. Salvo «reformar baño sin obras coslada» (5 impresiones, posición 29,2), todas están por encima de la posición 70.
- **No hay base para cambiar nada.** Con posiciones entre 65 y 97, casi todo puede ser rotación entre las páginas 7 y 10. Se repite la comparación el día 21 y a las 4 semanas (29-11).

**San Fernando: consultas de la zona y de la combinada** (pasos 1 y 2 de «Qué mirar» en la hipótesis de San Fernando).

`/zonas/san-fernando-de-henares/` aparece en 20 consultas, con 232 impresiones en total:

| Tipo de consulta | Consultas | Impresiones | Ejemplos (impresiones, posición) |
|---|---|---|---|
| Genérica, el papel del hub | 7 | 152 | «reformas san fernando de henares» (107, 80,3); «reformas en san fernando de henares» (29, 48,9) |
| Reforma integral | 6 | 51 | «reformas integrales san fernando de henares» (28, 71,5); «empresa de reformas integrales en san fernando de henares» (7, 19,0) |
| Otros servicios | 7 | 29 | «reformas pisos en san fernando de henares» (4, 9,5); «reformas oficinas en san fernando de henares» (5, 10,0); «reformar piso san fernando de henares» (8, 32,6) |

`/reformas-integrales/san-fernando-de-henares/` aparece en 4 consultas, con 14 impresiones. Comparación en las consultas de reforma integral:

| Consulta | Zona (imp., pos.) | Combinada (imp., pos.) | 04-11 |
|---|---|---|---|
| empresa de reformas integrales en san fernando de henares | 7, 19,0 | 6, 12,8 | |
| reformas integrales en san fernando de henares | 5, 24,4 | 5, 24,0 | Zona 2, 18 · combinada 5, 24 |
| reformas integrales san fernando de henares | 28, 71,5 | No aparece | |
| empresa reformas integrales san fernando de henares | 7, 34,4 | No aparece | |
| reformas integrales corredor del henares | No aparece | 2, 32,5 | |
| reformas chalets en san fernando de henares | 1, 26,0 | 1, 5,0 | |

Lectura:

- **En cifras, se alcanza la señal de la hipótesis.** La zona suma 51 impresiones en consultas de reforma integral y la combinada 14. El umbral era de 10 o más durante varias semanas, alternando con la combinada.
- **Pero el reparto no es el que predecía la hipótesis.** El 04-11 la zona salía mejor que la combinada (18 frente a 24). Hoy, en las consultas que comparten, la combinada está igual o mejor (12,8 frente a 19,0; 24,0 frente a 24,4). La consulta de integral con más volumen de la zona (28 impresiones) está en la posición 71,5, lejos de competir con la combinada.
- **No está claro que el cambio previsto ataque la causa.** El cambio era meter «Empresa de reformas en {zona}» en el H1. Pero la consulta de servicio en la que mejor sale la zona empieza precisamente por «empresa de reformas…» («empresa de reformas integrales en san fernando de henares», 19,0). Añadir «empresa» al H1 podría acercar la zona a esas consultas en vez de alejarla. El cambio puede seguir valiendo para cumplir el canon de `ANATOMIAS-CANONICAS.md`, pero no está demostrado como remedio de la alternancia.
- **San Fernando sigue siendo donde el sitio tiene tracción.** Entre las dos páginas hay 8 pares consulta-página por debajo de la posición 25. En Coslada solo hay dos: «precio reforma coslada» (16,6) y «coslada» (4,0, 1 impresión).

**Decisión: el H1 no se toca antes del día 21.** `/zonas/coslada/` y `/zonas/meco/` siguen en la prueba hasta el 22-11, y los datos no muestran que el H1 sea la causa. Se vuelve a mirar con la lectura del día 21. Si entonces se decide cambiarlo, irá con su DEC en `DECISION-REGISTER.md`.

**Qué falta todavía**

- Los clics por URL. No se han anotado ni el día 7 ni el 14; se anotan el día 21. Total del sitio a 15-11: **9 clics**, frente a 3 en la foto de partida (23-10). El rango de ese total no quedó anotado.
- Para el día 21, sacar las consultas de las cuatro páginas (las dos de Coslada y las dos de San Fernando) con el mismo rango y anotarlo. Desde el 01-11 es la opción que permite comparar la zona de Coslada con la combinada en igualdad de condiciones.

**Qué no se puede afirmar todavía**

- Falta una semana de control. La diferencia sigue siendo clara (12 de 12 frente a 0 de 9), pero la lectura que cuenta es la del día 21.
- Con posiciones por encima de 50, las impresiones no se traducen en visitas. Dicen que las páginas aparecen, no cuánto tráfico van a traer.

**Próxima revisión:** día 21, el 22-11. Incluye la inspección de las 21 URL, el informe de páginas, las estadísticas de rastreo, el rendimiento con clics, las consultas de Coslada y San Fernando con rango anotado, y la lectura final. Si da la primera fila de la tabla del plan, ese mismo día se envía la tanda 1.

## Lectura del día 21 (22-11-2026)

**Resultado: primera fila de la tabla del plan.** Las 8 del grupo A siguen indexadas, con la propia URL como canónica, y ninguna ha pasado a «Rastreada: actualmente sin indexar». De las 9 de control no se ha rastreado ninguna en 21 días: 6 están en «Descubierta» y 3 en «Google no reconoce esta URL». A6 salió primero como «No reconocida» y, al volver a inspeccionarla el mismo día, como indexada (detalle debajo). La web no ha cambiado durante la prueba: no hay commits en `src/`, `public/` ni `astro.config.mjs` desde el 01-11.

| Grupo | Día 14 | Día 21 | Detalle |
|---|---|---|---|
| A (solicitadas) | 8 de 8 indexadas | 8 de 8 indexadas (A6, tras volver a inspeccionarla) | A2 se ha vuelto a rastrear el 15-11 a la 01:28, sin solicitud. Las otras 6 conservan la fecha de su solicitud |
| Rastreadas (solicitadas) | 4 de 4 indexadas | 4 de 4 indexadas | R1 se ha vuelto a rastrear el 16-11 a las 19:10, sin solicitud |
| Control (sin tocar) | 0 de 9 rastreadas | 0 de 9 rastreadas | 6 D + 3 no reconocidas (C6, C7, C9) |

**A6 (`/locales-comerciales/alcala-de-henares/`): «Google no reconoce esta URL»**

- El día 14 estaba indexada, con rastreo del 1-11 a las 14:46. El 22-11 la inspección da todo N/D: sin sitemap de referencia, sin rastreo y sin canónica.
- No es lo que ocurre cuando Google retira una página por su contenido. En ese caso la pasaría a «Rastreada: actualmente sin indexar» y conservaría la fecha de rastreo.
- La web está bien. Comprobado el 22-11 con `curl`: responde 200, la canónica apunta a sí misma, no tiene meta robots, está en `sitemap-0.xml` (70 URL) y `robots.txt` solo bloquea `/gracias/`.
- El informe de páginas del 16-11 sigue dando 43 indexadas. Si A6 hubiera salido del índice antes de esa fecha, serían 42.
- Rendimiento: 1 impresión del 01-11 al 20-11, la misma que el día 14.
- **Lectura:** lo más probable es el mismo vaivén de la herramienta que se ha visto en el control, o que la URL inspeccionada no fuera exactamente esta. Pero hasta ahora el vaivén solo había afectado a URL que nunca se habían rastreado, así que no se da por hecho.
- **Qué hacer:** volver a inspeccionarla, copiando la URL del sitemap. Si sigue «No reconocida», pulsar «Probar URL publicada» y solicitar la indexación. No es repetir una solicitud de tanda: es recuperar una URL que estaba indexada. Se anota como cambio.
- **Resuelto el 22-11:** al volver a inspeccionarla sale indexada, con último rastreo el 1-11-2026 a las 14:46:21, el mismo de siempre. Era un fallo de la herramienta. No se solicita. Queda dicho que el vaivén también puede afectar a URL ya rastreadas e indexadas: una «No reconocida» suelta no se da por buena sin repetir la inspección.

**Qué se observa**

- **Google empieza a volver solo, pero poco.** A2 (15-11) y R1 (16-11) tienen un rastreo nuevo sin solicitud, los primeros de la prueba. Las estadísticas suben 23 solicitudes en la semana, frente a 6 y 2 en las anteriores, y el sitemap se leyó el 18-11. Aun así, ninguna de las 27 descubiertas ha recibido visita.
- **El control no se mueve en 21 días.** Al ritmo de rastreo propio de Google, esas 27 combinadas no tienen fecha de entrada.
- **El informe de páginas se actualizó el 16-11** y da las mismas cifras que el 09-11.
- **El «Error temporal de procesamiento» del campo Sitemaps** aparece ahora en A1 a A5 y en A7. En A8 sale el `sitemap-index.xml`. Sigue sin afectar a la indexación.

**Rendimiento de las URL solicitadas** (Search Console → Rendimiento, filtro por página, del 01-11-2026 al 20-11-2026). Los clics no se han anotado.

| # | URL | Impresiones día 14 | Impresiones día 21 | Posición día 14 | Posición día 21 |
|---|---|---|---|---|---|
| A1 | `/reformas-integrales/torrejon-de-ardoz/` | 188 | 306 | 62,2 | 66,6 |
| A2 | `/reforma-banos/torrejon-de-ardoz/` | 113 | 187 | 72,4 | 71,6 |
| A3 | `/reformas-integrales/guadalajara/` | 186 | 391 | 51,7 | 61,0 |
| A4 | `/reforma-pisos/guadalajara/` | 102 | 140 | 67,5 | 68,6 |
| A5 | `/reforma-cocinas/alcala-de-henares/` | 60 | 90 | 56,4 | 60,5 |
| A6 | `/locales-comerciales/alcala-de-henares/` | 1 | 1 | 1 | 1 |
| A7 | `/reforma-banos/coslada/` | 167 | 217 | 67,3 | 63,4 |
| A8 | `/reforma-cocinas/coslada/` | 110 | 187 | 65,7 | 63,3 |
| R1 | `/servicios/reforma-banos/` | 93 | 90 | 69,7 | 70,4 |
| R2 | `/zonas/coslada/` | 445 | 709 | 73,6 | 69,1 |
| R3 | `/zonas/meco/` | 95 | 175 | 50,3 | 46,5 |
| R4 | `/contacto/` | Sin datos | 5 | | 2 |

Lectura:

- **Las impresiones se estabilizan.** El grupo A pasa de 927 a 1.519. Son 592 en los 8 días del 13-11 al 20-11 (74 al día), frente a 927 en los 12 primeros (77 al día). Ni crecen ni se apagan.
- **Las posiciones siguen entre 46 y 72.** A3 baja de 51,7 a 61,0, pero sus 205 impresiones nuevas salen hacia la posición 69: aparece en más consultas y más lejos. No se lee como una caída.
- **`/zonas/meco/` sigue teniendo la mejor posición medida: 46,5.**
- **`/zonas/coslada/` sigue siendo la URL más vista: 709 impresiones.** Sus consultas visibles suman 463: el resto son consultas que Search Console no muestra.
- **R1 baja de 93 a 90 impresiones con un rango más largo.** Si el inicio es el mismo, eso no puede pasar. Lo más probable es que el día 14 se tomara con otro rango. No se saca conclusión de R1.
- **`/contacto/` tiene 5 impresiones en posición 2.** Probablemente sean búsquedas de la marca; no se ha comprobado.

**Consultas: rango y método.** Las cuatro páginas se han sacado con «últimos 3 meses», igual que el día 14. El sitio se publicó el 13-09, así que ese rango recoge toda su historia y no se cae ningún día por el principio. Por eso la diferencia entre el día 14 y el 21 es exactamente lo que se ha sumado en la semana, con el retraso habitual de los datos. De ahí se estima la posición media de las impresiones nuevas: (imp. día 21 × pos. día 21 − imp. día 14 × pos. día 14) / (imp. día 21 − imp. día 14). Como las posiciones vienen redondeadas y las cifras son pequeñas, la estimación puede desviarse varios puestos. Solo se calcula con 5 o más impresiones nuevas.

**Coslada: zona frente a combinada** (segunda repetición de la línea base del 01-11).

`/zonas/coslada/`: 39 consultas, 463 impresiones (34 y 240 el día 14). `/reformas-integrales/coslada/`: 25 consultas, 478 impresiones (23 y 368). Comparten 20 (18 el día 14). Mismas filas que el día 14:

| Consulta | Tipo | Zona día 14 | Zona día 21 | Zona: nuevas (pos. estimada) | Integrales día 14 | Integrales día 21 | Integrales: nuevas (pos. estimada) |
|---|---|---|---|---|---|---|---|
| reformas coslada | Genérica | 27, 88,7 | 36, 87,3 | 9 (~83) | 2, 78,5 | 2, 78,5 | 0 |
| empresa de reformas coslada | Genérica (keyword de la zona) | 12, 81,8 | 19, 70,3 | 7 (~51) | | | |
| reformas en coslada | Genérica | 18, 84,9 | 31, 86,6 | 13 (~89) | 25, 77,2 | 25, 77,2 | 0 |
| reformas en general coslada | Genérica | 11, 77,3 | 16, 81,0 | 5 (~89) | 12, 67,8 | 12, 67,8 | 0 |
| reformas casas coslada | Genérica | 8, 84,4 | 15, 88,1 | 7 (~92) | 38, 65,3 | 40, 67,0 | 2 |
| reformas baratas coslada | Genérica (precio) | 10, 83,8 | 16, 86,3 | 6 (~91) | 41, 89,4 | 43, 90,0 | 2 |
| reformas integrales coslada | Servicio | 22, 82,2 | 42, 69,4 | 20 (~55) | 74, 73,3 | 89, 73,8 | 15 (~76) |
| empresa reformas integrales coslada | Servicio | 9, 84,9 | 17, 71,2 | 8 (~56) | 31, 71,6 | 39, 72,5 | 8 (~76) |
| reformas de pisos coslada | Otro servicio (pisos) | 10, 78,2 | 18, 66,7 | 8 (~52) | 51, 68,1 | 57, 68,5 | 6 (~72) |
| reformas pisos coslada | Otro servicio (pisos) | 10, 87,0 | 18, 74,6 | 8 (~59) | 45, 69,4 | 52, 69,9 | 7 (~73) |
| comparar presupuestos de reformas coslada | Informacional (precio) | 8, 96,3 | 10, 97,5 | 2 | 9, 51,3 | 9, 51,3 | 0 |
| reformar escaleras sin obra coslada | Otra intención | 7, 83,9 | 11, 71,5 | 4 | 10, 74,5 | 10, 74,5 | 0 |

Lectura:

- **Esta semana la zona adelanta a la combinada en reforma integral y en pisos.** En «reformas integrales coslada», la consulta principal de la combinada, la zona suma 20 impresiones nuevas hacia la posición 55 y la combinada 15 hacia la 76. Lo mismo en «empresa reformas integrales coslada» y en las dos de pisos. El día 14 era al revés: la zona salía peor en casi todas las compartidas.
- **En las genéricas, todo va en la dirección de `keyword-map.md`.** La zona suma en todas y la combinada no suma nada en «reformas coslada», «reformas en coslada» ni «reformas en general coslada». La keyword de la zona, «empresa de reformas coslada», mejora: 7 impresiones nuevas hacia la posición 51.
- **En reforma integral pasa lo contrario de lo que asigna `keyword-map.md`.** La consulta de servicio debería ir a la combinada. Es el solapamiento que se buscaba en San Fernando, pero aparece en Coslada. Queda como hipótesis abierta («Coslada: la zona adelanta a la combinada de integrales»).
- **No hay base para cambiar nada.** Es una semana, con posiciones de 50 a 76. Las de pisos siguen sin dueño porque C1 no está rastreada, y C1 entra en la tanda 1. Se repite el 29-11.

**San Fernando: zona frente a combinada.**

`/zonas/san-fernando-de-henares/`: 21 consultas, 336 impresiones (20 y 232 el día 14).

| Tipo de consulta | Consultas | Impresiones día 21 | Impresiones día 14 | Ejemplos día 21 (impresiones, posición) |
|---|---|---|---|---|
| Genérica, el papel del hub | 7 | 219 | 152 | «reformas san fernando de henares» (132, 75,3); «reformas en san fernando de henares» (36, 49,8); «empresa de reformas san fernando de henares» (15, 45,5) |
| Reforma integral | 6 | 79 | 51 | «reformas integrales san fernando de henares» (35, 74,6); «empresa reformas integrales san fernando de henares» (14, 32,9) |
| Otros servicios | 8 | 38 | 29 | «reformar piso san fernando de henares» (14, 38,9); «reformas oficinas en san fernando de henares» (5, 10,0); «reformas pisos en san fernando de henares» (4, 9,5) |

El reparto por tipo del día 14 no dejó anotada cada consulta. Hoy «reforma integral de piso san fernando de henares» cuenta como reforma integral y «reformas chalets en san fernando de henares» como otro servicio. La comparación fiable es consulta a consulta.

`/reformas-integrales/san-fernando-de-henares/`: 4 consultas, 14 impresiones. Son idénticas al día 14, consulta por consulta.

| Consulta | Zona día 14 | Zona día 21 | Combinada día 14 | Combinada día 21 |
|---|---|---|---|---|
| empresa de reformas integrales en san fernando de henares | 7, 19,0 | 7, 19,0 | 6, 12,8 | 6, 12,8 |
| reformas integrales en san fernando de henares | 5, 24,4 | 5, 24,4 | 5, 24,0 | 5, 24,0 |
| reformas integrales san fernando de henares | 28, 71,5 | 35, 74,6 | No aparece | No aparece |
| empresa reformas integrales san fernando de henares | 7, 34,4 | 14, 32,9 | No aparece | No aparece |
| reformas integrales corredor del henares | No aparece | No aparece | 2, 32,5 | 2, 32,5 |
| reformas chalets en san fernando de henares | 1, 26,0 | 1, 26,0 | 1, 5,0 | 1, 5,0 |

Lectura:

- **La alternancia que originó la hipótesis no se repite.** En las dos consultas que comparten, ninguna de las dos páginas suma una impresión en la semana.
- **La zona crece en reforma integral solo donde la combinada no aparece.** Suma 7 impresiones nuevas en «reformas integrales san fernando de henares» (hacia la posición 87) y 7 en «empresa reformas integrales san fernando de henares» (hacia la 31). No le quita nada a la combinada: cubre un hueco.
- **La mejor posición nueva de la zona en integral vuelve a ser una consulta que empieza por «empresa».** Es el mismo argumento del día 14 contra el cambio de H1 como remedio.
- **Las genéricas crecen de 152 a 219.** «reformas san fernando de henares» pasa de 107 a 132 impresiones y de la posición 80,3 a la 75,3. La zona cumple su papel.
- **La combinada no sale en resultados desde el 01-11.** Con el filtro de página y el rango del 01-11 al 20-11, Search Console no da ningún dato para `/reformas-integrales/san-fernando-de-henares/` (comprobado por el titular el 22-11). Sus 14 impresiones de los últimos 3 meses son todas anteriores al 01-11. En esas mismas fechas, la zona ha sumado impresiones en consultas de reforma integral.

**Esto cambia la lectura de la hipótesis.** Ya no es una alternancia entre las dos páginas. Desde el 01-11, en San Fernando solo se muestra la zona para las consultas de reforma integral, y la combinada ha desaparecido de los resultados. Puede ser que Google prefiera la zona para esas consultas, o que a la combinada le pase algo propio. No se sabe cuál de las dos cosas es: la combinada no se ha inspeccionado desde la foto de partida, cuando estaba indexada con último rastreo el 14-09.

**Propuesta sobre la hipótesis de San Fernando:** no cerrarla. Antes de decidir nada sobre el H1, inspeccionar `/reformas-integrales/san-fernando-de-henares/` y anotar si sigue indexada y qué canónica ha elegido Google. Si Google ha elegido la zona como canónica, la canibalización queda confirmada. Si sigue indexada con su propia canónica, se vigila junto con lo de Coslada. La propuesta de esta misma mañana de cerrarla como no confirmada queda retirada.

**Inspección de la combinada (22-11, por el titular):**

| Campo | Valor |
|---|---|
| Estado | Indexada |
| Último rastreo | 14-09-2026 07:42:29 (Googlebot smartphones) |
| Obtención / ¿indexación permitida? | Correcto / Sí |
| Canónica declarada | La propia URL |
| Canónica de Google | La propia URL |
| Página de referencia | `/comunidades-vecinos/san-fernando-de-henares/` |
| Sitemaps | «Error temporal de procesamiento» (el mismo vaivén de siempre) |

Lectura:

- **No hay fusión.** Google no ha tratado la combinada como duplicado de la zona: la tiene indexada con su propia canónica. La canibalización no se confirma por esta vía.
- **Lo que ocurre es una elección de Google al ordenar los resultados.** Las dos páginas están en el índice y, desde el 01-11, Google enseña la zona para las consultas de reforma integral. Es la misma tendencia que se ve en Coslada esta semana.
- **La versión que tiene Google es la actual.** Desde el 14-09 el único commit en `src/` es `1fdf69e` (migas de los hubs y anchors «en en» de los hubs de comunidades y locales), que no cambia el contenido de la combinada.
- **Coincidencia anotada, sin atribuirle causa:** las dos combinadas a las que adelanta su zona (integrales de San Fernando e integrales de Coslada) son del lote de 13 que Google rastreó por última vez el 14-09 (dato a 23-10). Las dos zonas que las adelantan se rastrearon el 1-11. Que una página no se haya rastreado en 69 días no debería, por sí solo, hacerla bajar en los resultados, pero hasta ahora nada lo descarta.

**Siguiente paso, según lo previsto:** al no estar fusionada, se vigila junto con Coslada. El H1 no se toca.

**Miniprueba de rastreo (propuesta el 22-11; aprobada por el titular ese mismo día, va como M1 en la tanda 3).** Solicitar la indexación de `/reformas-integrales/san-fernando-de-henares/` en la tanda 3 (24-11), que tiene 7 URL y deja cupo libre. `/reformas-integrales/coslada/` no se toca y hace de control. Si en 2 o 3 semanas la combinada de San Fernando vuelve a salir en sus consultas de integral y la de Coslada no, el rastreo antiguo pesa. Si no cambia nada, se descarta y queda la vía del contenido y el H1. Es una sola URL contra otra: sirve para orientar, no para concluir.

**Clics:** 5 en el total del sitio del 01-11 al 20-11 (anotado por el titular el 22-11). No se puede comparar con los 9 del 15-11, porque el rango de aquel total no quedó anotado. Los clics por URL siguen sin anotarse.

**Qué falta**

- ~~Inspeccionar `/reformas-integrales/san-fernando-de-henares/`.~~ Hecho el 22-11: indexada, con su propia canónica.
- Los clics por URL.

**Siguiente paso** (primera fila del plan): tanda 1 enviada el 22-11 entre las 20:41 y las 20:51, sin aviso de cupo. A6 no se solicitó porque, al volver a inspeccionarla, salía indexada. El estado de P1 antes de solicitarla no quedó anotado.

## Orden de solicitud a partir del día 21 (preparado el 08-11-2026)

Se aplica solo si la lectura del día 21 (22-11) da la primera fila de la tabla del plan: el grupo A rastreado e indexado, el control sin rastrear. Si da cualquier otra, no se ejecuta y se replantea.

**Qué entra.** Las 27 combinadas que siguen pendientes según la foto de partida: las 9 de control (C1 a C9) y las 18 que quedaban fuera de la prueba (P1 a P18: una de San Fernando y todas las pendientes de Azuqueca, Meco y Camarma).

**Orden.** Por municipio, de más a menos búsquedas según el volumen del hub de zona en `docs/keyword-map.md`: Guadalajara 460, Alcalá 280, Coslada 280, Torrejón 260, San Fernando 220, Azuqueca 40, Meco y Camarma sin volumen medible. Meco va antes que Camarma porque `/zonas/meco/` tiene 43 impresiones en posición 52,4 (08-11), la mejor posición de las URL medidas. Camarma no tiene ningún dato.

**Cómo.**

1. Tandas de 10, una por día. Si el cupo se agota antes, se sigue al día siguiente por la primera URL no enviada y se anota.
2. Antes de solicitar, inspeccionar la URL. Si ya está indexada (puede pasar con las de control si Google llega solo), no se solicita: se anota «ya indexada» con la fecha de rastreo.
3. No solicitar dos veces la misma URL.
4. Anotar fecha y hora de cada solicitud en esta tabla y seguir el mismo calendario que el grupo A: inspección a los 3, 7, 14 y 21 días.

| Tanda | # | URL completa | Municipio (búsquedas/mes) | Solicitada | Resultado |
|---|---|---|---|---|---|
| 1 (22-11) | C7 | `https://www.trazzo360.es/reforma-banos/guadalajara/` | Guadalajara (460) | 22-11 20:41 | Día 3 (25-11): I (22-11 20:43:34) |
| 1 (22-11) | C8 | `https://www.trazzo360.es/reforma-cocinas/guadalajara/` | Guadalajara (460) | 22-11 20:42 | Día 3 (25-11): I (25-11 14:10:06) |
| 1 (22-11) | C9 | `https://www.trazzo360.es/locales-comerciales/guadalajara/` | Guadalajara (460) | 22-11 20:44 | Día 3 (25-11): I (22-11 20:45:46) |
| 1 (22-11) | C5 | `https://www.trazzo360.es/reformas-integrales/alcala-de-henares/` | Alcalá de Henares (280) | 22-11 20:45 | Día 3 (25-11): I (25-11 15:48:17) |
| 1 (22-11) | C6 | `https://www.trazzo360.es/reforma-banos/alcala-de-henares/` | Alcalá de Henares (280) | 22-11 20:46 | Día 3 (25-11): I (22-11 20:48:20) |
| 1 (22-11) | C1 | `https://www.trazzo360.es/reforma-pisos/coslada/` | Coslada (280) | 22-11 20:47 | Día 3 (25-11): I (22-11 20:55:45) |
| 1 (22-11) | C2 | `https://www.trazzo360.es/reforma-cocinas/torrejon-de-ardoz/` | Torrejón de Ardoz (260) | 22-11 20:48 | Día 3 (25-11): I (22-11 20:49:37) |
| 1 (22-11) | C3 | `https://www.trazzo360.es/reforma-pisos/torrejon-de-ardoz/` | Torrejón de Ardoz (260) | 22-11 20:49 | Día 3 (25-11): I (22-11 20:51:36) |
| 1 (22-11) | C4 | `https://www.trazzo360.es/locales-comerciales/torrejon-de-ardoz/` | Torrejón de Ardoz (260) | 22-11 20:50 | Día 3 (25-11): I (22-11 20:51:36) |
| 1 (22-11) | P1 | `https://www.trazzo360.es/reforma-cocinas/san-fernando-de-henares/` | San Fernando de Henares (220) | 22-11 20:51 | Día 3 (25-11): I (22-11 20:53:34) |
| 2 (23-11) | P2 | `https://www.trazzo360.es/reformas-integrales/azuqueca-de-henares/` | Azuqueca de Henares (40) | 23-11 23:49:17 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P3 | `https://www.trazzo360.es/reforma-banos/azuqueca-de-henares/` | Azuqueca de Henares (40) | 23-11 23:50:40 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P4 | `https://www.trazzo360.es/reforma-cocinas/azuqueca-de-henares/` | Azuqueca de Henares (40) | 23-11 23:51:28 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P5 | `https://www.trazzo360.es/reforma-pisos/azuqueca-de-henares/` | Azuqueca de Henares (40) | 23-11 23:52:17 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P6 | `https://www.trazzo360.es/locales-comerciales/azuqueca-de-henares/` | Azuqueca de Henares (40) | Sin solicitud anotada; probablemente no se envió (ver «Tanda 2») | 25-11: I (23-11 23:54:48). Página de referencia: mirar el 26-11 |
| 2 (23-11) | P7 | `https://www.trazzo360.es/reformas-integrales/meco/` | Meco (~0) | 23-11 23:53:06 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P8 | `https://www.trazzo360.es/reforma-banos/meco/` | Meco (~0) | 23-11 23:53:45 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P9 | `https://www.trazzo360.es/reforma-cocinas/meco/` | Meco (~0) | 23-11 23:54:33 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P10 | `https://www.trazzo360.es/reforma-pisos/meco/` | Meco (~0) | 23-11 23:55:17 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 2 (23-11) | P11 | `https://www.trazzo360.es/locales-comerciales/meco/` | Meco (~0) | 23-11 23:56:00 | Pendiente: día 3 el 26-11. Estado previo no anotado |
| 3 (24-11) | P12 | `https://www.trazzo360.es/comunidades-vecinos/meco/` | Meco (~0) | 24-11 17:29:33 | Estado previo: No reconocida. 27-11: I (24-11 17:31:02) |
| 3 (24-11) | P13 | `https://www.trazzo360.es/reformas-integrales/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | 24-11 17:30:46 | Estado previo: Descubierta. 27-11: I (25-11 11:33:48) |
| 3 (24-11) | P14 | `https://www.trazzo360.es/reforma-banos/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | 25-11 17:17:18 | Estado previo: No reconocida. 27-11: I (25-11 17:20:00) |
| 3 (24-11) | P15 | `https://www.trazzo360.es/reforma-cocinas/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | 25-11 17:19:29 | Estado previo: No reconocida. 27-11: I (25-11 23:06:48) |
| 3 (24-11) | P16 | `https://www.trazzo360.es/reforma-pisos/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | 25-11 17:20:41 | Estado previo: No reconocida. 27-11: I (25-11 19:34:08) |
| 3 (24-11) | P17 | `https://www.trazzo360.es/locales-comerciales/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | 25-11 15:59:41 (confirmada el 27-11 por el rastreo) | Estado previo: No reconocida. 27-11: I (25-11 15:59:02) |
| 3 (24-11) | P18 | `https://www.trazzo360.es/comunidades-vecinos/camarma-de-esteruelas/` | Camarma de Esteruelas (~0) | No se solicita: ya indexada | I (24-11 20:35:07), sin solicitud. 27-11: sin cambio; página de referencia P12 |
| 3 (24-11) | M1 | `https://www.trazzo360.es/reformas-integrales/san-fernando-de-henares/` | San Fernando de Henares (220) | Tanda 3, hora no anotada | Estado previo: I (14-09 07:42:29). 27-11: sin rastreo nuevo (14-09). Día 7: 02-12, segunda solicitud si sigue igual. Lecturas: 13-12 y 20-12 |

**M1: miniprueba de rastreo (aprobada por el titular el 22-11).** No es una combinada pendiente: está indexada desde el 14-09 y no se ha vuelto a rastrear. Se solicita para ver si un rastreo nuevo le devuelve las consultas de reforma integral que desde el 01-11 se lleva `/zonas/san-fernando-de-henares/`. Control: `/reformas-integrales/coslada/`, que **no se solicita**. Va la última de la tanda: si se agota el cupo, pasa al día siguiente. Se mide en Rendimiento (consultas de la combinada y de la zona, con rango desde el 24-11) a las 2 y 3 semanas: 08-12 y 15-12. Se compara con la combinada de Coslada en las mismas fechas.

**22-11, más tarde:** las fechas de lectura de M1 se reajustan en el [plan de la fase 2](./2026-11-22-plan-fase-2.md) a los domingos de revisión, 13-12 y 20-12, para tener más datos y hacerlo en la revisión semanal. Las consultas se miden con rango personalizado desde el 13-09-2026.

## Tanda 2 (23-11-2026)

**Qué se hizo.** Se solicitó la indexación de P2 a P11: las 5 de Azuqueca de Henares y las 5 de Meco. La hora de cada solicitud está en la tabla del apartado anterior, de 23:49:17 a 23:56:00.

**Aviso de cupo.** Search Console indicó que se había superado la cuota de solicitudes y pidió volver a intentarlo el 24-11. No se anotó qué URL lo provocó. P6 (`/locales-comerciales/azuqueca-de-henares/`) es la única sin hora: no se puede afirmar si se llegó a enviar. Como P7 a P11 tienen hora, lo más probable es que P6 fallara en un intento sin registrar y que el aviso llegara después, pero con lo anotado no se puede afirmar.

**Lo que falta.** El estado de cada URL antes de solicitar (paso 2 del plan) no se anotó para ninguna de las diez. No hay línea base de «Descubierta», «No reconocida» o «ya indexada» para esta tanda.

**Qué se puede recuperar y qué no.**
- Se puede recuperar en parte: en la inspección del 26-11 el último rastreo de cada URL dirá si Google la visitó después de la solicitud.
- No se puede recuperar: en qué estado estaba cada URL antes de pulsar «Solicitar indexación». Por eso la lectura de la tanda 2 no podrá separar lo que hizo la solicitud de lo que habría pasado sin ella.

**Siguiente paso.** El 24-11 se empieza por P6 si no se envió, según el plan (antes que la tanda 3). Después, tanda 3 con M1, anotando el estado de cada URL antes de solicitarla.

**25-11: qué pasó con P6.** Al inspeccionarla sale indexada, con último rastreo el 23-11 a las 23:54:48, en mitad de la tanda. La suposición del 23-11 (que P6 había fallado en un intento sin registrar) era errónea, y por eso se escribió que no se podía afirmar. Lo más probable es que **no se solicitara**: las solicitudes de la tanda van a un ritmo de 39 a 83 segundos, y entre P5 y P7 pasan 49, sin hueco para otra. Google la rastreó unos 2,5 minutos después de la solicitud de P5, que la enlaza. Abre la hipótesis «Arrastre». En la práctica, la tanda 2 queda con 9 solicitudes (P2 a P5 y P7 a P11) y P6 indexada sin solicitud.

## Tanda 3 (24 y 25-11-2026)

**Qué se hizo.** Se repartió en dos días por el cupo. El 24-11 se solicitaron P12 y P13, y después de P13 Search Console avisó de que se había superado la cuota. El 25-11 se solicitaron P17, P14, P15, P16 y M1. P18 no se solicitó porque ya estaba indexada. Horas y estado previo de cada una en la tabla de «Orden de solicitud». Esta vez sí se anotó el estado previo.

**Estado previo.**

- P13 estaba «Descubierta». P12 y P14 a P17 salían como «Google no reconoce esta URL». En la foto de partida (23-10) las seis estaban «Descubierta». Es el mismo vaivén de la herramienta de inspección que ya se vio en C6, C8 y A6. No se repitió la inspección copiando la URL del sitemap, como pide la regla del plan, así que el dato queda tal cual se vio.
- P18 ya estaba indexada, con último rastreo el 24-11 a las 20:35:07, sin solicitud. Ver la hipótesis «Arrastre».
- M1: indexada, con último rastreo el 14-09 a las 07:42:29, el mismo que el 22-11. Es lo que muestra Search Console.

**Lo que falta.**

- **La hora de la solicitud de M1 no se anotó.** No afecta a la miniprueba. M1 se lee por la fecha del último rastreo y por las consultas del 13-12 y el 20-12, no por la hora de la solicitud. Cuando el último rastreo deje de ser el 14-09, esa fecha marca el efecto.
- **P17 tiene anotadas las 15:59:41, antes que P14 (17:17:18).** El titular no puede confirmar si fue la primera o si es una errata. No cambia la lectura: el día 2 o 3 de P17 cae igual el 27-11.

**El cupo, una hipótesis práctica.** El 23-11 se enviaron 10 solicitudes entre las 23:49 y las 23:56. El 24-11 a las 17:30, tras solo 2 más, volvió el aviso. Encaja con un cupo de unas 10 a 12 solicitudes que cuenta las últimas 24 horas y no el día natural: las de la noche anterior seguían contando. No está comprobado y Google no publica cómo lo calcula. Consecuencia práctica: hacer las solicitudes siempre a una hora parecida y no de madrugada.

**Calendario.** Toda la tanda 3 se inspecciona el 27-11, como estaba previsto. Para P12 y P13 es el día 3; para P14 a P17 y M1, el día 2, igual que se hizo con A7 y A8 en la fase 1. El control del día 3 solo confirma que la solicitud funcionó, y eso se ve en minutos. Ese día también se inspecciona P18.

## Día 3 de la tanda 1 (25-11-2026)

Inspección de URL por el titular, sin solicitar nada.

| # | URL | Solicitud | Estado | Último rastreo |
|---|---|---|---|---|
| C7 | `/reforma-banos/guadalajara/` | 22-11 20:41 | Indexada | 22-11 20:43:34 |
| C8 | `/reforma-cocinas/guadalajara/` | 22-11 20:42 | Indexada | 25-11 14:10:06 |
| C9 | `/locales-comerciales/guadalajara/` | 22-11 20:44 | Indexada | 22-11 20:45:46 |
| C5 | `/reformas-integrales/alcala-de-henares/` | 22-11 20:45 | Indexada | 25-11 15:48:17 |
| C6 | `/reforma-banos/alcala-de-henares/` | 22-11 20:46 | Indexada | 22-11 20:48:20 |
| C1 | `/reforma-pisos/coslada/` | 22-11 20:47 | Indexada | 22-11 20:55:45 |
| C2 | `/reforma-cocinas/torrejon-de-ardoz/` | 22-11 20:48 | Indexada | 22-11 20:49:37 |
| C3 | `/reforma-pisos/torrejon-de-ardoz/` | 22-11 20:49 | Indexada | 22-11 20:51:36 |
| C4 | `/locales-comerciales/torrejon-de-ardoz/` | 22-11 20:50 | Indexada | 22-11 20:51:36 |
| P1 | `/reforma-cocinas/san-fernando-de-henares/` | 22-11 20:51 | Indexada | 22-11 20:53:34 |

**Resultado: 10 de 10 indexadas.** Es el mismo resultado que el grupo A (8 de 8 el día 3).

Lectura:

- **Google rastreó cada página entre 1 y 9 minutos después de la solicitud**, la mayoría en 2 o 3. Las horas de solicitud están anotadas al minuto, así que el desfase es aproximado.
- **C8 y C5 tienen el último rastreo de hoy, 25-11, sin solicitud nueva.** Puede ser un segundo rastreo, como el de A2 el 15-11 o el de R1 el 16-11, o puede que el primer rastreo llegara tres días tarde. No se puede distinguir, porque entre el 22-11 y hoy no se inspeccionaron. Las dos están indexadas, así que no cambia la lectura.
- **C3 y C4 coinciden al segundo (20:51:36).** Puede ser real, porque Google descarga varias páginas a la vez, o un error al copiar. Se mira en la revisión del 29-11.
- **C1 entra en el índice.** Las consultas de pisos de Coslada ya tienen página propia. Ver la hipótesis de Coslada.

**Predicciones.** La predicción 1 del plan («al menos 9 de las 10 indexadas el día 3», con un 85 % de confianza) se cumple. El titular predijo, antes de mirar, que entrarían las 10, y también acierta. Se marcan formalmente al cerrar la fase.

**Recuento a 25-11.** Combinadas indexadas y confirmadas: 33 de 48. Son las 21 de antes de la fase 2, las 10 de la tanda 1, P6 y P18. Quedan 15 por confirmar: 9 de la tanda 2 (26-11) y 6 de la tanda 3 (27-11). M1 ya contaba entre las 21.

**Siguiente paso.**

- **26-11:** inspeccionar P2 a P5 y P7 a P11 (estado y último rastreo). En P6, anotar la «Página de referencia».
- **27-11:** inspeccionar P12 a P17, M1 y P18. En P18, anotar la «Página de referencia».
- **29-11:** revisión semanal y comparación de consultas de Coslada.

## Día 3 de la tanda 2 (26-11-2026)

Inspección de URL por el titular, sin solicitar nada. Estado y último rastreo de cada una. El estado previo a la solicitud no se anotó en la tanda, así que el rastreo posterior a la hora de solicitud es lo que confirma que la solicitud funcionó.

| # | URL | Solicitud | Estado | Último rastreo |
|---|---|---|---|---|
| P2 | `/reformas-integrales/azuqueca-de-henares/` | 23-11 23:49:17 | Indexada | 25-11 13:56:38 |
| P3 | `/reforma-banos/azuqueca-de-henares/` | 23-11 23:50:40 | Indexada | 23-11 23:52:26 |
| P4 | `/reforma-cocinas/azuqueca-de-henares/` | 23-11 23:51:28 | Indexada | 23-11 23:54:47 |
| P5 | `/reforma-pisos/azuqueca-de-henares/` | 23-11 23:52:17 | Indexada | 23-11 23:54:47 |
| P6 | `/locales-comerciales/azuqueca-de-henares/` | Sin solicitud anotada | Indexada | 23-11 23:54:48 |
| P7 | `/reformas-integrales/meco/` | 23-11 23:53:06 | Indexada | 25-11 19:37:08 |
| P8 | `/reforma-banos/meco/` | 23-11 23:53:45 | Indexada | 23-11 23:58:21 |
| P9 | `/reforma-cocinas/meco/` | 23-11 23:54:33 | Indexada | 23-11 23:58:21 |
| P10 | `/reforma-pisos/meco/` | 23-11 23:55:17 | Indexada | 23-11 23:58:21 |
| P11 | `/locales-comerciales/meco/` | 23-11 23:56:00 | Indexada | 23-11 23:59:20 |

**Resultado: 10 de 10 indexadas** (P2 a P11, incluida P6, que ya estaba indexada el 25-11). Las 9 solicitadas están indexadas el día 3.

**Página de referencia de P6:** no detectada. Search Console no muestra ninguna página en el apartado de detección. Ni P5 ni P12 aparecen, así que hoy la hipótesis «Arrastre» no gana apoyo. Tampoco queda descartada: el plan ya advierte que la referencia puede no mostrarse aunque exista.

Lectura:

- **Todas tienen un rastreo posterior a su solicitud**, entre 2 y 6 minutos después en la mayoría de los casos. P2 y P7 muestran como último rastreo el 25-11, así que sus rastreos del 23-11 ya no se ven.
- **Tres coincidencias de hora exacta.** P4 y P5 comparten 23:54:47, y P8, P9 y P10 comparten 23:58:21. P6 se rastreó a las 23:54:48, un segundo después de P4 y P5. Puede ser un rastreo por lotes de Google o un error al copiar. Esto pesa en la hipótesis «Arrastre»: P6 se rastreó en el mismo lote que P4 y P5, dos solicitudes de la misma tanda, y no hay referencia que señale a P5. Se mira en la revisión del 29-11.
- **Ninguna ha pasado a «Rastreada: actualmente sin indexar»**, ni a «Descubierta».

**Predicciones.** La predicción 2 («al menos 15 de las 17 de las tandas 2 y 3 indexadas el día 3», 75 %) sigue abierta. Hoy hay 11 de 17 confirmadas: las 10 de la tanda 2 y P18. Faltan P12 a P17, y para llegar a 15 hacen falta 4 de esas 6 indexadas el 27-11.

**Recuento a 26-11.** Combinadas indexadas y confirmadas: 42 de 48. Quedan 6 por confirmar: P12 a P17 (27-11).

**Siguiente paso.**

- **27-11:** inspeccionar P12 a P17, M1 y P18 (P18: anotar la «Página de referencia»).
- **29-11:** revisión semanal, comparación de consultas de Coslada, y mirar las coincidencias de hora de hoy. Repetir la inspección de P6 y anotar su página de referencia si aparece.

## Día 3 de la tanda 3 y M1 (27-11-2026)

Inspección de URL por el titular, sin solicitar nada. Para P12 y P13 es el día 3; para P14 a P17 y M1, el día 2. Esta vez se anotó la «Página de referencia» de todas.

| # | URL | Solicitud | Estado | Último rastreo | Desfase | Página de referencia |
|---|---|---|---|---|---|---|
| P12 | `/comunidades-vecinos/meco/` | 24-11 17:29:33 | Indexada | 24-11 17:31:02 | 1,5 min | P18 `/comunidades-vecinos/camarma-de-esteruelas/` |
| P13 | `/reformas-integrales/camarma-de-esteruelas/` | 24-11 17:30:46 | Indexada | 25-11 11:33:48 | Unas 18 h | P18 `/comunidades-vecinos/camarma-de-esteruelas/` |
| P14 | `/reforma-banos/camarma-de-esteruelas/` | 25-11 17:17:18 | Indexada | 25-11 17:20:00 | 3 min | C6 `/reforma-banos/alcala-de-henares/` |
| P15 | `/reforma-cocinas/camarma-de-esteruelas/` | 25-11 17:19:29 | Indexada | 25-11 23:06:48 | Unas 6 h | P13 `/reformas-integrales/camarma-de-esteruelas/` y C2 `/reforma-cocinas/torrejon-de-ardoz/` |
| P16 | `/reforma-pisos/camarma-de-esteruelas/` | 25-11 17:20:41 | Indexada | 25-11 19:34:08 | Unas 2 h | P13 `/reformas-integrales/camarma-de-esteruelas/` y C3 `/reforma-pisos/torrejon-de-ardoz/` |
| P17 | `/locales-comerciales/camarma-de-esteruelas/` | 25-11 15:59:41 | Indexada | 25-11 15:59:02 | 39 s **antes** | P18 `/comunidades-vecinos/camarma-de-esteruelas/` |
| P18 | `/comunidades-vecinos/camarma-de-esteruelas/` | Sin solicitud | Indexada | 24-11 20:35:07 (sin cambio) | — | P12 `/comunidades-vecinos/meco/` |
| M1 | `/reformas-integrales/san-fernando-de-henares/` | 25-11, hora no anotada | Indexada | **14-09 07:42:29 (sin cambio)** | — | `/comunidades-vecinos/san-fernando-de-henares/` |

**Resultado: 7 de 7 indexadas** (P12 a P18). Las 6 solicitadas tienen un rastreo posterior a la solicitud, salvo el matiz de P17.

Lectura:

- **Los desfases son más largos que en las tandas 1 y 2.** Allí casi todo se rastreó en 2 a 6 minutos. Aquí, solo P12 y P14. P13, P15 y P16 muestran rastreos de 2 a 18 horas después. Igual que con P2, P7, C8 y C5, puede ser un segundo rastreo que tapa el primero o un primer rastreo que llegó tarde: sin inspecciones intermedias no se distingue. Las cuatro están indexadas, así que no cambia la lectura.
- **P17: la duda del 25-11 queda resuelta.** El rastreo de las 15:59:02 solo encaja con una solicitud hecha a esa hora, así que las 15:59:41 no eran una errata: P17 se solicitó la primera del 25-11. Que el rastreo salga 39 segundos antes de la hora anotada se explica porque lo que se apunta es la confirmación, que llega después de la prueba de la URL publicada (uno o dos minutos). Es una explicación probable, no comprobada.
- **M1 no se ha rastreado.** Las otras 5 solicitudes del 25-11 se rastrearon en horas. M1 sigue con el rastreo del 14-09. Dos explicaciones posibles: la solicitud no llegó a completarse (la hora no se anotó, así que no hay confirmación), o Google no tiene prisa en volver a rastrear una página ya indexada que no ha cambiado. Hoy no se puede distinguir.

**M1, qué se hace.** Lo marca la regla del plan: el día 7 (02-12) se vuelve a inspeccionar y, si el último rastreo sigue siendo el 14-09, se solicita una segunda vez, **anotando la hora y que apareció «Se ha solicitado la indexación»**. El domingo 29-11 se inspecciona en la revisión semanal, como estaba previsto, pero no se solicita todavía. Si el rastreo tarda, las lecturas de M1 del 13-12 y el 20-12 tendrán menos días de efecto; la tabla de M1 del plan ya prevé alargar la lectura una semana si hace falta.

### Páginas de referencia: qué dicen

**Todas son enlaces reales.** Se comprobó en la build del 24-11 (`dist/`): cada página de referencia contiene un enlace a la URL que la cita. Hay dos tipos, los dos del bloque de enlaces de las combinadas:

- **Mismo municipio, otro servicio** (`relatedServices` y enlaces del cuerpo): P13 → P15 y P16; P18 → P13 y P17.
- **Mismo servicio, municipio vecino en el ring** (`getZoneRingNeighbors` en `src/data/zones.ts`): P12 ↔ P18 (Meco y Camarma), C6 → P14 (Alcalá), C2 → P15 y C3 → P16 (Torrejón).

Ninguna referencia es un hub de zona, un hub de servicio ni el sitemap. Google cita siempre otra combinada.

**Hipótesis «Arrastre».** Para P18 aparece P12, que es justo la señal que se buscaba: P12 se solicitó a las 17:29:33, se rastreó a las 17:31:02, y P18 se rastreó unas 3 horas después citándola. **Gana algo de apoyo, pero poco:**

- P12 cita a su vez a P18, y P18 se rastreó **después** que P12. Es decir, Search Console muestra como referencia una página que enlaza, no la que provocó el rastreo. El plan ya lo advertía; ahora hay un caso que lo demuestra.
- P6 no mostró referencia el 26-11. De los dos casos, uno apoya y otro no dice nada.

La hipótesis sigue abierta. Lo que sí queda claro es que Google recorre los enlaces entre combinadas y los usa para conocer páginas: en Camarma conoce las 7 por otras combinadas.

**M1:** su referencia es la combinada de comunidades de San Fernando. No dice nada sobre la miniprueba.

**Predicciones.** La predicción 2 («al menos 15 de las 17 de las tandas 2 y 3 indexadas el día 3», 75 %) se cumple: **17 de 17**. Se marca formalmente al cerrar la fase.

**Recuento a 27-11. Combinadas indexadas y confirmadas: 48 de 48.** El primer objetivo de la fase («que las 48 estén indexadas») se ha alcanzado. Falta que se mantengan hasta el 13-12 (predicción 3: ninguna pasa a «Rastreada: actualmente sin indexar»).

**Siguiente paso.**

- **29-11:** revisión semanal completa (las 27 de las tandas y M1), comparación de consultas de Coslada con rango desde el 13-09-2026, y repasar las coincidencias de hora (C3/C4, P4/P5/P6, P8/P9/P10). Repetir la inspección de P6 por si aparece su página de referencia.
- **02-12 (día 7 de M1):** inspeccionar M1. Si el último rastreo sigue siendo el 14-09, segunda solicitud con hora y confirmación anotadas.

## Revisión del 29-11, reconstruida el 03-12

La revisión semanal del 29-11 y la inspección de M1 del 02-12 no se hicieron: el titular no pudo conectarse. El 03-12 se recupera lo que Search Console guarda con fecha. Datos sacados por el titular el 03-12.

**Qué se ha perdido y qué no.**

- **Perdido:** la inspección de URL de las 27 de las tandas y de M1 a fecha 29-11 (días 7, 6 y 5). La inspección solo da el estado del momento. Pesa poco: el 27-11 estaban las 27 indexadas, y el informe de páginas del 30-11 (abajo) dice que siguen.
- **Recuperado:** la comparación de consultas, con un rango que termina el 29-11. Rendimiento guarda los días pasados, así que es la lectura que se habría hecho ese día, con datos incluso más completos.
- **Aplazado al 06-12:** estadísticas de rastreo, sitemaps, clics del sitio, página de referencia de P6 y las coincidencias de hora (C3/C4, P4/P5/P6, P8/P9/P10).
- **M1:** la segunda solicitud se hace el 03-12, un día tarde. Ver «M1: segunda solicitud».

### Informe de páginas (última actualización: 30-11)

| Fecha del informe | Indexadas | Sin indexar | Descubierta | Rastreada sin indexar |
|---|---|---|---|---|
| 16-11 | 43 | 33 | 27 | 0 |
| 30-11 | 69 | 7 | 0 | 1: `/locales-comerciales/san-fernando-de-henares/` |

Los motivos de las otras 6 sin indexar no se anotaron. Por las cuentas, son las 6 de siempre, fuera del sitemap: 33 − 27 = 6.

Lectura:

- **Las cuentas cuadran.** 43 indexadas más las 27 de las tandas dan 70, que son las URL del sitemap. Menos la de locales de San Fernando, 69. **Las 27 de las tandas siguen indexadas a 30-11** y no queda ninguna «Descubierta».
- **Sale una combinada del índice, y no es de las tandas.** `/locales-comerciales/san-fernando-de-henares/` estaba indexada desde el 14-09. El «48 de 48» del 27-11 la daba por indexada por la foto de partida, sin inspeccionarla en esta fase. Recuento a 30-11: **47 de 48**. Ver la hipótesis «San Fernando: la combinada de locales sale del índice».

### Coslada: zona frente a combinada (comparación del 29-11)

Rangos personalizados: del 13-09-2026 al 29-11-2026 (acumulado) y del 21-11-2026 al 29-11-2026 (la semana).

**Comprobación de los rangos.** El acumulado menos la semana da exactamente las cifras del día 21, que se sacaron con «últimos 3 meses» y datos hasta el 20-11. Pasa en todas las filas comprobadas: «reformas integrales coslada», 65 − 23 = 42 en la zona y 113 − 24 = 89 en la combinada; «empresa reformas integrales coslada», 26 − 9 = 17 y 47 − 8 = 39; las dos de pisos, 18, 57, 18 y 52. El cambio de método no rompe la serie, y desde ahora la semana se saca directamente, sin estimar posiciones.

En la semana, `/zonas/coslada/` sale en 36 consultas con 286 impresiones, y `/reformas-integrales/coslada/` en 15 con 114.

| Consulta | Tipo | Zona, semana (imp., pos.) | Integrales, semana | Zona, acumulado | Integrales, acumulado | Semana anterior: zona / integrales (pos. estimada) |
|---|---|---|---|---|---|---|
| reformas integrales coslada | Servicio | 23, 45,6 | 24, 78,3 | 65, 60,9 | 113, 74,7 | 20 (~55) / 15 (~76) |
| empresa reformas integrales coslada | Servicio | 9, 42,2 | 8, 74,9 | 26, 61,2 | 47, 72,9 | 8 (~56) / 8 (~76) |
| reforma integral coslada | Servicio | 7, 44,9 | 7, 80,6 | 15, 50,2 | 15, 79,4 | Sin anotar |
| reformas de pisos coslada | Otro servicio (pisos) | 8, 67,5 | 6, 84,7 | 26, 66,9 | 63, 70,0 | 8 (~52) / 6 (~72) |
| reformas pisos coslada | Otro servicio (pisos) | 7, 67,4 | 6, 85,7 | 25, 72,6 | 58, 71,5 | 8 (~59) / 7 (~73) |
| reformas coslada | Genérica | 39, 87,4 | No aparece | 75, 87,4 | 2, 78,5 | 9 / 0 |
| empresa de reformas coslada | Genérica (keyword de la zona) | 9, 54,8 | No aparece | 28, 65,3 | No aparece | 7 (~51) / — |
| reformas en coslada | Genérica | 19, 87,7 | No aparece | 50, 87,0 | 25, 77,2 | 13 / 0 |
| precio reforma coslada | Precio | 7, 71,1 | 7, 15,9 | 20, 59,6 | 22, 14,0 | Sin anotar |

Lectura:

- **Primera fila de la tabla de Coslada del plan: la zona sigue por delante en «reformas integrales coslada».** En la semana, las dos páginas tienen casi las mismas impresiones (23 y 24), pero la zona sale hacia la posición 46 y la combinada hacia la 78. La distancia crece: la semana anterior era ~55 frente a ~76. Pasa lo mismo en «empresa reformas integrales coslada» y en «reforma integral coslada».
- **Siguiente paso según la tabla: no actuar todavía y esperar a M1**, que dirá si la causa es el rastreo.
- **Predicción 6** («el 29-11 la zona sigue por delante», 55 %): **acertada**. Se marca formalmente al cerrar la fase.
- **La combinada solo gana en consultas de precio.** «precio reforma coslada», hacia la posición 16 (la zona, hacia la 71), y «calculadora precio reforma coslada» (7, 62,4), donde la zona no aparece. Es lo único en lo que Google la prefiere.
- **Tercera fila (pisos y C1): sin leer.** En la semana las consultas de pisos siguen repartidas entre la zona (~67) y la combinada de integrales (~85). Falta sacar las consultas de `/reforma-pisos/coslada/` con los mismos dos rangos para saber si C1 empieza a recogerlas. Pendiente para el 06-12.

### San Fernando: línea base de M1

`/reformas-integrales/san-fernando-de-henares/`: **sin ningún dato del 21-11 al 29-11.** En el acumulado (13-09 a 29-11) tiene las mismas 4 consultas y 14 impresiones que los días 14 y 21. Sigue sin aparecer en resultados desde el 01-11. **Esta es la línea base de M1:** cualquier impresión en consultas de reforma integral después de su próximo rastreo es el cambio que busca la miniprueba.

`/zonas/san-fernando-de-henares/`, semana del 21-11 al 29-11:

| Tipo de consulta | Impresiones | Consultas (impresiones, posición) |
|---|---|---|
| Reforma integral | 41 | «reformas integrales san fernando de henares» (17, 87,9); «empresa reformas integrales san fernando de henares» (8, 37,4); «reforma integral de piso san fernando de henares» (7, 81,0); «reforma integral san fernando de henares» (6, 88,7); «presupuesto reforma integral san fernando de henares» (3, 65,7) |
| Genérica, el papel del hub | 79 | «reformas san fernando de henares» (37, 88,2); «empresas de reformas…» (11, 38,3); «empresa de reformas…» (9, 35,1); «reformistas…» (8, 39,4); «presupuesto reformas…» (8, 65,5); «reformas en…» (6, 79,3) |
| Otros servicios | 11 | «reformar piso…» (4, 78,8); «precio reforma cocina…» (3, 62,0); «reforma cocina…» (2, 83,5); «empresa reforma baños…» (2, 88,5) |

Lectura:

- **Las dos consultas que comparten con la combinada siguen sin impresiones nuevas en ninguna de las dos páginas** («empresa de reformas integrales en san fernando de henares» y «reformas integrales en san fernando de henares»). Igual que el día 21.
- **La zona se lleva toda la demanda de reforma integral de San Fernando que llega a la web**, en posiciones de 37 a 89. Es lo que M1 tiene que mover.
- Comprobación de rangos: 52 − 17 = 35, 22 − 8 = 14 y 169 − 37 = 132. Coinciden con el día 21.

## M1: segunda solicitud (03-12-2026)

Día 8 desde la primera solicitud (25-11). Inspección del titular: **indexada, último rastreo el 14-09 a las 07:42:29**, el mismo de siempre. Según la regla del plan, se solicita por segunda vez. Anotado: «La página se puede indexar» y la hora 12:43:35.

**Qué se pulsó.** El titular indica que a las 12:43:35 pulsó primero «Probar URL publicada». Esa prueba descarga la página en directo y dice si se puede indexar, pero no pide nada a Google ni cambia el último rastreo. Se pensó que la solicitud no se había hecho.

**M1 se ha rastreado: 03-12 a las 12:46:45.** Al volver a inspeccionarla esa misma tarde, sale indexada con último rastreo el **03-12-2026 a las 12:46:45**. Es la primera visita de Google desde el 14-09. Llega 3 minutos después de la prueba, el mismo desfase que las solicitudes de las tandas. Lo más probable es que tras la prueba se pulsara también «Solicitar indexación», sin anotarlo. No consta la hora del aviso de confirmación. No afecta a la miniprueba, que se lee por la fecha de rastreo.

**La miniprueba empieza el 03-12.** Lo que M1 quería provocar ya ha ocurrido. Desde aquí, la pregunta es si la combinada vuelve a tener impresiones de reforma integral (línea base: ninguna desde el 01-11). Search Console da datos con 2 o 3 días de retraso, así que los primeros días útiles serán del 04-12 en adelante.

**El 25-11 no se puede aclarar.** M1 fue la única solicitud de ese día que no se rastreó (P14 a P17 se rastrearon en horas). No se anotó la hora ni el aviso. Puede que la solicitud no se completara, o que Google la recibiera y no tuviera prisa. Queda sin explicar.

> **Lo que esto enseña: anota la prueba de que la acción ocurrió, no la intención.**
>
> «Solicitado a las 12:43» y «salió el aviso de solicitud a las 12:43» parecen la misma nota, pero solo la segunda prueba que la acción se hizo. En las tandas, la hora de cada URL se copiaba del aviso de confirmación. En M1 no se copió ni el 25-11 ni el 03-12, y por eso hoy no se sabe qué falló la primera vez. Cuando una herramienta tiene un botón de prueba junto al de acción, apunta el texto que solo sale tras la acción.

**Calendario de M1.** La primera solicitud no produjo rastreo, así que aplica la cuarta fila de la tabla de M1 del plan («San Fernando no se rastrea pese a la solicitud»): segunda solicitud y **alargar la lectura una semana**. La lectura final de M1 pasa del 20-12 al **27-12**, y con ella la congelación de las 4 páginas (`/reformas-integrales/` y `/zonas/` de San Fernando y Coslada) y de sus 2 plantillas. Las tandas y la predicción 7 se siguen leyendo el 13-12. Se anota aquí y no en el plan, que no se modifica.

**Siguiente paso.**

- **03-12, hecho:** M1 rastreada a las 12:46:45. `/locales-comerciales/san-fernando-de-henares/` inspeccionada y solicitada (hora del aviso pendiente de anotar).
- **06-12, revisión semanal:**
  - Inspección de las 27 de las tandas y de M1.
  - Inspección de `/locales-comerciales/san-fernando-de-henares/`: ¿rastreo nuevo? ¿vuelve al índice? Rendimiento de esa URL desde el 13-09.
  - Inspección de las combinadas que sigan con último rastreo del 14-09, por si sale alguna más del índice.
  - Consultas de `/reforma-pisos/coslada/` (C1) con los dos rangos (del 13-09 y del 21-11, ambos hasta el 29-11).
  - Página de referencia de P6 y las coincidencias de hora.
  - Estadísticas de rastreo, sitemaps, clics del sitio y los motivos de las 7 sin indexar.
- **13-12:** lectura de las tandas, primera lectura de M1 y comparación de consultas.
- **20-12:** cierre de las tandas. **27-12:** lectura final de M1 y cierre de la fase.

## Revisión del 06-12-2026

Revisión semanal: día 14 de la tanda 1, día 13 de la tanda 2 y día 12 de la tanda 3. Incluye lo aplazado del 29-11. Datos sacados por el titular el 06-12.

**Qué falta.** El Rendimiento de `/locales-comerciales/san-fernando-de-henares/` desde el 13-09, para saber si tenía impresiones antes de salir del índice. Rendimiento guarda los días pasados, así que se recupera el 13-12 sin perder nada.

### San Fernando: M1 y la combinada de locales

| URL | Estado | Último rastreo |
|---|---|---|
| M1 `/reformas-integrales/san-fernando-de-henares/` | Indexada | 03-12 12:46:45 (sin cambio) |
| `/locales-comerciales/san-fernando-de-henares/` | **Indexada** | **03-12 13:53:25** |

Lectura:

- **La combinada de locales vuelve al índice.** Google la rastreó el 03-12 a las 13:53:25, pocos minutos después de la solicitud, como en las tandas. De las páginas rastreadas sin indexar que se han solicitado, han vuelto al índice 5 de 5: las 4 de la fase 1 y esta. La hora del aviso no se anotó, pero el rastreo confirma que la solicitud se hizo.
- El informe de páginas sigue con la foto del 30-11 y todavía la cuenta como rastreada sin indexar. Se corregirá en su próxima actualización, como pasó en la fase 1.
- **M1: todavía no hay nada que leer.** Se rastreó el 03-12 y Rendimiento va con 2 o 3 días de retraso. La primera lectura es el 13-12.

### Las combinadas del lote del 14-09

En la foto de partida, las 13 combinadas indexadas tenían su último rastreo el 14-09 (dato a 23-10). M1 y la de locales de San Fernando ya se han rastreado por solicitud. Las otras 11 se inspeccionan hoy, sin solicitar nada:

| URL | Estado | Último rastreo |
|---|---|---|
| `/reformas-integrales/coslada/` (control de M1) | Indexada | **25-10 03:55:16** |
| `/reforma-pisos/alcala-de-henares/` | Indexada | **31-10 11:34:19** |
| `/reforma-banos/san-fernando-de-henares/` | Indexada | 14-09 06:55:08 |
| `/reforma-pisos/san-fernando-de-henares/` | Indexada | 14-09 06:56:11 |
| `/locales-comerciales/coslada/` | Indexada | 14-09 07:18:56 |
| `/comunidades-vecinos/coslada/` | Indexada | 14-09 07:13:50 |
| `/comunidades-vecinos/san-fernando-de-henares/` | Indexada | 14-09 07:23:52 |
| `/comunidades-vecinos/torrejon-de-ardoz/` | Indexada | 14-09 07:46:13 |
| `/comunidades-vecinos/alcala-de-henares/` | Indexada | 14-09 07:16:57 |
| `/comunidades-vecinos/azuqueca-de-henares/` | Indexada | 14-09 07:04:32 |
| `/comunidades-vecinos/guadalajara/` | Indexada | 14-09 07:34:21 |

Lectura:

- **No ha salido ninguna más del índice.** Las 9 que siguen sin visita desde el 14-09 (83 días) están indexadas. La de locales de San Fernando queda, de momento, como un caso suelto.
- **Dos no seguían en el 14-09.** Google volvió por su cuenta a la combinada de integrales de Coslada el 25-10 y a la de pisos de Alcalá el 31-10. Las dos fechas son posteriores a la exportación del 23-10, de la que salía el «14-09, todas», y nadie las había vuelto a inspeccionar hasta hoy.
- **Son justo las dos combinadas con más impresiones de la foto de partida** (399 y 292). Encaja con que Google vuelva antes a lo que más muestra en resultados. Son dos casos: se anota, no se concluye.
- **Esto afecta a M1.** Ver el apartado siguiente.

### M1 pierde parte de su premisa

M1 partía de una coincidencia: las dos combinadas a las que adelantaba su zona (integrales de San Fernando e integrales de Coslada) «son del lote de 13 que Google rastreó por última vez el 14-09 (dato a 23-10)». Lo dice la «Lectura del día 21», y el [resumen del 22-11](./2026-11-22-resumen-estado.md) lo repite sin la fecha del dato. Para Coslada no era cierto: el 22-11 su último rastreo ya era el 25-10.

Qué cambia:

- **En Coslada, un rastreo antiguo no explica que la zona adelante a la combinada.** La combinada se rastreó el 25-10 y la zona el 01-11: una semana de diferencia, no dos meses. Aun así, la zona la adelanta desde la semana del 14-11 al 21-11, y la distancia crece.
- **El control sigue sirviendo, con otra descripción.** M1 compara una combinada con un rastreo nuevo (San Fernando, 03-12) con otra que no ha tenido ninguno durante la fase (Coslada, último el 25-10). Lo que ya no se puede decir es que las dos partieran del mismo «sin visita desde el 14-09».
- **Si el 13-12 o el 27-12 sale la primera fila de la tabla de M1** (San Fernando recupera impresiones y Coslada no), su siguiente paso dice: «solicitar las otras combinadas que Google no visita desde el 14-09, Coslada incluida». Coslada ya no está en ese grupo, y su caso pesa en contra de que el rastreo antiguo sea la explicación general. Se tendrá en cuenta al aplicar la fila. El plan no se toca.
- La predicción 5 (30 %) se mantiene tal como se escribió y se marca al cierre.

> **Lo que esto enseña: un dato tiene fecha, aunque no la lleve escrita.**
>
> «Último rastreo, 14-09» era cierto el 23-10. El 22-11 se usó como si lo siguiera siendo, y sobre él se diseñó una prueba. La nota original sí decía «dato a 23-10», pero la fecha se perdió al resumirla. Pasó lo mismo con el «48 de 48» del 27-11, que daba por indexada la combinada de locales de San Fernando a partir de la foto de partida. Antes de apoyar una decisión en un dato, mira de qué día es y si algo ha podido cambiarlo desde entonces. Si comprobarlo cuesta un minuto (aquí, una inspección), compruébalo.

### Las 27 de las tandas

Todas indexadas. Se comparan con su lectura anterior (25-11, 26-11 y 27-11):

| # | URL | Último rastreo a 06-12 | Lectura anterior | ¿Cambia? |
|---|---|---|---|---|
| C7 | `/reforma-banos/guadalajara/` | 26-11 03:15:55 | 22-11 20:43:34 | Sí |
| C8 | `/reforma-cocinas/guadalajara/` | 25-11 14:10:06 | 25-11 14:10:06 | No |
| C9 | `/locales-comerciales/guadalajara/` | 22-11 20:45:46 | 22-11 20:45:46 | No |
| C5 | `/reformas-integrales/alcala-de-henares/` | 25-11 15:48:17 | 25-11 15:48:17 | No |
| C6 | `/reforma-banos/alcala-de-henares/` | 26-11 00:35:31 | 22-11 20:48:20 | Sí |
| C1 | `/reforma-pisos/coslada/` | 26-11 01:09:29 | 22-11 20:55:45 | Sí |
| C2 | `/reforma-cocinas/torrejon-de-ardoz/` | 26-11 00:19:40 | 22-11 20:49:37 | Sí |
| C3 | `/reforma-pisos/torrejon-de-ardoz/` | 25-11 23:23:13 | 22-11 20:51:36 | Sí |
| C4 | `/locales-comerciales/torrejon-de-ardoz/` | 25-11 18:31:04 | 22-11 20:51:36 | Sí |
| P1 | `/reforma-cocinas/san-fernando-de-henares/` | 22-11 20:53:34 | 22-11 20:53:34 | No |
| P2 | `/reformas-integrales/azuqueca-de-henares/` | 25-11 13:56:38 | 25-11 13:56:38 | No |
| P3 | `/reforma-banos/azuqueca-de-henares/` | 23-11 23:52:26 | 23-11 23:52:26 | No |
| P4 | `/reforma-cocinas/azuqueca-de-henares/` | 23-11 23:54:47 | 23-11 23:54:47 | No |
| P5 | `/reforma-pisos/azuqueca-de-henares/` | 23-11 23:54:47 | 23-11 23:54:47 | No |
| P6 | `/locales-comerciales/azuqueca-de-henares/` | 23-11 23:54:48 | 23-11 23:54:48 | No |
| P7 | `/reformas-integrales/meco/` | 25-11 19:37:08 | 25-11 19:37:08 | No |
| P8 | `/reforma-banos/meco/` | 23-11 23:58:21 | 23-11 23:58:21 | No |
| P9 | `/reforma-cocinas/meco/` | 23-11 23:58:21 | 23-11 23:58:21 | No |
| P10 | `/reforma-pisos/meco/` | 23-11 23:58:21 | 23-11 23:58:21 | No |
| P11 | `/locales-comerciales/meco/` | 23-11 23:59:20 | 23-11 23:59:20 | No |
| P12 | `/comunidades-vecinos/meco/` | 24-11 17:31:02 | 24-11 17:31:02 | No |
| P13 | `/reformas-integrales/camarma-de-esteruelas/` | 25-11 11:33:48 | 25-11 11:33:48 | No |
| P14 | `/reforma-banos/camarma-de-esteruelas/` | 25-11 17:20:00 | 25-11 17:20:00 | No |
| P15 | `/reforma-cocinas/camarma-de-esteruelas/` | 25-11 23:06:48 | 25-11 23:06:48 | No |
| P16 | `/reforma-pisos/camarma-de-esteruelas/` | 25-11 19:34:08 | 25-11 19:34:08 | No |
| P17 | `/locales-comerciales/camarma-de-esteruelas/` | 25-11 15:59:02 | 25-11 15:59:02 | No |
| P18 | `/comunidades-vecinos/camarma-de-esteruelas/` | 24-11 20:35:07 | 24-11 20:35:07 | No |

Lectura:

- **27 de 27 indexadas entre los días 12 y 14.** Ninguna ha pasado a «Rastreada: actualmente sin indexar». La predicción 3 sigue en pie.
- **La tanda 1 tuvo un segundo rastreo sin solicitud.** 6 de las 10 se volvieron a rastrear entre el 25-11 a las 18:31 y el 26-11 a las 03:16. Con C8 y C5, vistas el 25-11, son 8 de 10 con una segunda visita unos 3 días después de la solicitud. En la fase 1 casi no pasó: solo A2 (el día 14) y R1.
- **Esa franja concentra los rastreos de combinadas de toda la fase.** Entre el 25-11 a las 11:33 y el 26-11 a las 03:16 caen también los segundos rastreos de P2 y P7 y los de la tanda 3 de ese día. Es el día en que se envió la segunda parte de la tanda 3. No se sabe si una cosa provocó la otra.
- **Desde el 26-11 a las 03:16, Google no ha vuelto a ninguna de las 27.** Son diez días sin visitas. Las únicas combinadas rastreadas después son las dos de San Fernando, por solicitud, el 03-12. Es lo que ya se vio en la fase 1: sin solicitud, Google pasa poco.

**Las coincidencias de hora quedan resueltas.** La duda era si varias URL con el mismo último rastreo, al segundo, eran reales (Google descarga varias páginas a la vez) o un error al copiar. Hoy se han vuelto a leer en otra inspección y dan las mismas horas: P4 y P5 (23:54:47), P6 (23:54:48) y P8, P9 y P10 (23:58:21). Dos lecturas independientes no repiten el mismo error, así que **son rastreos por lotes**. C3 y C4 ya no se pueden comprobar: las dos tienen un rastreo nuevo y la hora que compartían ha desaparecido.

**P6:** sigue sin página de referencia. Ver la hipótesis «Arrastre».

### Informe de páginas, rastreo, sitemaps y clics

- **Informe de páginas** (última actualización: 30-11, la misma que el 03-12): 69 indexadas y 7 sin indexar. Motivos: noindex 3, página con redirección 2, bloqueada por robots.txt 1, rastreada sin indexar 1 y descubierta 0. Las 6 primeras son las mismas desde el 23-10 y son decisiones de la web. La rastreada sin indexar es la de locales de San Fernando, que ya ha vuelto al índice: en la próxima actualización deberían salir 70 indexadas y 6 sin indexar.
- **Estadísticas de rastreo:** 338 solicitudes, 103 más que el 22-11, y 120 ms de tiempo medio. Detalle y aviso sobre la ventana de 90 días en «Estadísticas de rastreo a 06-12-2026», en el apartado «Mediciones».
- **Sitemaps:** última lectura el 28-11 (la anterior anotada, el 18-11).
- **Clics del sitio desde el 22-11: 0.** La predicción 7 («no pasan de 15 del 22-11 al 13-12», 70 %) va camino de acertarse.

### Coslada: C1 y las consultas de pisos (tercera fila de la tabla)

`/reforma-pisos/coslada/` (C1), con dos rangos: del 13-09 al 29-11 y del 21-11 al 29-11. **Los dos dan exactamente lo mismo:** todas sus impresiones son de la semana en que entró en el índice (22-11). Son 14 consultas y 66 impresiones.

Mismas consultas en las tres páginas de Coslada, semana del 21-11 al 29-11 (impresiones, posición). La zona y la combinada de integrales salen de «Revisión del 29-11, reconstruida el 03-12»:

| Consulta | C1 (pisos) | Zona | Integrales |
|---|---|---|---|
| reformas de pisos coslada | 7, 38,9 | 8, 67,5 | 6, 84,7 |
| reformas pisos coslada | 6, 39,0 | 7, 67,4 | 6, 85,7 |
| precio reforma coslada | 9, 15,1 | 7, 71,1 | 7, 15,9 |

Resto de consultas de C1 en la semana: «presupuesto reforma coslada» (7, 36,7), «reforma chalet coslada» (7, 54,7), «reformar piso coslada» (6, 29,2), «reformas sin obra coslada» (5, 56,0), «reformas de viviendas coslada» (4, 64,3), «reforma terraza coslada» (4, 90,5), «reformas para alquilar piso coslada» (3, 43,0), «presupuesto reformas coslada» (2, 37,5), «reformistas coslada» (2, 42,5), «reformar escaleras sin obra coslada» (2, 66,5) y «calculadora precio reforma coslada» (2, 75,0).

Lectura:

- **La tercera fila de la tabla de Coslada se cumple en lo esencial.** En su primera semana, C1 sale para las consultas de pisos hacia la posición 39, muy por delante de la zona (~67) y de la combinada de integrales (~85). Siguiente paso según la tabla: «Lo esperado. Anotar y seguir».
- **Pero todavía no se las ha quedado.** La zona y la combinada de integrales siguen sumando impresiones en esas mismas consultas la misma semana: Google prueba las tres. El 13-12 se verá si las otras dos dejan de salir.
- **C1 también sale en consultas genéricas y de precio.** En «precio reforma coslada» sale hacia la 15, igual que la combinada de integrales (15,9). Ese es el terreno de las combinadas, que llevan precios. En «presupuesto reforma coslada» (36,7) y «reformistas coslada» (42,5), consultas genéricas que en el reparto corresponden a la zona, sale mejor que la zona en las genéricas anotadas el 29-11 (de 55 a 88). Es una semana de datos: se anota y no se actúa. Si se repite, sería el patrón de Coslada al revés: una combinada adelantando a la zona.

### Predicciones a 06-12

Se marcan formalmente al cierre.

| # | Estado |
|---|---|
| 1 | Acertada el 25-11 (10 de 10) |
| 2 | Acertada el 27-11 (17 de 17) |
| 3 | En pie: 27 de 27 indexadas a 06-12. Se lee el 13-12 |
| 4 | Se lee el 13-12. Dice «las 7 de Camarma», pero Camarma tiene 6 combinadas. Comparación fijada el 06-12, antes de mirar los datos: C7, C8, C9, C5 y C6 del 22-11 al 28-11, frente a P13 a P18 del 25-11 al 01-12 (ver «Siguiente paso») |
| 5 | Se lee el 13-12 y el 27-12 |
| 6 | Acertada el 29-11 |
| 7 | Va camino de acertarse: 0 clics desde el 22-11 |

### Recuento a 06-12

**Combinadas indexadas, según la inspección: 48 de 48.** La de locales de San Fernando ha vuelto al índice. El informe de páginas todavía no lo refleja.

### Siguiente paso

**Antes del 13-12, decisión del titular: qué compara la predicción 4.** Hay que fijarlo antes de ver los datos, o la lectura se ajustaría al resultado. Propuesta: las 5 combinadas de Guadalajara y Alcalá de la tanda 1 (C7, C8, C9, C5 y C6), del 22-11 al 28-11, frente a las 6 de Camarma (P13 a P18), del 25-11 al 01-12. Se deja fuera P12, que es de Meco, porque la predicción se basa en la demanda del municipio. **Aprobada por el titular el 06-12, antes de ver los datos.**

**13-12: lectura de las tandas y primera lectura de M1.**

1. Inspección de las 27, de M1 y de la combinada de locales de San Fernando.
2. Informe de páginas: si se ha actualizado, deberían salir 70 indexadas y 6 sin indexar.
3. Rendimiento de `/locales-comerciales/san-fernando-de-henares/` desde el 13-09 (pendiente de hoy).
4. **Primera lectura de M1:** consultas de `/reformas-integrales/san-fernando-de-henares/` desde el 04-12. Línea base: ninguna impresión desde el 01-11.
5. Comparación de consultas de las páginas de Coslada (zona, integrales y C1) y de San Fernando (zona y combinada), con dos rangos: desde el 13-09 y la semana del 30-11 al último día disponible.
6. Lectura de las tandas con la tabla del plan, y predicciones 3, 4 y 7.
7. Estadísticas de rastreo, sitemaps y clics. Ojo a la ventana de 90 días.

## 07-12-2026: resumen intermedio y diagnóstico de contenido

Sin datos nuevos de Search Console. Tres cosas, ninguna cambia la web:

- **Resumen intermedio de la fase 2**, pedido por el titular: [2026-12-07-resumen-estado.md](./2026-12-07-resumen-estado.md). No sustituye a la retrospectiva de cierre.
- **Diagnóstico de contenido para la fase 3**, empezado a petición del titular, que no quiere esperar al 27-12 para mejorar contenidos: [2026-12-07-diagnostico-contenido.md](./2026-12-07-diagnostico-contenido.md). Se apoya en la build del 24-11 y en lo anotado aquí. Falta la exportación completa de Rendimiento (apartado 5 del diagnóstico).
- **`CLAUDE.md` corregido:** decía que `npm run check` fallaba por `TU_TELEFONO` y `YOUR_FORM_ID`. El teléfono y Formspree están en producción desde septiembre (DEC-A13, DEC-A26) y `check` pasa desde el 11-09 (DEC-A28). Comprobado hoy sobre la build del 24-11. Es otro caso de dato sin fecha, como el «14-09» de M1.

**Compatibilidad con la fase 2.** El diagnóstico confirma que el texto de cada combinada vive en `src/data/content/*.ts`, fuera de la plantilla congelada. Mejorar el contenido de las otras 46 combinadas no rompe las reglas del plan, siempre que cada cambio se anote en «Cambios» antes de publicarlo. Precaución añadida: empezar por municipios que no sean Coslada ni San Fernando, para no mover las consultas que miden M1 y la comparación de Coslada.

**Decisiones pendientes del titular antes del 13-12**, que se anotan aquí cuando se tomen:

1. Predicción 5: ¿se juzga con el plazo escrito (20-12) o con el alargado (27-12)? Propuesta: 20-12, con lo que pase hasta el 27-12 anotado aparte.
2. Predicción 7: el 13-12 aún no habrá datos de ese día. Propuesta: leerla el 20-12, con el rango cerrado en el 13-12.
3. Umbrales de M1: qué cuenta como que San Fernando «vuelve a tener impresiones» y qué es que Coslada «no cambia».
4. Alcance de la congelación: `global.css` y los componentes compartidos también cambian las 4 páginas.
5. Del diagnóstico: decisiones D1 a D5 (apartado 6).

### 07-12: exportación completa de Rendimiento

El titular exporta Rendimiento completo (pestañas «Páginas» y «Consultas»), guardado fuera del repositorio en `~/Desktop/Datos-GSC-trazzo360-curar-contenido/`. Dos rangos, con datos hasta el 05-12: «últimos 3 meses» (cubre desde la publicación) y del 22-11 al 05-12. Análisis completo en el apartado 5 del [diagnóstico de contenido](./2026-12-07-diagnostico-contenido.md). Lo que afecta a esta bitácora:

- **Clics:** 9 en toda la historia, 0 del 22-11 al 05-12. Impresiones diarias del 22-11 al 05-12: de 355 a 621, sin tendencia.
- **M1, visto antes de tiempo.** `/reformas-integrales/san-fernando-de-henares/` tiene 8 impresiones hacia la posición 53,5 del 22-11 al 05-12. Como la línea base no tenía ninguna del 21-11 al 29-11, son del 30-11 al 05-12. No se sabe si son anteriores o posteriores al rastreo del 03-12. **No es la lectura de M1** (13-12), pero los umbrales de M1 todavía no estaban fijados: si se fijan ahora, se anota que fue después de ver este dato. Control: `/reformas-integrales/coslada/`, 162 impresiones hacia la 71,4 en el mismo rango.
- **`/reforma-cocinas/coslada/` (A8): 0 impresiones del 22-11 al 05-12**, frente a 187 hacia la 63 en la lectura del día 21. Sus consultas también están a cero. Se inspecciona: estado, último rastreo y canónica. No es una de las 4 páginas congeladas, pero es de Coslada: solicitarla o cambiarla se valora pensando en M1. También quedan a cero, con poco volumen, `/reforma-banos/san-fernando-de-henares/` (15 antes) y `/locales-comerciales/coslada/` (14).
- **Predicción 7** («clics del 22-11 al 13-12 no pasan de 15»): 0 a 05-12.
- **Último uso de «últimos 3 meses».** Desde el 13-12 ese rango deja fuera los primeros días de la web. Las próximas exportaciones, con rango personalizado desde el 13-09.

### 07-12: inspección de cocinas de Coslada y consultas de Guadalajara por página

- **`/reforma-cocinas/coslada/` sigue indexada** (inspección del titular). No se anotaron el último rastreo ni la canónica. Google la tiene y ha dejado de enseñarla, como a la combinada de integrales de San Fernando desde el 01-11. No se solicita ni se toca durante M1.
- **Consultas filtradas por página** de la zona, integrales, pisos y locales de Guadalajara, desde el 22-11, guardadas fuera del repositorio. La zona y la combinada de integrales comparten 84 de 94 consultas: Google las alterna. La combinada de pisos tiene 6 impresiones, frente a unas 830 de búsquedas de piso y vivienda en Guadalajara. La de locales sale hacia la 6,7 en «reforma locales comerciales guadalajara». Análisis en el apartado 5.6 del [diagnóstico](./2026-12-07-diagnostico-contenido.md).

### 07-12: umbrales de M1

**Fijados por Claude el 07-12, por delegación expresa del titular**, que pidió un criterio de experto. **Se fijaron después de ver** las 8 impresiones de la combinada de San Fernando en la exportación del 22-11 al 05-12 (ver «07-12: exportación completa de Rendimiento»). Queda dicho para la retrospectiva.

**Cómo se mide.** Rendimiento, filtro de página por URL exacta, pestaña «Consultas». Cuentan solo las consultas que contienen «integral» (reforma integral, reformas integrales). Lectura final el 27-12, con datos hasta el 24-12 (Search Console va 2 o 3 días por detrás). El 13-12 es una lectura intermedia: informa, pero no decide.

**San Fernando** (`/reformas-integrales/san-fernando-de-henares/`), del 04-12 (día siguiente al rastreo) al 24-12:

| Impresiones en consultas de reforma integral | Lectura |
|---|---|
| 10 o más | **Vuelve a salir** |
| 4 a 9 | **No concluyente.** Se anota y no se actúa |
| 0 a 3 | **No vuelve.** Lo que salga así puede ser casualidad |

Por qué 10: antes de desaparecer tuvo 14 impresiones en unas 7 semanas (unas 2 por semana). Diez en 3 semanas es volver a su nivel anterior. La franja intermedia existe porque con estos volúmenes un resultado de 5 o 6 no permite afirmar nada en ningún sentido, y forzarlo a un sí o un no sería inventar precisión.

**Coslada, el control** (`/reformas-integrales/coslada/`), consulta «reformas integrales coslada»:

- Referencia: semana del 21-11 al 29-11, posición **78,3** (24 impresiones).
- Comparación: semana del 18-12 al 24-12.
- **«No cambia»** si la posición media es **68,3 o peor**, es decir, si no mejora más de 10 puestos. Por qué 10: a estas profundidades las posiciones varían varios puestos de una semana a otra sin intervención (de ~76 a ~78 en la combinada y de ~55 a ~46 en la zona, entre semanas seguidas).
- Si esa semana la combinada tiene menos de 5 impresiones en esa consulta, su posición no es fiable y el control se da por **no concluyente**.

**Cómo se combinan** (las mismas filas de la tabla de M1 del plan, ahora con números):

| San Fernando | Coslada | Lectura |
|---|---|---|
| Vuelve a salir | No cambia | La visita antigua pesaba |
| No vuelve | Cualquiera | La visita no lo explica: se pasa a la hipótesis de contenido |
| Vuelve a salir | Mejora más de 10 puestos | Cambio general de Google: no se atribuye a M1 |
| No concluyente, o control no concluyente | | M1 no decide nada. Se cierra sin conclusión y la pregunta pasa a la fase 3 |

## Fase 3: plan escrito (07-12-2026)

[Plan de la fase 3](./2026-12-07-plan-fase-3.md), del 07-12 al 24-01, escrito por Claude por delegación del titular, que también le delegó las decisiones D1, D2 y D4 a D8 del diagnóstico. D3 («48 horas») queda pendiente del titular: es un compromiso del negocio. Convive con la fase 2 hasta el 27-12, cuyas reglas siguen vigentes.

Tres cambios, cada uno con su control:

- **F3-A:** H1 y `<title>` de las 16 combinadas de locales y comunidades. Control: familias de baños y cocinas.
- **F3-B:** reenfoque de `/reforma-pisos/guadalajara/`. Control: pisos de Torrejón y Alcalá.
- **F3-C:** capas de §6 en `/reformas-integrales/guadalajara/`. Control: integrales de Torrejón y Alcalá.

**Pendiente del titular antes del 13-12:** exportar «Consultas» por página de integrales de Torrejón y Alcalá, del 22-11 al 05-12 (línea base de F3-C).

## 07-12-2026: el titular abandona el plan y corrige los H1

El titular decide dejar el [plan de la fase 3](./2026-12-07-plan-fase-3.md) y llevar él el mando. La bitácora sigue registrando lo que se hace. **Consecuencia:** desde hoy no hay pruebas con control. Ni M1 ni F3-A, F3-B y F3-C se pueden leer como experimentos, porque esta tanda toca a la vez las páginas de prueba y las de control (las 8 zonas, incluidas Coslada y San Fernando, y la plantilla de combinadas). Lo que pase en Search Console desde aquí se lee como evolución del sitio entero, no como efecto de un cambio concreto.

Cambios de esta tanda: todas las URL del punto 1 de la auditoría del 07-12, cuyo H1 no contenía la búsqueda que tenía que captar.

| URL | H1 antes | H1 ahora | Title |
|---|---|---|---|
| 8 de `/locales-comerciales/{municipio}/` | Local Comercial en X | Reforma de Locales Comerciales en X | Empieza por «Reforma de Locales…» en las 8 |
| 8 de `/comunidades-vecinos/{municipio}/` | Comunidades de Vecinos en X | Reforma de Comunidades de Vecinos en X | Empieza por «Reforma de Comunidades…» en las 8 |
| 8 de `/zonas/{municipio}/` | Reformas en X | Empresa de reformas en X | Sin cambios (ya decía «Empresa de Reformas en X») |
| `/servicios/comunidades-vecinos/` | Comunidades de propietarios en el Corredor del Henares | Rehabilitación de edificios en el Corredor del Henares | Sin cambios (ya lo llevaba) |
| 3 guías `/guias/cuanto-cuesta-…/` | … en 2025 | … en 2027 | … en 2027 |
| `/como-trabajamos/` | Cómo trabajamos en Trazzo360 | Cómo trabajamos con precio cerrado y garantía | Cómo Trabajamos: Precio Cerrado y Garantía |
| `/contacto/` | Cuéntanos tu reforma | Presupuesto gratis para tu reforma | Sin cambios |

Detalles:

- En las zonas, la línea pequeña sobre el H1 decía «Empresa de reformas en X». Ahora que lo dice el H1, pasa a «Corredor del Henares · {provincia}» para no repetirlo.
- En los municipios de nombre largo (San Fernando, Camarma, Torrejón, Alcalá, Azuqueca), el title se fija a mano para que quepa en 50–60 caracteres.
- En las guías, el año 2027 se pone ya para que valga todo el año que entra. Hay que pasarlo a 2028 en diciembre de 2027.
- De paso se quita de `Layout.astro` el comentario «PRE-LAUNCH BLOCKER» del horario, que estaba confirmado.

Verificación: build de 76 páginas y `npm run audit` limpio (titles y metas en rango, schema, enlaces, diseño y documentos). H1 revisados a 375 px y a 1440 px en las páginas más largas: caben sin desbordar.

## 07-12-2026: acceso a Search Console por API y primera lectura de asignación

- Se crea una cuenta de servicio de Google Cloud con permiso **Restringido** (solo lectura) en la propiedad `sc-domain:trazzo360.es`. La llave y el script están fuera del repositorio (`~/.config/trazzo360/` y `~/Documents/Trazzo360/gsc-tools/`), porque el repo es público.
- Primera descarga del cruce página × búsqueda: 13-09 a 06-12 (1.359 filas) y 22-11 a 06-12 (854 filas).
- Lectura en [asignación actual por GSC](../keywords/2026-12-07-asignacion-actual-gsc.md). Lo principal: zona e integrales se reparten las mismas búsquedas y en Torrejón, Alcalá y San Fernando el reparto está invertido. Las búsquedas de piso/vivienda y de «presupuesto reformas X» no tienen página dueña.
- Siguiente paso, pendiente del OK del titular: volúmenes y coincidencia de resultados (SERP) con DataForSEO para cerrar el mapa de clusters.

## 07-12-2026: volúmenes de DataForSEO y tráfico automatizado en Search Console

- Volumen de Google Ads (España) para 185 búsquedas: solo 57 tienen volumen. Detalle en el apartado 8 de [asignación actual](../keywords/2026-12-07-asignacion-actual-gsc.md).
- Desglose por días en Search Console: 171 búsquedas, con el 44 % de las impresiones, aparecen a diario con 1–3 impresiones. Es el patrón de un seguimiento automático de posiciones. **Las impresiones de búsquedas de cola larga no miden demanda;** las posiciones sí siguen siendo válidas.
- Se corrige la premisa de F3-B (reenfoque de pisos de Guadalajara): sus «~830 impresiones de vivienda» eran en gran parte ese ruido.
- Pendiente del titular: confirmar si tiene configurada alguna herramienta de seguimiento de posiciones.

## 07-12-2026: análisis de resultados de Google (DataForSEO)

- El titular confirma que **no tiene ninguna herramienta de seguimiento de posiciones**. Las impresiones automáticas detectadas son de terceros (posiblemente competidores o herramientas SEO que rastrean esas búsquedas).
- 5 búsquedas analizadas de 20 previstas. Se paró porque el patrón era unánime: genérica, integral y piso son la misma intención en cada municipio, y arriba mandan el mapa y las fichas de Google. Apartados 9 y 10 de [asignación actual](../keywords/2026-12-07-asignacion-actual-gsc.md).

## 07-12-2026: DEC-C12 y propuesta del piloto de Torrejón

- El titular aprueba que la zona sea la página principal de cada municipio. Queda registrado como **DEC-C12**, y `keyword-map.md` se actualiza: «reformas integrales X» y «reforma piso X» pasan a la zona.
- El titular confirma que la reforma de pisos es parcial: **no toca agua, gas, calefacción ni electricidad**. Coincide con `calculator.ts`.
- **No hay ficha de Google Business Profile.** Es el factor que más pesa en las búsquedas locales (apartado 9 del análisis).
- Propuesta del piloto en [piloto de Torrejón](../keywords/2026-12-07-piloto-torrejon.md). Durante la revisión salieron errores de precio y plazo frente a la calculadora que afectan a otras páginas (apartado 5 de la propuesta).

## 07-12-2026: piloto de Torrejón aplicado y publicado

- **Zona de Torrejón:**
  - Meta nueva.
  - Sección «¿Cuánto cuesta una reforma en Torrejón de Ardoz?», con tabla calculada desde la calculadora y el apartado «qué se puede reformar con 30.000 €».
  - Sección «Reformas integrales en Torrejón de Ardoz».
  - Se corrige el plazo de la reforma parcial en la FAQ.
- **Integrales de Torrejón:**
  - Title «Reforma Integral en Torrejón: Precio y Plazos».
  - H1 «Reforma integral en Torrejón de Ardoz: precio y plazos».
  - La entradilla abre con precio y plazo.
  - Enlace a la zona con el anchor «reformas en Torrejón de Ardoz».
  - Se corrigen el plazo de la FAQ, la meta y la errata.
- **Pisos de Torrejón:**
  - Title «Reforma Parcial de Piso en Torrejón de Ardoz».
  - H1 «… sin renovar instalaciones».
  - Entradilla nueva y apartado «cuándo basta».
  - Plazos tomados de la calculadora.
  - FAQ de vivir en el piso, con la respuesta del titular.
  - Meta nueva.
- **Correcciones en toda la web** (detalle en el §7 del piloto): precio de la reforma sin renovar instalaciones (300–500 → 350–800 €/m²), plazo de la integral (8–14 → 10–20 semanas), garantía (2 años sobre la ejecución; los materiales, con la del fabricante), precios de baño e integral en las FAQ de zona, cifras de la home y plazos de pisos.
- **Lo que hay que medir en 6–8 semanas:** qué URL sale para «reformas integrales torrejón de ardoz» y para «reformas torrejón de ardoz». Antes del cambio, la combinada de integrales le quitaba la primera a la zona.
- **Coherencia entre código y contenido** (petición del titular), aplicada en toda la web:
  - El schema de las 48 combinadas pasa de `"price": "26.000"` (que se leía como 26 €) a `minPrice` numérico sin IVA.
  - El nombre del servicio en el schema es el H1, y la descripción es la meta.
  - El proveedor se referencia solo por `@id`.
  - Se quita la miga «Zonas» de las 8 zonas, porque no es una página.
  - Se elimina «Sin subcontratas» del headline de integrales.
  - Queda pendiente la miga «Servicios» de los 6 hubs.
- Cuaderno de aprendizaje: `docs/research/aprendizaje/cuaderno-piloto-torrejon.md`.
- Fecha de publicación: **2026-12-07** (commit «seo: Torrejón pilot…»).

## 08-12-2026: DEC-C12 extendido a los 8 municipios y lote de optimización

- **Decisión del titular:** extender el patrón de Torrejón ya, sin esperar las 6–8 semanas. Se pierde el grupo de control; la medición pasa a ser antes/después contra la línea base del 07-12 (`docs/research/keywords/2026-12-07-asignacion-actual-gsc.md`).
- **Zonas (8):**
  - Bloque de precio con tabla calculada desde `calculator.ts`.
  - Bloque «Reformas integrales en X» con texto local.
  - Metas nuevas.
  - Variante unifamiliar en Meco y Camarma.
- **Integrales (8):**
  - Title y H1 «Reforma integral en X: precio y plazos».
  - Entradilla con precio y plazo.
  - Enlace a la zona.
  - Metas nuevas.
- **Pisos (8):**
  - Title «Reforma Parcial de Piso/Vivienda en X».
  - H1 «… sin renovar instalaciones».
  - Apartado «Cuándo basta…» con barrios.
  - FAQ de vivir en la casa.
  - Metas nuevas.
- **Plantilla de combinadas (48):**
  - Fuera los dos H2 automáticos que repetían la keyword.
  - Los anchors de navegación hacia integrales y pisos dejan de usar la búsqueda de la zona.
  - Fuera «Respondemos el mismo día» (DEC-B10).
- **Precio de unifamiliar (DEC-C13):**
  - 600–750 / 750–950 / 950–1.300 €/m², 14–20 semanas, solo interior.
  - Investigación de mercado en `docs/research/keywords/2026-12-08-precio-unifamiliar.md`.
- **Guía nueva (DEC-C14):** `/guias/cuanto-cuesta-una-reforma-integral/`, con «precio reforma integral» (590/mes) en el title.
- **Migas (DEC-E12):**
  - Fuera «Servicios» en los 6 hubs.
  - El nombre de cada hub sale de `services.ts` en las 55 páginas que lo nombran.
- **SERP por servicio:** baño, cocina, locales y comunidades tienen intención propia y conservan su combinada. Detalle en `docs/research/keywords/2026-12-08-despliegue-dec-c12.md` §2.
- **Correcciones de datos:**
  - Plazo «baño y cocina: 3–4 semanas» (Coslada, San Fernando).
  - Plazo selectivo de pisos en San Fernando.
  - Guía de pisos: 70 m², vivir en el piso y redistribución calculada.
  - Meta y migas de `/contacto/`.
  - «Mismo día» en cocinas de Alcalá.
- **Qué medir en 6–8 semanas:** en cada municipio, qué URL sale para «reformas integrales X» y «reformas X», y si las combinadas de integrales empiezan a salir en búsquedas de precio.
- Fecha de publicación: **2026-12-08**.

## 08-12-2026: solicitud de indexación, tanda 1 de 3

El titular solicita la indexación en Search Console de las 10 URL de la tanda 1, el mismo día de la publicación (commit `bcbe1d3`):

- `/guias/cuanto-cuesta-una-reforma-integral/` (página nueva)
- Las 8 zonas: `/zonas/torrejon-de-ardoz/`, `/zonas/alcala-de-henares/`, `/zonas/guadalajara/`, `/zonas/coslada/`, `/zonas/san-fernando-de-henares/`, `/zonas/azuqueca-de-henares/`, `/zonas/meco/`, `/zonas/camarma-de-esteruelas/`
- `/reformas-integrales/torrejon-de-ardoz/`

**Por qué las zonas primero:** son las dueñas de «reformas integrales X» (DEC-C12). Si Google relee antes la combinada que la zona, la búsqueda puede quedarse unos días sin una página clara.

**Pendiente:**
- Tanda 2: las 7 integrales restantes, más pisos de Torrejón, Alcalá y Guadalajara.
- Tanda 3: las 5 de pisos restantes, la guía de pisos, el índice de guías, los hubs de integrales y pisos, y contacto.
- Tanda 4, opcional: los otros 4 hubs.
- Las otras 32 combinadas no se solicitan: solo cambiaron encabezados y enlaces de la plantilla.

**Qué comprobar:** en la prueba del 22-11, las páginas solicitadas se indexaron en el día. Si el 11-12 alguna de estas sigue mostrando la versión anterior en «Inspeccionar URL», se anota aquí.

## 08-12-2026: datos de locales y caso de cocinas en Coslada

- Antes de optimizar locales se consultan Search Console (cruce página × búsqueda, serie diaria e inspección de URL) y DataForSEO (26 búsquedas). Detalle en `docs/research/keywords/2026-12-08-locales-demanda.md`.
- **Demanda muy pequeña:** «reforma de locales» 210 al mes y «reforma local comercial» 170, en toda España. Por municipio, por debajo de 10. Las de precio, unas 10.
- **Posiciones:** Azuqueca en la 4,1 y Guadalajara en la 6,7. Las otras 6 combinadas, casi sin impresiones. Las 8 están indexadas, con canónica propia.
- **Cocinas en Coslada:** pasó de ~10 impresiones diarias a 0 el 20-11. No es una caída: la página sigue indexada, y lo que se detuvo fue el seguimiento automático de terceros. Queda cerrado sin cambios.
- **Lectura:** reescribir las 32 combinadas de servicio tiene poco rendimiento con 0–10 búsquedas por municipio. La palanca con más impacto es la ficha de Google Business Profile, que no es contenido. Se plantea al titular antes de escribir nada.

## 08-12-2026: imágenes en las tarjetas de servicio de la home

- El titular entrega 6 imágenes ilustrativas para «¿Qué quieres reformar?», una por servicio. Son WebP de 400×300 y pesan entre 6 y 17 KB.
- **Limpieza:** los archivos no llevaban metadatos incrustados; dentro solo estaba el bloque de imagen. La ficha que acompañaba a las imágenes se saca del repositorio, que es público.
- **Nombres:** se pasan de «reforma-banos.webp» a nombres que describen la escena, del tipo `reforma-bano-plato-ducha-mueble-suspendido.webp`, en `public/img/ilustrativas/servicios/`.
- **Alt:** describe lo que se ve, sin municipio, superficie ni autoría, como exige la regla de las imágenes ilustrativas.
- **Registro:** quedan como 6 slots `ilustrativa-servicio-*` en `src/data/images.ts` y en `docs/imagenes.md`.
- **Tarjetas:** la foto sustituye al icono. Lleva `width` y `height`, carga diferida y zoom suave al pasar el ratón, desactivado si el usuario pide menos movimiento.
- **Verificación:** build de 77 páginas y auditorías limpias. Revisado en escritorio (1440) y móvil (390).
- **Segunda pasada (mismo día, a petición del titular):** imagen panorámica 16:9 recortada por CSS, tarjetas separadas (20–24 px), marco fino que se vuelve terracota al pasar el ratón o al enfocar con teclado, margen interior y precio alineado abajo con filete. La imagen se pinta a 374 px en escritorio y 326 px en móvil, por debajo de sus 400 px reales: ya no se amplía en pantallas normales. El titular decide que no hacen falta los originales grandes.
- **Séptima imagen, bloque «Tu reforma en el Corredor, paso a paso»:** vivienda en fase de instalaciones (rozas, tabique abierto, protecciones), WebP 1200×600 de 61 KB, sin metadatos incrustados. Mismo proceso: nombre descriptivo (`reforma-vivienda-en-obra-rozas-instalaciones-protecciones.webp`, en `ilustrativas/proceso/`), alt de lo que se ve, slot `ilustrativa-proceso-vivienda-en-obra`. Va entre el encabezado y los cuatro pasos, recortada por CSS a 21:9 en escritorio (1248×535) y 16:9 en móvil (352×198).
- **Medición:** el efecto esperable está en la búsqueda de imágenes de Search Console y en la permanencia en la home, no en posiciones.

## 08-12-2026: imágenes en el hub de zona de Alcalá de Henares

- El titular entrega 4 imágenes ilustrativas para `/zonas/alcala-de-henares/`, con una propuesta de ubicación para cada una. Ninguna llevaba metadatos incrustados.
- **Colocadas (3):**
  - **Baño con bañera y alicatado verde:** bajo el caso «Reforma de baño». Se pinta a 208×156 en escritorio, la mitad de su tamaño real, así que se ve nítida también en pantallas retina.
  - **Cocina de dos frentes color arcilla:** bajo el caso «Reforma de cocina», con el mismo tamaño.
  - **Baño en obra con cisterna empotrada y tuberías nuevas:** al pie de «Reformas integrales en Alcalá de Henares», a 16:9 (848×477). `ZonaIntegrales` gana una prop opcional `img`; las otras 7 zonas no cambian.
- **Nombres y alt:** sin municipio, por la regla de las ilustrativas. La carpeta `img/zonas/alcala-de-henares/` se deshace; los archivos pasan a `img/ilustrativas/{banos,cocinas,proceso}/`.
- **Salón con suelo de terrazo, en el hero:** la anatomía canónica del hero A fija dos columnas: texto a la izquierda e índice de barrios a la derecha. Se consulta al titular, que decide ponerla de fondo. Así la anatomía se conserva y queda registrado como DEC-D42.
  - Velo más oscuro que el del sistema y velo propio en el índice.
  - Los textos tenues suben de opacidad para no bajar de AA sobre las zonas claras de la foto.
  - En móvil el hero es muy alto, así que la foto queda como textura de fondo.
- **Segunda pasada (a petición del titular):**
  - **Hero:** la foto apenas se veía. El velo se aclara (degradado de 0,78 a 0,18 en escritorio) y los textos pasan a blanco. El índice de barrios queda como panel oscuro con desenfoque. Contraste medido sobre la foto real: todo por encima de 5,9:1.
  - **Baño y cocina:** pasan de miniaturas de 208 px bajo el rótulo a una lista editorial de tres columnas: rótulo, texto y foto a la derecha, a 352×235 (3:2). Las filas sin foto conservan el mismo arranque y la misma medida de línea, con un máximo de 42rem. En móvil la foto va debajo del texto, a todo el ancho.
- **Incoherencia resuelta:** el texto del caso de baño habla de «cambio de bañera por ducha de obra» y la foto mostraba una bañera. El titular entrega una foto de baño con plato de ducha, que sustituye a la de la bañera. El archivo de la bañera sale del repositorio.

## 08-12-2026: imágenes en el hub de zona de Torrejón de Ardoz

- 4 ilustrativas, sin metadatos incrustados. Mismo tratamiento que en Alcalá: nombre descriptivo sin municipio, carpeta `img/ilustrativas/…` y alt de lo que se ve.
- **Hero:** el recibidor con vista al salón va de fondo (DEC-D42).
- **Servicios:** el baño con plato de ducha y mampara corredera va en la fila «Reforma de Baños», cuyo texto incluye «cambio de bañera por ducha». La cocina lineal gris grafito va en «Reforma de Cocinas». Misma lista editorial que en Alcalá: rótulo, texto y foto a 352×235.
- **Integral:** el tabique en obra (perfilería, lana mineral, placas y cajas eléctricas) va al pie de «Reformas integrales en Torrejón de Ardoz».
- **Ubicación del baño, decisión técnica:** el titular lo situaba en «Cambio de bañera por ducha». Ese texto es una fila del catálogo «Qué se reforma más» (`<dl>`, DEC-D36), donde una foto rompería el patrón. Se pone en la fila de baños de la lista de servicios, que dice lo mismo, y queda junto a la de cocina.
- **Plantilla compartida:** Torrejón sale de `[slug].astro`, que sirve a 7 zonas. Las fotos se asignan por zona en `ZONE_IMAGES`; las otras 6 zonas se comprobaron sin cambios (sin fotos y con el mismo hero y la misma rejilla).
- **Estilos:** el `<style>` duplicado de las dos plantillas de zona pasa a `global.css` §26.
- **Contraste:** con esta foto, más clara, dos textos pequeños bajaban de AA. Se ajustan el velo y la opacidad (DEC-D42) y todo queda por encima de 5:1.

## 13-12-2026: solicitudes de indexación completadas, tandas 2, 3 y 4

El titular confirma el 13-12 que ha solicitado la indexación de todas las tandas del plan del 08-12, incluida la opcional. No se anotaron las fechas de cada día, así que aquí solo consta que a 13-12 estaban todas hechas.

- **Tanda 2 (10 URL):** las 7 integrales restantes (Alcalá, Guadalajara, Coslada, San Fernando, Azuqueca, Meco, Camarma) y pisos de Torrejón, Alcalá y Guadalajara.
- **Tanda 3 (10 URL):** pisos de Coslada, San Fernando, Azuqueca, Meco y Camarma; `/guias/cuanto-cuesta-reformar-un-piso/`, `/guias/`, `/servicios/reformas-integrales/`, `/servicios/reforma-pisos/` y `/contacto/`.
- **Tanda 4 (4 URL):** `/servicios/reforma-banos/`, `/servicios/reforma-cocinas/`, `/servicios/locales-comerciales/` y `/servicios/comunidades-vecinos/`. Solo cambiaron sus migas.

**Total:** 34 URL solicitadas tras el despliegue de DEC-C12. Las otras 32 combinadas no se solicitan, como estaba previsto.

**Pendiente:** no hay lectura de «Inspeccionar URL» registrada para ninguna tanda. Cuando se haga, se anota aquí qué URL muestran ya la versión nueva.

## 13-12-2026: imágenes en los hubs de zona de Coslada y San Fernando de Henares

- El titular entrega 5 ilustrativas por zona. Se revisa la estructura interna de los 10 WebP: cada uno contiene solo el bloque de imagen, sin EXIF, XMP, ICC ni marca C2PA. No queda ningún metadato que identifique el origen.
- **Nombres y carpetas:** pasan de `img/zonas/{zona}/` a `img/ilustrativas/{banos,cocinas,pisos,proceso,locales}/`, con nombres que describen la escena y sin municipio. Se estrena la carpeta `locales/`.
- **Alt:** lo que se ve, sin municipio, superficie ni autoría. El de los heroes queda registrado, pero en la página va `alt=""` porque son fondo decorativo (DEC-D42).
- **Coslada:**
  - Salón con parquet en espiga en el hero.
  - Baño y cocina en sus filas de servicio.
  - La peluquería en la fila de locales: es la primera foto de locales en un hub de zona.
  - Las tomas de agua en obra, al pie de «Reformas integrales en Coslada». Su texto habla justo de la fontanería de los bloques de los 80.
- **San Fernando:**
  - Comedor en el hero.
  - Baño y cocina en sus filas.
  - La oficina en la fila de locales, que dice «locales comerciales y oficinas».
  - El cerramiento de terraza en la fila de pisos.
- **Decisión técnica, el cerramiento:** no tiene fila propia, y el catálogo «Qué se reforma más», que sí lo nombra, es un `<dl>` sin fotos (DEC-D36). La fila de pisos nombra la carpintería y es la más cercana. El bloque de integrales de San Fernando queda sin foto: ninguna de las cinco muestra instalaciones, y poner una que no case con el texto repetiría el error de la bañera de Alcalá.
- **Contraste del hero,** medido como en Torrejón (foto y velo sin texto, píxel más claro bajo cada texto). Todo supera AA sin tocar el velo:
  - Coslada: párrafo 6,1:1, rótulo 6,5, garantías 8,3, H1 6,2.
  - San Fernando: párrafo 5,8, rótulo 6,4, garantías 7,0, H1 6,1.
  - En móvil la foto queda como textura bajo el velo.
- **Verificación:** build de 77 páginas y `npm run audit` limpio. Revisado a 1440 y 390 px. Las fotos de servicio se pintan a 352×235 y la de integrales de Coslada a 848×477: su original mide 800 px, una ampliación del 6 % que no se aprecia.
- **Medición:** como en Alcalá y Torrejón, el efecto esperable está en la búsqueda de imágenes y en la permanencia, no en posiciones.

## 13-12-2026: primera lectura tras el piloto (07-12) y DEC-C12 (08-12)

Datos de la API hasta el 10-12; el 11-12 llega incompleto y no se usa. CSV en `~/Desktop/Datos-GSC-trazzo360-curar-contenido/api/2026-12-13-*`, fuera del repositorio. Comparación: media diaria del 30-11 al 06-12 contra la del 08-12 al 10-12.

- **Sitio entero:** 0 clics antes y después. Las impresiones siguen en la banda de 400–600 al día que empezó con la indexación del 19-11. La posición media sigue alrededor de 70.
- **Pico del 09-12 (1.063 impresiones):** coincide con la tanda 1 de solicitudes. Lo concentran la guía nueva de precio integral (0 → 66), la zona de Torrejón (5 → 68), integrales de Torrejón (15 → 66) y Alcalá (12 → 54). El 10-12 vuelve a 498. Lectura: Google prueba las páginas recién rastreadas durante un día; no es una subida asentada.
- **Por familia (impresiones al día):** guías 102 → 174, por la guía nueva; combinadas de pisos 17 → 37; hubs de servicio 18 → 34. Zonas 152 → 145, sin cambio. Posiciones medias sin movimiento significativo en ninguna familia.
- **Prueba de DEC-C12 (qué URL sale para «reformas integrales X»):** todavía no se ve el traspaso a la zona. En Guadalajara, la combinada de integrales y la zona siguen repartiéndose la búsqueda a partes casi iguales, y en el resto los volúmenes de 3–4 días son demasiado pequeños para leer nada.
- **Conclusión:** sin efecto medible aún, como se esperaba. El plan fijó la medición a 6–8 semanas (19-01 a 02-02). Siguiente lectura útil: cuando haya dos semanas completas después del 08-12, hacia el 24-12.

## 13-12-2026: optimización de tres combinadas con bloques nuevos

Páginas: `/reforma-cocinas/san-fernando-de-henares/`, `/reforma-banos/torrejon-de-ardoz/`, `/reforma-cocinas/torrejon-de-ardoz/`.

- **Qué cambia:**
  - Tres párrafos de precio propios del municipio.
  - Bloque de decisión A o B (DEC-D34) y bloque de vida durante la obra (DEC-D33). La plantilla de combinadas los pinta solo si la página tiene entrada en `src/data/content/extras.ts`.
  - Meta con precio de entrada y una pregunta frecuente de precio por página.
  - Título, H1 y URL sin cambios.
  - Investigación de variantes en `docs/research/keywords/2026-12-13-variantes-cocinas-banos.md`.
- **También:**
  - Corregida la pregunta frecuente de baños de Torrejón que hablaba de Camarma.
  - Corregido Soto del Henares en todo el sitio. Es un barrio construido a partir de 2006, según el titular. Varias páginas lo daban como bloques de los 80 o de los 90 y 2000.
- **Punto de partida en GSC (posición media):**

  | Página | Búsquedas y posición |
  |---|---|
  | Cocinas San Fernando | precio 9,5 · presupuesto 15,8 · «reforma cocina» 40,6 |
  | Baños Torrejón | precio 8,0 · «reformas baños torrejón de ardoz» 62–84 (194 impresiones) |
  | Cocinas Torrejón | precio 7,4 · presupuesto 10,9 · «reforma cocina» 44–53 |

- **Control:** las combinadas de baños y cocinas sin tocar, sobre todo Coslada (baños y cocinas) y baños de San Fernando, que tienen tipología parecida.
- **Pendiente:** solicitar la indexación de las tres URL en Search Console tras el despliegue.
- **Lectura:** a las 3–4 semanas, hacia el 10-01-2027. Se mira si suben las búsquedas genéricas («reforma cocina torrejón», «reformas baños torrejón»), no solo las de precio, que ya están en primera página. Si se mueven las tres y el control no, el patrón se extiende al resto de combinadas.

## 13-12-2026: imágenes en los hubs de zona de Azuqueca de Henares y Guadalajara

- **Qué:** cinco fotos ilustrativas en Azuqueca y cuatro en Guadalajara, renombradas sin municipio y registradas en `src/data/images.ts`. Detalle y criterio de colocación en `docs/imagenes.md`.
- **Dónde:**
  - Azuqueca: salón en el hero; baño, cocina, pisos (suelo y puertas) y comunidades (escalera) en sus filas.
  - Guadalajara: dormitorio en el hero; baño y cocina en sus filas; la ventana en el bloque de integrales, que habla de cambiar la carpintería.
- **Contraste del hero,** medido como en las zonas anteriores, todo por encima de AA sin tocar el velo:
  - Azuqueca: párrafo 6,1:1, rótulo 6,4, garantías 9,4, H1 6,1.
  - Guadalajara: párrafo 5,3, rótulo 5,8, garantías 6,5, H1 5,7.
- **Medición:** como en las demás zonas, el efecto esperable está en la búsqueda de imágenes y en la permanencia, no en posiciones.

## 22-12-2026: segunda lectura, dos semanas después de DEC-C12

Datos de la API hasta el 20-12. CSV en `~/Desktop/Datos-GSC-trazzo360-curar-contenido/api/2026-12-22-*`, fuera del repositorio. Comparación: semana del 30-11 al 06-12 contra la del 14-12 al 20-12.

- **Sitio entero:** impresiones planas (483 → 494 al día; las cuatro últimas semanas, entre 483 y 544). Posición media de 70,3 a 70,8. **Primeros clics: 3** (16, 17 y 14-12). El único con búsqueda visible es «reformas corredor del henares» a la home, en posición 5.
- **Pico del 14-12 (1.195 impresiones):** el mismo patrón que el del 09-12. Lo concentran las guías de baño, integral y cocina, la calculadora, las zonas de Guadalajara, Torrejón y Alcalá, y las combinadas de baños y cocinas de Torrejón. El 15-12 vuelve a 539. Sigue siendo una prueba de un día, no una subida asentada.
- **Por familia (impresiones por semana):** guías 712 → 1.140, sobre todo por la guía de precio integral, que se queda en 23–102 al día; combinadas de pisos 116 → 296; integrales 791 → 476, con la posición media de 69 a 61; zonas 1.066 → 914. Las posiciones de las guías siguen en torno a 83.
- **Prueba de DEC-C12, primeras señales a favor:**
  - «reformas torrejón…»: antes salía sobre todo integrales (59 impresiones) y ahora sale la zona (45 contra 3).
  - «reformas alcalá…»: ahora solo sale la zona (34). «reformas integrales alcalá»: la zona encabeza (30 contra 8).
  - Guadalajara: sigue el reparto entre zona e integrales, con la combinada de pisos entrando (64).
  - San Fernando va al revés: integrales le gana a la zona en «reformas san fernando» (35 contra 30).
  - Coslada, Azuqueca, Meco y Camarma: volúmenes de una cifra, sin lectura posible.
- **Las tres combinadas del 13-12 no se han vuelto a rastrear.** Según la inspección de URL por API, el último rastreo es del 22-11 (cocinas San Fernando), del 26-11 (baños Torrejón) y del 25-11 (cocinas Torrejón). Google aún no ha visto los bloques nuevos, y la lectura del 10-01 no tiene sentido hasta que lo haga. Sigue pendiente solicitar su indexación.
- **Cocinas de San Fernando sin impresiones desde el 07-12** (59 en la semana anterior), aunque sigue indexada. Es anterior al cambio del 13-12. Su búsqueda principal era «reformas san fernando de henares», que ahora se reparten integrales y la zona. Se vigila en la próxima lectura.
- **Conclusión:** sin mejora de tráfico todavía, pero el traspaso de DEC-C12 hacia la zona ya se ve en Torrejón y Alcalá. La medición formal sigue fijada para el 19-01 al 02-02.

## 22-12-2026: fotos y dos correcciones en las tres combinadas del 13-12

Páginas: `/reforma-cocinas/san-fernando-de-henares/`, `/reforma-banos/torrejon-de-ardoz/`, `/reforma-cocinas/torrejon-de-ardoz/`.

- **Fotos:** seis ilustrativas por página (hero de fondo, condicionante, precio, las dos opciones de la decisión y vida durante la obra). Detalle en `docs/imagenes.md`; patrón en DEC-D43.
- **Corrección 1, en las 47 combinadas de plantilla:** la pregunta frecuente de precio repetía literalmente el H2 de la sección de precio («¿Cuánto cuesta… en X?»). Pasa a «¿Desde qué precio parte… en X?». Cambia también en el schema `FAQPage`. La combinada estática de cocinas de Alcalá no se toca.
- **Corrección 2, baños Torrejón:** la entradilla de la decisión enlaza a `/servicios/reforma-banos/#h-banera-ducha` con el anchor «cambio de bañera por plato de ducha». Es la búsqueda del hub según `keyword-map.md` (las combinadas la mencionan y enlazan); la investigación del 13-12 lo pedía y no se había hecho.
- **Huecos del cluster de Search Console** (detalle en `docs/research/keywords/2026-12-13-variantes-cocinas-banos.md` §6):
  - Baños Torrejón: la entradilla del hero abre con «Las reformas de baños en Torrejón de Ardoz» (la forma plural no aparecía y suma 234 impresiones); el precio local añade un consejo para comparar «empresas de reformas de baño en Torrejón»; la opción A dice «instalar un plato de ducha extraplano»; y una pregunta frecuente nueva sobre chalets y adosados, con el precio de 6–9 m² de `calculator.ts`. No nombra barrios con chalets: no hay dato confirmado.
  - Cocinas San Fernando: el cierre de la decisión añade un consejo para comparar «empresas de reforma de cocinas en San Fernando».
  - Title y H1, sin cambios: se mantienen para no mezclar su efecto con el del contenido.
- **Chalets (dato del titular, 22-12):** en Torrejón están sobre todo en Los Fresnos, en Soto del Henares y en la zona nueva junto al polideportivo El Blume, en torno a la calle Valle del Cabriel, que seguirá creciendo con chalets y también con pisos. Entra en la pregunta frecuente de chalets y en el condicionante 1 de baños; Los Fresnos se añade a los barrios de Torrejón en `zones.ts`.
- **Voz:** se reescriben los condicionantes de las tres páginas con un tono más cercano y de oficio, sin cambiar encabezados, datos, enlaces ni búsquedas. La experiencia sigue siendo «más de 15 años» (CLAUDE.md §0): el titular pidió la voz de alguien con 45 años de oficio, y eso se aplica al tono, no como cifra.
- **Bloque nuevo «Qué materiales elegir»** en las tres páginas, seis consejos cada una, con el patrón de catálogo término/definición (DEC-D36), entre la decisión y la vida durante la obra.
- **Imágenes:** variantes de 480 px (contenido) y 800 px (hero) servidas con `srcset` y `sizes`. De 537 KB a 203 KB en las variantes; a 390 px el navegador carga las ligeras.
- **Efecto en la medición del 10-01:** todo esto entra antes de que Google rastree la versión del 13-12, así que forma parte del mismo cambio. Fuera de eso, el texto de las tres páginas no cambia salvo la frase del enlace y la pregunta. Las combinadas de control también reciben la corrección 1, así que la comparación entre grupos se mantiene. Lo que sí hay que hacer es **solicitar la indexación de las tres URL** tras publicar: siguen sin rastrear desde noviembre.

## 22-12-2026: solicitud de indexación de las tres combinadas y la zona de Torrejón

El titular solicita en Search Console la indexación de 4 URL, el mismo día de la publicación (commit `9e01d26`, comprobado en producción):

- `/reforma-banos/torrejon-de-ardoz/`
- `/reforma-cocinas/torrejon-de-ardoz/`
- `/reforma-cocinas/san-fernando-de-henares/`
- `/zonas/torrejon-de-ardoz/`

**Por qué estas:**
- **Las tres combinadas** reciben juntos los cambios del 13-12 y los del 22-12: fotos, bloque de materiales, voz reescrita, términos del cluster y pregunta de chalets. Google no las rastreaba desde noviembre (22-11, 25-11 y 26-11), así que lee todo de una vez.
- **La zona de Torrejón** suma Los Fresnos a sus barrios.

**Qué no se solicita:** las otras 44 combinadas de plantilla. Solo cambia en ellas la pregunta frecuente de precio, que ya no repite el H2. Google la recogerá en su rastreo normal.

**Qué comprobar:**
- Hacia el 24-12, en «Inspeccionar URL», que las tres combinadas muestren un rastreo posterior al 22-12. En la prueba del 22-11, las páginas solicitadas se indexaron en el día.
- La lectura de resultados sigue fijada hacia el 10-01. Se mira si suben las búsquedas genéricas de cada página («reformas baños torrejón de ardoz», «reforma cocina torrejón», «reformas de cocinas san fernando de henares»), si Cocinas San Fernando vuelve a tener impresiones y si aparecen búsquedas de chalets o de materiales. Control: las combinadas de baños y cocinas de Coslada y baños de San Fernando.

## 23-12-2026: la home y el cluster «Corredor del Henares» (DEC-C15)

**Hallazgo.** Un análisis externo de los CSV de Search Console proponía crear `/zonas/corredor-del-henares/` como página padre de las 8 ciudades. Al cruzar página × consulta (API, 13-09 a 21-12) aparece otra cosa: el cluster ya tiene dueño, la home, pero lo compartía con `/servicios/reformas-integrales/`, cuyo title era «Reformas Integrales en el Corredor del Henares».

| Consulta | Home (impr · pos) | Hub de integrales (impr · pos) |
|---|---|---|
| reformas integrales corredor del henares | 5 · 37,4 | 61 · 57,4 |
| reformas en el corredor del henares | 13 · 19,3 | 50 · 21,2 |
| reformas corredor del henares | 26 · 12,0 (2 clics) | 35 · 43,5 |
| empresa de reformas corredor del henares | 15 · 6,5 | 23 · 40,7 |
| zonas reformas corredor del henares | 10 · 14,0 | 20 · 67,5 |
| dónde contratar reformas en el corredor del henares | 10 · 21,4 | 17 · 28,8 |

El hub recibe unas dos terceras partes de las impresiones; la home sale mejor colocada en las seis.

**Qué se hace:**
- **Hub de integrales:** sólo el title, que pasa a «Reformas integrales: precio cerrado y plazo fijo | Trazzo360». H1, meta y schema sin tocar.
- **Home:** title y H1 sin tocar. El H2 de zonas lleva «Zonas de reformas en el Corredor del Henares» como rótulo dentro del encabezado. La FAQ de cobertura pasa a ser «¿Cómo elegir empresa de reformas en el Corredor del Henares?». La entradilla del hero se reescribe. Las tarjetas de zona pasan al patrón de §7.1.
- **Home, el mismo día, copy y datos:** voz reescrita (persona responsable, vida durante la obra, resultado cotidiano), el puente precio cerrado e imprevistos de §6.5, CTA con textos distintos hacia `/contacto/` (resuelve DT-F09 en la home) y tres precios de la tabla corregidos contra `calculator.ts` (acabados 70 m² 21.000 → 24.500 €; local «50 m²» → «hasta 20 m²» con sus 8.000 €; comunidad 4.900 → 6.000 €). La FAQ de partidas pasa de «instalaciones 25–35 %» a los porcentajes de la calculadora.

**Efecto en la medición:** el hub de integrales está en la lectura del 19-01 al 02-02. El titular decidió no esperar: su title cambia dentro de esa ventana y hay que leerlo así.

**Cómo se llegó al copy.** Revisión de la home con la skill `copywriter-seo` en modo sólo lectura, a petición expresa del titular (no está en la tabla de skills permitidas de CLAUDE.md §11; no escribió ningún fichero). Salieron 18 puntos. Una primera tanda de propuestas cumplía las reglas pero sonaba seca; el titular recordó la pauta de las tres combinadas del 22-12 (cercano, empático, con oficio visible) y se reescribió todo en ese registro. La pauta queda guardada en la memoria de Claude.

**Copy de la home, punto por punto:**
- **Hero:** entradilla que arranca por lo que agota de una reforma (perseguir al fontanero, decidir con prisas, el presupuesto que no lo incluía todo). Señal junto al CTA: «Sin compromiso · Viene el responsable de obra, no un comercial».
- **Bloque de confianza:** entradilla nueva (quién viene a la visita, quién cierra el precio, quién entrega las llaves) y lista «Cómo coordinamos tu reforma» reescrita con acciones concretas en lugar de fórmulas («Seguimiento de plazos con comunicación constante» y similares).
- **Precio cerrado e imprevistos:** el bloque «El precio que ves es el precio que firmas» pasa a «El precio que firmas es el que pagas», con el puente de CLAUDE.md §6.5: qué se mira en la visita, qué puede aparecer al abrir, quién llama y que no se hace nada sin el sí del cliente.
- **Proceso:** paso 01 con el responsable en la visita (cuadro, llave de paso, alicatado que suena hueco); paso 03 con la vida durante la obra (protección de portal y ascensor, aviso de horario, limpieza diaria, días de demolición, baño único); paso 04 con el repaso estancia por estancia antes de firmar la conformidad (confirmado por el titular).
- **CTA final:** párrafo de resultado cotidiano. El H2 «¿Listo para reformar?» no se toca.
- **Zonas:** descripciones nuevas de Torrejón, Alcalá, Coslada y San Fernando con barrios y décadas de `zones.ts`. Se quitan «Zona prioritaria de actuación» de Alcalá (contradecía CLAUDE.md §0: el municipio principal es Torrejón), «potencial de redistribución sin ampliar el presupuesto» de Coslada y «buen estado estructural» de San Fernando, que no tenían respaldo.
- **FAQ:** la primera ya no empieza por «Depende». Las cuatro de precio llevan «orientativos y sujetos a visita técnica».
- **Repeticiones:** «visita (técnica) gratuita» aparecía 10 veces y «precio/presupuesto cerrado» 7; se reducen variando la redacción.

**Decisiones de implementación:**
- **Tarjeta de Alcalá:** se le quita el borde terracota y el tamaño mayor en lugar de pasarlos a Torrejón, porque `VISUAL-ROLLOUT-MAP.md` no admite ese acento en tarjetas. Las cuatro tarjetas pesan igual y Torrejón va primero.
- **Rótulo del H2 de zonas:** en gris `#9CA3AF`, no en terracota: el terracota sobre `#111827` da 3,4:1, por debajo de AA en texto pequeño. Lleva un «: » sólo para lectores de pantalla.
- **Presupuesto en 48 h:** se mantiene porque `PRODUCT.md` lo recoge en el flujo de conversión.
- **Cobertura:** se mantiene lo que decía la página («municipios adyacentes») a la espera del titular, porque contradice `PRODUCT.md` (ver pendientes).

**Verificación:** `npm run build` (77 páginas, una del laboratorio sin versionar) y `npm run audit` en verde; único aviso, la 404 sin enlaces entrantes. En la página compilada: un H1, encabezados sin saltos, 0 em-dash visibles, title y meta de la home intactos, cuatro anchors distintos hacia `/contacto/` y las 6 preguntas del FAQPage iguales al texto visible. Revisión visual con Playwright a 1440 y 390 px, sin desbordamiento horizontal.

**Pendiente del titular (hechos de negocio, no se tocan sin respuesta):**
1. **Fotos de «Proyectos reales»:** cinco parejas antes/después sin registrar en `images.ts`, dos fuera del Corredor (Ajalvir, Madrid). La empresa no tiene obras realizadas (CLAUDE.md §0) y PV-03 sigue abierta. La home recibe 25 impresiones de «reformas de buhardillas corredor del henares» en posición 21,8, casi seguro por la foto «Buhardilla · Ajalvir».
2. **FAQ de plazos:** «si hay retrasos por causas propias, compensamos económicamente» no figura entre las garantías de §0 ni en `trust.ts`.
3. **Zona de trabajo:** `PRODUCT.md` dice «exclusivamente los 8 municipios»; la home dice además «municipios adyacentes» en la FAQ y en la nota bajo el CTA de zonas.

**Deuda detectada y no tocada:**
- La home no usa `Btn.astro` (DEC-D38): sus botones siguen escritos a mano. Migrarlos cambia el aspecto; va aparte.
- Los botones de las zonas secundarias (Guadalajara, Azuqueca, Meco, Camarma) tienen como anchor el municipio pelado, contra CLAUDE.md §4.
- El H1, la meta y el `name` del schema del hub de integrales siguen diciendo «en el Corredor del Henares».

**Qué comprobar:**
- Tras el rastreo, en «Inspeccionar URL», que la home y el hub muestren la versión del 23-12. Conviene solicitar la indexación de las dos.
- Hacia mediados de enero, con el mismo cruce página × consulta: si las seis consultas de la tabla pasan a la home y si su posición se mantiene. Si el hub sigue llevándose impresiones del cluster, el siguiente paso es su H1 (decisión aparte, ver DEC-C15).

## Conclusiones

Se rellena al cerrar cada prueba, con la fecha y con el dato que la sostiene.

### Prueba controlada de solicitud de indexación (cerrada el 22-11-2026)

**Conclusión:** las combinadas no tienen ningún bloqueo técnico. Lo que las frena es la prioridad de rastreo de Google. Al solicitar la indexación, Google rastrea e indexa la página en minutos. Sin solicitud, en 21 días no ha rastreado ninguna.

**Dato que la sostiene:**

- Grupo A: 8 de 8 indexadas el día 3, y las 8 siguen indexadas el día 21. Ninguna ha pasado a «Rastreada: actualmente sin indexar». En A6 hubo que repetir la inspección para obtenerlo.
- Control: 0 de 9 rastreadas en 21 días.
- Las 4 rastreadas sin indexar quedaron indexadas tras la solicitud.
- La web no cambió durante la prueba.

**Indexar da visibilidad, no posición.** El grupo A pasa de 0 a 1.519 impresiones en 20 días, pero en posiciones de 46 a 72.

**Límites:** los grupos no se eligieron al azar y son pequeños (8 frente a 9 URL). La conclusión es sobre el rastreo, no sobre el posicionamiento.
