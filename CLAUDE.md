# Trazzo360 — reglas del proyecto

Sitio Astro estático de SEO local para una empresa de reformas del Corredor del Henares.
Arquitectura: home + 6 hubs de servicio + 8 hubs de zona + 48 combinadas `/{servicio}/{zona}/` + calculadora + guías + páginas de utilidad.

---

## Contexto de proyecto obligatorio — leer antes de cualquier modificación de producción

**Antes de modificar cualquier página, template, dato o componente, leer en este orden:**

1. [`PRODUCT.md`](./PRODUCT.md) — definición de producto, usuarios, compromisos de marca
2. [`DESIGN-BLUEPRINT.md`](./DESIGN-BLUEPRINT.md) — canon tipográfico, de forma y de motion. Es el único documento alineado con `src/styles/global.css`, y `npm run audit:design` lo verifica
3. [`docs/TRAZZO360-SYSTEM.md`](./docs/TRAZZO360-SYSTEM.md) — sistema operativo completo: datos, precios, SEO, copy, arquitectura
4. [`docs/VISUAL-ROLLOUT-MAP.md`](./docs/VISUAL-ROLLOUT-MAP.md) — reglas visuales globales, estado de rollout V1/V2/V3, patrones prohibidos
5. [`docs/DECISION-REGISTER.md`](./docs/DECISION-REGISTER.md) — registro de decisiones estructurales aprobadas

**Autoridad por materia — manda un solo documento en cada una:**

| Materia | Manda | No es autoridad en esta materia |
|---|---|---|
| Hechos de negocio, prohibiciones de copy, integridad de datos | `CLAUDE.md` §0–§1 | — |
| Producto, usuarios, compromisos de marca | `PRODUCT.md` | — |
| Datos, precios, SEO on-page, copy, arquitectura de contenido | `docs/TRAZZO360-SYSTEM.md` | `docs/arquitectura-contenido.md`, `docs/seo-gaps.md` (histórico) |
| Precios y partidas como dato ejecutable | `src/data/calculator.ts` | cualquier documento |
| Sistema visual: tokens, tipografía, color | `DESIGN-BLUEPRINT.md` + `src/styles/global.css` | — |
| Estado de rollout V1/V2/V3 | `docs/VISUAL-ROLLOUT-MAP.md` | — |
| Anatomía de página: hero, bloque de zonas, breadcrumb, herencia entre familias | `docs/ANATOMIAS-CANONICAS.md` | — |
| Inventario de imágenes y contrato ilustrativa / obra-propia | `docs/imagenes.md` + `src/data/images.ts` | — |
| Keywords y asignación keyword→URL | `docs/keyword-map.md` | — |
| Ring de zonas y umbrales de enlazado | `CLAUDE.md` §7.9–§7.10 + `blueprint/internal-linking.yaml` | — |
| Rangos de title y meta | `CLAUDE.md` §4 | `docs/titles-metas.md` es inventario, no norma |
| Decisiones estructurales | `docs/DECISION-REGISTER.md` | — |
| Requisitos de lanzamiento | `docs/PRE-LAUNCH-CHECKLIST.md` | — |

**Materias en disputa — sin autoridad asignada:**

Dos materias tienen instrucciones incompatibles repartidas entre varios documentos.
Hasta que se resuelvan, **se conserva la implementación actual del código tal como está**
y **ninguna de las instrucciones en conflicto se aplica automáticamente**. Que una
excepción exista hoy en el código no la convierte en aprobada: se conserva porque
cambiarla sin decisión sería peor, no porque sea correcta.

| Materia en disputa | Documentos que se contradicen | Regla mientras dure |
|---|---|---|
| Radios y sombras | `DESIGN-BLUEPRINT.md` (cero absoluto) · `docs/VISUAL-ROLLOUT-MAP.md` (excepciones en WhatsApp y header) · `docs/ANATOMIAS-CANONICAS.md` (cero) | No tocar radios ni sombras existentes. No usar ninguno de los tres como argumento para cambiarlos. Ver DT-F06 |
| Orden de secciones del body en hubs de servicio | `docs/ANATOMIAS-CANONICAS.md` § «orden canónico» · disposición implementada hoy en los 6 hubs | No reordenar en ninguna de las dos direcciones sin instrucción explícita. Ver DEC-C10 |

El canon tipográfico es `DESIGN-BLUEPRINT.md`, no `DESIGN.md`: es el único documento
que coincide con `src/styles/global.css` (Barlow Condensed, `.h1-hero` en
`clamp(3.5rem, 11vw, 10rem)`, peso 900, tracking -0.02em, line-height 0.85) y el único
cuyo cumplimiento se comprueba, con `npm run audit:design`. Las descripciones de
tipografía de sistema y display de 3–4.5rem que circulaban en otros documentos son
deuda: describen un estado anterior del código y no deben aplicarse.

**Protocolo de contraste obligatorio antes de implementar:**

1. Documentos canónicos (orden de lectura arriba)
2. Fuentes de datos: `src/data/calculator.ts`, `src/data/site.ts`, `src/data/trust.ts`
3. Código actual en `src/` — para entender el estado, no como autoridad
4. Páginas golden renderizadas (Playwright) cuando el cambio afecte composición o contenido visible
5. Git history y diffs cuando ayuden a entender el origen de una decisión
6. Contexto vigente de la sesión actual de Claude Code

**Relación código / documentos canónicos:**

Los documentos canónicos son el estándar. El código actual representa implementación, no autoridad.
Si código y canon contradicen: clasificar la implementación como posible **deuda técnica o regresión**, no como argumento para relajar el estándar.
Si un documento canónico y una **decisión posterior claramente demostrable** (git, sesión, instrucción explícita) contradicen: **DETENER y reportar** antes de implementar. No resolver unilateralmente.

**Interpretación:**

