> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-08
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Locales comerciales: demanda, posiciones y caso de cocinas en Coslada (08-12-2026)

Consulta previa a una posible optimización de las 8 combinadas de locales. El titular pidió
ver los datos antes de escribir nada.

## 1. Fuentes

- **Search Console (API, solo lectura):** cruce página × búsqueda del 22-11 al 07-12 y serie diaria por página del 01-11 al 07-12. Los CSV están fuera del repositorio (`~/Desktop/Datos-GSC-trazzo360-curar-contenido/api/2026-12-08-*`).
- **Inspección de URL (API, solo lectura):** las 8 combinadas de locales y `/reforma-cocinas/coslada/`.
- **DataForSEO:** volumen de Google Ads en España para 26 búsquedas de locales.

## 2. Demanda: muy pequeña

| Búsqueda (España) | Búsquedas/mes |
|---|---|
| reforma de locales | 210 |
| reforma local comercial · reformas locales comerciales | 170 (CPC 5,43 €) |
| cuánto cuesta reformar un local · precio reforma local comercial · acondicionamiento de locales | 10 cada una |
| «reforma local {municipio}» y «reformas locales comerciales {municipio}», 8 municipios | por debajo del umbral (< 10) |
| local para bar, para restaurante, precio por m², en bruto | sin volumen medible |

El CPC de 5,43 € indica que el cliente vale mucho (es una obra grande), pero hay muy pocas
búsquedas. Una guía de precio de locales no tendría demanda.

## 3. Posiciones en Search Console (22-11 a 07-12)

| Combinada de locales | Lo que se ve |
|---|---|
| Azuqueca | **Posición 4,1** en «reformas locales comerciales azuqueca» |
| Guadalajara | **Posición 6,7** en «reforma locales comerciales guadalajara»; 15 búsquedas, el resto entre 44 y 92 |
| Coslada, San Fernando, Alcalá, Torrejón, Meco, Camarma | 0–5 impresiones en total |

Casi todas las impresiones siguen el patrón de seguimiento automático de posiciones de
terceros (una al día, constante; ver bitácora 07-12). Las posiciones son válidas; las
impresiones no miden demanda.

La zona de Guadalajara también sale en esas búsquedas (posiciones 44–84), por detrás de la
combinada: la asignación es la correcta.

## 4. Inspección de URL

Las 8 combinadas de locales están «Enviadas e indexadas» y Google acepta cada una como su
propia canónica. No hay problema técnico.

## 5. Cocinas en Coslada: no es una caída

`/reforma-cocinas/coslada/` tenía unas 10 impresiones diarias hasta el 19-11 y cero desde
el 20-11. Está indexada, con canónica propia (último rastreo: 03-11). Sus búsquedas tenían
el patrón del seguimiento automático, en posiciones de 35 a 93. **Lo que se detuvo fue ese
seguimiento, no la visibilidad de la página.** El diagnóstico del 07-12 (apartado 4, punto
1) queda resuelto sin cambios.

**Lección para próximas lecturas:** una caída a cero de golpe, en una página con
impresiones de cola larga constantes, se comprueba primero con la inspección de URL y con
el patrón diario antes de tratarla como pérdida de posiciones.

## 6. Lectura

- Con 0–10 búsquedas al mes por municipio en baños, cocinas, locales y comunidades
  (apartado 8 de `2026-12-07-asignacion-actual-gsc.md`), reescribir esas 32 combinadas
  tiene un rendimiento esperado bajo.
- La demanda local real está en la búsqueda genérica («reformas X»), que ya es de la zona
  (DEC-C12).
- En esa búsqueda, lo alto de la página lo ocupan el mapa y las fichas de Google Business
  Profile (apartado 10 del mismo documento). Trazzo360 no tiene ficha. **Es la palanca con
  más impacto y no es contenido.**
