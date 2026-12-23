# Mapa de Keywords — Trazzo360

> **Una URL citada no existe todavía** y está marcada en línea: `/proyectos/` (pendiente de
> decisión, sin volumen medido). `/guias/cuanto-cuesta-una-reforma-integral/` existe desde el
> 2026-12-08 (DEC-C14). Verificar con:
> `npm run build` y contrastar las URLs de este fichero contra `dist/`.

> **Origen de los datos:** DataForSEO (research real). No inventar ni estimar ningún volumen.
> Los campos marcados con `TODO:` necesitan completarse con los datos del research original.
> Regla de integridad (CLAUDE.md): una keyword por URL; nunca fabricar volúmenes.

---

## Regla maestra de asignación

| Criterio | Regla |
|---|---|
| Una keyword por URL | Cada URL apunta a un único intent; si dos páginas compiten, la menor resume y enlaza |
| Keyword principal | Va en `<title>` (inicio) + H1 + primer párrafo de body |
| Variantes | En H2/H3 y en los párrafos de contenido único |
| Anti-canibalización | La página de menor prioridad resume en 2-3 frases y enlaza a la canónica |

**Prioridad de asignación** (quién se queda con el volumen):
1. Hub de servicio (`/servicios/{service}/`) — captura la intención transaccional nacional/regional
2. Hub de zona (`/zonas/{zone}/`) — captura "empresa de reformas en {ciudad}"
3. Combinada (`/{service}/{zone}/`) — captura "{servicio} en {ciudad}"

---

## Páginas hub de servicio (6 páginas)

| URL | Keyword principal | Vol/mes | KD | Keyword secundaria | Vol/mes | KD sec. |
|---|---|---|---|---|---|---|
| /servicios/reformas-integrales/ | reformas integrales | TODO: | TODO: | reforma integral piso | TODO: | TODO: |
| /servicios/reforma-banos/ | reformar baño | 6.600 | TODO: | reforma de baños | 4.400 | TODO: |
| /servicios/reforma-cocinas/ | reformar cocina | TODO: | TODO: | reforma de cocinas | TODO: | TODO: |
| /servicios/reforma-pisos/ | reforma de pisos | 1.000 | TODO: | reforma de vivienda | 2.600 | 11 |
| /servicios/locales-comerciales/ | reforma local comercial | 480 | TODO: | reforma de oficinas | 480 | — |
| /servicios/comunidades-vecinos/ | rehabilitación de edificios | 1.000 | 2 | reforma de fachadas | 260 | — |

> **Nota comunidades-vecinos:** "rehabilitación de edificios" tiene el mayor volumen (1.000/mes) y KD2 (muy baja competencia). El título y H1 deben priorizar esta keyword aunque la URL use "comunidades-vecinos".
>
> **Nota reforma-pisos:** La keyword ignorada "reforma de vivienda / reformas de viviendas" suma 2.600/mes con KD:11 — más del doble del volumen de "reforma de pisos" (1.000). Desarrollar H2 propio y variantes en cuerpo (ver sección 5 de este documento).
>
> **Nota locales-comerciales:** "reforma local comercial" y "reforma de oficinas" tienen el mismo volumen (480). Ambas caben en el mismo hub con H2 propio para oficinas para evitar canibalización.
>
> **Nota reforma-banos:** Keyword adicional "cambio de bañera por ducha" = 1.300/mes, KD:— asignada al hub. Las combinadas mencionan el servicio y enlazan al hub (anti-canibalización).

---

## Páginas hub de zona (8 páginas)