Las reglas se interpretan por su intención, no se aplican como checklist mecánica. SEO, copy, ángulo editorial y diseño se resuelven conjuntamente: una decisión en uno de ellos afecta a los demás. El objetivo es coherencia de sistema, no conformidad formal.

**Regla de parada obligatoria:**
Si una modificación planificada contradice cualquiera de los 5 documentos anteriores, **DETENER** la implementación e informar al usuario antes de proceder. No implementar y luego avisar; avisar primero.

**Jerarquía de precedencia — enunciado único del proyecto.**

Esta tabla se escribe una sola vez, aquí. Ningún otro documento define su propio orden:
`docs/TRAZZO360-SYSTEM.md` y `docs/archive/` remiten a esta. Cuando dos fuentes se
contradicen, gana la de nivel más bajo.

| Nivel | Fuente | Sobre qué manda |
|---|---|---|
| 1 | `src/data/calculator.ts` | precios y plazos |
| 2 | `docs/DECISION-REGISTER.md` | decisiones estructurales aprobadas y su historial |
| 3 | `CLAUDE.md` | reglas operativas de trabajo, copy, SEO y enlazado |
| 4 | `docs/TRAZZO360-SYSTEM.md` | desarrollo del sistema de producto y contenido |
| 5 | `DESIGN-BLUEPRINT.md` + `scripts/audit-design.mjs` | canon tipográfico y de componentes |
| 6 | `docs/VISUAL-ROLLOUT-MAP.md` | paleta, reglas visuales globales, estado de rollout |
| 7 | `PRODUCT.md` | definición de producto y usuarios |
| — | `docs/archive/` | histórico, nunca operativo |

La implementación en `src/` no es autoridad: representa el estado, no el estándar. La
excepción es el nivel 1, donde el dato ejecutable manda sobre cualquier documento.

Esta tabla resuelve **quién gana**. La tabla de «Autoridad por materia» de más arriba
resuelve **quién manda en cada tema**. No se contradicen: la primera se consulta solo cuando
dos fuentes chocan sobre lo mismo.
Memoria de Claude (archivos `.claude/`) = contexto auxiliar de sesión. No sustituye a los documentos canónicos.

**Contexto histórico:**
`docs/archive/RECOVERY-CONTEXT-2026-08.md` no es fuente operativa. Úsalo únicamente para investigar el origen de una decisión cuando no esté claro en los docs canónicos ni en git history.

---

## 0. Contexto de negocio (léelo antes de escribir una sola línea de copy)

La empresa **está arrancando**. No tiene todavía reseñas, ni fotos de obra propia, ni histórico de proyectos. La estrategia de contenido no lo disimula: lo compensa con transparencia, criterio técnico y compromisos verificables. Esto no es una limitación a esconder, es el posicionamiento.

Hechos ciertos que sí puedes usar:
- El responsable acumula **más de 15 años de experiencia en obra**. La experiencia es de la persona, no de la marca. Nunca atribuyas antigüedad, número de obras ni trayectoria a Trazzo360 como empresa.
- La obra la ejecutan **equipos estables** coordinados por un **responsable único**. Nunca escribas "equipo propio" ni "sin subcontratas": eso es una afirmación sobre estructura societaria y no es exacta. Lo que sí es cierto y además responde mejor al miedo real del cliente es que **entran siempre los mismos equipos y hay un solo interlocutor**.
- Municipio principal: **Torrejón de Ardoz**. Alcalá de Henares es un municipio más, no la sede. Cualquier texto que diga o insinúe "nuestra sede central en Alcalá" o "llevamos X años en Alcalá" es falso y debe eliminarse.
- Garantías reales: contrato por escrito con alcance, precio y fecha; garantía de 2 años sobre la ejecución por defectos de instalación; garantía del fabricante en materiales; pago **40 % a la firma / 40 % a mitad de obra / 20 % a la entrega conforme**.
- Firma de autoría: **"Fundador y responsable de obra de Trazzo360"**, sin nombre propio de momento. Está parametrizado en un único sitio para poder sustituirlo por el nombre real más adelante.

Hechos que **no** existen todavía y que no se pueden mencionar bajo ninguna forma:
- Reseñas, valoraciones, testimonios, estrellas, `aggregateRating`.
- Obras realizadas, número de proyectos, años de la empresa.
- Seguro de responsabilidad civil, alta en el REA, certificaciones, premios.
- CIF, razón social y domicilio fiscal (pendientes de alta).

## 1. Integridad de datos — no negociable

- **Nunca inventes** ninguno de los datos del apartado anterior. Si algo no está confirmado, déjalo como `TODO:` visible y avísame de forma destacada en tu respuesta. Nunca lo rellenes con algo plausible.
- `aggregateRating` y `Review` en JSON-LD solo se emiten si `SITE.reviewCount > 0` con reseñas reales. Conserva la lógica condicional; no la elimines ni la puentees.
- `telephone` en JSON-LD solo se emite si no es placeholder. Conserva esa lógica.
- Ninguna cifra comercial (obras, años, clientes) puede aparecer sin que yo la haya confirmado.
- **Teléfono, WhatsApp y formulario son datos reales en producción** desde septiembre de 2026 (DEC-A13 y DEC-A26). `TU_TELEFONO` y `YOUR_FORM_ID` ya no aparecen en ninguna página; solo sobreviven en las guardas del código, que se conservan.
- Los únicos placeholders que quedan son los legales de `src/data/legal.ts` (`TODO_CIF`, `TODO_RAZON_SOCIAL`, `TODO_DOMICILIO_FISCAL`). **No se renderizan en ninguna página**: el responsable decidió no publicar esos datos por ahora (DEC-A28). No bloquean ninguna tarea. Ver §9.
- Un placeholder **nuevo**, distinto de esa lista, sí es un fallo: márcalo como `TODO:` visible y avísame de forma destacada.

## 2. Imágenes: ilustrativas y de obra propia nunca se mezclan

El inventario de slots, los formatos y el contrato completo están en
[`docs/imagenes.md`](./docs/imagenes.md), que es la autoridad de esta materia.

