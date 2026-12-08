# TP 5 — Ejercicio 5: Acciones que bajan y suben (IV.4.3)

**Enunciado de la cátedra** (TP 5, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Si hoy las acciones en la Bolsa bajan un 5 % con respecto a los valores de ayer, ¿cuánto deberán subir mañana para quedar en los mismos valores que ayer?

## Datos

- Hoy las acciones bajan 5 % respecto de ayer.
- Se busca qué porcentaje tienen que subir mañana para volver al valor de ayer.

## Fórmula

$$
i = \frac{d}{1 - d}
$$

## Resolución paso a paso

**1. Por qué no alcanza con subir 5 %.** La baja se calcula sobre el valor de ayer, que es el más alto. La suba se calcula sobre el valor de hoy, que es más bajo. El 5 % de un número más chico es menos plata, así que hace falta un porcentaje mayor.

**2. Con un ejemplo.** Si ayer valía 100, hoy vale $$100 - 5 = 95$$. Para volver a 100 tiene que ganar 5 sobre 95:

$$
\frac{5}{95} = 0{,}0526 = 5{,}26\ \%
$$

**3. Con la fórmula.** La baja funciona como una tasa de descuento (se calcula sobre el valor final, el mayor). La suba funciona como una tasa de interés (se calcula sobre el valor inicial, el menor). Con $$d = 0{,}05$$:

$$
i = \frac{0{,}05}{1 - 0{,}05} = \frac{0{,}05}{0{,}95} = 0{,}0526
$$

## Resultado

Deben subir **5,26 %**.

## Comprobación

$$95 \cdot 1{,}0526 = 100$$ ✓. Coincide con la respuesta de la cátedra (**5,26 %**) ✓.
