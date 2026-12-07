> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-08
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Despliegue de DEC-C12 a los 8 municipios y lote de optimización (08-12-2026)

**Estado: APLICADO el 08-12-2026** con aprobación del titular («por lo demás aprobado,
optimiza todo, commitéalo y haz push»). Decisiones registradas: DEC-C12 (ampliada),
DEC-C13, DEC-C14 y DEC-E12.

## 1. Qué se decidió y qué cambia en la medición

El plan del piloto era esperar 6–8 semanas con Torrejón solo y extender después. El titular
decidió extender ya. **Consecuencia:** perdemos el grupo de control. Ya no se podrá comparar
«Torrejón cambiado» contra «el resto sin cambiar». La medición pasa a ser antes/después en
los 8 municipios, con la línea base de Search Console del 07-12-2026
(`2026-12-07-asignacion-actual-gsc.md`).

## 2. Resultados de Google por servicio (DataForSEO, móvil, 07–08-12-2026)

Pregunta: ¿cada servicio necesita su propia página por municipio, o es la misma búsqueda
que «reformas X»?

| Consulta | Qué muestra Google | Lectura |
|---|---|---|
| reforma integral / piso / genérica (8 municipios) | Mismo mapa y mismo carrusel | **Una sola intención.** La zona es la dueña (DEC-C12) |
| reforma baño Torrejón | Mismo mapa, pero en orgánico premia páginas específicas de baño, con pack de imágenes | **Intención propia.** La combinada de baño se mantiene |
| reforma cocina Alcalá | Un especialista en cocinas en mapa y carrusel | **Intención propia.** La combinada de cocina se mantiene |
| reforma local comercial Coslada | Mapa de empresas genéricas, directorios, una sola página de locales (de Madrid). Pregunta relacionada: «¿Cuánto cuesta una reforma de un local comercial?» | **Intención propia y poco trabajada.** Hay hueco |
| reforma comunidad de vecinos Alcalá | Sin mapa. Noticias del ayuntamiento y una empresa de Madrid | **Intención propia, casi sin competencia comercial** |

Conclusión: solo integrales y pisos ceden la búsqueda genérica a la zona. Baños, cocinas,
locales y comunidades conservan su combinada con su keyword.

## 3. Qué se aplicó

**Zonas (8).**
- Bloque «¿Cuánto cuesta una reforma en X?» con tabla calculada desde `calculator.ts`.
  Ahora es el componente `ZonaPrecio.astro` y usa `DataTable` (DEC-D37). La tabla del
  piloto estaba escrita a mano: se corrige.
- Bloque «Reformas integrales en X» (`ZonaIntegrales.astro`) con un texto local por
  municipio (`integralWhen`).
- Variante unifamiliar en Meco y Camarma (DEC-C13).
- Metas nuevas, únicas y de 140–155 caracteres. La meta y el schema comparten una sola
  constante.

**Combinadas de integrales (8).**
- Title y H1 por regla: «Reforma integral en X: precio y plazos». El title, entre 50 y 60
  caracteres, con nombre corto cuando no cabe.
- Entradilla con precio y plazo calculados.
- Enlace a la zona con el anchor «reformas en X».
- Metas nuevas.

**Combinadas de pisos (8).**
- Title «Reforma Parcial de Piso/Vivienda en X».
- H1 «Reforma de piso/vivienda en X sin renovar instalaciones».
- Entradilla con la definición, el precio y el plazo.
- Apartado «Cuándo basta con una reforma sin renovar instalaciones en X» con detalle de
  barrios y enlace a la integral.
- FAQ de vivir en la casa con la respuesta del titular.
- Metas nuevas.

**Plantilla de combinadas (48).**
- Fuera los dos H2 automáticos que repetían la keyword. Ahora son «Qué miramos en X antes
  de cerrar el precio» y «¿Quieres presupuesto para … en X?».
- Los anchors de navegación hacia integrales y pisos dejan de usar la búsqueda de la zona.
- Fuera «Respondemos el mismo día» (DEC-B10).

**Guía nueva** `/guias/cuanto-cuesta-una-reforma-integral/` (DEC-C14).

**Migas** de los 6 hubs de servicio (DEC-E12).

**Correcciones de datos.**
- Precio de unifamiliar en Meco y Camarma.
- Plazo de «baño y cocina a la vez: 3–4 semanas» en Coslada y San Fernando, que no tiene
  fuente en la calculadora. Se sustituye por los plazos de baño y de cocina por separado.
- Plazo «selectiva tres a cuatro semanas» en pisos de San Fernando.
- Guía de pisos:
  - Superficie de referencia de 60 a 70 m², la misma que en el resto del sitio.
  - FAQ y error nº 4 sobre vivir en el piso, alineados con la respuesta del titular.
  - «Con redistribución» calculado desde la calculadora.
- Página de contacto:
  - La meta destacaba Alcalá; ahora destaca Torrejón, que es el municipio principal.
  - Las migas visibles no tenían `BreadcrumbList`; ahora lo tienen.

## 4. Lo que queda abierto

- «Desde 8.000 € solo suelos y pintura», en la guía de pisos, no sale de la calculadora.
  No contradice nada, pero conviene que el titular lo confirme.
- El bloque «Ver también» de las combinadas enlaza a URLs que ya se enlazan desde el texto.
  Los anchors son distintos y el bloque es un `<nav>`, así que no rompe R3. Se deja así.