Habrá dos categorías y el sistema debe impedir que se confundan:

- `tipo: 'ilustrativa'` — imágenes genéricas o generadas. **Nunca** pueden llevar `alt`, pie de foto, ubicación, superficie, duración ni ningún dato que sugiera que es una obra ejecutada por Trazzo360. El `alt` describe lo que se ve, no quién lo hizo.
- `tipo: 'obra-propia'` — solo fotos reales de obras ejecutadas. Estas sí llevan municipio, superficie, duración y fecha.

Cualquier componente que renderice metadatos de obra (ubicación, m², plazo) debe recibir solo imágenes `obra-propia`. Si recibe una `ilustrativa`, debe fallar el build. Una imagen ilustrativa etiquetada como obra propia es exactamente el mismo problema que una reseña falsa.

## 3. Contenido único por página (anti-duplicación)

- Todo bloque que describa una zona (tipología de vivienda, década, barrios, patologías, normativa municipal) debe ser único para esa zona. Nunca reutilices literalmente el mismo párrafo entre dos municipios.
- Los bloques de alcance de servicio objetivo (fases, qué incluye, materiales) sí pueden compartirse entre páginas del mismo servicio.
- **Rangos editoriales de referencia.** Orientan la extensión al redactar. No son una puerta de publicación, ningún script los verifica y no hay que medirlos ni reportarlos para cerrar una tanda:

| Tipo | Palabras |
|---|---|
| Hubs de servicio | 2.800 – 3.200 |
| Hubs de zona | 1.700 – 1.900 |
| Combinadas servicio×zona | 1.500 – 1.700 |
| Guías | 1.800 – 2.500 |

- Quedar fuera de rango no bloquea nada: es una señal para releer la página y decidir si le falta sustancia o le sobra relleno.
- **Ningún contenido se recorta ni se alarga para entrar en rango.** La regla «cero relleno para alcanzar recuento» de §6.9 prevalece sobre esta tabla.
- La no duplicación entre zonas es una regla cualitativa: se juzga leyendo, no con un porcentaje. No existe métrica implementada de boilerplate.

## 4. SEO técnico y on-page

- `<title>` único, **50–60 caracteres**. Cuéntalos antes de escribirlo. Estructura: keyword principal al inicio + modificador comercial + marca.
- **Los dos rangos anteriores aplican a las páginas indexables.** Las que llevan
  `robots="noindex, follow"` propio quedan fuera: su `<title>` y su `<meta description>`
  no llegan nunca a un resultado de búsqueda, y estirarlos hasta el rango sería
  conformidad formal sin efecto. Hoy son cinco: `/404`, `/aviso-legal`, `/privacidad`,
  `/gracias` y `/cookies`. Ver DEC-A23.
- `<meta description>` única, **140–155 caracteres**. Nunca la generes concatenando el `headline` del servicio: eso produce metas de 250 caracteres.
- Un solo `<h1>` por página, jerarquía sin saltos.
- **Una keyword principal, una URL.** Consulta `docs/keyword-map.md` antes de escribir cualquier encabezado. Si dos páginas pueden competir por la misma consulta, la de menor prioridad resume y enlaza a la principal con anchor exacto.
- Toda imagen: `alt` descriptivo, `width` y `height` explícitos, `astro:assets`, `loading="lazy"` salvo la del hero.
- Todo enlace interno con anchor descriptivo. Nunca "aquí" ni el municipio pelado. Nunca el mismo anchor dos veces hacia la misma URL desde la misma página.
- Ninguna página se publica sin estar enlazada desde su hub de servicio y su hub de zona.
- Canonical autorreferenciado, **salvo en páginas que no son un destino**: la 404 no lo lleva, porque autorreferenciarse la apuntaría a una URL que no existe. `Layout.astro` admite `canonical={false}` para eso. `/gracias/` con `noindex` y fuera del sitemap.
- **Una sola entidad de negocio en todo el sitio**, con `@id: https://www.trazzo360.es/#business`. Cualquier otro schema la referencia con `{"@id": "..."}`; nunca redeclara un `GeneralContractor`.

## 5. HTML semántico

- `<main>` único; secciones en `<section>` con `aria-labelledby` apuntando al id de su encabezado.
- Contenido autónomo (una guía, una ficha de obra) en `<article>`.
- Imágenes con pie en `<figure>` + `<figcaption>`.
- Tablas de datos en `<table>` con `<caption>`, `<thead>` y `<th scope>`. Nunca uses una rejilla de divs para datos tabulares.
- Listas de pares término-definición (partidas, plazos, qué incluye) en `<dl>`.
- Procesos ordenados en `<ol>`. Los pasos numerados a mano dentro de divs son incorrectos.
- **Todo proceso numerado y ordenado usa `<ol>`/`<li>`. El título de cada item usa `<h3>` si el contenedor de la sección tiene `<h2>`, o `<h2>` si no lo tiene. Nunca `<p>` para títulos de items en una lista de proceso.** Para las listas de «Qué incluye» de los hubs existe `PasosIncluye.astro`, que además distingue por prop entre lista ordenada y catálogo sin orden. Ver DEC-D22.
- **Tres bloques ya tienen patrón propio y no se vuelven a maquetar: «vida durante la obra», «decisión A o B» y «proceso por pasos».** La especificación está en `DESIGN-BLUEPRINT.md` § «Bloques compuestos». Si una página necesita plantear una de esas tres cosas, usa el patrón; si un valor tiene que cambiar, cambia en `src/styles/global.css` y cambia en todas a la vez.
- FAQ con `<details>`/`<summary>`. El texto de la pregunta va en el `<summary>`.
- Breadcrumbs en `<nav aria-label="Migas de pan">` con `<ol>`.
- Estados de foco visibles en todos los CTA. Contraste AA en texto sobre `#A85535` y `#111827`.
- **Enlace de salto al contenido en todas las páginas**, primer elemento enfocable del
  documento, apuntando al `<main>`. Lo pone `Layout.astro`, así que una página nueva lo
  hereda sin hacer nada. No se oculta con `display:none` ni `visibility:hidden`: eso lo
  sacaría del orden de tabulación y lo volvería inalcanzable. Ver DEC-A25.

