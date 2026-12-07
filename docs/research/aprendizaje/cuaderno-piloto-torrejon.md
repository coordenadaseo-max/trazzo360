> ESTADO: INVESTIGACIÓN · NO NORMATIVO
> Origen: Claude Code (Opus 5.5), a petición del titular · Fecha: 2026-12-07
> No es regla del proyecto. Para aplicarse debe promoverse a una decisión en
> docs/DECISION-REGISTER.md.

# Cuaderno del piloto de Torrejón

Este cuaderno explica qué hacemos en el piloto y por qué, para que aprendas el oficio y no solo veas el resultado. Se amplía con cada paso. Las decisiones están en `DECISION-REGISTER.md` (DEC-C12) y el detalle técnico en [la propuesta del piloto](../keywords/2026-12-07-piloto-torrejon.md). Aquí va la explicación.

---

## 1. Qué es un piloto y por qué empezamos por Torrejón

Un **piloto** es aplicar un cambio en una parte pequeña de la web, medir qué pasa y extenderlo después solo si funciona. Si lo aplicas en todo a la vez y las posiciones bajan, no sabes qué cambio lo provocó ni puedes deshacerlo con cuidado.

Torrejón es el municipio principal del negocio y el segundo con más búsquedas: unas 290 al mes de «reformas torrejón». Además, es donde mejor se veía el problema que queremos resolver.

## 2. El problema: dos páginas propias peleando por la misma búsqueda

Search Console mostraba que, para «reformas integrales torrejón», Google alternaba entre la página de la zona y la combinada de integrales. A esto se le llama **canibalización**: Google no sabe cuál de tus páginas es la buena, reparte la fuerza entre las dos y ninguna sube del todo.

**Cómo se diagnostica de verdad.** No basta con ver dos URL en Search Console. Miramos los resultados reales de Google para cada búsqueda. Si «reformas torrejón», «reformas integrales torrejón» y «reforma piso torrejón» devuelven casi los mismos resultados en el mapa y en la lista, para Google son **una sola intención**: alguien que quiere contratar una reforma en Torrejón. Una intención es una página. A eso se le llama agrupar por **solapamiento de SERP**, y es más fiable que agrupar las palabras «a ojo».

**Decisión (DEC-C12):** la zona se queda con toda esa intención. Las otras dos páginas se especializan en algo que la zona no cubre a fondo:

| Página | Qué responde | Ejemplo de búsqueda |
|---|---|---|
| Zona | «Quiero una empresa que me reforme en Torrejón» | reformas torrejón de ardoz |
| Integrales | «¿Cuánto cuesta y cuánto tarda una integral aquí?» | precio reforma integral torrejón |
| Pisos | «Quiero renovar sin tocar las instalaciones» | reforma piso sin obra, reforma parcial |

## 3. Qué tocamos en cada página y por qué

**El title y el H1 dicen a Google de qué va la página.** Si dos páginas tienen el mismo title, compiten. Por eso el title de integrales pasa a terminar en «Precio y Plazos» y el de pisos dice «Parcial».

**La meta description no posiciona, pero vende.** Es el texto gris bajo el título en Google. Sirve para que la persona elija tu resultado. Por eso pusimos el precio delante: es lo que la gente quiere saber.

**El primer párrafo responde a la pregunta.** Quien llega desde Google decide en pocos segundos si se queda. Si busca precio, el precio va arriba, no en el cuarto bloque.

**Los enlaces internos también votan.** Cuando una página enlaza a otra con el texto «reformas en Torrejón de Ardoz», le está diciendo a Google «la página de eso es aquella». Por eso la combinada de integrales enlaza a la zona con ese texto, y no al revés.

**Una sola fuente para los precios.** La tabla de precios de la zona no lleva cifras escritas a mano: las calcula desde `calculator.ts`. Si mañana cambias un precio en la calculadora, la tabla cambia sola. Los errores que corregimos (300–500 €/m² donde debía decir 350–800, o 8 semanas donde debía decir 10) existían precisamente porque alguien copió una cifra a mano y la calculadora cambió después.

## 4. El código tiene que decir lo mismo que el contenido

Una página tiene dos lectores: la persona, que ve el texto, y Google, que además lee **datos estructurados** (schema). Son un bloque de código invisible que describe la página: qué servicio es, quién lo presta, cuánto cuesta y cuáles son sus preguntas frecuentes. Si el texto y el schema dicen cosas distintas, Google desconfía de los dos.

Al cambiar el contenido del piloto revisamos que todo coincidiera, y apareció esto:

| Qué fallaba | Por qué importa | Cómo quedó |
|---|---|---|
| El schema de las 48 combinadas decía `"price": "26.000"` | En schema el punto es decimal: Google leía **26 €**, no 26.000 € | El número va sin punto y como «precio mínimo»: `minPrice: 26000`, sin IVA |
| El nombre del servicio en el schema no era el H1 | Página y schema describían dos cosas distintas | El schema usa el H1 |
| La descripción del schema decía «Sin subcontratas» | Es una afirmación prohibida (CLAUDE.md §0): no es exacta | El schema usa la misma meta que la página |
| Cada página «redeclaraba» la empresa | Debe haber una sola ficha de empresa en todo el sitio | Las páginas solo apuntan a ella por su identificador (`@id`) |
| Las migas visibles decían «Inicio / Zonas / Torrejón» y el schema «Inicio / Torrejón» | «Zonas» no es una página: no se puede enlazar ni declarar | Se quita «Zonas» de la miga visible |

**La regla que te llevas:** cada vez que cambies un texto, pregúntate qué más lo repite: la meta, el schema, las migas, el texto de los enlaces que llegan a esa página, el sitemap. Todo tiene que contar la misma historia.

Lo mismo pasaba en los 6 hubs de servicio con «Servicios». Se corrigió el 08-12 (DEC-E12, ver §10).

## 5. Qué vamos a medir

Dejamos pasar entre 6 y 8 semanas sin tocar estas páginas. Google necesita volver a rastrearlas y reordenar, y si cambias algo a mitad de camino no sabrás qué funcionó. Después miramos en Search Console:

- Para «reformas integrales torrejón de ardoz», ¿aparece ya solo la zona?
- La zona, ¿sube en «reformas torrejón de ardoz»?
- La combinada de integrales, ¿empieza a salir en búsquedas de precio?

Si sale bien, el patrón se extiende a los otros 7 municipios. Si no, ajustamos antes de extenderlo.

**Actualización del 08-12:** decidiste extenderlo ya, sin esperar. Lo que cambia, en el §7.

## 6. La fase de diseño, al final

El diseño se trabaja cuando el contenido esté estable, por una razón práctica: el diseño se hace para el contenido. Si diseñas antes y luego cambia el texto, rehaces el diseño.

**Cómo lo haremos** (procedimiento de `docs/PROTOCOLO-LAB.md`):

1. Me das una URL de ejemplo.
2. La analizo con criterio. Qué hace bien y por qué: jerarquía, ritmo de lectura, cómo presenta precios y confianza, y cómo se comporta en el móvil. Qué hace mal o no nos sirve: lentitud, accesibilidad, patrones que no encajan con una empresa que empieza.
3. Monto el diseño en un **laboratorio** (`src/pages/lab/`). Es una página aislada que Google no ve, que no entra en el sitemap y que desaparece al publicar. Ahí se puede probar sin romper nada.
4. Cuando lo apruebes, los valores pasan al sistema de diseño (`global.css` y `DESIGN-BLUEPRINT.md`), no se copian página a página. Así toda la web cambia a la vez y de forma coherente.
5. Un auditor (`npm run audit:design`) lista qué páginas quedan por migrar.

**Sobre «copiar» el ejemplo.** Tomamos de él lo que funciona: estructura, jerarquía, patrones de interacción. No copiamos su identidad (logotipo, textos, fotos, marca). Por honestidad con el cliente y por derecho, una web que parece otra resta confianza. Además, Trazzo360 ya tiene una identidad aprobada que el ejemplo tiene que respetar.

**Mientras tanto.** Si al tocar contenido veo una mejora de diseño clara y segura (accesibilidad, legibilidad en el móvil, un precio que se parte en dos líneas), la aplico y la anoto aquí. Lo que cambie la identidad visual espera a la fase de diseño.

Ejemplo de ese tipo de mejora, aplicado ya: en la zona de Torrejón, «350 €/m²» se partía en dos líneas en el móvil. Se une con un espacio que no permite el salto de línea.

---

## 7. Extender sin esperar: qué ganamos y qué perdemos (08-12)

Decidiste aplicar el patrón a los 8 municipios a la vez. Es una decisión legítima, pero conviene que sepas qué se cambia:

- **Ganamos tiempo.** Si el patrón es bueno, los 8 municipios empiezan a mejorar ya, no dentro de dos meses.
- **Perdemos el grupo de control.** Con Torrejón solo, podíamos comparar «lo que cambió» contra «lo que no». Ahora todo cambia a la vez. Si en enero suben las visitas, no sabremos del todo si fue por nuestros cambios o porque enero es mes de reformas.

**Cómo lo compensamos:** guardamos la foto de Search Console del 07-12 como línea base y comparamos cada municipio contra sí mismo. Además, la pregunta concreta (¿la búsqueda «reformas integrales X» se queda ya en la zona?) no depende de la temporada, así que sigue siendo una medición limpia.

