# TP 9 — Ejercicio 4: D) Valor actual de 12 cuotas variables

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable de 12 cuotas. La tasa de interés es el 2 % mensual. a) La 1–2 a $ 8.000; b) las 3–5 a $ 9.000; c) la 6–9 a $ 10.000; d) la 10–12 a $ 15.000.

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 2: $ 8.000,00
- Cuotas 3 a 5: $ 9.000,00
- Cuotas 6 a 9: $ 10.000,00
- Cuotas 10 a 12: $ 15.000,00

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

**2. Ejemplo de un bloque.** Las cuotas 6 a 9 ($ 10.000) son 4 cuotas. La primera es la 6, así que su fórmula da el valor en el momento 5 y está diferido $$t = 5$$:

$$
10.000 \cdot \frac{1 - 1{,}02^{-4}}{0{,}02} \cdot \frac{1}{1{,}02^{5}} = 10.000 \cdot 3{,}807729 \cdot 0{,}905731 = 34.487{,}77
$$

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 2|8.000,00|2|0|$$8.000{,}00 \cdot \dfrac{1 - 1{,}02^{-2}}{0{,}02}$$|15.532,49|
|Cuotas 3 a 5|9.000,00|3|2|$$9.000{,}00 \cdot \dfrac{1 - 1{,}02^{-3}}{0{,}02} \cdot \dfrac{1}{1{,}02^{2}}$$|24.947,09|
|Cuotas 6 a 9|10.000,00|4|5|$$10.000{,}00 \cdot \dfrac{1 - 1{,}02^{-4}}{0{,}02} \cdot \dfrac{1}{1{,}02^{5}}$$|34.487,77|
|Cuotas 10 a 12|15.000,00|3|9|$$15.000{,}00 \cdot \dfrac{1 - 1{,}02^{-3}}{0{,}02} \cdot \dfrac{1}{1{,}02^{9}}$$|36.196,57|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 15.532{,}49 + 24.947{,}09 + 34.487{,}77 + 36.196{,}57 = 111.163{,}91
$$

## Resultado

El valor actual es **$ 111.163,91**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 12 pagos: da 111.163,91 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.