## 6. Copywriting y línea editorial

### 6.1 La voz de Trazzo360

La línea es **asesoramiento antes que venta**, y ahora se añade una segunda capa:
**sabemos reformar + sabemos lo que supone para ti tener una obra dentro de casa**.

No son dos cosas separadas. Van juntas en el mismo párrafo, en el mismo H3, en la misma FAQ.
Técnica y empatía al mismo nivel, no en secciones distintas.

Tres preguntas de control antes de publicar cualquier bloque:
1. ¿Explica el *qué* y el *por qué*? (capa técnica)
2. ¿Habla de lo que vive el cliente durante y después? (capa humana)
3. ¿Hay una persona detrás, no solo una empresa? (capa de identidad)

Si falta alguna de las tres, el bloque está incompleto.

### 6.2 Quién habla

Hay una persona detrás de Trazzo360: el Fundador y responsable de obra, con más de 15 años
en obra. Esa persona aparece antes en el texto —no solo en /como-trabajamos/—, especialmente
en los momentos de decisión importantes para el cliente:

- Cuando se explica la visita técnica: es él quien viene, mide, escucha y da precio.
- Cuando se habla de coordinación de la obra: es él quien está disponible y a quien se llama.
- Cuando se habla de imprevistos: es él quien llama antes de actuar.

Nunca "respondemos en 24h" como si fuera un servicio de atención al cliente.
Siempre "estamos disponibles durante toda la obra" o "te aviso antes de tomar ninguna decisión".

### 6.3 La vida del cliente durante la obra

Este es el bloque que más falta hace y que menos existe en la competencia.
Polvo, ruido, trabajadores entrando y saliendo, el ascensor ocupado, la cocina sin agua,
el único baño fuera de servicio durante cuatro días.

Esas molestias se mencionan, se reconocen y se explica cómo se gestionan:
- Protección de suelos y zonas comunes antes de empezar.
- Limpieza diaria al terminar la jornada.
- Comunicación del horario de inicio cada mañana.
- Qué días son los más incómodos y cuándo vuelve la normalidad.
- Qué hacer si solo hay un baño (se planifica desde el principio, no como excepción).

No es suficiente mencionar que "planificamos para minimizar las molestias".
Hay que decir exactamente qué se hace y cuándo.

### 6.4 El resultado, no solo el proceso

Las páginas hablan mucho de impermeabilización, alicatado, fontanería y garantías.
Poco de tener un baño cómodo, fácil de limpiar, sin riesgo de resbalón para los padres,
con espacio suficiente para dos personas por la mañana, que dé gusto usar cada día.

Cada página de servicio necesita al menos un párrafo que describa el resultado cotidiano,
no el resultado técnico. No "entregamos con garantía de 2 años" como cierre,
sino "el jueves siguiente ya usas el baño nuevo, y en dos semanas ya no recuerdas cómo era el anterior".

### 6.5 La incoherencia de precio cerrado + imprevistos

Es el punto más importante de confianza y hay que resolverlo en cada página que lo toque.

NUNCA escribir estos dos conceptos uno al lado del otro sin el puente que los une:
- "El precio que firmamos es el precio que pagas."
- "Si aparecen problemas ocultos al abrir, se valoran aparte."

La versión correcta es esta (o similar, adaptada al contexto):

> El precio cerrado cubre todo lo que es visible e inspeccionable en la visita técnica.
> Si al abrir aparece algo que no se podía ver antes —una instalación deteriorada detrás
> del alicatado, humedades en el soporte— lo comunicamos antes de tocar nada y decidimos
> contigo si se resuelve en esta obra o en una segunda intervención. En la mayoría de
> reformas de baño del Corredor, esto no ocurre. Cuando ocurre, hay un responsable
> que llama, explica y espera tu decisión.

Ese párrafo (o su equivalente contextual) debe aparecer siempre que se mencione
precio cerrado + imprevistos en la misma página.

### 6.6 Tono: lo que sí y lo que no

**Sí:**
- Frases cortas. Párrafos de 3–4 líneas máximo.
- Verbos que acompañan: "te avisamos", "decidimos contigo", "te explicamos", "tendrás".
- Concreción temporal: "los primeros 4 días", "el jueves ya funciona", "en 10–15 días hábiles".
- Reconocer lo incómodo antes de explicar cómo se gestiona.
- Hablar de situaciones reales: el baño único, los padres mayores, la cocina sin agua.
- Beneficio cotidiano como cierre: cómo es la vida después de la reforma.

**No:**
- "Respondemos en 24h" — suena a call center.
- "Nos comprometemos a..." seguido de lista — suena a contrato de condiciones generales.
- Párrafos de 6+ líneas que explican proceso técnico sin mención al usuario.
- Superlativos: "el mejor resultado", "la máxima calidad", "sin igual en el Corredor".
- Acumulación de advertencias (filtraciones, humedades, garantías, imprevistos seguidos)
  que generen más ansiedad de la que resuelven.
- "Equipo de profesionales altamente cualificados" — sin contenido, sin persona.

### 6.7 Estructura de la información: HTML semántico con intención

Los bloques técnicos densos (M2 diagnóstico local, M6 cómo leer un presupuesto)
se rompen con H3 y listas para mejorar lecturabilidad y SEO:

- M2: H3 por tipología de vivienda o por zona geográfica dentro del municipio.
  Patologías como `<ul>` con descripción concreta. No párrafos de 5 líneas seguidas.
