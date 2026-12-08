# TP 9 — Ejercicio 1: A) Valor actual de 9 cuotas variables

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 9 cuotas. La tasa de interés es el 2 % mensual. a) Las tres primeras cuotas de $ 5.000; b) las tres siguientes de $ 6.000; c) las últimas tres de $ 8.000.

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 3: $ 5.000,00
- Cuotas 4 a 6: $ 6.000,00
- Cuotas 7 a 9: $ 8.000,00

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

**2. Ejemplo de un bloque.** Las cuotas 4 a 6 ($ 6.000) son 3 cuotas. Su fórmula da el valor en el momento 3, un período antes de la cuota 4, así que el bloque está diferido $$t = 3$$:

$$
6.000 \cdot \frac{1 - 1{,}02^{-3}}{0{,}02} \cdot \frac{1}{1{,}02^{3}} = 6.000 \cdot 2{,}883883 \cdot 0{,}942322 = 16.305{,}29
$$

El primer bloque (cuotas 1 a 3) no está diferido ($$t = 0$$): su fórmula ya da el valor en el momento 0.

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 3|5.000,00|3|0|$$5.000{,}00 \cdot \dfrac{1 - 1{,}02^{-3}}{0{,}02}$$|14.419,42|
|Cuotas 4 a 6|6.000,00|3|3|$$6.000{,}00 \cdot \dfrac{1 - 1{,}02^{-3}}{0{,}02} \cdot \dfrac{1}{1{,}02^{3}}$$|16.305,29|
|Cuotas 7 a 9|8.000,00|3|6|$$8.000{,}00 \cdot \dfrac{1 - 1{,}02^{-3}}{0{,}02} \cdot \dfrac{1}{1{,}02^{6}}$$|20.486,45|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 14.419{,}42 + 16.305{,}29 + 20.486{,}45 = 51.211{,}15
$$

## Resultado

El valor actual es **$ 51.211,15**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 9 pagos: da 51.211,15 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.
