> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-07
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Qué búsqueda le asigna Google hoy a cada página (07-12-2026)

**Para qué sirve.** Es el punto de partida del mapa de keywords y clusters. Antes de decidir qué búsqueda debe ir a cada URL, hay que saber a qué URL la está mandando Google hoy.

**Fuente.** API de Search Console (solo lectura), cruce página × búsqueda, del 22-11 al 06-12-2026: 854 filas, 7.690 impresiones y 0 clics. Es el periodo posterior a los cambios de la fase 2. Los CSV están fuera del repositorio, en la carpeta de datos del titular (`api/`). También se descargó el periodo completo desde el 13-09.

**Método.** Cada búsqueda se clasifica por municipio y por intención (genérica, integral, piso/vivienda, baños, cocinas, locales, comunidades) con reglas de texto. Después se mira qué páginas reciben sus impresiones y en qué posición. **Límite:** la API omite las búsquedas muy poco frecuentes, y una posición entre 40 y 90 indica que Google todavía está probando páginas: la asignación puede cambiar.

## 1. Zona e integrales: Google no distingue cuál es cuál

Las dos páginas de cada municipio se reparten las mismas búsquedas, y en tres municipios el reparto está **invertido**.

| Municipio | Búsqueda genérica («reformas X») | Búsqueda integral («reformas integrales X») | Lectura |
|---|---|---|---|
| Torrejón | Se la lleva **integrales** (52 imp., pos. 72). La zona casi no sale (pos. 89–94) | Integrales (pos. 18–41), correcto | La zona de Torrejón no capta su propia búsqueda |
| Alcalá | Se la lleva **integrales** (pos. 93–95) | Se la lleva **la zona** (pos. 36–41, mejor que integrales, 73) | **Invertido** |
| Coslada | Zona (pos. 88), correcto pero lejos | Repartida; la zona rankea mejor (44 frente a 79) | Medio invertido |
| San Fernando | Zona (pos. 88) y **cocinas** (27 imp.) | Zona y **cocinas**; la combinada de integrales casi no sale (3 imp.) | La de cocinas absorbe intención general |
| Guadalajara | Mitad y mitad entre zona e integrales | Mitad y mitad | Canibalización total: lo mismo pasa con piso, locales y comunidades |
| Meco | Zona (pos. 27–31), bien | Zona, pisos y cocinas; **la de integrales no sale** | Integrales Meco no tiene presencia |
| Camarma | Zona (pos. 33–51) | Integrales (pos. 12) y zona (24), bien | El caso que funciona |

## 2. Piso / vivienda / casa: búsquedas sin dueño

- **Guadalajara:** unas 630 impresiones en 15 días de búsquedas tipo «presupuesto reforma piso / casa / vivienda guadalajara». Se reparten entre zona, integrales y **baños**. La combinada de pisos casi no aparece.
- **Coslada:** la combinada de pisos es la que mejor rankea para «reformar piso coslada» (pos. 28–40), pero la zona se lleva más impresiones.
- **Torrejón:** para «reformar piso torrejón» la de integrales rankea mejor (pos. 25) que la de pisos (67).
- Conclusión provisional: **Google no tiene claro si «reforma de piso» e «reforma integral» son la misma intención.** Lo decidirá el análisis de coincidencia de resultados (SERP) del paso siguiente.

## 3. Presupuesto local: otra intención sin dueño

«Presupuesto reformas X», «precio reforma X» y «calculadora precio reforma X» aparecen en todos los municipios y se reparten entre zona, integrales, pisos y baños. No hay ninguna página que las tenga asignadas.

## 4. Locales y comunidades: la zona compite con la combinada

- **Locales:** donde el H1 no decía «reforma», la zona competía con la combinada (Guadalajara, Coslada). Donde la combinada acierta, rankea muy bien: «reforma locales comerciales guadalajara» en la pos. 7 y «reformas locales comerciales azuqueca» en la 4.
- **Comunidades:** las combinadas de comunidades no aparecen (1 impresión). Las búsquedas de comunidades y edificios de Guadalajara se las reparten la zona y la de integrales.

## 5. Búsquedas nacionales

- Las guías y la calculadora captan búsquedas de precio de toda España (aparecen Estella o Zumaia), en posiciones de 59 a 97. Es la intención correcta, pero compiten a escala nacional.
- La home rankea en las posiciones 6 a 11 para «reformas / empresa de reformas corredor del henares», junto con el hub de integrales.

## 6. Qué falta para cerrar el mapa

1. **Volumen** de cada búsqueda por municipio (DataForSEO).
2. **Coincidencia de resultados en Google** (SERP) entre pares de búsquedas dudosas: genérica y presupuesto, integral y piso, piso y vivienda/casa. Si comparten 4 o más resultados del top 10, van a la misma URL.
3. Con eso, el mapa de clusters de las 75 URL y la propuesta de cambios por página.

## 7. Corrección importante: buena parte de las impresiones no son personas

Contraste con DataForSEO (volumen de Google Ads, España, 07-12): de 185 búsquedas locales y de precio consultadas, **solo 57 tienen volumen medible**. Las búsquedas de piso, vivienda, casa y «presupuesto reformas X» de cada municipio **no tienen volumen**, pero en Search Console suman cientos de impresiones.