- M6: `<dl>` con término + descripción. Máximo 6–8 términos, uno por partida crítica.
- Ventilación y ventanas: son señales importantes de calidad de vida y de obra bien hecha.
  Merecen mención explícita cuando son relevantes para el servicio (baños, cocinas, pisos).
  Ventilación forzada en baños sin ventana exterior, rotura de puente térmico en ventanas
  de aluminio antiguas, condensaciones en invierno. No solo como problema: también como
  mejora que cambia la experiencia diaria.
- Procesos: `<ol>` con pasos concretos. Cada paso con su tiempo aproximado.
- Comparativas: `<table>` con `<caption>`. Nunca divs imitando tablas.

### 6.8 Instrucción para prompts futuros

Antes de escribir cualquier bloque de copy, relee las subsecciones 6.3 (vida del cliente
durante la obra), 6.4 (resultado cotidiano) y 6.5 (incoherencia precio cerrado +
imprevistos). Esas tres capas deben estar presentes en cada hub y en cada combinada.
Si escribes un bloque técnico de más de 4 líneas sin una referencia a la experiencia
del cliente, añade esa referencia antes de continuar.

### 6.9 Reglas que no cambian

- Beneficio y criterio de decisión antes que característica técnica.
- Prohibidos los superlativos no verificables.
- Prohibido el keyword stuffing.
- Concreción local real: barrios, décadas, tipologías.
- Todo precio va acompañado de "orientativo" y "sujeto a visita técnica".
- Cero relleno para alcanzar recuento de palabras.

## 7. SEO — Estrategia de anchor text y enlaces internos

### 7.1 Regla de implementación de tarjetas clicables

No asumir que una tarjeta completamente clicable debe implementarse envolviendo toda la tarjeta en `<a>`. Separar siempre área interactiva, semántica HTML y estrategia de anchor text.

Patrón estándar obligatorio para tarjetas:

```html
<article class="relative">
  <h3>
    <a href="/zonas/alcala-de-henares/" class="after:absolute after:inset-0">
      Empresa de reformas en Alcalá de Henares
    </a>
  </h3>
  <p>Texto descriptivo de la zona...</p>
  <span aria-hidden="true">Ver servicios →</span>
</article>
```

**Jerarquía recomendada:**
```
article
 ├── h2/h3
 │    └── a → anchor SEO principal
 ├── p → descripción contextual
 └── span → CTA visual (no <a>)
```

**Prohibido por defecto:**
```html
<a href="/destino/">
  <h3>Título</h3>
  <p>Párrafo completo...</p>
  <span>Ver más</span>
</a>
```

### 7.2 Anchor text deliberado

Todo enlace interno debe tener anchor text:
- descriptivo y comprensible fuera de contexto;
- relacionado con la intención de búsqueda de la URL destino;
- natural para el usuario.

**Anchors genéricos prohibidos cuando exista alternativa descriptiva:** `Ver más`, `Saber más`, `Leer más`, `Aquí`, `Descubrir`.

Ejemplos correctos:
```html
<a href="/zonas/alcala-de-henares/">Empresa de reformas en Alcalá de Henares</a>
<a href="/servicios/reforma-cocinas/">reforma de cocinas en el Corredor</a>
```

Para URLs importantes, **variar anchors de forma natural** según el contexto. No repetir el mismo anchor exacto en múltiples apariciones hacia la misma URL. Ejemplo para `/servicios/reforma-cocinas/`: "reforma de cocinas", "reformas de cocina", "reformar una cocina", "servicio de reforma de cocinas".

### 7.3 No envolver párrafos completos en `<a>`

El anchor text debe limitarse al texto del enlace, no incluir el párrafo descriptivo circundante. El contexto alrededor del enlace ayuda a Google a entender de qué trata el destino; no hace falta meterlo dentro del `<a>`.

### 7.4 CTA visual ≠ anchor obligatorio

Textos como `Ver servicios →`, `Ver zona →`, `Conocer el servicio →` pueden ser `<span aria-hidden="true">` cuando la tarjeta ya tiene un enlace expandido por CSS desde el título. No crear tres `<a>` hacia la misma URL en la misma tarjeta.

### 7.5 Una URL, señales coherentes

Los anchors internos hacia una URL deben pertenecer al mismo campo semántico de la página destino. Evitar anchors ambiguos o de intención diferente a la de la URL.

### 7.6 Accesibilidad irrenunciable

- Navegable por teclado con `focus-visible` visible.
- Contraste suficiente; no depender solo del color.
- No añadir `aria-label` redundante cuando el texto visible ya describe correctamente el destino.

### 7.7 Checklist antes de crear cualquier enlace interno

1. ¿La URL destino es realmente relevante aquí?
2. ¿El anchor describe correctamente lo que encontrará el usuario?
3. ¿El anchor es natural dentro de la frase o componente?
4. ¿Existe ya otro enlace redundante hacia la misma URL en la misma página?
5. ¿Se está enlazando por utilidad o únicamente por SEO?
6. ¿Podemos mantener la misma UX con un anchor más limpio?

Si una tarjeta necesita ser completamente clicable → enlace expandido por CSS en lugar de envolver todo el contenido en `<a>`.

### 7.8 Reglas de enlazado interno — conjunto completo

Las 12 reglas acordadas con el equipo de contenido. Aplican a toda modificación de enlaces.

**R1 — Enlace contextual antes que decorativo.** El enlace aparece donde el contenido justifica realmente el destino. Se puede añadir una frase si mejora la explicación y permite un enlace natural; nunca texto de relleno creado solo para meter enlaces.

**R2 — Anchor descriptivo y específico.** Evitar `ver más`, `aquí`, `leer más`, `saber más`. Usar anchors como `reforma integral en Alcalá de Henares` o `precios de reforma de baño en Alcalá`. Variar naturalmente; sin repetir obsesivamente la keyword exacta.

**R3 — Una URL, una aparición contextual por página.** No repetir dos o tres veces el mismo enlace hacia la misma URL dentro del contenido de una página.