| URL | Keyword principal | Vol/mes | KD | Nota |
|---|---|---|---|---|
| /zonas/alcala-de-henares/ | empresa de reformas Alcalá de Henares | 280 | TODO: | 170 (directa) + 110 (con prep. "en") — cubrir ambas variantes |
| /zonas/torrejon-de-ardoz/ | empresa de reformas Torrejón de Ardoz | 260 | TODO: | municipio primario; mayor volumen por encima de Alcalá |
| /zonas/coslada/ | empresa de reformas Coslada | 280 | TODO: | 140 (directa) + 140 (con prep. "en") |
| /zonas/san-fernando-de-henares/ | empresa de reformas San Fernando de Henares | 220 | TODO: | 110 (directa) + 110 (con prep. "en") |
| /zonas/guadalajara/ | reformas Guadalajara | 460 | TODO: | mayor volumen de la zona; 390 (directa) + 70 (empresa de reformas guadalajara) |
| /zonas/azuqueca-de-henares/ | empresa de reformas Azuqueca de Henares | 40 | TODO: | volumen bajo; municipio de cola |
| /zonas/meco/ | empresa de reformas Meco | ~0 | TODO: | sin volumen medible |
| /zonas/camarma-de-esteruelas/ | empresa de reformas Camarma | ~0 | TODO: | sin volumen medible |

> **Nota sobre Guadalajara:** Es el municipio con más volumen (460/mes), por encima de Alcalá (280) y Torrejón (260). La arquitectura actual debe reflejar que Guadalajara es una oportunidad primaria, no secundaria.
>
> **Cluster de la zona (DEC-C12, 2026-12-07).** La zona no compite sólo por «empresa de reformas {ciudad}»: es la dueña de todo el cluster «contratar una reforma en {ciudad}», que incluye «reformas {ciudad}», «reformas en {ciudad}», «reformas integrales {ciudad}», «reforma piso {ciudad}» y «presupuesto reformas {ciudad}». En Google son una sola intención. Volumen real (DataForSEO, 12-2026): Guadalajara 390, Torrejón 290, Alcalá 220, Coslada 170, San Fernando 90, Azuqueca 40, Meco 10, Camarma 0 en la forma «reformas {ciudad}».
>
> **Variantes con preposición:** En Alcalá, Coslada y San Fernando, la forma "reformas en {ciudad}" tiene tanto volumen como la forma directa. Cubrir en H2, FAQ y anchors internos. No en el title (solo cabe una keyword principal).

---

## Páginas combinadas (48 páginas: 6 servicios × 8 zonas)

Formato de keyword principal: `{servicio} en {ciudad}`

### Patrón de prioridad por servicio

| Servicio | Keyword patrón combinada | Nota |
|---|---|---|
| reforma-banos | reforma de baños en {ciudad} | Intención propia, distinta de la zona: Google premia páginas específicas de baño (SERP de Torrejón, 2026-12-07). Extraer volumen por ciudad del research |
| reformas-integrales | reforma integral en {ciudad}: precio y plazos | DEC-C12: «reformas integrales {ciudad}» es de la zona. La combinada se enfoca en precio, plazo y alcance con instalaciones nuevas, y enlaza a la zona |
| reforma-cocinas | reforma de cocinas en {ciudad} | Intención propia: un especialista en cocinas aparece en mapa y carrusel (SERP de Alcalá, 2026-12-07) |
| reforma-pisos | reforma de piso en {ciudad} sin renovar instalaciones (reforma parcial); «vivienda» en Meco y Camarma | DEC-C12: reforma que no toca agua, gas, calefacción ni electricidad, igual que «Reforma de piso (solo acabados)» en `calculator.ts`. «reforma parcial piso» tiene 10 búsquedas/mes y «reforma piso» 880: el title conserva «piso» |
| locales-comerciales | reforma locales {ciudad} | Intención propia y poco trabajada: la SERP de Coslada (2026-12-08) muestra empresas genéricas y directorios |
| comunidades-vecinos | reformas comunidades {ciudad} | Intención propia, sin mapa y casi sin competencia comercial (SERP de Alcalá, 2026-12-08). Anti-canibalización con hub de servicio: resumir "rehabilitación de edificios" y enlazar al hub |

> **TODO:** Insertar volúmenes por ciudad×servicio del research DataForSEO original.

---

## Páginas estáticas (5 páginas)