El desglose por días lo explica: **171 búsquedas aparecen 14 de 15 días con 1 a 3 impresiones diarias**, casi siempre una por página que sale. Suman 2.908 de las 6.561 impresiones del periodo (44 %). Es el patrón de una **herramienta de seguimiento de posiciones** que consulta Google a diario, no el de personas buscando. Ejemplo: «presupuesto reforma piso guadalajara» tiene volumen 0 y 46 impresiones, unas 3 al día, todos los días.

Consecuencias:

- **Las posiciones siguen valiendo:** dicen qué página elige Google para cada búsqueda. La lectura de asignación de los apartados 1 a 4 se mantiene.
- **Las impresiones no miden demanda.** Lo dicho en el diagnóstico de contenido y en el plan de la fase 3 sobre «~830 impresiones de vivienda en Guadalajara» se apoyaba en ese ruido. **La demanda real de piso/vivienda por municipio es prácticamente nula.**

## 8. Volumen real (DataForSEO, búsquedas/mes en España)

| Municipio | «reformas X» y «reformas en X» | «empresa de reformas X» | «reformas integrales X» | Piso / vivienda / baños / cocinas X |
|---|---|---|---|---|
| Guadalajara | 390 | 70 | 40 | sin volumen |
| Torrejón | 260 (+30 «reformas torrejon») | 20 | 10 | baños 10 |
| Alcalá | 170 (+50 «reformas alcala») | 20 | 50 | baños 10, cocinas 10 |
| Coslada | 170 | sin volumen | 90 | sin volumen |
| San Fernando | 90 | sin volumen | 50 | sin volumen |
| Azuqueca | 40 | sin volumen | sin volumen | sin volumen |
| Meco | 10 | sin volumen | sin volumen | sin volumen |
| Camarma | sin volumen | sin volumen | sin volumen | sin volumen |

Precio, ámbito nacional: «cuánto cuesta reformar un baño» 1.600 · «precio reforma baño» 1.300 · «cuánto cuesta reformar una cocina» 1.000 · «precio reforma cocina» 1.000 · «precio reforma integral» 590 · «presupuesto reforma(s)» 590 · «cuánto cuesta reformar una casa» 390 · «presupuesto reforma baño» 390 · «cuánto cuesta una reforma integral» 320 · «presupuesto reforma cocina» 210 · «cuánto cuesta reformar un piso» 170 · «precio reforma piso» 90 · «calculadora presupuesto reforma» 50.

Google Ads agrupa variantes casi idénticas («reformas X» y «reformas en X» dan la misma cifra): no se suman. Los datos en bruto están fuera del repositorio, en la carpeta `dataforseo/` del titular.

## 9. Qué enseña Google en los resultados (DataForSEO, 5 búsquedas, 07-12)

Búsquedas hechas desde el propio municipio, en escritorio: «reformas torrejon de ardoz», «reformas integrales torrejon de ardoz», «reformas guadalajara», «reformas integrales guadalajara» y «reforma piso guadalajara». Se pararon 15 de las 20 previstas porque las 5 daban el mismo patrón y no iban a cambiar la decisión.

- **Una sola intención por municipio.** La búsqueda genérica, la integral y la de piso muestran el mismo mapa (2–3 de 3 fichas) y el mismo carrusel de empresas (8–9 de 10). Para Google, las tres son «busco una empresa de reformas en X».
- **Arriba manda la ficha de Google.** El orden es: mapa con 3 fichas (con 15 a 305 reseñas), carrusel «Sitios web relacionados» con webs de empresas locales, respuesta de IA que recomienda empresas con ficha, preguntas frecuentes de precio y, por último, el orgánico.
- **El orgánico es débil.** Directorios (Páginas Amarillas, Habitissimo, Empresite, Idealista, Makeoverfy, Prontopro), Facebook e incluso resultados de otros municipios (Torrejón de la Calzada, pueblos de la provincia de Guadalajara). No hay ninguna web de empresa con una página local trabajada en el top 10 orgánico.
- **Las preguntas frecuentes son de precio:** cuánto cuesta una reforma completa, qué se puede hacer con 30.000–50.000 €, piso de 50, 70 o 100 m².
- trazzo360 no aparece en el top 10 en ninguna de las 5.

## 10. Conclusión para el mapa de keywords

1. **Cluster «contratar reforma en X»:** «reformas X», «reformas en X», «empresa(s) de reformas X», «reformas integrales X», «reforma piso/casa X» y «presupuesto reformas X». Es una sola intención y le corresponde **una sola URL: la zona**.
2. **Las combinadas de integrales y pisos no tienen intención local propia.** Si siguen titulándose «Reformas Integrales en X», compiten con la zona. Su papel es apoyar a la zona, con el ángulo de precio y alcance, y enlazarla.
3. **Baños, cocinas, locales y comunidades por municipio:** volumen de 0 a 10. Sin comprobar todavía si Google las separa de la intención general.
4. **La ficha de Google Business Profile** es el factor que más pesa en las búsquedas locales: ocupa lo alto de todas las páginas de resultados analizadas.