**R4 — No envolver tarjetas completas con `<a>`.** El `<a>` envuelve el elemento que representa realmente el enlace (normalmente el título o texto descriptivo), expandido con `after:absolute after:inset-0` para hacer clicable toda la tarjeta sin encadenar múltiples anchors. Ver §7.1.

**R5 — Priorizar semántica de proximidad.** El enlace surge de la relación semántica, no de cubrir cuotas de URLs. Hablar de reforma parcial vs. integral → enlazar a `/servicios/reformas-integrales/`, no a Cocinas porque "falta enlazar esa página".

**R6 — Arquitectura de zonas.** Una página de municipio puede enlazar a: sus servicios disponibles, páginas Servicio × Zona relevantes, `/contacto/`, `/calculadora/` cuando aporte, y las zonas vecinas del ring (±2 vecinos, ver §7.9). No una lista indiscriminada de todas las localidades.

**R7 — Ring de zonas compacto.** Los 4 vecinos del ring se muestran como texto plano o enlaces compactos en `<nav>`. No cards, no chips SEO del tipo `Empresa de reformas en X`. No añadir municipios fuera del ring.

**R8 — Barrios sin URL propia = sin enlace.** Se pueden mostrar como texto/chip, pero no crear falsos enlaces SEO ni URLs de barrio que no existen.

**R9 — Peso territorial diferenciado en Servicio × Zona.** No dar exactamente el mismo peso a todas las combinaciones. Locales puede tener mayor prominencia desde Coslada; Integrales desde Meco, si el contenido lo justifica.

**R10 — Sin enlaces redundantes de navegación.** No añadir enlace contextual a Home (ya cubierta por nav/breadcrumbs). No encadenar hub genérico + Servicio × Zona cuando el segundo resuelve la intención del usuario completamente.

**R11 — Breadcrumbs ≠ relaciones de contenido.** Breadcrumbs expresan `Inicio → Servicio → Municipio` (jerarquía estructural). Los enlaces dentro del contenido expresan relaciones semánticas entre páginas. No confundir ambas funciones.

**R12 — Nunca enlazar a páginas inexistentes.** Ni `/lab/`, ni placeholders, ni futuras URLs. Si una página no existe o no está en producción, no recibe enlaces. `npm run audit:links` debe quedar limpio.

### 7.9 Ring de zonas — orden canónico

```
coslada → san-fernando → torrejon → alcala → camarma → meco → azuqueca → guadalajara
```

Cada zona enlaza a sus ±2 vecinos inmediatos en el ring (4 enlaces). El ring es circular. Patrón HTML obligatorio: `<nav aria-label="Otras zonas">` con enlaces planos, `py-8 bg-[#F9F7F4]`, sin cards ni chips SEO.

La definición formal del ring, los umbrales de enlazado y las reglas por tipo de página están
en [`blueprint/internal-linking.yaml`](./blueprint/internal-linking.yaml), que es el único
fichero de blueprint vigente y coincide con esta sección y con §7.10. Su umbral
`min_inbound_from_main: 8` es el que aplica `scripts/audit-links.mjs`.

### 7.10 Arquitectura de enlazado por familia de página

```
Hub de servicio  →  zonas del ring / Servicio × Zona propias
Zona             →  servicios disponibles / Servicio × Zona / 4 vecinos del ring
Servicio × Zona  →  hub de servicio + hub de zona (cuando aporte) + relaciones contextuales
```

Sin mallas artificiales entre todas las URLs. Sin enlaces de hub a hub de forma sistemática.

### 7.11 Regla maestra de enlazado

> **"¿Al usuario que está leyendo exactamente esto le ayuda ir ahora a esa página?"**

- Si la respuesta es **sí** → enlace contextual con anchor descriptivo.
- Si la respuesta es **"lo ponemos porque SEO necesita más enlaces"** → no se implementa.

Esta regla prevalece sobre cualquier otra consideración de SEO o cobertura de URLs.

## 8. Sistema de bullet de marca

### 8.1 Especificación CSS (congelada)

```css
/* Lista base */
.list-marca {
  list-style: none; padding: 0; margin: 0;
  display: flex; flex-direction: column; gap: .625rem;
}
.list-marca li {
  display: flex; align-items: flex-start; gap: .625rem;
  line-height: 1.55; font-size: .9375rem; color: #374151;
}
.list-marca li::before {
  content: ''; display: block;
  width: 10px; height: 1px; flex: 0 0 10px;
  border-radius: 0;
  margin-top: 11.125px; /* (15px × 1.55 − 1px) / 2 — centrado matemático */
  background: #9CA3AF;
}
/* Variante oscura */
.list-marca.dark li { color: #9CA3AF; }
.list-marca.dark li::before { background: rgba(255,255,255,.35); }
/* Variante compromisos (terracota — solo en lista de peso máximo) */
.list-marca.compromisos li { color: #d1d5db; }
.list-marca.compromisos li::before { background: #A85535; }
/* Convivencia: texto .8125rem/1.5lh sobre fondo oscuro */
.list-convivencia li::before {
  margin-top: 9.25px; /* (13px × 1.5 − 1px) / 2 */
  background: rgba(255,255,255,.2);
}
```

### 8.2 Reglas de uso

**Regla del em-dash — enunciado único del proyecto.** Esta es la única redacción vigente.
Ningún otro documento la repite: `PRODUCT.md` y `docs/TRAZZO360-SYSTEM.md` apuntan aquí.

> El em-dash (`—`) no aparece en ningún punto visible del sitio: ni como marcador de lista,
> ni en interfaz, ni dentro de prosa. El marcador de lista es siempre el `::before` de
> `.list-marca`.
>
> Alternativas según el caso: **paréntesis** para un inciso enumerativo, **dos puntos** para
> un subtítulo o una explicación que sigue, **coma** o punto para una pausa.
>
> No afecta al en-dash (`–`), que marca rangos y es correcto: «8–12 m²», «10–14 semanas».
> Tampoco a los comentarios del código, que no se ven.