## 8. Cómo se fija un precio que no tienes (08-12)

Meco y Camarma tienen sobre todo casas, no pisos, y la calculadora solo sabía de pisos. Las FAQ decían que reformar un adosado entero costaba 50.000–90.000 €. Hecha la cuenta, salía a **333–450 €/m²**: más barato que reformar un piso *sin* cambiar instalaciones. Un precio así atrae al cliente equivocado y obliga a subirlo en la visita, que es justo lo que la web promete no hacer.

**El método que usamos:**

1. **Buscar el suelo y el techo del mercado.** Los agregadores (habitissimo) dan el suelo: recogen presupuestos de cualquier empresa, también de las que no renuevan instalaciones. Las empresas de gama media de Madrid dan el techo razonable.
2. **Colocarse en medio con un motivo.** 600–750 €/m² en calidad esencial queda por encima del suelo y por debajo del techo. Eso es «ni el más barato ni el más caro».
3. **Comprobar que encaja con tus otros precios.** Por m² sale algo menos que un piso (650 €/m²), porque los costes fijos se reparten entre más metros. El total sale más caro, porque la casa es más grande. Si hubiera salido al revés, algo estaría mal.
4. **Decir qué no incluye.** La cubierta y la fachada cambian demasiado de una casa a otra. Se presupuestan aparte y se dice claramente.

El detalle y las fuentes están en `docs/research/keywords/2026-12-08-precio-unifamiliar.md`, y la decisión en DEC-C13.

## 9. No todos los servicios son la misma búsqueda (08-12)

Comprobamos en Google si «reforma baño Torrejón» o «reforma local Coslada» son, en el fondo, la misma búsqueda que «reformas Torrejón». Si lo fueran, sobrarían esas páginas.

- **Baño y cocina:** Google muestra especialistas, imágenes y fotos de baños o cocinas. Es otra intención: quien busca eso ya sabe qué quiere reformar. Su página se mantiene.
- **Locales y comunidades:** casi nadie las trabaja bien. En Coslada solo aparece una página de locales, y es de Madrid. En comunidades de Alcalá salen noticias del ayuntamiento. **Eso es una oportunidad:** con poca competencia, una página buena puede subir rápido.

**La regla que te llevas:** antes de fusionar o separar páginas, mira qué enseña Google para cada búsqueda. Si enseña lo mismo, es una página. Si enseña cosas distintas, son dos.

## 10. Lo que arreglamos en todo el sitio (08-12)

**Plantillas, no páginas.** Las 48 combinadas salen de una sola plantilla. Corregir la plantilla corrige 48 páginas de golpe, y también las equivoca de golpe. Por eso cada cambio se comprueba sobre el HTML final de todas, no sobre una:

- **Dos H2 que repetían la keyword** («Reforma de baños en Coslada: qué se evalúa…» y «¿Reforma de baños en Coslada?»). Repetir la misma frase en el H1, en dos H2 y en el title no ayuda: Google lo lee como relleno. Ahora dicen lo que hay debajo: «Qué miramos en Coslada antes de cerrar el precio».
- **Anchors que votaban por la página equivocada.** El enlace «Reformas integrales en Coslada» apuntaba a la combinada, pero esa búsqueda es de la zona. Ahora dice «Precio de una reforma integral en Coslada».
- **«Respondemos el mismo día».** Suena a centralita y estaba prohibido (DEC-B10). Fuera.

**Migas que no coincidían.** El hub de locales se llamaba de tres formas: «Locales Comerciales» en su miga, «Reforma de Locales Comerciales» en su schema y «Reformas de Locales Comerciales» en las combinadas. Ahora el nombre sale de un solo sitio (`services.ts`) y es el mismo en las 55 páginas que lo nombran. La miga «Servicios», que no lleva a ninguna página, desaparece (DEC-E12).

**Un error mío, corregido.** El canon del sitio dice que toda tabla de datos se monta con el componente `DataTable`, que garantiza la accesibilidad. La tabla de precios del piloto de Torrejón la escribí a mano. Al extenderla a los 8 municipios la pasé al componente. La lección: antes de escribir un bloque nuevo, mirar si el sistema ya tiene uno.

**La guía nueva** (`/guias/cuanto-cuesta-una-reforma-integral/`) apunta a «precio reforma integral», con 590 búsquedas al mes. Fíjate en un detalle: el title dice «Precio…» y el H1 dice «Cuánto cuesta…». Son la misma intención dicha de dos formas. Con eso la página cubre las dos búsquedas sin repetir la misma frase, y el H1 sigue el patrón de las otras tres guías.