| URL | Keyword | Propósito SEO |
|---|---|---|
| / (home) | empresa de reformas Corredor del Henares | Captura branded + zona geográfica amplia |
| /como-trabajamos/ | precio cerrado reforma / garantía reformas | Captura intención de confianza |
| /contacto/ | presupuesto reforma gratis | CTA transaccional |
| ~~/proyectos/~~ **PENDIENTE de decisión** | reformas antes y después / ejemplos reforma | Evidencia social. **La página no existe.** Sin volumen medido: esta tabla no lleva columna de demanda y las keywords no aparecen con volumen en ninguna otra. Bloqueada además por falta de fotos de obra propia (ver PV-03 en VISUAL-ROLLOUT-MAP). No asignar encabezados ni titles a esta URL mientras no exista |
| Legales | — | No SEO |

---

## Cluster de precios (4 URLs pendientes de crear)

Estas páginas capturan el mayor volumen de búsqueda informacional. Crearlas es prioritario
porque las keywords de precio tienen alto volumen y baja dificultad en mercados locales.

| URL propuesta | Keyword objetivo | Vol/mes | KD | CPC | Tipo |
|---|---|---|---|---|---|
| /calculadora-precio-reforma/ | calculadora presupuesto reforma | TODO: | TODO: | — | Herramienta |
| /guias/cuanto-cuesta-reformar-un-bano/ | cuánto cuesta reformar un baño | 1.900 | — | 2,00€ | Guía |
| /guias/cuanto-cuesta-reformar-una-cocina/ | cuánto cuesta reformar una cocina | 1.300 | 1 | 1,31€ | Guía |
| /guias/cuanto-cuesta-una-reforma-integral/ | precio reforma integral (title) · cuánto cuesta una reforma integral (H1) · cuánto cuesta reformar una casa (sección) | 590 · 320 · 390 | 6 | 3,52€ | Guía (DEC-C14) |

> **Volumen total del cluster de precios: ~10.000 búsquedas/mes** (incluyendo variantes de cada keyword). KD rango: 1–7. Es el cluster más fácil de posicionar de todo el research.
> El KD de "cuánto cuesta reformar un baño" no está disponible en el research; el de la variante "reformar un baño cuánto cuesta" es KD:7.
> "cuánto cuesta reformar un piso" = 170/mes (medición 2026-12-07; el research original daba 260) — es de `/guias/cuanto-cuesta-reformar-un-piso/`, no de la guía integral. Volúmenes de 2026-12-07 en `docs/research/keywords/2026-12-07-asignacion-actual-gsc.md`; «cuánto cuesta reformar una casa» pasa de 590 a 390 y «precio reforma integral» mide 590.

> Las páginas combinadas `/{service}/{zone}/` incluirán un resumen de 2-3 frases sobre el precio y un enlace a la guía correspondiente. Las guías son las páginas canónicas para el intent informacional de precio.

---

## Notas de anti-canibalización

- **"cambio de bañera por ducha"** → asignado a `/servicios/reforma-banos/` (hub). Las combinadas no desarrollan este H2 en extenso; mencionan el servicio y enlazan al hub.
- **"rehabilitación de edificios"** → asignado a `/servicios/comunidades-vecinos/`. Las combinadas de comunidades-vecinos en cada ciudad no repiten el desarrollo; mencionan en 2-3 frases y enlazan al hub.
- **"empresa de reformas {ciudad}"** → asignado al hub de zona correspondiente. El home usa "Corredor del Henares" como modificador geográfico, no compite con los hubs de zona.
- **«reformas integrales {ciudad}» y «reforma piso {ciudad}»** → asignados a la zona (DEC-C12). Las combinadas de integrales y pisos no usan esa forma en title ni H1; resumen y enlazan a la zona.
- **«reformas (en el) Corredor del Henares», «empresa de reformas Corredor del Henares», «reformas integrales Corredor del Henares», «zonas reformas…» y «dónde contratar reformas…»** → asignados a la home (DEC-C15). El hub de integrales no usa la forma «reformas integrales en el Corredor del Henares» en su title. No existe ni se crea `/zonas/corredor-del-henares/`.