- El marcador es siempre CSS `::before`, nunca un carácter tipográfico ni un emoji.
- **Ni el marcador nativo del navegador: `list-disc` está prohibido.** Toda lista de contenido
  usa `.list-marca` con la estructura de §8.3. `list-decimal` se admite sólo en listas
  realmente ordenadas donde el número es contenido, como las fases que imprime la calculadora.
  Ver DEC-D35.
- `compromisos` solo cuando la lista sea una garantía contractual de máximo peso; no para listas normales.
- Lo verifica `npm run check` como advertencia, no como bloqueante. Decisión vigente: DEC-B02.

### 8.4 Botones de acción

**Ningún botón se escribe a mano.** Todos salen de `Btn.astro`, con dos variantes
(`primaria`, `secundaria`) y tres tamaños (`sm` navegación, `md` cierre de bloque,
`lg` hero y CTA final). Ni Tailwind suelto ni `style` inline en la página: si hace
falta un valor nuevo, se añade a `.btn` en `global.css` y cambia en todos a la vez.

La `secundaria` sólo se lee sobre fondo oscuro. Sobre fondo de marca la primaria se
invierte con la prop `inversa`, porque terracota sobre terracota no contrasta.

Los valores están en `DESIGN-BLUEPRINT.md` § «Bloques compuestos». Ver DEC-D38.

### 8.5 Eyebrow

**Ningún rótulo en versalitas se escribe a mano.** Hay dos roles y los dos viven en
`global.css`:

- `eyebrow` — el rótulo sobre un `<h2>` de sección.
- `eyebrow eyebrow--min` — la etiqueta menor, dentro de tarjetas y como rótulo del hero.

Las clases llevan sólo la firma tipográfica. **El color y el margen se escriben en el
punto de uso**, porque no son del rol: hay tres colores semánticos en juego (el rojo,
el ámbar y el verde de los estados de obra) y el margen varía según el bloque.

Las micro-etiquetas monoespaciadas son otra familia y tienen sus propias clases. Los
valores están en `DESIGN-BLUEPRINT.md`. Lo comprueba `npm run audit:design`. Ver DEC-D39.

### 8.3 Estructura HTML obligatoria

```html
<ul class="list-marca">
  <li><span>Texto del ítem</span></li>
</ul>
<!-- Variante oscura: <ul class="list-marca dark"> -->
<!-- Compromisos: <ul class="list-marca compromisos"> -->
```

## 9. Proceso de trabajo

- Cualquier cambio de arquitectura se explica en una frase y espera confirmación.
- Los hallazgos de SEO se guardan en `docs/`, no se pierden en el chat.
- Antes de cualquier tarea de producción: leer los 5 documentos del "Contexto de proyecto obligatorio" en la sección inicial de este archivo.

### Qué exige cerrar cada tipo de tarea

| Tipo de tarea | Qué hay que ejecutar |
|---|---|
| Sólo documentación (`.md`, este archivo, `docs/`) | **Nada.** Ni build ni auditorías: no tocan la web |
| Cambios en `src/`, datos, componentes o páginas | `npm run build && npm run audit`, y reportar el resultado |
| Preparar una publicación | `npm run preflight` |

Los nombres de los auditores llevan dos puntos, no guion: `audit:links`, no `audit-links`.
`npm run audit` encadena `audit:content`, `audit:schema`, `audit:links`, `audit:design` y `audit:docs`.
`npm run preflight` equivale a `build` + `check` + `audit`.

Al terminar una tarea que toque la web, reporta páginas generadas, errores y `TODO:` nuevos.

### Diseñar en laboratorio y propagar

Para diseñar una página en aislamiento y propagar después ese diseño al resto del sitio, el
procedimiento está en [`docs/PROTOCOLO-LAB.md`](./docs/PROTOCOLO-LAB.md). Dos reglas de ahí
que conviene tener presentes sin abrir el documento: **el lab nunca es la fuente del canon**
—los valores aprobados se extraen a `src/styles/global.css`, no se copian de página a
página— y **un auditor en verde sobre un scope vacío no significa nada**.

### Qué comprueba cada auditor

Cobertura leída del código fuente de cada script. No es un resultado de ejecución.

| Script | Comprueba | No comprueba |
|---|---|---|
| `check` | Que los placeholders bloqueantes no estén en `dist/` | Otros `TODO:` en prosa |
| `audit:content` | Los rangos de §4 como error: `<title>` 50–60 y `<meta description>` 140–155 en las páginas indexables, con las de `robots` propio excluidas. Que title, meta y `<h1>` existan, y exactamente un `<h1>`, en todas | Los rangos de §3: imprime el recuento de palabras sin compararlo con nada. Boilerplate: sin implementar |
| `audit:links` | Enlaces internos rotos, páginas huérfanas, mínimo de enlaces entrantes | Calidad del anchor text (§7) |
| `audit:schema` | Que el JSON-LD sea parseable, que las entidades de negocio y los breadcrumbs lleven `name`, literales `"undefined"` | La entidad única `#business` de §4: sin implementar |
| `audit:design` | Tres propiedades tipográficas del H1 de hero y del stat editorial, más los `rounded-` fuera de la excepción de DEC-D01 | Sombras, paleta, espaciado, composición |
| `audit:docs` | Que los artefactos externos vivan en `docs/research/` con su cabecera de estado, y que ningún documento salvo este declare autoridad (§11) | El contenido de esos documentos |

**`audit:design` en verde significa que esas tres propiedades coinciden con el canon. No
significa que la web sea visualmente consistente.** Ninguna comprobación automática cubre
hoy la coherencia visual entre páginas: eso es revisión humana.

### Placeholders: estado

`npm run check` pasa sin placeholders bloqueantes desde el 11-09-2026 (DEC-A28).
Comprobado de nuevo el 07-12-2026 sobre la build del 24-11.

