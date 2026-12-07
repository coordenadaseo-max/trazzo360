> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-08
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Precio de la reforma integral de vivienda unifamiliar (08-12-2026)

**Estado:** promovido a **DEC-C13** el 08-12-2026. El dato ejecutable vive en
`UNIFAMILIAR_INTEGRAL` de `src/data/calculator.ts`.

## 1. Por qué hacía falta

Las FAQ de Meco y Camarma decían que reformar entero un adosado de 150–200 m² costaba
«entre 50.000 y 90.000 €». Eso son **333–450 €/m²**. Es menos que la reforma de piso
**sin** renovar instalaciones que publica la propia web (desde 350 €/m²), y la mitad que la
integral de piso (desde 650 €/m²). Una cifra así atrae al cliente que busca lo más barato
y obliga a corregir el precio en la visita, que es justo lo que el sitio promete no hacer.

La calculadora no tenía ese dato: solo contempla la integral de **piso**.

## 2. Instrucción del titular

> «Pon uno acorde al mercado, investiga lo que hay, no seas el más barato ni el más caro,
> que sea un servicio de valor para el cliente y también bien pagado para la empresa.»

## 3. Qué dice el mercado (consultado el 08-12-2026)

| Fuente | Qué publica | €/m² equivalente |
|---|---|---|
| habitissimo.es, «Reformar un chalet» | Reforma integral de chalet | 400–650 |
| cronoshare (Rivas, Getafe) | Chalet o adosado de 120–150 m² entre 75.000 y 130.000 € | ≈ 700–870 |
| cronoshare (Las Rozas) | Tres gamas: básica, media y alta | 400–600 / 700–900 / > 1.000 |
| Prensa generalista (idealista news, El Español, que.es) | Reforma integral de vivienda en Madrid, gama media | 700–1.000 |

**Lectura:**
- Los agregadores (habitissimo) recogen presupuestos de todo tipo de empresa, incluidas las
  que no renuevan instalaciones. Son el **suelo del mercado**.
- Las empresas de gama media de Madrid capital y del oeste son el **techo razonable** para el
  Corredor, donde el coste de la vida y de la mano de obra es algo menor.

## 4. Rango elegido

| Calidad | €/m² sin IVA | 150 m² | Plazo |
|---|---|---|---|
| Esencial | 600–750 | 90.000–112.500 € | 14–20 semanas |
| Media | 750–950 | 112.500–142.500 € | |
| Alta | 950–1.300 | 142.500–195.000 € | |

**Por qué este rango:**

- **Ni el más barato ni el más caro.** La esencial (600) queda por encima del rango de los
  agregadores (400–650) y por debajo de la gama media de Madrid (700). La media coincide
  con el tramo central del mercado.
- **Coherente con el resto del sitio.** Por m² queda algo por debajo de la integral de
  piso (650–1.400). Es lo que pasa en la realidad: hay más metros sobre los que repartir los
  costes fijos (dirección de obra, contenedores, licencia), el acceso es directo y no hay
  ascensor que compartir. Pero el **total** es mayor, porque la casa es más grande.
- **Bien pagado.** Una integral esencial de 150 m² en 90.000 € deja margen para hacerla con
  instalaciones completas y equipos estables, sin tener que recortar donde no se ve.

**Qué incluye y qué no.** El rango cubre el **interior completo**:
- Incluye instalaciones nuevas, baños, cocina, suelos, carpintería interior y pintura.
- **No incluye cubierta, fachada ni cerramientos exteriores.** Varían demasiado de una casa a
  otra para meterlos en un precio por m². Se revisan en la misma visita y se presupuestan
  aparte, para que el cliente vea qué parte del dinero va a cada cosa.

## 5. Dónde se usa

- `src/components/zona/ZonaPrecio.astro`, variante `unifamiliar` (Meco y Camarma).
- `src/components/zona/ZonaIntegrales.astro` (plazo).
- `src/data/content/reformas-integrales.ts`: entradillas de Meco y Camarma.
- `src/data/zones-content.ts`: FAQ de precio de Meco y Camarma.
- `src/pages/guias/cuanto-cuesta-una-reforma-integral.astro`: sección «Cuánto cuesta
  reformar una casa entera».

Ninguna de esas páginas escribe la cifra a mano: todas la leen de la calculadora.

## 6. Límites

- No es un estudio de mercado completo. Son cinco fuentes públicas, una de ellas un
  agregador. Sirven para situar el rango, no para fijar un precio exacto.
- Cuando haya obras reales, el precio de las primeras unifamiliares debe contrastarse
  con este rango y corregirse si hace falta.
