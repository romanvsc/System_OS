# TP 10 — Ejercicio 1: A) Valor actual de la renta variable

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 12 pagos mensuales. La tasa de interés es el 3 % mensual. (Detalle de cuotas en el enunciado del TP.)

## Datos

- Tasa: $$i = 0{,}03$$ mensual (3 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 3: $ 6.500,00
- Cuotas 4 a 5: $ 7.000,00
- Cuotas 6 a 8: $ 8.000,00
- Cuotas 9 a 12: $ 9.000,00

## Fórmula

**Bloque de n cuotas iguales c, cuya primera cuota está en el momento t + 1:**

$$
V_0 = c \cdot \frac{1 - v^{n}}{i} \cdot \frac{1}{(1+i)^{t}}
$$

**Pago suelto P en el momento m:**

$$
V_0 = \frac{P}{(1+i)^{m}}
$$

## Resolución paso a paso

**1. La idea (método de la cátedra).** La renta no tiene todas las cuotas iguales, así que no sirve una sola fórmula. Se parte en *bloques* de cuotas iguales seguidas. Cada bloque es una renta vencida común, y su fórmula da el valor un período antes de su primera cuota. Si el bloque empieza en la cuota t + 1, ese valor está en el momento t, y hay que traerlo al momento 0 dividiendo por $$(1+i)^{t}$$: se dice que el bloque está *diferido* t períodos. Los pagos sueltos se traen uno por uno.

La cuarta y la quinta cuota son iguales ($ 7.000) y seguidas, así que forman un solo bloque de 2 cuotas.

**2. Ejemplo de un bloque.** Las cuotas 9 a 12 ($ 9.000) son 4 cuotas. La primera es la 9, así que el bloque está diferido $$t = 8$$:

$$
9.000 \cdot \frac{1 - 1{,}03^{-4}}{0{,}03} \cdot \frac{1}{1{,}03^{8}} = 9.000 \cdot 3{,}717098 \cdot 0{,}789409 = 26.408{,}81
$$

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 3|6.500,00|3|0|$$6.500{,}00 \cdot \dfrac{1 - 1{,}03^{-3}}{0{,}03}$$|18.385,97|
|Cuotas 4 a 5|7.000,00|2|3|$$7.000{,}00 \cdot \dfrac{1 - 1{,}03^{-2}}{0{,}03} \cdot \dfrac{1}{1{,}03^{3}}$$|12.257,67|
|Cuotas 6 a 8|8.000,00|3|5|$$8.000{,}00 \cdot \dfrac{1 - 1{,}03^{-3}}{0{,}03} \cdot \dfrac{1}{1{,}03^{5}}$$|19.519,88|
|Cuotas 9 a 12|9.000,00|4|8|$$9.000{,}00 \cdot \dfrac{1 - 1{,}03^{-4}}{0{,}03} \cdot \dfrac{1}{1{,}03^{8}}$$|26.408,81|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 18.385{,}97 + 12.257{,}67 + 19.519{,}88 + 26.408{,}81 = 76.572{,}33
$$

## Resultado

El valor actual es **$ 76.572,33**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 12 pagos: da 76.572,33 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.