- **Teléfono, WhatsApp y Formspree son reales** (DEC-A13, DEC-A26). Las guardas
  `!== 'TU_TELEFONO'` y `!== 'YOUR_FORM_ID'` se conservan: si alguien vuelve a dejar un
  placeholder, el bloque desaparece en vez de publicarse roto o de perder leads en silencio.
- **CIF, razón social y domicilio fiscal** siguen como `TODO_` en `src/data/legal.ts` y no
  se muestran en ninguna página (DEC-A28). `check` los sigue buscando: si un día se
  renderizan sin dato real, fallará.
- `check` también imprime **advertencias de revisión manual**. No bloquean, pero se leen
  antes de publicar.
- **Si `check` vuelve a fallar, es una regresión.** No se silencia ni se elude para dar una
  tarea por cerrada: se corrige el dato.

---

## 10. Regla de no duplicación

**Ninguna regla se escribe dos veces.** Si una regla ya existe en otro documento, aquí solo
va el puntero.

**Si encuentras la misma regla enunciada de dos formas distintas, PÁRATE y avísame en vez de
elegir una.** Elegir en silencio es lo que produjo las contradicciones que este proyecto ha
tenido que desmontar: dos decisiones APPROVED e incompatibles sobre el em-dash, cuatro
documentos declarándose autoridad tipográfica, y tres órdenes de precedencia distintos. En
todos los casos la regla aplicada acababa dependiendo de qué documento leyera cada sesión.

Enunciados únicos ya establecidos, para que no se vuelvan a duplicar:

| Regla | Dónde vive |
|---|---|
| Jerarquía de precedencia | `CLAUDE.md`, sección inicial |
| Autoridad por materia | `CLAUDE.md`, sección inicial |
| Em-dash | `CLAUDE.md` §8.2 |
| Canon tipográfico | `DESIGN-BLUEPRINT.md` + `scripts/audit-design.mjs` |
| Ring de zonas y umbrales de enlazado | `CLAUDE.md` §7.9–§7.10 + `blueprint/internal-linking.yaml` |
| Rangos de title y meta | `CLAUDE.md` §4 |

---

## 11. Contrato de artefactos externos

El origen de casi todas las contradicciones que este proyecto ha tenido que desmontar es el
mismo: una herramienta externa escribió un fichero en el repositorio y ese fichero quedó
indistinguible de una regla del proyecto. Ninguno mentía sobre su origen; simplemente no lo
declaraba. Declararlo es ahora obligatorio y lo verifica `npm run audit:docs`.

- **Todo fichero producido por una skill, un agente o una herramienta externa es NO
  NORMATIVO por defecto**, sea cual sea su contenido o su tono. Que esté bien escrito, que
  suene canónico o que afirme ser operativo no lo convierte en regla.
- **Su sitio es `docs/research/`.** Nunca la raíz, nunca `docs/` a secas, nunca `blueprint/`.
- **Debe abrir con la cabecera de estado obligatoria:**

```
> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: <skill o herramienta> · Fecha: <YYYY-MM-DD>
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.
```

- **Una recomendación solo se convierte en regla cuando se registra como DEC** en
  `docs/DECISION-REGISTER.md`, con su verificación contra el código. Antes de eso, no existe.
- **Ficheros protegidos. Ninguna skill los edita:** `CLAUDE.md`,
  `docs/DECISION-REGISTER.md`, `DESIGN-BLUEPRINT.md`, `src/data/calculator.ts`, `scripts/*`,
  `astro.config.mjs`. Si una skill propone cambiarlos, escribe la propuesta en
  `docs/research/` y se decide aparte.
- **Ningún documento salvo `CLAUDE.md` puede declarar una jerarquía de precedencia, una
  «fuente de la verdad» o una autoridad.** Si un fichero nuevo lo hace, es un error, no una
  aportación.

### Skills: qué se puede ejecutar y qué no

**Ninguna skill se ejecuta por inferencia.** Sólo con subcomando explícito y ruta
concreta, y sólo las de esta tabla. Las demás están instaladas pero **vetadas**.

| Skill | Uso |
|---|---|
| `impeccable` | **Sólo lectura**: `audit` y `critique` sobre una ruta concreta. Nunca `craft`, `new-work`, `init`, `document` ni `extract`: regeneran `PRODUCT.md` y `DESIGN.md` |
| `full-output-enforcement` | Neutra. Refuerza que no haya placeholders |

**Vetadas — imponen su propio mundo visual y reemplazarían la identidad aprobada:**
`gpt-taste` (impone GSAP y aleatoriza el layout, contra `.impeccable/direction.md`),
`high-end-visual-design`, `redesign-existing-projects`, `image-to-code`,
`stitch-design-taste`, `brandkit`, `industrial-brutalist-ui`, `minimalist-ui`,
`apple-design`, `emil-design-eng`, `design-taste-frontend`, `imagegen-*`.

**Hooks:** los de `impeccable` quedaron desactivados el 2026-09-10 en
`.claude/settings.local.json`. Corrían en cada `Edit`/`Write` y en cada `Stop`, y
escriben `.impeccable/hook.cache.json` y un bloque en `.git/info/exclude`. Su
definición se conserva bajo `_hooks_desactivados`; para reactivarlos, renombrar esa
clave a `hooks`.

**Regla de oro para cambios de diseño:** se hacen por el procedimiento de
[`docs/PROTOCOLO-LAB.md`](./docs/PROTOCOLO-LAB.md), no invocando una skill que
reescriba el sitio. El canon se cambia editando `global.css` y `CANON_SOURCES`, y lo
verifica `npm run audit:design`.

Casos que motivaron esta sección, todos verificados en el historial:
`hypotheses.md` lo escribió una skill de SERP y su hipótesis 1 contradecía §4;
`DESIGN.md` lo generaba `impeccable` y acabó siendo autoridad tipográfica contra el código;
`blueprint/trazzo360/*.yaml` describía un enlazado contrario a R6 y R7.
